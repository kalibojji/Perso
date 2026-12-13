import asyncio,sys,random,json,re
from playwright.async_api import async_playwright
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pt.py')).read().split('async def main')[0])
AI="window.claude={use:()=>{const f=(m)=>Promise.resolve({text:'### ANALYSE\\nOk.\\n### REPONSE\\nBonjour.\\nFR: Bonjour.\\n### QUESTIONS\\n1. Q ?'});f.json=()=>Promise.resolve({});return Promise.resolve(f)}};"
SEL="button,[data-a],[data-act],[data-t],[data-ps],a[href^='#'],summary,input[type=checkbox],[role=button],.w,.ck,.pill"
JS_LIST="""()=>{const S=%s;const E=[...document.querySelectorAll(S)].filter(e=>{if(e.disabled)return false;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none')return false;if(e.closest('#persosw')&&!e.closest('#persosw.open,[open]'))return false;return true});window.__E=E;return E.map(e=>(e.innerText||e.getAttribute('aria-label')||e.dataset.a||e.dataset.act||e.dataset.t||'').trim().slice(0,30))}"""%json.dumps(SEL)
async def fuzz(b,f,n,seed,dark=False,data=None,ctx=None):
    random.seed(seed)
    own=ctx is None
    if own:ctx=await b.new_context(viewport={'width':390,'height':844},color_scheme='dark' if dark else 'light',has_touch=True)
    pg=await ctx.new_page();await pg.add_init_script(MOCK);await pg.add_init_script(AI)
    init="try{sessionStorage.setItem('perso.ok','1');localStorage.setItem('perso.pin','x')}catch(e){};window.open=()=>null;window.print=()=>{};window.alert=()=>{};window.confirm=()=>Math.random()<.3;window.prompt=()=>null;window.addEventListener('unhandledrejection',e=>{(window.__UR=window.__UR||[]).push(String(e.reason&&e.reason.message||e.reason))});"
    if data: init+="if(!sessionStorage.getItem('seeded')){sessionStorage.setItem('seeded','1');"+data+"}"
    await pg.add_init_script(init)
    errs=[];over=set()
    pg.on('pageerror',lambda e:errs.append('ERR '+str(e)[:160]+' || '+(getattr(e,'stack','') or '').replace(chr(10),' ')[:400]))
    pg.on('console',lambda m:errs.append('CON '+m.text[:160]) if m.type=='error' and 'Failed to load resource' not in m.text and 'net::' not in m.text else None)
    base='http://localhost:8765/'+f
    await pg.goto(base);await pg.wait_for_timeout(600)
    trail=[]
    for i in range(n):
        try:
            if not pg.url.split('#')[0].endswith(f.split('#')[0]):
                trail.append('LEFT->'+pg.url.split('/')[-1]);await pg.goto(base);await pg.wait_for_timeout(300)
            labels=await pg.evaluate(JS_LIST)
            if not labels:await pg.goto(base);continue
            k=random.randrange(len(labels));lab=labels[k]
            if re.search(r'supprimer tout|tout effacer|réinitialiser',lab,re.I):continue
            inputs=await pg.evaluate("()=>[...document.querySelectorAll('input:not([type=checkbox]):not([type=file]):not([type=range]),textarea')].filter(e=>e.offsetParent).length")
            if inputs and random.random()<.25:
                j=random.randrange(inputs);v=random.choice(['12','test é','2026-12-01','','-3','abc'])
                await pg.evaluate("([j,v])=>{const e=[...document.querySelectorAll('input:not([type=checkbox]):not([type=file]):not([type=range]),textarea')].filter(e=>e.offsetParent)[j];try{e.value=e.type==='date'?'2026-12-01':(e.type==='number'?'7':v);e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}catch(x){}}",[j,v])
            sels=await pg.evaluate("()=>[...document.querySelectorAll('select')].filter(e=>e.offsetParent).length")
            if sels and random.random()<.15:
                await pg.evaluate("j=>{const e=[...document.querySelectorAll('select')].filter(e=>e.offsetParent)[j];if(e.options.length){e.selectedIndex=Math.floor(Math.random()*e.options.length);e.dispatchEvent(new Event('change',{bubbles:true}));e.dispatchEvent(new Event('input',{bubbles:true}))}}",random.randrange(sels))
            trail.append(lab)
            await pg.evaluate("k=>{const e=window.__E[k];if(e)e.click()}",k)
            await pg.wait_for_timeout(random.choice([40,80,150,400]))
            if random.random()<.04:
                await pg.go_back();await pg.wait_for_timeout(200);trail.append('BACK')
            ow=await pg.evaluate("()=>{const w=document.documentElement.scrollWidth-innerWidth;if(w>4){const bad=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.right>innerWidth+4&&r.width<innerWidth*3&&!e.closest('[style*=overflow],.chips,.lchips,.scroller,table,pre')}).slice(0,2).map(e=>e.tagName+'.'+e.className+':'+(e.innerText||'').slice(0,20));return w+' '+bad.join('|')}return ''}")
            if ow:over.add(ow[:120])
            if len(errs)>40:break
        except Exception as e:
            s=str(e)
            if 'Target' in s or 'closed' in s:break
            if 'Execution context was destroyed' in s or 'navigation' in s:continue
            errs.append('PW '+s[:120])
    ur=[]
    try:ur=await pg.evaluate("window.__UR||[]")
    except Exception:pass
    if own:await ctx.close()
    else:await pg.close()
    E=list(dict.fromkeys(errs+['REJ '+x for x in ur]))
    return E,sorted(over)[:5],trail
async def main():
    f=sys.argv[1];n=int(sys.argv[2]);runs=int(sys.argv[3]);dark='dark' in sys.argv
    async with async_playwright() as p:
        b=await p.chromium.launch(**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}),args=['--no-sandbox'])
        allE={};allO=set();U=set()
        for r in range(runs):
            E,O,T=await fuzz(b,f,n,r*7+1,dark)
            for e in E:
                if e not in allE:allE[e]=T[-8:]
            allO|=set(O);U|=set(T)
        print('==',f,'errors',len(allE),'overflow',len(allO),'distinct actions',len(U))
        for e,t in allE.items():print('  ',e,'\n      after:',t)
        for o in allO:print('   OVER',o)
        await b.close()
async def chain():
    pages=sys.argv[2:]
    async with async_playwright() as p:
        b=await p.chromium.launch(**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}),args=['--no-sandbox'])
        ctx=await b.new_context(viewport={'width':390,'height':844},has_touch=True)
        for rnd in range(2):
            for f in pages+['index.html']:
                E,O,T=await fuzz(b,f,150,rnd*31+len(f),ctx=ctx)
                print('##',rnd,f,len(E),E[:4],O[:2],flush=True)
        await b.close()
if sys.argv[1]=='chain':asyncio.run(chain())
else:asyncio.run(main())
