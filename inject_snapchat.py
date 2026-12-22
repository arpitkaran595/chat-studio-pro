import os

filepath = r'c:\Users\arpitkaran\Music\Chat Studio 2\chat_studio_pro.html'

with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update Control Panel (cp-sc) - 1-on-1 labels
cp_sc_new = """
        <!-- Snapchat Settings -->
        <div class="cp" id="cp-sc" style="display:none;">
          <div class="sec"><label>Bitmoji / Profile</label>
            <div class="row" style="gap:8px;margin-bottom:7px;">
              <div class="av-wrap" style="background:#f2f2f2;"><span id="snap-av-ltr" style="color:#000;">👤</span><img id="snap-av-img" alt=""><input type="file"
                  accept="image/*" onchange="snapLoadAv(this)"></div>
              <div style="flex:1;display:flex;flex-direction:column;gap:4px;">
                <input class="inp" id="snap-name" value="Tobias" oninput="snapBuild()" placeholder="Contact Name">
                <input class="inp" id="snap-sbtime" value="11:27" oninput="snapBuild()" placeholder="Status Bar Time">
              </div>
            </div>
          </div>
        </div>"""

# 2. Update Messaging Panel (mp-sc) - 1-on-1 buttons
mp_sc_new = """
        <!-- Snapchat Messages -->
        <div class="mp" id="mp-sc" style="display:none;">
          <div class="sec"><label>Messages</label>
            <div id="sc-msg-list" style="max-height:300px;overflow-y:auto;background:#0d0d0e;border:1px solid #2a2a2c;border-radius:7px;padding:8px;"></div>
            <div class="row" style="margin-top:8px;flex-wrap:wrap;gap:5px;">
              <button class="pbtn" onclick="snapAddMsg('recv')">+ Them</button>
              <button class="pbtn" onclick="snapAddMsg('sent')">+ Me</button>
            </div>
          </div>
          <div class="sec"><label>Quick Send</label>
            <div class="row"><input class="inp" id="sc-qinp" placeholder="Type..."
                onkeydown="if(event.key==='Enter')snapQuickSend()" style="flex:1;"><button class="pbtn on"
                id="sc-qmode-btn" onclick="snapToggleQ()">Me</button><button class="pbtn"
                onclick="snapQuickSend()">↵</button></div>
          </div>
        </div>"""

