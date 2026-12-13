import re,sys
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+os.sep
EXTRA_CSS='''
textarea.inp{min-height:92px;resize:vertical;line-height:1.45}
.row2{display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center}
.li{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)}
.li:last-child{border-bottom:0}
.li b{display:block;line-height:1.3}
.li small{color:var(--muted);font-size:13px}
.ck{width:32px;height:32px;border-radius:10px;border:2px solid var(--line);background:var(--surface);display:grid;place-items:center;cursor:pointer;font-weight:800;color:#fff;padding:0}
.ck.on{background:var(--good);border-color:var(--good)}
.pill{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:6px 14px;border-radius:999px;border:1px dashed var(--line);background:var(--surface);font-weight:700;font-size:14px;cursor:pointer;margin:0 6px 8px 0}
.pill.on{border-style:solid;border-color:var(--accent);color:var(--accent);background:var(--accent-soft)}
.grid7{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-top:8px}
.grid7 i{display:grid;place-items:center;height:26px;border-radius:7px;background:var(--line);font-style:normal;font-size:11px;font-weight:700;color:var(--muted)}
.grid7 i.on{background:var(--good);color:#fff}
.grid7 i.td{outline:2px solid var(--accent);outline-offset:1px}
.kpi{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px}
.kpi div{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:12px;text-align:center}
.kpi b{display:block;font-size:22px;line-height:1.1}
.kpi span{font-size:12px;color:var(--muted);font-weight:700}
.rate{display:grid;grid-template-columns:repeat(11,1fr);gap:3px;margin-top:6px}
.rate button{min-height:36px;border-radius:9px;border:1px solid var(--line);background:var(--surface);font-weight:700;font-size:13px;cursor:pointer;padding:0}
.rate button.on{background:var(--accent);border-color:var(--accent);color:#fff}
.spark{display:flex;align-items:flex-end;gap:4px;height:46px;margin-top:10px}
.spark i{flex:1;background:var(--accent);opacity:.85;border-radius:5px 5px 2px 2px;min-height:3px}
.spark i.no{background:var(--line);opacity:1}
.alert{border-left:4px solid var(--accent);background:var(--accent-soft);border-radius:12px;padding:10px 12px;font-size:14.5px;margin-top:12px}
.flash{text-align:center;padding:26px 18px}
.flash .big{font-size:clamp(24px,7vw,32px);font-weight:800;line-height:1.25}
.flash .tr{font-size:19px;margin-top:14px;color:var(--fg)}
.flash .hint{font-size:13.5px;color:var(--muted);margin-top:8px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.spk{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:6px 14px;border-radius:999px;border:1px solid var(--line);background:var(--surface);font-weight:700;font-size:14px;cursor:pointer}
.spk svg{width:18px;height:18px;fill:currentColor}
.ph{padding:12px 0;border-bottom:1px solid var(--line);display:grid;grid-template-columns:1fr auto;gap:10px;align-items:center}
.ph:last-child{border-bottom:0}
.ph b{display:block;font-size:16.5px}
.ph span{font-size:14px;color:var(--muted)}
details.card summary{cursor:pointer;font-weight:700;list-style:none}
details.card summary::-webkit-details-marker{display:none}
.muted{color:var(--muted)}
.chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:12px}.chips span{min-width:34px;padding:4px 8px;border-radius:10px;background:var(--accent-soft);color:var(--accent);font-size:22px;font-weight:700}
.big-n{font-size:40px;font-weight:800;letter-spacing:-.02em;line-height:1}
'''
def mixd(dark):
    import re
    g=lambda k:re.search(k+r':(#[0-9a-fA-F]{6})',dark).group(1)
    a,b=g('--bg'),g('--line')
    c=[round(int(a[i:i+2],16)*.72+int(b[i:i+2],16)*.28) for i in (1,3,5)]
    return '#%02x%02x%02x'%tuple(c)
def build(out,title,theme,js,dark):
    s=open(ROOT+'enfant.html').read()
    s=s.replace('<title>Éveil de bébé</title>','<title>'+title+'</title>',1)
    sc=[m for m in re.finditer(r'<script([^>]*)>([\s\S]*?)</script>',s) if 'src=' not in m.group(1)]
    app=max(sc,key=lambda m:len(m.group(2)))
    s=s[:app.start()]+'<script>\n{\n'+js+'\n}\n</script>'+s[app.end():]
    i=s.index('</style>')
    a1,a2,soft,bg,glow,line,shadow=theme
    ov=':root{--accent:%s;--accent-soft:%s;--bg:%s;--glow:%s;--line:%s}\n.hero{background:linear-gradient(150deg,%s,%s);box-shadow:0 14px 34px %s}\n.btn.primary{background:linear-gradient(180deg,%s,%s)}\n.tabbar{box-shadow:0 12px 32px rgb(0 0 0/14%%)}\n'%(a1,soft,bg,glow,line,a1,a2,shadow,a1,a2)
    ov+=':root{--muted:#5d6470;--fg:#1d2024}\n@media (prefers-color-scheme:dark){:root{%s;--fg:#eceef1;--muted:#a4abb5;--surface:%s;--shadow:0 1px 2px rgb(0 0 0/30%%),0 8px 24px rgb(0 0 0/30%%)}}\n'%(dark,mixd(dark))
    ov+='.tabbar .tb{padding:0 2px;letter-spacing:-.01em}@media (max-width:380px){.tabbar .tb{font-size:11.5px}}@media (max-width:340px){.tabbar .tb{font-size:10.5px}}\n'
    s=s[:i]+ov+EXTRA_CSS+s[i:]
    open(ROOT+out,'w').write(s)
    print('built',out,len(s))
