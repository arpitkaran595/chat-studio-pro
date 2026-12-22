import re

path = r'c:\Users\arpitkaran\Music\Chat Studio 2\chat_studio_pro.html'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Add waLoadImg logic
wa_up_func = "function waUiUp(file) { if (!file) return; waMsgs.push({ id: waNid++, t: waUiQm, type: 'image', imgSrc: URL.createObjectURL(file) }); waBuild(); }"
load_img_func = """
      function waLoadImg(id, inp, opts={}) {
        const f = inp.files[0]; if (!f) return;
        if(opts.isDirect) { waMsgs.push({id:waNid++, t:waUiQm, type:'image', imgSrc:URL.createObjectURL(f)}); }
          else { waMsgs = waMsgs.map(m => m.id === id ? { ...m, imgSrc: URL.createObjectURL(f) } : m); }
          waBuild();
      }
"""
if "function waLoadImg" not in content:
    content = content.replace(wa_up_func, wa_up_func + "\n" + load_img_func.strip())

# 2. Fix waBuildList
old_bu_str = """d.innerHTML = `<div class=\"mih\"><div class=\"tgl\"><button id=\"wa-bs-${m.id}\" class=\"tb ${m.t === 'sent' ? 'ms' : ''}\" onclick=\"waSetMT(${m.id},\\'sent\\')\">Me</button><button id=\"wa-br-${m.id}\" class=\"tb ${m.t === 'recv' ? 'mr' : ''}\" onclick=\"waSetMT(${m.id},\\'recv\\')\">Them</button></div><div class=\"mia\"><button id=\"wa-bup-${m.id}\" class=\"ab mact-up\">↑</button><button id=\"wa-bdn-${m.id}\" class=\"ab mact-dn\">↓</button><button id=\"wa-bdel-${m.id}\" class=\"ab mact-del\">✕</button></div></div><textarea id=\"wa-ta-${m.id}\" class=\"ta\" oninput=\"waUpTxt(${m.id},this.value)\">${m.txt}</textarea><div style=\"font-size:10px;color:#444;margin-top:3px;\">⏱ ${times[i]}</div>`;"""

new_bu_str = """const extra = m.type === 'image' ? `<div class="img-zone" style="margin-top:4px;"><span>📷 Image</span><img class="ipv" src="${m.imgSrc || ''}" style="${m.imgSrc ? 'display:block;width:100%;object-fit:cover;margin:6px 0;border-radius:4px;' : 'display:none;'}"><input type="file" accept="image/*" onchange="waLoadImg(${m.id},this)"></div>` : `<textarea id="wa-ta-${m.id}" class="ta" oninput="waUpTxt(${m.id},this.value)">${m.txt || ''}</textarea>`;
          d.innerHTML = `<div class="mih"><div class="tgl"><button id="wa-bs-${m.id}" class="tb ${m.t === 'sent' ? 'ms' : ''}" onclick="waSetMT(${m.id},\\'sent\\')">Me</button><button id="wa-br-${m.id}" class="tb ${m.t === 'recv' ? 'mr' : ''}" onclick="waSetMT(${m.id},\\'recv\\')">Them</button></div><div class="mia"><button id="wa-bup-${m.id}" class="ab mact-up">↑</button><button id="wa-bdn-${m.id}" class="ab mact-dn">↓</button><button id="wa-bdel-${m.id}" class="ab mact-del">✕</button></div></div>${extra}<div style="font-size:10px;color:#444;margin-top:3px;">⏱ ${times[i]}</div>`;"""

content = content.replace(old_bu_str, new_bu_str)

# 3. Fix waRender
old_render_1 = """        waMsgs.forEach((m, i) => {
          const t = times[i], txt = esc(m.txt);
          if (m.t === 'sent') {
            bubbles += `<div style="align-self:flex-end;max-width:78%;position:relative;margin-bottom:3px;min-width:85px;margin-right:8px;">
              <div style="background:${sBg};border-radius:16px 16px 4px 16px;padding:8px 10px 22px 10px;font-size:15px;line-height:1.45;color:${sTx};word-break:break-word;position:relative;z-index:2;">${txt}"""

