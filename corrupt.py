import asyncio,sys,re,glob,os
from playwright.async_api import async_playwright
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pt.py')).read().split('async def main')[0])
os.chdir(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
VALS=['{}','null','[]','"x"','{bad','0','{"a":1}']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}),args=['--no-sandbox'])
        for f in sorted(glob.glob('*.html')):
            keys=sorted(set(re.findall(r"perso\.[a-zA-Z0-9_.-]*[a-zA-Z0-9]",open(f).read())))
            keys=[k for k in keys if k not in('perso.pin','perso.ok') and not k.endswith('.html')]
            res=set()
            for v in VALS:
                ctx=await b.new_context(viewport={'width':390,'height':844});pg=await ctx.new_page();await pg.add_init_script(MOCK)
                js="try{sessionStorage.setItem('perso.ok','1');localStorage.setItem('perso.pin','x');"+''.join("localStorage.setItem(%r,%r);"%(k,v) for k in keys)+"}catch(e){}"
                await pg.add_init_script(js)
                errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:120]))
                try:
                    await pg.goto('http://localhost:8765/'+f);await pg.wait_for_timeout(700)
                    txt=await pg.evaluate("document.body.innerText.length")
                    if txt<30:errs.append('EMPTY PAGE')
                    tabs=await pg.evaluate("[...new Set([...document.querySelectorAll('[data-t]')].map(e=>e.dataset.t))]")
                    for t in tabs[:8]:
                        try:await pg.locator(f'[data-t="{t}"]').first.click(timeout=800);await pg.wait_for_timeout(150)
                        except Exception:pass
                except Exception as e:errs.append('PW '+str(e)[:80])
                for e in errs:res.add(v+' => '+e)
                await ctx.close()
            print(f,len(keys),'keys',('OK' if not res else ''),flush=True)
            for r in sorted(res)[:8]:print('   ',r,flush=True)
        await b.close()
asyncio.run(main())
