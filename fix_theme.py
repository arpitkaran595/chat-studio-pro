import re

path = r'c:\Users\arpitkaran\Music\Chat Studio 2\chat_studio_pro.html'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

fixed_anim_css = """
/* ANIMATION PANEL FIXES */
.anim-panel { background: #FFFFFF !important; border-left: 2px solid #C8860A !important; box-shadow: -4px 0 24px rgba(120,80,0,0.06) !important; }
.anim-head { border-bottom: 2px solid #E8C97E !important; }
.anim-head h3 { color: #7B4A00 !important; font-family: 'Rozha One', serif !important; font-size: 15px !important; letter-spacing: 0 !important; text-transform: none !important; }
.anim-head p { color: #7B4A00 !important; opacity: 0.6 !important; font-family: 'Lato', sans-serif !important; font-size: 11px !important; }
.anim-sec-label { color: #7B4A00 !important; opacity: 0.9 !important; font-weight: 700 !important; font-size: 10px !important; }
.spd-btn { border: 1.5px solid #E8C97E !important; color: #7B4A00 !important; background: #F5F0E8 !important; font-size: 11px !important; }
.spd-btn.spd-on { background: #C8860A !important; border-color: #C8860A !important; color: #FFF !important; }
.anim-opt-row input[type=checkbox] { accent-color: #C8860A !important; }
.anim-opt-row span { color: #3B2000 !important; font-weight: 600 !important; font-size: 12px !important; }
.anim-slider-row input[type=range] { accent-color: #C8860A !important; }
.anim-slider-val { color: #C8860A !important; font-weight: 800 !important; }
.anim-status { background: #F5F0E8 !important; border: 1.5px solid #E8C97E !important; color: #7B4A00 !important; font-weight: 600 !important; font-size: 12px !important; }
.anim-status.running { color: #bd7d08 !important; border-color: #bd7d08 !important; box-shadow: 0 0 0 3px rgba(200,134,10,0.13) !important; }
.anim-prog-wrap { background: #E8C97E !important; border-radius: 4px !important; }
.anim-prog-fill { background: linear-gradient(90deg, #C8860A, #A0621A) !important; border-radius: 4px !important; }
.btn-preview { border: 1.5px solid #C8860A !important; background: #F5F0E8 !important; color: #C8860A !important; font-size: 13px !important; }
.btn-preview:hover { background: #F9F7F2 !important; box-shadow: 0 4px 12px rgba(200,134,10,0.15) !important; }
.btn-export { background: linear-gradient(135deg, #A0621A, #7B4A00) !important; color: #FFF !important; box-shadow: 0 4px 16px rgba(120,70,0,0.22) !important; border: none !important; font-size: 13px !important; }
.fmt-btn { border: 1.5px solid #E8C97E !important; color: #7B4A00 !important; background: #F5F0E8 !important; font-size: 11px !important; }
.fmt-btn.fmt-on { background: #A0621A !important; border-color: #A0621A !important; color: #FFF !important; }
"""

if '/* ANIMATION PANEL FIXES */' not in content:
    content = content.replace('</style>', fixed_anim_css + '\n</style>')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Fixed Animation Panel Theme!")
else:
    print("Already fixed.")