new_render_1 = """        waMsgs.forEach((m, i) => {
          const t = times[i], txt = esc(m.txt || '');
          let imgHtml = '';
          if (m.type === 'image' && m.imgSrc) {
            imgHtml = `<img src="${m.imgSrc}" style="width:100%;max-width:280px;border-radius:12px;display:block;margin:-3px -5px ${txt?'6px':'0'} -5px;"/>`;
          }
          if (m.t === 'sent') {
            let ts = m.type === 'image' && !txt ? `<span style="position:absolute;bottom:8px;right:10px;display:flex;align-items:center;gap:3px;background:rgba(0,0,0,0.4);padding:2px 6px;border-radius:12px;"><span style="font-size:11px;color:#fff;">${t}</span><svg width="16" height="10" viewBox="0 0 16 10" fill="none"><path d="M1 5.5l2.5 2.5L8 3" stroke="#53bdeb" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 5.5l2.5 2.5L13 3" stroke="#53bdeb" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>` : `<span style="position:absolute;bottom:5px;right:8px;display:flex;align-items:center;gap:3px;white-space:nowrap;"><span style="font-size:11px;color:${sTime};">${t}</span><svg width="16" height="10" viewBox="0 0 16 10" fill="none"><path d="M1 5.5l2.5 2.5L8 3" stroke="${tick}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 5.5l2.5 2.5L13 3" stroke="${tick}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
            let bgp = (m.type === 'image' && !txt) ? '4px 4px 4px 4px' : '8px 10px 22px 10px';
            bubbles += `<div style="align-self:flex-end;max-width:78%;position:relative;margin-bottom:3px;min-width:85px;margin-right:8px;">
              <div style="background:${sBg};border-radius:16px 16px 4px 16px;padding:${bgp};font-size:15px;line-height:1.45;color:${sTx};word-break:break-word;position:relative;z-index:2;">${imgHtml}${txt}
                ${ts}
              </div>
              <svg width="9" height="12" style="position:absolute;top:0;right:-6px;z-index:1;" viewBox="0 0 9 12"><path d="M0 0C4 0 9 0 9 12L9 0Z" fill="${sBg}"/></svg>
            </div>`;
          } else {
            const pb = isIOS ? '30px' : '22px';
            let ts = m.type === 'image' && !txt ? `<span style="position:absolute;bottom:8px;right:8px;font-size:11px;color:#fff;background:rgba(0,0,0,0.4);padding:2px 6px;border-radius:12px;white-space:nowrap;">${t}</span>` : `<span style="position:absolute;bottom:5px;right:8px;font-size:11px;color:${rTime};white-space:nowrap;">${t}</span>`;
            let bgp = (m.type === 'image' && !txt) ? '4px 4px 4px 4px' : `8px 10px ${pb} 10px`;
            bubbles += `<div style="align-self:flex-start;max-width:78%;position:relative;margin-bottom:3px;min-width:85px;margin-left:8px;">
              <div style="background:${rBg};border-radius:16px 16px 16px 4px;padding:${bgp};font-size:15px;line-height:1.45;color:${rTx};word-break:break-word;position:relative;z-index:2;">${imgHtml}${txt}
                ${ts}
              </div>
              <svg width="9" height="12" style="position:absolute;top:0;left:-6px;z-index:1;" viewBox="0 0 9 12"><path d="M9 0C5 0 0 0 0 12L0 0Z" fill="${rBg}"/></svg>
            </div>`;
          }
        });"""

# Because I can't just rigidly replace old_render_1 easily due to the entire loop content, I will use regex on the whole forEach logic.
pattern = re.compile(r"waMsgs\.forEach\(\(m, i\)\s*=>\s*\{[\s\S]*?\}\);", re.MULTILINE)
content = pattern.sub(new_render_1, content)

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)
print("WhatsApp Image Render successfully injected!")