# 3. Comprehensive Snapchat JS Block - Dark Mode + Notch + 1-on-1 + Fixed Input
snap_js_new = """
    /* ══════════════════════════════════════════
       SNAPCHAT BLOCK (1-on-1, Dark Mode, Fixed Input)
    ══════════════════════════════════════════ */
    {
      let snapMsgs = [
        { id: 1, u: 'RECV', t: 'Heyyy! Is anyone here yet?', color: '#24D181' },
        { id: 2, u: 'SENT', t: 'Yep! Just found us a spot!', color: '#00AEFF' }
      ];
      let snapNid = 3, snapOS = 'android', snapAvSrc = null, snapQm = 'sent'; window.snapDraft = '';
      
      const SN_CAM = (isDark) => `<div style="width:34px;height:34px;background:${isDark?'#333':'#e9edef'};border-radius:50%;display:flex;align-items:center;justify-content:center;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${isDark?'#fff':'#2d2d2d'}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></div>`;
      const SN_ROCKET = (isDark) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="${isDark?'#fff':'#2d2d2d'}"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.71-2.12.71-2.12s-1.28 0-2.12-.71-.59-1.17-.59-1.17zm17.5-14c-4.5 0-9.5 3-10.5 8-.23 1.15.17 2.15.82 2.82l.68.68c.67.65 1.67 1.05 2.82.82 5-1 8-6 8-10.5z"/></svg>`;
      const SN_CARDS = (isDark) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${isDark?'#fff':'#2d2d2d'}" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M7 7h10M7 12h10M7 17h10"/></svg>`;
      const SN_EMOJI = (isDark) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${isDark?'#fff':'#2d2d2d'}" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`;

      function snapLoadAv(inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { snapAvSrc = res; $('snap-av-img').src = snapAvSrc; $('snap-av-img').style.display = 'block'; $('snap-av-ltr').style.display = 'none'; snapBuild(); inp.value=''; }); }
      function snapAv(sz) { if (snapAvSrc) return `<img src="${snapAvSrc}" style="width:${sz}px;height:${sz}px;border-radius:50%;object-fit:cover;flex-shrink:0;">`; return `<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:#e9edef;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><svg width="${sz*.6}" height="${sz*.6}" viewBox="0 0 24 24" fill="#2d2d2d"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>`; }
      function snapToggleQ() { snapQm = snapQm === 'sent' ? 'recv' : 'sent'; $('sc-qmode-btn').textContent = snapQm === 'sent' ? 'Me' : 'Them'; }
      function snapQuickSend() { const inp = $('sc-qinp'), txt = inp.value.trim(); if (!txt) return; snapAddMsg(snapQm, txt); inp.value = ''; }
      function snapAddMsg(uKey, customTxt=null) {
        const u = uKey==='sent'?'ME':'RECV';
        const c = uKey==='sent'?'#00AEFF':'#24D181';
        snapMsgs.push({ id: snapNid++, u, t: customTxt || 'Type message...', color: c });
        snapBuild();
        setTimeout(() => $('sc-msg-list').scrollTop = 9999, 30);
      }
      function snapDelMsg(id) { snapMsgs = snapMsgs.filter(m => m.id !== id); snapBuild(); }
      function snapUpTxt(id, v) { snapMsgs = snapMsgs.map(m => m.id === id ? { ...m, t: v } : m); snapRender(); }
      function snapMv(i, d) { const j = i + d; if (j < 0 || j >= snapMsgs.length) return; [snapMsgs[i], snapMsgs[j]] = [snapMsgs[j], snapMsgs[i]]; snapBuild(); }

      function snapBuildList() {
        const list = $('sc-msg-list'); list.innerHTML = '';
        snapMsgs.forEach((m, i) => {
          const d = document.createElement('div'); d.className = 'mi';
          d.innerHTML = `<div class="mih">
            <div style="font-size:10px;font-weight:700;color:${m.color}">${m.u === 'RECV' ? ($('snap-name')?.value || 'Them').toUpperCase() : 'ME'}</div>
            <div class="mia"><button class="ab mact-up">↑</button><button class="ab mact-dn">↓</button><button class="ab mact-del">✕</button></div>
          </div>
          <textarea class="ta" oninput="snapUpTxt(${m.id},this.value)">${m.t}</textarea>`;
          d.querySelector('.mact-up').onclick = () => snapMv(i, -1);
          d.querySelector('.mact-dn').onclick = () => snapMv(i, 1);
          d.querySelector('.mact-del').onclick = () => snapDelMsg(m.id);
          list.appendChild(d);
        });
      }

      function snapRender() {
        const sc = $('sc-screen'), name = $('snap-name')?.value || 'Tobias', sbT = $('snap-sbtime')?.value || '11:27';
        if (!sc) return;
        const isDark = _globalTheme === 'dark';
        const isIOS = _globalOS === 'ios';
        const bg = isDark ? '#000' : '#fff';
        const tx = isDark ? '#eee' : '#000';
        const sbBg = isDark ? '#000' : '#fff';
        const sbIcons = isDark ? SB_ICONS_WHITE : SB_ICONS_DARK;
        const inFill = isDark ? '#1a1a1a' : '#f2f2f2';
        const inTx = isDark ? '#666' : '#8e8e93';
        
        const av = snapAv(38);
        
        let bubbles = '';
        snapMsgs.forEach((m, i) => {
          let uName = m.u === 'RECV' ? name.toUpperCase() : 'ME';
          let uHtml = '';
          if (i === 0 || snapMsgs[i-1].u !== m.u) {
            uHtml = `<div style="font-size:11px;font-weight:700;color:${m.color};margin-top:10px;margin-bottom:2px;letter-spacing:0.5px;font-family:Roboto,sans-serif;">${uName}</div>`;
          }
          let content = m.type === 'image' ? `<img src="${m.imgSrc}" style="max-width:210px;border-radius:10px;display:block;margin:4px 0;">` : `<div style="font-size:16px;color:${tx};font-family:Roboto,sans-serif;font-weight:400;line-height:1.2;">${esc(m.t)}</div>`;
          bubbles += `<div style="display:flex;gap:12px;margin-bottom:2px;">
            <div style="width:2.5px;background:${m.color};border-radius:10px;margin:2px 0;"></div>
            <div style="flex:1;">
              ${uHtml}
              ${content}
            </div>
          </div>`;
        });

        const inBar = `<div style="background:${bg};padding:8px 12px 28px;border-top:1px solid ${isDark?'#111':'#f2f2f2'};display:flex;align-items:center;gap:10px;">
          <div style="width:36px;height:36px;background:${isDark?'#1a1a1a':'#e9edef'};border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${isDark?'#eee':'#2d2d2d'}" stroke-width="2.2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></div>
          <div style="flex:1;background:${inFill};border-radius:24px;padding:0 16px;min-height:42px;display:flex;align-items:center;position:relative;">
            <input type="text" placeholder="Send a Chat" value="${window.snapDraft||''}" oninput="window.snapDraft=this.value; snapRender();" onkeydown="if(event.key==='Enter') snapUiSend(this.value)" style="width:100%;height:30px;background:transparent;border:none;outline:none;font-size:15px;color:${tx};font-family:Roboto,sans-serif;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${isDark?'#eee':'#2d2d2d'}" stroke-width="2.5" style="margin-left:8px;"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>
            <div onclick="snapUiToggle()" style="background:${snapQm==='sent'?'#00AEFF':'#24D181'};color:#fff;font-size:9px;font-weight:700;padding:2px 6px;border-radius:10px;cursor:pointer;margin-left:4px;white-space:nowrap;user-select:none;">${snapQm==='sent'?'ME':'THEM'}</div>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            ${SN_EMOJI(isDark)}
            ${SN_CARDS(isDark)}
            ${SN_ROCKET(isDark)}
          </div>
        </div>`;

        sc.innerHTML = `<div style="height:40px;background:${sbBg};display:flex;align-items:center;justify-content:space-between;padding:0 ${isIOS?'28px':'18px'};position:relative;z-index:40;">
          <span style="font-size:14.5px;font-weight:600;color:${tx};font-family:Roboto,sans-serif;">${sbT}</span>
          <div style="display:flex;align-items:center;gap:5px;">${sbIcons}</div>
        </div>
        ${isIOS?DI():ANDROID_CAM()}
        <div style="height:56px;background:${bg};display:flex;align-items:center;padding:0 12px;gap:12px;border-bottom:1px solid ${isDark?'#111':'#f2f2f2'};">
          ${av}
          <div style="flex:1;"><div style="font-size:19px;font-weight:700;color:${tx};font-family:Roboto,sans-serif;">${esc(name)}</div></div>
          <div style="display:flex;gap:16px;align-items:center;">
            <div style="background:${isDark?'#1a1a1a':'#f2f2f2'};width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;"><svg width="20" height="20" viewBox="0 0 24 24" fill="${isDark?'#eee':'#2d2d2d'}"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div>
            <div style="background:${isDark?'#1a1a1a':'#f2f2f2'};width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;"><svg width="22" height="22" viewBox="0 0 24 24" fill="${isDark?'#eee':'#2d2d2d'}"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg></div>
            <svg width="11" height="18" viewBox="0 0 11 19" fill="none" style="transform:rotate(180deg);"><path d="M9.5 1.5L1.5 9.5L9.5 17.5" stroke="${isDark?'#eee':'#2d2d2d'}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
        </div>
        <div id="sc-cs" style="position:absolute;top:96px;left:0;right:0;bottom:78px;background:${bg};overflow-y:auto;padding:12px;">
          <div style="display:flex;flex-direction:column;gap:0;">
            ${bubbles}
          </div>
        </div>
        <div style="position:absolute;bottom:84px;left:14px;display:flex;gap:10px;align-items:center;">
           <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
              <div style="width:36px;height:36px;border-radius:50%;overflow:hidden;border:2px solid #24D181;background:#e9edef;">${snapAv(36)}</div>
              <div style="font-size:8.5px;font-weight:800;color:#24D181;text-transform:uppercase;font-family:Roboto,sans-serif;">${name}</div>
           </div>
        </div>
        <div style="position:absolute;bottom:0;left:0;right:0;width:100%;">${inBar}${isIOS?HOME_IND():ANDROID_HOME()}</div>`;

        setTimeout(() => { const cs = sc.querySelector('#sc-cs'); if (cs) cs.scrollTop = cs.scrollHeight; }, 30);
      }

      window.snapBuild = function() { saveFocus(); snapBuildList(); snapRender(); restoreFocus(); };
      _builders['sc'] = window.snapBuild;
      window.snapAddMsg = (u) => snapAddMsg(u); window.snapToggleQ = snapToggleQ; window.snapQuickSend = snapQuickSend; window.snapLoadAv = snapLoadAv;
      window.snapUpTxt = snapUpTxt;
      window.snapUiSend = (txt) => { if(!txt.trim()) return; snapAddMsg(snapQm, txt); window.snapDraft=''; snapBuild(); }
    }
"""

# Re-inject the updated blocks
if 'id="cp-sc"' in content:
    import re
    # Replace the old cp-sc block
    content = re.sub(r'<!-- Snapchat Settings -->.*?</div>\s*</div>', cp_sc_new, content, flags=re.DOTALL)
    # Replace the old mp-sc block
    content = re.sub(r'<!-- Snapchat Messages -->.*?</div>\s*</div>', mp_sc_new, content, flags=re.DOTALL)
    # Replace the old snap_js block
    content = re.sub(r'/\* ══════════════════════════════════════════\s+SNAPCHAT BLOCK.*?\s+_builders\[\'sc\'\] = window\.snapBuild;.*?\s+}', snap_js_new, content, flags=re.DOTALL)
else:
    # Fallback if first injection was partially different
    content = content.replace('/* ══════════════════════════════════════════\n       MESSENGER BLOCK', snap_js_new + '\n    /* ══════════════════════════════════════════\n       MESSENGER BLOCK')

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(content)
