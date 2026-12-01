import json,base64,math,sys
from rive import *
KINDS=['ciencia','tecnologia','humanidades','ingenieria','artes','matematicas','inclusion']
def C(n,a,must=True):
    r=text(call(n,a))
    try: j=json.loads(r)
    except Exception: j={'raw':r}
    if must and (j.get('success') is not True or j.get('errors') or j.get('failed')): print('!!',n,a.get('command',''),r[:700])
    return j
A=lambda cmd,d: C('animation_editor',{'command':cmd,'data':{cmd:d}})
VM=lambda cmd,d: C('viewmodel_editor',{'command':cmd,'data':{cmd:d}})
X,Y,R,SX,SY,OP=13,14,15,16,17,18
EASE={'interpolationType':'cubic','cubicParams':{'x1':.42,'y1':0,'x2':.58,'y2':1}}
LIN={'interpolationType':'linear'}
def k(o,p,f,v,i=EASE): return dict(objectId=o,propertyKey=p,frame=f,value=v,**i)
def wave(o,p,base,amp,L,n=1,phase=0.0,mul=1):
    """oscilación suave: base → base+amp → base, n veces por bucle, con desfase"""
    out=[];N=n*2
    if phase:  # muestreo senoidal para poder desfasar sin saltos
        M=24
        return [k(o,p,round(L*i/M),base+amp*(.5-.5*math.cos(2*math.pi*(n*i/M+phase))),LIN) for i in range(M+1)]
    for i in range(N+1): out.append(k(o,p,round(L*i/N),base+(amp if i%2 else 0)))
    return out
def motion(kind,n,v,L):
    K=[]
    if kind=='ciencia':
        for i,t0 in enumerate([.5,3.6,2.3]):
            a=math.radians([0,60,120][i]);M=36;d=1 if i!=1 else -1
            for j in range(M+1):
                t=t0+d*2*math.pi*j/M;x=90*math.cos(t);y=33*math.sin(t)
                K+=[k(n[f'm_e{i}'],X,round(L*j/M),x*math.cos(a)-y*math.sin(a),LIN),k(n[f'm_e{i}'],Y,round(L*j/M),x*math.sin(a)+y*math.cos(a),LIN)]
        for p in(SX,SY): K+=wave(n['m_core'],p,100,9,L,2)
    if kind=='tecnologia':
        for i in range(4):
            for p in(SX,SY): K+=wave(n[f'm_n{i}'],p,100,38,L,2,phase=1-i*.25 or 1)
        K+=wave(n['m_core'],R,-10,20,L,1)
        for p in(SX,SY): K+=wave(n['m_core'],p,100,10,L,2)
    if kind=='humanidades':
        pg=n['m_page'];K+=[k(pg,SX,0,100),k(pg,SX,40,100),k(pg,SX,118,-100,{'interpolationType':'hold'}),k(pg,SX,170,100),k(pg,SX,L,100)]
        K+=[k(pg,OP,0,100),k(pg,OP,118,100),k(pg,OP,150,0,{'interpolationType':'hold'}),k(pg,OP,172,0),k(pg,OP,210,100),k(pg,OP,L,100)]
        K+=wave(n['m_star'],Y,v['m_star'][1],-9,L,1)+[k(n['m_star'],R,0,0),k(n['m_star'],R,L,90)]
        for p in(SX,SY): K+=wave(n['m_star'],p,100,16,L,2)
    if kind=='ingenieria':
        K+=[k(n['m_big'],R,0,0,LIN),k(n['m_big'],R,L,80,LIN),k(n['m_small'],R,0,0,LIN),k(n['m_small'],R,L,-135,LIN)]
        K+=wave(n['m_hub'],R,-14,28,L,1)
    if kind=='artes':
        K+=wave(n['m_brush'],R,v['m_brush'][2]-7,14,L,2)+wave(n['m_brush'],Y,v['m_brush'][1],-6,L,2)+wave(n['m_pal'],R,-1.5,3,L,1)
        for i in range(4):
            for p in(SX,SY): K+=wave(n[f'm_d{i}'],p,100,22,L,2,phase=1-i*.22 or 1)
    if kind=='matematicas':
        K+=wave(n['m_legL'],R,v['m_legL'][2],-10,L,2)+wave(n['m_legR'],R,v['m_legR'][2],10,L,2)+wave(n['m_hinge'],R,-6,12,L,2)
    if kind=='inclusion':
        K+=wave(n['m_ring'],R,-9,18,L,1)
        for p in(SX,SY): K+=wave(n['m_ring'],p,100,5,L,2)
        for i in range(3): K+=wave(n[f'm_h{i}'],Y,v[f'm_h{i}'][1],-5,L,2,phase=1-i*.33 or 1)
    return K
