"""Cliente mínimo del MCP de la app Rive (127.0.0.1:9791). Requiere Rive abierto con un archivo vacío."""
import json,sys,os,urllib.request
D=os.path.dirname(os.path.abspath(__file__)); SID=D+'/sid'
U='http://127.0.0.1:9791/mcp'
def post(body,sid=None,t=120):
    h={'Content-Type':'application/json','Accept':'application/json, text/event-stream','MCP-Protocol-Version':'2025-11-25'}
    if sid:h['mcp-session-id']=sid
    r=urllib.request.urlopen(urllib.request.Request(U,json.dumps(body).encode(),h),timeout=t)
    raw=r.read().decode()
    if raw.startswith('event') or raw.startswith('data'):
        raw=[l[5:] for l in raw.splitlines() if l.startswith('data:')][-1]
    return r.headers.get('mcp-session-id'),(json.loads(raw) if raw.strip() else None)
def sid():
    if os.path.exists(SID): return open(SID).read()
    s,_=post({"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"cli","version":"1"}}})
    open(SID,'w').write(s); post({"jsonrpc":"2.0","method":"notifications/initialized"},s); return s
def call(name,args):
    _,r=post({"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":name,"arguments":args}},sid()); return r
def text(r):
    if 'error' in r: return 'ERR '+json.dumps(r['error'])
    return '\n'.join(c.get('text','<'+c['type']+'>') for c in r['result']['content'])
if __name__=='__main__':
    if sys.argv[1]=='list': json.dump(post({"jsonrpc":"2.0","id":3,"method":"tools/list"},sid())[1],open(D+'/tools.json','w'),indent=1)
    else: print(text(call(sys.argv[1],json.loads(sys.argv[2]) if len(sys.argv)>2 else {})))
