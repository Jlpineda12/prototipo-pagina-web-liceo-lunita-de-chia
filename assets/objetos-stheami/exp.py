import base64,json
from rive import *
r=call('export_file',{'format':'riv','destination':'/tmp','inline_base64':True})
for c in r['result']['content']:
    t=c.get('text','')
    if c['type']=='resource': b=c['resource'].get('blob'); open('objetos.riv','wb').write(base64.b64decode(b)); print('res',len(base64.b64decode(b)))
    else:
        try:
            j=json.loads(t); b=[v for k,v in j.items() if isinstance(v,str) and len(v)>2000]; print({k:(v if len(str(v))<200 else len(v)) for k,v in j.items()})
            if b: open('objetos.riv','wb').write(base64.b64decode(b[0]))
        except Exception as e: print(t[:400])