def put(kind,ab):
    d=base64.b64encode(open(f'{kind}.svg','rb').read()).decode()
    as_=C('upload_asset',{'file':f'data:image/svg+xml;name={kind}.svg;base64,{d}','name':kind})['asset']['id']
    art=C('assets_tool',{'command':'addSvgInstance','data':{'addSvgInstance':{'assetId':as_,'parentId':ab,'name':'art_'+kind,'x':0,'y':0}}})['nodeId']
    h=C('get_artboard_hierarchy',{'artboardId':ab,'depth':7})
    n={o['name'].split('-',1)[1]:o['id'] for o in h['objects'] if 'Node' in o['types'] and o['name'].startswith(kind+'-')}
    movers=[x for x in n if x.startswith('m_')]
    vals=C('query_property_values',{'propertyKeys':{n[x]:[X,Y,R] for x in movers}})['values']
    return art,n,{x:tuple(vals[n[x]][p] for p in('13','14','15')) for x in movers}
def keys_for(kind,n,v,L):
    cols=[x for x in n if x.startswith('c_')]
    off=[k(n['glow'],OP,0,0),k(n['root'],OP,0,100)]+[k(n[c],OP,0,0) for c in cols]
    onk=[k(n['glow'],OP,0,100),k(n['root'],OP,0,100)]+[k(n[c],OP,0,100) for c in cols]
    for p in(SX,SY): onk+=wave(n['glow'],p,96,8,L,2); off+=[k(n['glow'],p,0,90)]
    m=motion(kind,n,v,L);onk+=m
    for (o,p) in {(x['objectId'],x['propertyKey']) for x in m}:
        nm=[a for a in n if n[a]==o][0]
        off.append(k(o,p,0,{X:v[nm][0],Y:v[nm][1],R:v[nm][2],SX:100,SY:100,OP:100}[p]))
    r=n['root'];pop=[]
    for p in(SX,SY): pop+=[k(r,p,0,100),k(r,p,14,114),k(r,p,28,97),k(r,p,44,100)]
    pop+=[k(r,R,0,0),k(r,R,14,-6),k(r,R,28,3),k(r,R,44,0)]
    return off,onk,pop,[k(r,SX,0,100),k(r,SY,0,100),k(r,R,0,0)]
