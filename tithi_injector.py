import re

path = r'c:\Users\arpitkaran\Music\Chat Studio 2\chat_studio_pro.html'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

font_link = '<link href="https://fonts.googleapis.com/css2?family=Lato:wght@400;600;700;800&family=Rozha+One&display=swap" rel="stylesheet">'
theme_css = """
<!-- TITHI THEME OVERRIDES -->
<style>
body { background: #EAE4D9 !important; font-family: 'Lato', sans-serif !important; color: #3B2000 !important; }
.topbar { background: #FFFFFF !important; border-bottom: 2px solid #C8860A !important; box-shadow: 0 4px 12px rgba(120,80,0,0.05) !important; }
.brand { color: #7B4A00 !important; opacity: 1 !important; font-family: 'Rozha One', serif !important; font-size: 17px !important; letter-spacing: 0 !important; text-transform: none !important; }
.tab-btn { border: 1.5px solid #E8C97E !important; color: #7B4A00 !important; background: #F5F0E8 !important; font-weight: 700 !important; border-radius: 6px !important; }
.tab-btn.active { background: #C8860A !important; color: #FFFFFF !important; border-color: #C8860A !important; box-shadow: 0 2px 8px rgba(200,134,10,0.3) !important; }
.top-dl-btn { background: linear-gradient(135deg, #A0621A, #7B4A00) !important; color: #FFF !important; border: none !important; box-shadow: 0 4px 12px rgba(120,70,0,0.2) !important; }
.top-dl-btn.outline { background: #F9F7F2 !important; color: #7B4A00 !important; border: 1.5px solid #C8860A !important; box-shadow: none !important; }
.lp, .rp { background: #FFFFFF !important; border-color: #C8860A !important; box-shadow: 4px 0 24px rgba(120,80,0,0.06) !important; }
.lp { border-right-width: 2px !important; }
.rp { border-left-width: 2px !important; box-shadow: -4px 0 24px rgba(120,80,0,0.06) !important; }
.lp-os, .lpf, .lp-tabs, .rpf, .rp-tabs { background: #FFFFFF !important; border-color: #E8C97E !important; }
.os-btn { color: #7B4A00 !important; border: 1.5px solid #E8C97E !important; }
.os-btn.on { background: #C8860A !important; color: #FFF !important; border-color: #C8860A !important; box-shadow: 0 2px 6px rgba(200,134,10,0.2) !important; }
.stab { color: #7B4A00 !important; opacity: 0.5 !important; font-size: 11px !important; border-bottom-width: 3px !important; }
.stab.stab-on { opacity: 1 !important; border-bottom-color: #C8860A !important; }
.sec > label { color: #7B4A00 !important; font-weight: 700 !important; letter-spacing: 0.5px !important; opacity: 0.9 !important; font-size: 11px !important; }
.inp, .ta { background: #F5F0E8 !important; border: 1.5px solid #E8C97E !important; color: #3B2000 !important; border-radius: 6px !important; font-size: 13px !important; font-weight: 600 !important; padding: 8px 10px !important; }
.inp:focus, .ta:focus { border-color: #D4A017 !important; box-shadow: 0 0 0 3px rgba(200,134,10,0.13) !important; }
.ebtn { background: linear-gradient(135deg, #A0621A, #7B4A00) !important; color: #FFF !important; border-radius: 8px !important; box-shadow: 0 4px 16px rgba(120,70,0,0.22) !important; font-family: 'Lato', sans-serif !important; border: none !important; }
.ebtn.outline { background: #F9F7F2 !important; border: 1.5px solid #C8860A !important; color: #7B4A00 !important; box-shadow: none !important; }
.ebtn[disabled] { background: #E8C97E !important; color: #A88b50 !important; box-shadow: none !important; opacity: 0.6 !important; }
.mi { background: #FFFFFF !important; border: 1.5px solid #E8C97E !important; box-shadow: 0 4px 12px rgba(120,80,0,0.04) !important; border-radius: 10px !important; padding: 10px !important; }
.tb { border: 1.5px solid #E8C97E !important; color: #7B4A00 !important; font-size: 11px !important; }
.tb.ms { background: #C8860A !important; color: #FFF !important; border-color: #C8860A !important; }
.tb.mr { background: #F5F0E8 !important; color: #3B2000 !important; border-color: #E8C97E !important; }
.av-wrap { background: #F5F0E8 !important; border: 2px dashed #C8860A !important; color: #C8860A !important; }
.mact-up, .mact-dn { background: #F5F0E8 !important; color: #7B4A00 !important; border: 1px solid #E8C97E !important; font-weight: bold !important; }
.mact-del { background: #FFF0F0 !important; color: #C0392B !important; border: 1px solid #FFAAAA !important; font-weight: bold !important; }
.anim-sett { background: #FFFFFF !important; border-color: #E8C97E !important; border-width: 1.5px !important; }
.anim-sett > div:first-child { color: #7B4A00 !important; font-weight: 800 !important; }
.sp { background: #F5F0E8 !important; border: 1.5px solid #E8C97E !important; color: #7B4A00 !important; font-weight: 700 !important; }
.sp.on { background: #C8860A !important; color: #FFF !important; border-color: #C8860A !important; box-shadow: 0 4px 12px rgba(200,134,10,0.2) !important; }
.pbtn { border: 1.5px solid #E8C97E !important; color: #7B4A00 !important; font-weight: 700 !important; }
.pbtn:hover { border-color: #C8860A !important; background: #F5F0E8 !important; }
.pbtn.on { background: #C8860A !important; color: #FFF !important; border-color: #C8860A !important; }
</style>
"""

if 'TITHI THEME OVERRIDES' not in content:
    if '<title>' in content:
        content = content.replace('<title>', font_link + '\n<title>')
    content = content.replace('</style>', '</style>\n' + theme_css)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Tithi Theme Successfully Injected!")
else:
    print("Theme already exists.")
