import os
import asyncio,sys
from playwright.async_api import async_playwright
MOCK="""
(()=>{const spoken=[];window.__spoken=spoken;
const voices=[{name:'Thomas',lang:'fr-FR',localService:true,voiceURI:'t'},{name:'Majed',lang:'ar-001',localService:true,voiceURI:'m'},{name:'Daniel',lang:'en-GB',localService:true,voiceURI:'d'}];
const ss={paused:false,speaking:false,pending:false,getVoices:()=>voices,addEventListener(){},removeEventListener(){},speak(u){spoken.push(((u.voice&&u.voice.name)||'none')+'|'+u.lang+'|'+u.text);setTimeout(()=>{try{u.onstart&&u.onstart({});u.onend&&u.onend({})}catch(e){}},10)},cancel(){},resume(){},pause(){}};
Object.defineProperty(window,'speechSynthesis',{value:ss,configurable:true});
window.SpeechSynthesisUtterance=function(t){this.text=t;this.lang='';this.voice=null;this.rate=1;this.volume=1};
})();
"""
async def main(page_name,clicks):
    async with async_playwright() as p:
        b=await p.chromium.launch(**({'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}),args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':390,'height':844})
        errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.on('console',lambda m: errs.append('console:'+m.text) if m.type=='error' else None)
        await pg.add_init_script(MOCK)
        await pg.goto('http://localhost:8765/'+page_name)
        await pg.wait_for_timeout(1500)
        for c in clicks:
            try:
                await pg.evaluate(c)
            except Exception as e: errs.append('eval:'+str(e)[:200])
            await pg.wait_for_timeout(700)
        print('speak buttons:',await pg.evaluate("document.querySelectorAll('[data-act=speak],.speak').length"))
        print('spoken:',await pg.evaluate("window.__spoken"))
        print('errors:',[e for e in errs if 'net::' not in e and 'Failed to load' not in e][:10])
        await pg.screenshot(path=os.path.join(os.path.dirname(os.path.abspath(__file__)),'shot_')+page_name.replace('.html','')+'.png')
        await b.close()
asyncio.run(main(sys.argv[1],sys.argv[2:]))