if __name__=='__main__':
    L=240
    for x in ('list_artboards',):
        old=[a['id'] for a in C(x,{})['artboards']]
        if old: C('delete_objects',{'objectIds':old})
    for v in C('viewmodel_editor',{'command':'listViewModels','data':{}})['viewModels']: C('delete_objects',{'objectIds':[v['id']]},must=False)
    VM('createViewModels',{'viewModels':[{'name':'Objetos','viewModelProperties':[{'name':'cual','propertyType':'number'},{'name':'on','propertyType':'boolean'}]}]})
    vm=C('viewmodel_editor',{'command':'listViewModels','data':{}})['viewModels'][-1]
    P={p['name']:p['id'] for p in vm['viewModelProperties']}
    ab=C('open_file_editor',{'command':'createArtboard','data':{'createArtboard':[{'name':'objetos','width':240,'height':240}]}})['artboards'][0]['id']
    C('open_file_editor',{'command':'focusArtboard','data':{'focusArtboard':{'artboardId':ab}}})
    bg=[o['id'] for o in C('get_artboard_hierarchy',{'artboardId':ab,'depth':1})['objects'] if 'Fill' in o['types']]
    if bg: C('delete_objects',{'objectIds':bg})
    tl=C('animation_editor',{'command':'listLinearAnimations','data':{}})['linearAnimations'][0]['id']
    arts={};K={}
    for kd in KINDS:
        art,n,v=put(kd,ab);arts[kd]=art;K[kd]=keys_for(kd,n,v,L);print(kd,len(n),{a:[round(z,1) for z in b] for a,b in v.items()})
    names=[f'{p}_{kd}' for kd in KINDS for p in('ver','off','on','pop','rest')]
    A('createLinearAnimations',{'linearAnimations':[{'name':x,'duration':4 if x.startswith('on_') else .75} for x in names]})
    ls={x['name']:x['id'] for x in C('animation_editor',{'command':'listLinearAnimations','data':{}})['linearAnimations']}
    pv={tl:{'55':'ninguno','59':0,'57':2}}
    for x in names: pv[ls[x]]={'59':1,'57':L} if x.startswith('on_') else {'59':0,'57':45 if x.startswith('pop') else 2}
    C('set_property_values',{'propertyValues':pv})
    A('modifyKeyFrames',{'animationId':tl,'add':[k(a,OP,0,0) for a in arts.values()]})
    for kd in KINDS:
        off,onk,pop,rest=K[kd]
        for nm,ks in((f'off_{kd}',off),(f'on_{kd}',onk),(f'pop_{kd}',pop),(f'rest_{kd}',rest),(f'ver_{kd}',[k(a,OP,0,100 if q==kd else 0) for q,a in arts.items()])):
            for i in range(0,len(ks),80): A('modifyKeyFrames',{'animationId':ls[nm],'add':ks[i:i+80]})
    VM('bindViewModelToArtboard',{'artboardId':ab,'viewModelId':vm['id']})
    sm=C('animation_editor',{'command':'queryStateMachine','data':{}});sid_=sm['stateMachineId']
    C('rename_objects',{'renames':[{'id':sid_,'name':'Luz'}]})
    A('createStates',{'layerId':sm['layers'][0]['layerId'],'states':[{'name':f'ver_{kd}','x':420,'y':i*70,'linearAnimationName':f'ver_{kd}'} for i,kd in enumerate(KINDS)]})
    A('createStateMachineLayers',{'stateMachineId':sid_,'layers':[{'name':f'{ly}_{kd}','states':[{'name':f'{s0}_{kd}','x':200,'y':0,'linearAnimationName':f'{s0}_{kd}'},{'name':f'{s1}_{kd}','x':420,'y':0,'linearAnimationName':f'{s1}_{kd}'}]} for kd in KINDS for ly,s0,s1 in(('Luz','off','on'),('Pop','rest','pop'))]})
    sm=C('animation_editor',{'command':'queryStateMachine','data':{}})
    S={};E={}
    for l in sm['layers']:
        for s in l['states']:
            if s['type']=='animation': S[s['animationName']]=s['id']
            if s['type']=='entry': E[l['layerName']]=s['id']
    new=[{'id':S['ninguno'],'transitions':[{'to':S[f'ver_{kd}']} for kd in KINDS]}]
    for kd in KINDS:
        for a,b in(('off','on'),('rest','pop')):
            new+=[{'id':S[f'{a}_{kd}'],'transitions':[{'to':S[f'{b}_{kd}']}]},{'id':S[f'{b}_{kd}'],'transitions':[{'to':S[f'{a}_{kd}']}]}]
    have={(t['fromStateId'],t['toStateId']) for l in sm['layers'] for t in l['transitions']}
    for l in sm['layers'][1:]:
        first=[s['id'] for s in l['states'] if s['type']=='animation' and s['animationName'].split('_')[0] in('off','rest')][0]
        if not any(a==E[l['layerName']] for a,_ in have): new.append({'id':E[l['layerName']],'transitions':[{'to':first}]})
    A('createTransitions',{'states':new})
    sm=C('animation_editor',{'command':'queryStateMachine','data':{}})
    T={(t['fromStateId'],t['toStateId']):t['id'] for l in sm['layers'] for t in l['transitions']}
    c=lambda pid,val:{'leftComparator':{'viewModelPropertyId':pid},'comparationOperation':'equal','rightComparator':{'valueType':'constantValueType','value':val}}
    cs=[];dur={}
    for i,kd in enumerate(KINDS):
        cs.append({'id':T[(S['ninguno'],S[f'ver_{kd}'])],'conditions':[c(P['cual'],i+1)]})
        for a,b,d1,d2 in(('off','on',380,520),('rest','pop',0,200)):
            t1,t2=T[(S[f'{a}_{kd}'],S[f'{b}_{kd}'])],T[(S[f'{b}_{kd}'],S[f'{a}_{kd}'])]
            cs+=[{'id':t1,'conditions':[c(P['on'],True),c(P['cual'],i+1)]},{'id':t2,'conditions':[c(P['on'],False)]}]
            dur[t1]={'158':d1};dur[t2]={'158':d2}
    A('createConditions',{'transitions':cs})
    C('set_property_values',{'propertyValues':{**dur,ab:{'802':True}}})
    print('capas',len(sm['layers']),'transiciones',len(T))
