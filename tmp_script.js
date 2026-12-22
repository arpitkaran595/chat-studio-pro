
    /* ════════════════════════════════════════════
       GLOBAL STATE & UTILITIES
    ════════════════════════════════════════════ */

    let _activeTarget = null, _activeSelStart = null, _activeSelEnd = null;
    function saveFocus() {
      const el = document.activeElement;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && el.id) {
        _activeTarget = el.id;
        try {
          _activeSelStart = el.selectionStart;
          _activeSelEnd = el.selectionEnd;
        } catch (e) { _activeSelStart = _activeSelEnd = null; }
      } else { _activeTarget = null; }
    }
    function restoreFocus() {
      if (_activeTarget) {
        const el = document.getElementById(_activeTarget);
        if (el) {
          el.focus();
          if (_activeSelStart !== null) {
            try { el.setSelectionRange(_activeSelStart, _activeSelEnd); } catch (e) { }
          }
        }
      }
    }
    const APPS = ['wa', 'ig', 'im', 'fb', 'tl', 'aa', 'ku', 'sc'];
    window._builders = {};
    window._currentApp = 'wa';
    window._globalOS = 'ios';
    window._globalTheme = 'light';
    window._showKeyboard = false;
    function $(id) { return document.getElementById(id); }
    function esc(s) { return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>'); }

    function iOS_KB(isDark) {
      const bg = isDark ? '#1a1a1c' : '#d1d3d9', key = isDark ? '#3a3a3c' : '#fff', tx = isDark ? '#fff' : '#000';
      const rows = [
        ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
        ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
        ['⇧', 'z', 'x', 'c', 'v', 'b', 'n', 'm', '⌫'],
        ['123', '🌐', '☺', 'space', 'Return']
      ];
      let h = `<div style="background:${bg};user-select:none;font-family:-apple-system,BlinkMacSystemFont,sans-serif;height:290px;display:flex;flex-direction:column;position:relative;z-index:100;box-sizing:border-box;padding-bottom:20px;">
        <!-- Suggestions Bar -->
        <div style="height:42px;display:flex;align-items:center;justify-content:space-between;padding:0 30px;color:${tx};font-size:15px;border-bottom:1px solid ${isDark ? '#333' : '#bbb'};margin-bottom:8px;">
          <span>I'm</span><div style="width:1px;height:20px;background:${isDark ? '#444' : '#ccc'};"></div><span>The</span><div style="width:1px;height:20px;background:${isDark ? '#444' : '#ccc'};"></div><span>Hello</span>
        </div>`;
      rows.forEach((r, i) => {
        h += `<div style="display:flex;justify-content:center;gap:6px;padding:0 3px;margin-bottom:10px;flex:1;">`;
        r.forEach(k => {
          let w = '9%', b = key, br = '5px', sh = `0 1px 0 ${isDark ? '#000' : '#888'}`;
          if (k === '⌫' || k === '⇧') { w = '12%'; b = isDark ? '#2c2c2e' : '#abb1ba'; }
          if (k === 'space') { w = '45%'; }
          if (k === 'Return' || k === '123') { w = '22%'; b = isDark ? '#2c2c2e' : '#abb1ba'; }
          if (k === '🌐' || k === '☺') { w = '10%'; b = 'transparent'; sh = 'none'; }
          h += `<div style="width:${w};background:${b};color:${tx};display:flex;align-items:center;justify-content:center;border-radius:${br};box-shadow:${sh};font-size:${k.length > 1 ? '14px' : '19px'};font-weight:400;">${k === 'space' ? '' : k}</div>`;
        });
        h += `</div>`;
      });
      return h + `</div>`;
    }

    function Android_KB(isDark) {
      const bg = isDark ? '#171717' : '#eceff1', key = isDark ? '#303030' : '#fff', tx = isDark ? '#fff' : '#444';
      const rows = [
        ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
        ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
        ['⇧', 'z', 'x', 'c', 'v', 'b', 'n', 'm', '⌫'],
        ['?123', '☺', ',', '_', '.', '↵']
      ];
      let h = `<div style="background:${bg};user-select:none;font-family:Roboto,sans-serif;height:300px;display:flex;flex-direction:column;position:relative;z-index:100;box-sizing:border-box;">
        <!-- Gboard Toolstrip -->
        <div style="height:42px;background:${isDark ? '#202124' : '#f5f5f5'};display:flex;align-items:center;padding:0 12px;gap:20px;color:${isDark ? '#999' : '#666'};border-bottom:1px solid ${isDark ? '#333' : '#ddd'};">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#4285F4"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75l1.13 3h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/></svg>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49(0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.488.488 0 0 0-.12-.61l-2.03-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>
          <div style="flex:1"></div><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;padding:12px 6px;">`;
      rows.forEach((r, i) => {
        h += `<div style="display:flex;justify-content:center;gap:6px;">`;
        r.forEach(k => {
          let w = '9%', b = key, br = '6px', sw = k === ' ' ? 4 : 1;
          if (k === '⌫' || k === '⇧' || k === '?123') { w = '14%'; b = isDark ? '#2c2c2e' : '#dadce0'; }
          if (k === '_') { w = '42%'; k = ' '; }
          if (k === '↵') { w = '15%'; b = '#1a73e8'; br = '50%'; }
          h += `<div style="flex-grow:${sw};height:46px;background:${b};color:${k === '↵' ? '#fff' : tx};display:flex;align-items:center;justify-content:center;border-radius:${br};font-size:17px;font-family:Roboto,sans-serif;">${k}</div>`;
        });
        h += `</div>`;
      });
      return h + `</div></div>`;
    }
    function showToast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('on'); setTimeout(() => t.classList.remove('on'), 2500); }
    function dlBlob(b, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(a.href); }
    function rrC(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r); c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath(); }

    /* ── STATUS BAR ICONS (shared SVG HTML) ── */
    const SB_ICONS_DARK = `<svg width="17" height="12" viewBox="0 0 17 12" fill="#000"><rect x="0" y="6" width="3" height="6" rx=".5"/><rect x="4.5" y="4" width="3" height="8" rx=".5"/><rect x="9" y="2" width="3" height="10" rx=".5"/><rect x="13.5" y="0" width="3" height="12" rx=".5" opacity=".3"/></svg><svg width="16" height="12" viewBox="0 0 16 12" fill="#000"><circle cx="8" cy="11" r="1.4"/><path d="M4.5 7.8A4.8 4.8 0 0 1 8 6.4a4.8 4.8 0 0 1 3.5 1.4l1.1-1.2A6.5 6.5 0 0 0 8 4.5a6.5 6.5 0 0 0-4.6 2.1z"/><path d="M1.4 4.8A9.2 9.2 0 0 1 8 2.2a9.2 9.2 0 0 1 6.6 2.6l1.1-1.2A10.9 10.9 0 0 0 8 .4 10.9 10.9 0 0 0 .3 3.6z" opacity=".5"/></svg><svg width="26" height="13" viewBox="0 0 26 13" fill="none"><rect x=".5" y=".5" width="23" height="12" rx="2.5" stroke="#000"/><rect x="24" y="4" width="2.5" height="5" rx="1.2" fill="#000" opacity=".4"/><rect x="2" y="2" width="19.5" height="9" rx="1.5" fill="#000"/></svg>`;
    const SB_ICONS_WHITE = `<svg width="17" height="12" viewBox="0 0 17 12" fill="white"><rect x="0" y="6" width="3" height="6" rx=".5"/><rect x="4.5" y="4" width="3" height="8" rx=".5"/><rect x="9" y="2" width="3" height="10" rx=".5"/><rect x="13.5" y="0" width="3" height="12" rx=".5" opacity=".4"/></svg><svg width="16" height="12" viewBox="0 0 16 12" fill="white"><circle cx="8" cy="11" r="1.4"/><path d="M4.5 7.8A4.8 4.8 0 0 1 8 6.4a4.8 4.8 0 0 1 3.5 1.4l1.1-1.2A6.5 6.5 0 0 0 8 4.5a6.5 6.5 0 0 0-4.6 2.1z"/><path d="M1.4 4.8A9.2 9.2 0 0 1 8 2.2a9.2 9.2 0 0 1 6.6 2.6l1.1-1.2A10.9 10.9 0 0 0 8 .4 10.9 10.9 0 0 0 .3 3.6z" opacity=".5"/></svg><svg width="26" height="13" viewBox="0 0 26 13" fill="none"><rect x=".5" y=".5" width="23" height="12" rx="2.5" stroke="white"/><rect x="24" y="4" width="2.5" height="5" rx="1.2" fill="white" opacity=".5"/><rect x="2" y="2" width="19.5" height="9" rx="1.5" fill="white"/></svg>`;
    function DI() { 
      const bdr = (window._globalTheme === 'dark') ? 'border: 0.5px solid rgba(255,255,255,0.15);' : '';
      return `<div class="hw-ios" style="position:absolute;top:11px;left:50%;transform:translateX(-50%);width:120px;height:34px;background:#000;border-radius:20px;z-index:30;pointer-events:none;${bdr}"></div>`; 
    }
    function ANDROID_CAM() { 
      const bdr = (window._globalTheme === 'dark') ? 'border: 0.5px solid rgba(255,255,255,0.15);' : '';
      return `<div class="hw-android" style="position:absolute;top:14px;left:50%;transform:translateX(-50%);width:12px;height:12px;background:#000;border-radius:50%;z-index:30;pointer-events:none;${bdr}"></div>`; 
    }
    function HOME_IND() { const b = _globalTheme === 'dark' ? '#fff' : '#000', o = _globalTheme === 'dark' ? '.8' : '.18'; return `<div class="hw-ios" style="position:absolute;bottom:8px;left:50%;transform:translateX(-50%);width:130px;height:5px;background:${b};border-radius:3px;opacity:${o};pointer-events:none;z-index:20;"></div>`; }
    function ANDROID_HOME() { const b = _globalTheme === 'dark' ? 'rgba(255,255,255,.4)' : 'rgba(0,0,0,.2)'; return `<div class="hw-android" style="position:absolute;bottom:6px;left:50%;transform:translateX(-50%);width:120px;height:4px;background:${b};border-radius:2px;pointer-events:none;z-index:20;"></div>`; }

    /* ── APP SWITCHING ── */
    function switchApp(key) {
      window._currentApp = key;
      const tt = $('theme-toggles'); if (tt) tt.style.display = ['tl', 'aa', 'ku'].includes(key) ? 'none' : 'flex';
      APPS.forEach(k => {
        const tab = $('tab-' + k); if (tab) tab.classList.toggle('active', k === key);
        ['cp', 'mp'].forEach(p => { const el = $(p + '-' + k); if (el) el.style.display = k === key ? 'block' : 'none'; });
        const pw = $('pw-' + k); if (pw) pw.style.display = k === key ? 'flex' : 'none';
      });
      updateDLButtons(key);
      if (_builders[key]) setTimeout(_builders[key], 0);
    }

    function setGlobalTheme(t) {
      window._globalTheme = t;
      $('theme-light').classList.toggle('on', t === 'light');
      $('theme-dark').classList.toggle('on', t === 'dark');
      if (window._builders && window._builders[window._currentApp]) window._builders[window._currentApp]();
    }
    function updateDLButtons(key) {
      const isIOSOnly = key === 'im' || key === 'ku';
      const colors = { wa: '#25d366', ig: 'linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)', im: '#007aff', fb: '#0084ff', tl: 'linear-gradient(135deg,#6b2d8b,#9b59b6)', aa: 'linear-gradient(135deg,#c0392b,#e74c3c)', ku: '#c8a84b', sc: '#FFFC00' };
      const btn = $('dl-mockup');
      btn.style.background = colors[key] || '#fff';
      btn.style.color = (key === 'im' || key === 'fb') ? '#fff' : '#000';
      if (isIOSOnly) $('os-and').style.opacity = '0.3';
      else $('os-and').style.opacity = '1';
    }

    /* ── SIDEBAR TABS ── */
    function showStab(tab) {
      ['settings', 'messages'].forEach(t => {
        $('stab-' + t).classList.toggle('stab-on', t === tab);
        $('spanel-' + t).style.display = t === tab ? 'block' : 'none';
      });
    }

    /* ── iOS/ANDROID GLOBAL TOGGLE ── */
    const SAFE_TOP = 125; // Top Red Zone (No Content)
    const SAFE_BOT = 342; // Bottom Red Zone (Keyboard + Input Bar)

    function setGlobalOS(os) {
      window._globalOS = os;
      $('os-ios').classList.toggle('on', os === 'ios');
      $('os-and').classList.toggle('on', os === 'android');

      // Update local OS variables for all apps proactively
      if (typeof waSetOS === 'function') waSetOS(os);
      if (typeof igSetOS === 'function') igSetOS(os);
      if (typeof fbSetOS === 'function') fbSetOS(os);
      if (typeof tlSetOS === 'function') tlSetOS(os);
      if (typeof aaSetOS === 'function') aaSetOS(os);
      if (typeof scSetOS === 'function') scSetOS(os);
      if (typeof imSetOS === 'function') imSetOS(os);
      if (typeof kuSetOS === 'function') kuSetOS(os);

      APPS.forEach(k => {
        const sh = $(k + '-shell');
        if (sh) sh.className = 'phone-shell' + (os === 'android' ? ' android-shell' : '');
      });
      if (window._builders && window._builders[window._currentApp]) window._builders[window._currentApp]();
    }

    /* ── DRAG & DROP REORDERING ── */
    let _dragSrcEl = null; let _dragSrcIdx = -1; let _dragApp = '';
    function handleDragStart(e, app, idx) {
      _dragSrcEl = e.target; _dragSrcIdx = idx; _dragApp = app;
      e.dataTransfer.effectAllowed = 'move';
      e.target.style.opacity = '0.4';
    }
    function handleDragOver(e) { if (e.preventDefault) e.preventDefault(); return false; }
    function handleDrop(e, app, toIdx) {
      if (e.stopPropagation) e.stopPropagation();
      if (_dragApp !== app || _dragSrcIdx === toIdx) return;

      const msgs = getAppMsgs(app);
      if (msgs) {
        const item = msgs.splice(_dragSrcIdx, 1)[0];
        msgs.splice(toIdx, 0, item);
        if (window._builders[app]) window._builders[app]();
      }
      return false;
    }
    function handleDragEnd(e) { e.target.style.opacity = '1'; }
    function getAppMsgs(app) {
      // Accessing local arrays through window objects we'll expose
      return window[`_${app}Msgs`];
    }

    function doDL(withMockup) {
      const fns = { wa: waDL, ig: igDL, im: imDL, fb: fbDL, tl: tlDL, aa: aaDL, ku: kuDL };
      if (fns[window._currentApp]) fns[window._currentApp](withMockup);
    }

    /* ── SHARED PHONE EXPORT — always outputs 1080×1920 ── */
    async function exportPhone(screenId, shellId, name, withMockup, isIOS) {
      const btn = $('dl-' + (withMockup ? 'mockup' : 'chat'));
      const orig = btn.textContent; btn.disabled = true; btn.textContent = '⏳ Rendering...';
      showToast('⏳ Capturing...');
      await new Promise(r => setTimeout(r, 200));
      try {
        const sc = $(screenId);
        const W = 393, H = 852, SC = 3;
        const EOUT_W = 1080, EOUT_H = 1920;
        const cv = await html2canvas(sc, {
          scale: SC, useCORS: true, allowTaint: true, width: W, height: H, scrollX: 0, scrollY: 0, logging: false,
          onclone(doc) {
            const s = doc.getElementById(screenId);
            if (s) {
              s.style.width = '393px'; s.style.height = '852px';
              s.style.overflow = 'hidden'; s.style.position = 'relative';
              const origSc = document.getElementById(screenId);
              s.style.background = origSc ? origSc.style.background || '#fff' : '#fff';
            }
            doc.querySelectorAll('.rhover,.react-hover-btn,.no-export').forEach(el => el.style.display = 'none');
            doc.querySelectorAll('.export-only').forEach(el => { el.style.display = 'block'; el.style.width = '100%'; el.style.boxSizing = 'border-box'; });
            doc.querySelectorAll('.hw-android').forEach(el => el.style.display = 'none');
          }
        });

        if (!withMockup) {
          // Chat only: scale to fit within 1080×1920, transparent background
          const fc2 = document.createElement('canvas'); fc2.width = EOUT_W; fc2.height = EOUT_H;
          const ctx2 = fc2.getContext('2d');
          const chatW = W * SC, chatH = H * SC;
          const fitScale2 = Math.min(EOUT_W / chatW, EOUT_H / chatH);
          const drawnW = chatW * fitScale2, drawnH = chatH * fitScale2;
          const xOff = (EOUT_W - drawnW) / 2, yOff = (EOUT_H - drawnH) / 2;
          // No fillRect — canvas stays transparent
          ctx2.drawImage(cv, xOff, yOff, drawnW, drawnH);
          fc2.toBlob(b => { dlBlob(b, `${name}_chat_1080x1920.png`); showToast('✅ Downloaded (1080×1920)!'); btn.disabled = false; btn.textContent = orig; }, 'image/png');
          return;
        }

        // Build phone frame canvas
        const BX = 14, BY = 16, OW = W + BX * 2, OH = H + BY * 2, SR = isIOS ? 50 : 32, OR = isIOS ? 54 : 38;
        const mc = document.createElement('canvas'); mc.width = OW * SC; mc.height = OH * SC;
        const mctx = mc.getContext('2d'); mctx.scale(SC, SC);
        mctx.save(); mctx.shadowColor = 'rgba(0,0,0,0.5)'; mctx.shadowBlur = 32; mctx.shadowOffsetY = 12; mctx.fillStyle = '#111'; rrC(mctx, 1, 1, OW - 2, OH - 2, OR); mctx.fill(); mctx.restore();
        mctx.fillStyle = '#1a1a1a'; rrC(mctx, 0, 0, OW, OH, OR); mctx.fill();
        mctx.strokeStyle = 'rgba(255,255,255,0.06)'; mctx.lineWidth = 1; rrC(mctx, .5, .5, OW - 1, OH - 1, OR); mctx.stroke();
        mctx.save(); rrC(mctx, BX, BY, W, H, SR); mctx.clip(); mctx.drawImage(cv, 0, 0, W * SC, H * SC, BX, BY, W, H); mctx.restore();
        mctx.strokeStyle = 'rgba(0,0,0,0.25)'; mctx.lineWidth = 1; rrC(mctx, BX, BY, W, H, SR); mctx.stroke();
        mctx.fillStyle = '#2c2c2c';
        if (isIOS) { rrC(mctx, OW - 2, OH * .27, 3, 68, 1.5); mctx.fill(); rrC(mctx, -1, OH * .185, 3, 32, 1.5); mctx.fill(); rrC(mctx, -1, OH * .265, 3, 58, 1.5); mctx.fill(); rrC(mctx, -1, OH * .36, 3, 58, 1.5); mctx.fill(); }
        else { rrC(mctx, OW - 2, OH * .28, 3, 80, 1.5); mctx.fill(); rrC(mctx, -1, OH * .25, 3, 110, 1.5); mctx.fill(); }

        // Compose onto 1080×1920 transparent canvas (no background = transparent PNG)
        const fc = document.createElement('canvas'); fc.width = EOUT_W; fc.height = EOUT_H;
        const ctx = fc.getContext('2d');
        // Canvas is transparent by default — no fillRect needed
        const phoneW = OW * SC, phoneH = OH * SC;
        const fitScale = Math.min(EOUT_W / phoneW, EOUT_H / phoneH);
        const fW = phoneW * fitScale, fH = phoneH * fitScale;
        const fX = (EOUT_W - fW) / 2, fY = (EOUT_H - fH) / 2;
        ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 16;
        ctx.drawImage(mc, fX, fY, fW, fH);
        ctx.shadowColor = 'transparent';
        fc.toBlob(b => { dlBlob(b, `${name}_mockup_1080x1920.png`); showToast('✅ Mockup (1080×1920)!'); btn.disabled = false; btn.textContent = orig; }, 'image/png');
      } catch (e) { console.error(e); showToast('❌ ' + e.message); btn.disabled = false; btn.textContent = orig; }
    }

    /* ══════════════════════════════════════════
       WHATSAPP BLOCK
    ══════════════════════════════════════════ */

    {

      let waMsgs = [{ id: 1, t: 'sent', txt: 'Mam, mujhe meri shaadi ko lekar doubt hai 🤔' }, { id: 2, t: 'recv', txt: 'Aapke kundli ke yog ko samajhna aur uske hisaab se steps lena bohot zaroori hai ✨' }, { id: 3, t: 'recv', txt: 'Main aapko detail me guide karungi, tension mat lijiye ✅' }];
      window._waMsgs = waMsgs;
      let waNid = 4, waOS = 'ios', waAvSrc = null, waTick = 'blue', waQm = 'sent', waUiQm = 'sent'; window.waDraft = '';
      function waUiToggle() { waUiQm = waUiQm === 'sent' ? 'recv' : 'sent'; waRender(); setTimeout(() => { const inp = document.querySelector('#wa-screen input[type="text"]'); if (inp) inp.focus(); }, 40); setTimeout(() => { const inp = document.querySelector('#wa-screen input[type="text"]'); if (inp) inp.focus(); }, 40); }
      function waUiSend(txt) { if (!txt.trim()) return; waMsgs.push({ id: waNid++, t: waUiQm, txt: txt.trim() }); window.waDraft = ''; waBuild(); setTimeout(() => { const inp = document.querySelector('#wa-screen input[type="text"]'); if (inp) inp.focus(); }, 40); }
      function waUiUp(file) { if (!file) return; waMsgs.push({ id: waNid++, t: waUiQm, type: 'image', imgSrc: URL.createObjectURL(file) }); waBuild(); }

      function getWaActionBtn(hasText, isIOS = false) {
        if (!hasText) {
          if (isIOS) return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8e8e93" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>`;
          return `<svg width="22" height="26" viewBox="0 0 22 26" fill="white"><rect x="6" y="1" width="10" height="14" rx="5" fill="white"/><path d="M2 13c0 5 4 9 9 9s9-4 9-9" stroke="white" stroke-width="1.8" stroke-linecap="round" fill="none"/><line x1="11" y1="22" x2="11" y2="25.5" stroke="white" stroke-width="1.8" stroke-linecap="round"/></svg>`;
        } else {
          if (isIOS) return `<div style="background:#007aff;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-left:0;"><svg width="16" height="16" viewBox="0 0 24 24" fill="white" style="transform:translateY(-1px) rotate(0deg);"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg></div>`;
          return `<svg width="24" height="24" viewBox="0 0 24 24" fill="white" style="margin-left:3px;"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>`;
        }
      }
      function waLoadImg(id, inp, opts = {}) {
        const f = inp.files[0]; if (!f) return;
        if (opts.isDirect) { waMsgs.push({ id: waNid++, t: waUiQm, type: 'image', imgSrc: URL.createObjectURL(f) }); }
        else { waMsgs = waMsgs.map(m => m.id === id ? { ...m, imgSrc: URL.createObjectURL(f) } : m); }
        waBuild();
      }
      function waP(s) { const m = (s || '').match(/^(\d{1,2}):(\d{2})$/); return m ? +m[1] * 60 + +m[2] : null; }
      function waF(t) { const h = Math.floor(t / 60) % 24, m = String(t % 60).padStart(2, '0'), h12 = h % 12 || 12, ap = h < 12 ? 'AM' : 'PM'; return `${h12}:${m} ${ap}`; }
      function waTimes() { const b = waP($('wa-time')?.value) ?? 735; return waMsgs.map((_, i) => waF(b + i)); }
      function waLoadAv(inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { waAvSrc = res; $('wa-av-img').src = waAvSrc; $('wa-av-img').classList.add('show'); $('wa-av-ltr').style.display = 'none'; waBuild(); inp.value = ''; }); }
      function waAv(sz, bg = '#25a244') { if (waAvSrc) return `<img src="${waAvSrc}" style="width:${sz}px;height:${sz}px;border-radius:50%;object-fit:cover;flex-shrink:0;">`; const n = ($('wa-name')?.value || '?')[0]?.toUpperCase() || '?'; return `<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;color:#fff;font-size:${Math.round(sz * .44)}px;font-weight:600;flex-shrink:0;">${n}</div>`; }
      function waSetTick(c) { waTick = c; $('wa-tick-blue').classList.toggle('on', c === 'blue'); $('wa-tick-grey').classList.toggle('on', c === 'grey'); waBuild(); }
      function waAddMsg(t) { waMsgs.push({ id: waNid++, t, txt: 'Type message here...' }); waBuild(); setTimeout(() => $('wa-msg-list').scrollTop = 99999, 30); }
      function waDelMsg(id) { waMsgs = waMsgs.filter(m => m.id !== id); waBuild(); }
      function waSetMT(id, t) { waMsgs = waMsgs.map(m => m.id === id ? { ...m, t } : m); waBuild(); }
      function waUpTxt(id, v) { waMsgs = waMsgs.map(m => m.id === id ? { ...m, txt: v } : m); waRender(); }
      function waMv(i, d) { const j = i + d; if (j < 0 || j >= waMsgs.length) return;[waMsgs[i], waMsgs[j]] = [waMsgs[j], waMsgs[i]]; waBuild(); }
      function waToggleQ() { waQm = waQm === 'sent' ? 'recv' : 'sent'; $('wa-qmode-btn').textContent = waQm === 'sent' ? 'Me' : 'Them'; }
      function waQuickSend() { const inp = $('wa-qinp'), txt = inp.value.trim(); if (!txt) return; waMsgs.push({ id: waNid++, t: waQm, txt }); inp.value = ''; waBuild(); }
      function waDL(w) { exportPhone('wa-screen', 'wa-shell', 'whatsapp_' + waOS, w, waOS === 'ios'); }
      function waBuildList() {
        const times = waTimes(), list = $('wa-msg-list'); list.innerHTML = '';
        waMsgs.forEach((m, i) => {
          const d = document.createElement('div'); d.className = 'mi';
          d.draggable = true;
          d.ondragstart = (e) => handleDragStart(e, 'wa', i);
          d.ondragover = handleDragOver;
          d.ondragend = handleDragEnd;
          d.ondrop = (e) => handleDrop(e, 'wa', i);
          const extra = m.type === 'image' ? `<div class="img-zone" style="margin-top:4px;"><span>📷 Image</span><img class="ipv" src="${m.imgSrc || ''}" style="${m.imgSrc ? 'display:block;width:100%;object-fit:cover;margin:6px 0;border-radius:4px;' : 'display:none;'}"><input type="file" accept="image/*" onchange="waLoadImg(${m.id},this)"></div>` : `<textarea id="wa-ta-${m.id}" class="ta" oninput="waUpTxt(${m.id},this.value)">${m.txt || ''}</textarea>`;
          d.innerHTML = `<div class="mih"><div class="tgl"><button id="wa-bs-${m.id}" class="tb ${m.t === 'sent' ? 'ms' : ''}" onclick="waSetMT(${m.id},\'sent\')">Me</button><button id="wa-br-${m.id}" class="tb ${m.t === 'recv' ? 'mr' : ''}" onclick="waSetMT(${m.id},\'recv\')">Them</button></div><div class="mia"><button id="wa-bup-${m.id}" class="ab mact-up">↑</button><button id="wa-bdn-${m.id}" class="ab mact-dn">↓</button><button id="wa-bdel-${m.id}" class="ab mact-del">✕</button></div></div>${extra}<div style="font-size:10px;color:#444;margin-top:3px;">⏱ ${times[i]}</div>`;
          d.querySelector('.mact-up').onclick = () => waMv(i, -1); d.querySelector('.mact-dn').onclick = () => waMv(i, 1); d.querySelector('.mact-del').onclick = () => waDelMsg(m.id);
          list.appendChild(d);
        });
      }
      function waRender() {
        const sc = $('wa-screen'); if (!sc) return;
        const name = $('wa-name')?.value || 'Teresa Lai', sub = $('wa-sub')?.value || 'online', date = $('wa-sbdate')?.value || 'TODAY', sbT = $('wa-sbtime')?.value || '9:41', isIOS = waOS === 'ios';
        const isDark = _globalTheme === 'dark';
        const sbBg = isDark ? '#000' : '#fff', sbTx = isDark ? '#fff' : '#000', sbIcons = isDark ? SB_ICONS_WHITE : SB_ICONS_DARK;
        const hdrBg = isDark ? '#1f2c34' : '#fff', hdrTx = isDark ? '#e9edef' : '#000', hdrSub = isDark ? '#8696a0' : '#667781', hdrIco = isDark ? '#8696a0' : '#00a884';
        const chatBgUrl = isDark ? 'background-color:#0b141a;' : 'background-color:#efeae2;background-image:url("https://w0.peakpx.com/wallpaper/580/630/wallpaper-whatsapp-background.jpg");background-size:contain;';
        const dateBg = isDark ? '#182229' : '#fff', dateTx = isDark ? '#8696a0' : '#54656f', inBg = isDark ? '#0b141a' : '#f0f2f5', inTopBord = isDark ? '#1f2c34' : 'transparent', inFill = isDark ? '#2a3942' : '#fff', inBord = isDark ? 'transparent' : '#fff', inTx = isDark ? '#8696a0' : '#c0bbb4';
        const iosInBg = isDark ? '#0b141a' : '#f0f2f5', iosInFill = isDark ? '#2a3942' : '#fff', iosInBord = isDark ? 'transparent' : '#e9edef', iosInTopBord = isDark ? '#1f2c34' : '#d1d7db';
        const andHdrBg = isDark ? '#1f2c34' : '#008069';

        let bubbles = '';
        const times = waTimes();
        waMsgs.forEach((m, i) => {
          const isSent = m.t === 'sent', txt = (m.txt || '').replace(/\n/g, '<br>'), ds = m.dateLabel || '';
          if (ds) bubbles += `<div style="text-align:center;margin:10px 0;"><span style="background:${dateBg};color:${dateTx};font-size:12px;padding:4px 14px;border-radius:8px;">${ds}</span></div>`;
          if (isSent) {
            const tick = waTick === 'blue' ? '<svg width="16" height="11" viewBox="0 0 16 11" fill="#53bdeb"><path d="M15 1.2l-8.5 8.5-4.5-4.5.7-.7 3.8 3.8 7.8-7.8.7.7zm-2.1-.7l-7.8 7.8-1.5-1.5-.7.7 2.2 2.2 8.5-8.5-.7-.7z"/></svg>' : '<svg width="16" height="11" viewBox="0 0 16 11" fill="#8696a0"><path d="M15 1.2l-8.5 8.5-4.5-4.5.7-.7 3.8 3.8 7.8-7.8.7.7zm-2.1-.7l-7.8 7.8-1.5-1.5-.7.7 2.2 2.2 8.5-8.5-.7-.7z"/></svg>';
            bubbles += `<div style="align-self:flex-end;max-width:85%;margin-bottom:2px;display:flex;flex-direction:column;align-items:flex-end;"><div style="background:${isDark ? '#005c4b' : '#d9fdd3'};border-radius:8px 8px 0 8px;padding:6px 10px 8px;box-shadow:0 1px 0.5px rgba(0,0,0,0.13);position:relative;min-width:80px;"><div style="font-size:14.2px;line-height:1.4;color:${isDark ? '#e9edef' : '#111b21'};word-break:break-word;padding-right:65px;">${txt}</div><div style="font-size:11px;color:${isDark ? 'rgba(255,255,255,0.4)' : '#667781'};display:flex;align-items:center;gap:3px;position:absolute;bottom:4px;right:8px;">${times[i]} ${tick}</div></div></div>`;

          } else {
            bubbles += `<div style="align-self:flex-start;max-width:85%;margin-bottom:2px;display:flex;flex-direction:column;align-items:flex-start;"><div style="background:${isDark ? '#202c33' : '#fff'};border-radius:8px 8px 8px 0;padding:6px 10px 8px 10px;box-shadow:0 1px 0.5px rgba(0,0,0,0.13);position:relative;min-width:80px;"><div style="font-size:14.2px;line-height:1.4;color:${isDark ? '#e9edef' : '#111b21'};word-break:break-word;padding-right:45px;">${txt}</div><div style="font-size:11px;color:${isDark ? 'rgba(255,255,255,0.4)' : '#667781'};position:absolute;bottom:4px;right:8px;">${times[i]}</div></div></div>`;

          }
        });
        const appInH = 66;
        const kbHeight = window._showKeyboard ? (SAFE_BOT - appInH) : 0;
        const kbHtml = window._showKeyboard ? (isIOS ? iOS_KB(isDark) : Android_KB(isDark)) : '';

        const VIDEO_ICO = (color) => `<svg width="24" height="18" viewBox="0 0 26 20" fill="none"><rect x="1" y="3" width="17" height="14" rx="3" fill="${color}"/><path d="M18 8l7-4v12l-7-4V8z" fill="${color}"/></svg>`;
        const PHONE_ICO = (color) => `<svg width="20" height="20" viewBox="0 0 22 22" fill="${color}"><path d="M4.3 1.5a.8.8 0 0 0-1.2-.1L2 2.5C1.4 3.1 1.2 3.9 1.4 4.6a20 20 0 0 0 4.8 7.7 20 20 0 0 0 7.7 4.8c.7.2 1.5 0 2.1-.6l1.1-1.1a.8.8 0 0 0-.1-1.2L14.4 12a.8.8 0 0 0-.7-.1l-2.5.6a2 2 0 0 1-1.9-.5L6.7 9.4a2 2 0 0 1-.5-1.9l.6-2.5A.8.8 0 0 0 6.7 4L4.3 1.5z"/></svg>`;
        const DOTS_ICO = (color) => `<svg width="5" height="19" viewBox="0 0 5 19" fill="${color}"><circle cx="2.5" cy="2.5" r="2.2"/><circle cx="2.5" cy="9.5" r="2.2"/><circle cx="2.5" cy="16.5" r="2.2"/></svg>`;

        if (isIOS) {
          const av = waAv(40);
          const iosInStyle = `background:${iosInBg};padding:8px 12px 36px;display:flex;align-items:center;min-height:66px;gap:10px;border-top:1px solid ${iosInTopBord};width:100%;box-sizing:border-box;`;
          const iosInExport = `<div style="${iosInStyle}"><svg width="30" height="30" viewBox="0 0 30 30"><circle cx="15" cy="15" r="13.5" stroke="${hdrIco}" stroke-width="1.6" fill="none"/><path d="M15 9v12M9 15h12" stroke="${hdrIco}" stroke-width="2" stroke-linecap="round"/></svg><div style="flex:1;background:${iosInFill};border:1px solid ${iosInBord};border-radius:22px;padding:10px 14px;font-size:15px;color:${inTx};">Message</div></div>`;
          const iosInNoExport = `<div style="${iosInStyle}"><label style="cursor:pointer;display:flex;"><input type="file" style="display:none" onchange="waUiUp(this.files[0])"><svg width="30" height="30" viewBox="0 0 30 30"><circle cx="15" cy="15" r="13.5" stroke="${hdrIco}" stroke-width="1.6" fill="none"/><path d="M15 9v12M9 15h12" stroke="${hdrIco}" stroke-width="2" stroke-linecap="round"/></svg></label><div style="flex:1;background:${iosInFill};border:1px solid ${iosInBord};border-radius:22px;padding:0 14px;min-height:40px;display:flex;align-items:center;position:relative;"><textarea id="wa-in-fld" placeholder="Message" oninput="window.waDraft=this.value" onkeydown="if(event.key==='Enter' && !event.shiftKey) { event.preventDefault(); waUiSend(this.value); }" style="width:100%;height:22px;background:transparent;border:none;outline:none;font-size:15px;color:${hdrTx};resize:none;font-family:inherit;line-height:22px;padding:0;margin:0;">${String(window.waDraft || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')}</textarea><div onclick="waUiToggle()" style="background:${waUiQm === 'sent' ? '#25d366' : '#8e8e93'};color:#fff;font-size:9px;font-weight:700;padding:2px 6px;border-radius:10px;cursor:pointer;margin-left:4px;white-space:nowrap;user-select:none;">${waUiQm === 'sent' ? 'ME' : 'THEM'}</div></div></div>`;
          sc.innerHTML = `${DI()}<div style="height:54px;background:${isDark ? hdrBg : sbBg};display:flex;align-items:flex-end;justify-content:space-between;padding:0 24px 9px;position:relative;z-index:5;"><span style="font-size:15.5px;font-weight:600;color:${sbTx};">${sbT}</span><div style="display:flex;align-items:center;gap:6px;">${sbIcons}</div></div><div style="background:${hdrBg};display:flex;align-items:center;padding:6px 14px 10px;gap:10px;height:52px;box-sizing:border-box;"><svg width="11" height="19" viewBox="0 0 11 19" fill="none"><path d="M9.5 1.5L1.5 9.5L9.5 17.5" stroke="${hdrIco}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>${av}<div style="flex:1;min-width:0;"><div style="font-size:16px;font-weight:600;color:${hdrTx};">${name}</div><div style="font-size:12.5px;color:${hdrSub};">${sub}</div></div><div style="display:flex;gap:20px;align-items:center;">${VIDEO_ICO(hdrIco)}${PHONE_ICO(hdrIco)}</div></div><div id="wa-cs" style="position:absolute;top:106px;left:0;right:0;bottom:${appInH + kbHeight}px;overflow-x:hidden;overflow-y:auto;${chatBgUrl}"><div style="padding:24px 12px 10px;display:flex;flex-direction:column;gap:2px;width:100%;box-sizing:border-box;"><div style="text-align:center;margin:4px 0 10px;"><span style="background:${dateBg};color:${dateTx};font-size:12px;padding:4px 14px;border-radius:8px;">${date}</span></div>${bubbles}</div></div><div style="position:absolute;bottom:0;left:0;right:0;width:100%;z-index:110;"><div style="transform:translateY(-${kbHeight}px)"><div class="export-only">${iosInExport}</div><div class="no-export">${iosInNoExport}</div></div><div style="position:absolute;bottom:0;left:0;right:0;">${kbHtml}${HOME_IND()}</div></div>`;

        } else {
          const av = waAv(40, '#2a7a4f');
          const hasDraft = (window.waDraft || '').trim().length > 0;
          const andInStyle = `background:${inBg};padding:8px 10px 24px;display:flex;align-items:center;min-height:66px;gap:8px;border-top:1px solid ${inTopBord};width:100%;box-sizing:border-box;`;
          const andInExport = `<div style="${andInStyle}"><div style="flex:1;background:${inFill};border-radius:26px;border:1px solid ${inBord};display:flex;align-items:center;padding:0 12px 0 14px;min-height:48px;"><span style="flex:1;font-size:15px;color:${inTx};">${window.waDraft || 'Message'}</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8696a0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left:10px;"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></div><div style="width:50px;height:50px;background:#00a884;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${getWaActionBtn(hasDraft)}</div></div>`;
          const andInNoExport = `<div style="${andInStyle}"><div style="flex:1;background:${inFill};border-radius:26px;border:1px solid ${inBord};display:flex;align-items:center;padding:0 12px 0 14px;min-height:48px;"><textarea id="wa-in-fld" placeholder="Message" oninput="window.waDraft=this.value" onkeydown="if(event.key==='Enter' && !event.shiftKey) { event.preventDefault(); waUiSend(this.value); }" style="width:100%;height:22px;background:transparent;border:none;outline:none;font-size:15px;color:${hdrTx};resize:none;font-family:inherit;line-height:22px;padding:0;margin:0;">${String(window.waDraft || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')}</textarea><div onclick="waUiToggle()" style="background:${waUiQm === 'sent' ? '#00a884' : '#8e8e93'};color:#fff;font-size:9px;font-weight:700;padding:2px 6px;border-radius:10px;cursor:pointer;white-space:nowrap;margin-right:8px;user-select:none;">${waUiQm === 'sent' ? 'ME' : 'THEM'}</div><label style="cursor:pointer;display:flex;margin-left:4px;"><input type="file" style="display:none" onchange="waUiUp(this.files[0])"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8696a0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></label></div><div onclick="${hasDraft ? 'waUiSend(window.waDraft)' : 'void(0)'}" style="width:50px;height:50px;background:#00a884;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-left:4px;cursor:pointer;">${getWaActionBtn(hasDraft)}</div></div>`;
          sc.innerHTML = `${ANDROID_CAM()}<div style="height:36px;background:${andHdrBg};display:flex;align-items:flex-end;justify-content:space-between;padding:0 16px 7px;"><span style="font-size:14px;font-weight:600;color:#fff;">${sbT}</span><div style="display:flex;align-items:center;gap:5px;"><span style="font-size:9px;color:rgba(255,255,255,.7);font-weight:600;">5G</span>${SB_ICONS_WHITE}</div></div><div style="background:${andHdrBg};display:flex;align-items:center;padding:8px 12px 10px;gap:10px;height:52px;box-sizing:border-box;"><svg width="11" height="19" viewBox="0 0 11 19" fill="none"><path d="M9.5 1.5L1.5 9.5L9.5 17.5" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>${av}<div style="flex:1;min-width:0;"><div style="font-size:16px;font-weight:500;color:#e9edef;">${name}</div><div style="font-size:12px;color:${isDark ? '#8696a0' : 'rgba(255,255,255,0.7)'};">${sub}</div></div><div style="display:flex;gap:22px;align-items:center;">${VIDEO_ICO('#fff')}${PHONE_ICO('#fff')}${DOTS_ICO('#fff')}</div></div><div id="wa-cs" style="position:absolute;top:88px;left:0;right:0;bottom:${appInH + kbHeight}px;overflow-x:hidden;overflow-y:auto;${chatBgUrl}"><div style="padding:24px 12px 10px;display:flex;flex-direction:column;gap:2px;"><div style="text-align:center;margin:4px 0 10px;"><span style="background:${dateBg};color:${dateTx};font-size:12px;padding:4px 14px;border-radius:8px;">${date}</span></div>${bubbles}</div></div><div style="position:absolute;bottom:0;left:0;right:0;width:100%;z-index:110;"><div style="transform:translateY(-${kbHeight}px)"><div class="export-only">${andInExport}</div><div class="no-export">${andInNoExport}</div></div><div style="position:absolute;bottom:0;left:0;right:0;">${kbHtml}${ANDROID_HOME()}</div></div>`;
        }
        setTimeout(() => { const cs = sc.querySelector('#wa-cs'); if (cs) cs.scrollTop = cs.scrollHeight; }, 30);
      }
      window.waBuild = function () { saveFocus(); waBuildList(); waRender(); restoreFocus(); };
      window.waSetOS = function (os) { waOS = os; waBuild(); };
      window.waUiSend = waUiSend; window.waUiToggle = waUiToggle; window.waUiUp = waUiUp;
      window.waAddMsg = waAddMsg; window.waToggleQ = waToggleQ; window.waQuickSend = waQuickSend;
      window.waSetTick = waSetTick; window.waSetMT = waSetMT; window.waUpTxt = waUpTxt; window.waLoadAv = waLoadAv; window.waDL = waDL;
      _builders['wa'] = window.waBuild;
    }

    /* ══════════════════════════════════════════
       INSTAGRAM BLOCK
    ══════════════════════════════════════════ */
    {
      let igMsgs = [{ id: 1, t: 'recv', txt: 'Best birthday spa retreat ever! My face is glowing', dateLabel: 'YESTERDAY 4:16 PM', reactions: [] }, { id: 2, t: 'sent', txt: 'Thanks again! You are the best!', dateLabel: '', reactions: ['❤️'] }, { id: 3, t: 'recv', txt: 'Anytime. Let me know if you want to link up again! 😊', dateLabel: '1:41 PM', reactions: [] }];
      window._igMsgs = igMsgs;
      let igNid = 4, igOS = 'ios', igAvSrc = null, igColor = '#a855f7', igQm = 'sent'; window.igDraft = '';
      const IG_R = ['❤️', '😂', '😮', '😢', '😡', '👍'];
      function igLoadAv(inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { igAvSrc = res; $('ig-av-img').src = igAvSrc; $('ig-av-img').classList.add('show'); $('ig-av-ltr').style.display = 'none'; igBuild(); inp.value = ''; }); }
      function igAv(sz) { if (igAvSrc) return `<img src="${igAvSrc}" style="width:${sz}px;height:${sz}px;border-radius:50%;object-fit:cover;">`; const n = ($('ig-name')?.value || '?')[0]?.toUpperCase() || '?'; return `<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:linear-gradient(135deg,#f09433,#dc2743,#bc1888);display:flex;align-items:center;justify-content:center;color:#fff;font-size:${Math.round(sz * .44)}px;font-weight:700;">${n}</div>`; }
      function igSS() { return igColor === 'ig-grad' ? 'background:linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045);' : `background:${igColor};`; }
      function igSetColor(c, el) { igColor = c; document.querySelectorAll('.sw').forEach(s => s.classList.remove('sel')); if (el) el.classList.add('sel'); igBuild(); }
      function igToggleReact(id, e) { igMsgs = igMsgs.map(m => { if (m.id !== id) return m; const r = m.reactions || []; return { ...m, reactions: r.includes(e) ? r.filter(x => x !== e) : [...r, e] }; }); igBuild(); }
      function igAddMsg(t) { igMsgs.push({ id: igNid++, t, txt: 'Type message...', dateLabel: '', reactions: [] }); igBuild(); setTimeout(() => $('ig-msg-list').scrollTop = 99999, 30); }
      function igDelMsg(id) { igMsgs = igMsgs.filter(m => m.id !== id); igBuild(); }
      function igSetMT(id, t) { igMsgs = igMsgs.map(m => m.id === id ? { ...m, t } : m); igBuild(); }
      function igUpTxt(id, v) { igMsgs = igMsgs.map(m => m.id === id ? { ...m, txt: v } : m); igRender(); }
      function igUpDate(id, v) { igMsgs = igMsgs.map(m => m.id === id ? { ...m, dateLabel: v } : m); igRender(); }
      function igMv(i, d) { const j = i + d; if (j < 0 || j >= igMsgs.length) return;[igMsgs[i], igMsgs[j]] = [igMsgs[j], igMsgs[i]]; igBuild(); }
      function igToggleQ() { igQm = igQm === 'sent' ? 'recv' : 'sent'; $('ig-qmode-btn').textContent = igQm === 'sent' ? 'Me' : 'Them'; igRender(); }
      function igUiToggle() { igQm = igQm === 'sent' ? 'recv' : 'sent'; igRender(); setTimeout(() => { const inp = document.querySelector('#ig-screen input[type="text"]'); if (inp) inp.focus(); }, 40); setTimeout(() => { const inp = document.querySelector('#ig-screen input[type="text"]'); if (inp) inp.focus(); }, 40); }
      function igUiSend(txt) { if (!txt.trim()) return; igMsgs.push({ id: igNid++, t: igQm, txt: txt.trim(), dateLabel: '', reactions: [] }); window.igDraft = ''; igBuild(); setTimeout(() => { const inp = document.querySelector('#ig-screen input[type="text"]'); if (inp) inp.focus(); }, 40); }
      function igQuickSend() { const inp = $('ig-qinp'), txt = inp.value.trim(); if (!txt) return; igUiSend(txt); inp.value = ''; }
      function igDL(w) { exportPhone('ig-screen', 'ig-shell', 'instagram_' + igOS, w, igOS === 'ios'); }
      function igBuildList() {
        const list = $('ig-msg-list'); list.innerHTML = '';
        igMsgs.forEach((m, i) => {
          const d = document.createElement('div'); d.className = 'mi';
          d.draggable = true;
          d.ondragstart = (e) => handleDragStart(e, 'ig', i);
          d.ondragover = handleDragOver;
          d.ondragend = handleDragEnd;
          d.ondrop = (e) => handleDrop(e, 'ig', i);
          const rc = IG_R.map(e => `<span class="rchip ${(m.reactions || []).includes(e) ? 'sel' : ''}" onclick="igToggleReact(${m.id},'${e}')">${e}</span>`).join('');
          d.innerHTML = `<div class="mih"><div class="tgl"><button id="ig-bs-${m.id}" class="tb ${m.t === 'sent' ? 'ms' : ''}" onclick="igSetMT(${m.id},\'sent\')">Me</button><button id="ig-br-${m.id}" class="tb ${m.t === 'recv' ? 'mr' : ''}" onclick="igSetMT(${m.id},\'recv\')">Them</button></div><div class="mia"><button id="wa-bup-${m.id}" class="ab mact-up">↑</button><button id="wa-bdn-${m.id}" class="ab mact-dn">↓</button><button id="wa-bdel-${m.id}" class="ab mact-del">✕</button></div></div><textarea id="wa-ta-${m.id}" class="ta" oninput="igUpTxt(${m.id},this.value)">${m.txt}</textarea><input class="inp" style="font-size:10px;padding:3px 7px;margin-top:3px;" value="${m.dateLabel || ''}" oninput="igUpDate(${m.id},this.value)" placeholder="Date label"><div style="display:flex;gap:3px;flex-wrap:wrap;margin-top:3px;"><span style="font-size:10px;color:#555;">React:</span>${rc}</div>`;
          d.querySelector('.mact-up').onclick = () => igMv(i, -1); d.querySelector('.mact-dn').onclick = () => igMv(i, 1); d.querySelector('.mact-del').onclick = () => igDelMsg(m.id);
          list.appendChild(d);
        });
      }
      function igRender() {
        const sc = $('ig-screen'); if (!sc) return;
        const sbT = $('ig-sbtime')?.value || '9:41', name = $('ig-name')?.value || 'Teresa Lai', user = $('ig-user')?.value || 'teresalai_', isIOS = igOS === 'ios';
        const tOff = isIOS ? 116 : 108, bOff = isIOS ? 72 : 64;

        const isDark = _globalTheme === 'dark';
        const bg = isDark ? '#000' : '#fff', tx = isDark ? '#fff' : '#000', subTx = isDark ? '#a8a8a8' : '#8e8e93';
        const bdr = isDark ? '#262626' : '#dbdbdb', rBg = isDark ? '#262626' : '#efefef';
        const rcBg = isDark ? '#262626' : '#fff', rcBdr = isDark ? '#363636' : '#e0e0e0';
        const sbIco = isDark ? SB_ICONS_WHITE : SB_ICONS_DARK;
        const inBdr = isDark ? 'transparent' : '#dbdbdb', inBg = isDark ? '#262626' : 'transparent', inTx = isDark ? '#e0e0e0' : '#c0bbb4';
        const dateTx = isDark ? '#a8a8a8' : '#8e8e93';

        let bHtml = '';
        igMsgs.forEach((m, i) => {
          const isSent = m.t === 'sent', txt = esc(m.txt), ds = (m.dateLabel || '').trim();
          const hasR = (m.reactions || []).length > 0, rStr = (m.reactions || []).join('');
          const ns = igMsgs[i + 1] && igMsgs[i + 1].t === m.t, isLast = !ns;
          const prevHR = igMsgs[i - 1] && (igMsgs[i - 1].reactions || []).length > 0;
          const pt = prevHR ? '16px' : '0', mb = hasR ? '22px' : isLast ? '8px' : '3px';
          if (ds) bHtml += `<div style="text-align:center;margin:10px 0;"><span style="font-size:12px;color:${dateTx};">${ds}</span></div>`;
          const sR = isLast ? '22px 22px 4px 22px' : '22px', rR = isLast ? '4px 22px 22px 22px' : '22px';
          const rHTML = hasR ? `<div onclick="igToggleReact(${m.id},'${(m.reactions || [])[0]}')" style="position:absolute;bottom:-14px;${isSent ? 'right:14px' : 'left:42px'};background:${rcBg};border:1px solid ${rcBdr};border-radius:12px;padding:2px 7px;font-size:13px;color:${tx};cursor:pointer;z-index:5;">${rStr}</div>` : '';
          const hp = `<div class="react-hover-btn ${isSent ? 'for-sent' : 'for-recv'}">${IG_R.map(e => `<span onclick="igToggleReact(${m.id},'${e}')">${e}</span>`).join('')}</div>`;
          if (isSent) bHtml += `<div class="msg-wrap" style="display:flex;flex-direction:column;align-items:flex-end;margin-bottom:${mb};padding:${pt} 14px 0 60px;position:relative;"><div style="position:relative;"><div style="${igSS()}color:#fff;border-radius:${sR};padding:10px 14px;font-size:15px;line-height:1.45;word-break:break-word;">${txt}</div>${rHTML}</div>${hp}</div>`;
          else bHtml += `<div class="msg-wrap" style="display:flex;align-items:flex-end;gap:7px;margin-bottom:${mb};padding:${pt} 60px 0 14px;position:relative;"><div style="width:28px;flex-shrink:0;">${isLast ? igAv(28) : ''}</div><div style="position:relative;"><div style="background:${rBg};color:${tx};border-radius:${rR};padding:10px 14px;font-size:15px;line-height:1.45;word-break:break-word;">${txt}</div>${rHTML}</div>${hp}</div>`;
        });
        const appInH = isIOS ? 72 : 64;
        const kbHeight = window._showKeyboard ? (SAFE_BOT - appInH) : 0;
        const kbHtml = window._showKeyboard ? (isIOS ? iOS_KB(isDark) : Android_KB(isDark)) : '';

        const hdr = `<div style="background:${bg};display:flex;align-items:center;padding:6px 14px 10px;gap:10px;border-bottom:1px solid ${bdr};height:52px;box-sizing:border-box;"><svg width="11" height="20" viewBox="0 0 11 20" fill="none" style="flex-shrink:0;"><path d="M9.5 1L1 10l8.5 9" stroke="${tx}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><div style="position:relative;flex-shrink:0;"><div style="width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#f09433,#dc2743,#bc1888);padding:1.5px;display:flex;align-items:center;justify-content:center;"><div style="width:37px;height:37px;border-radius:50%;background:${bg};padding:1.5px;display:flex;align-items:center;justify-content:center;">${igAv(34)}</div></div></div><div style="flex:1;min-width:0;"><div style="font-size:15px;font-weight:700;color:${tx};">${name}</div><div style="font-size:12px;color:${subTx};">${user}</div></div><div style="display:flex;gap:18px;"><svg width="22" height="22" viewBox="0 0 22 22" fill="${tx}"><path d="M4.3 1.5a.8.8 0 0 0-1.2-.1L2 2.5C1.4 3.1 1.2 3.9 1.4 4.6a20 20 0 0 0 4.8 7.7 20 20 0 0 0 7.7 4.8c.7.2 1.5 0 2.1-.6l1.1-1.1a.8.8 0 0 0-.1-1.2L14.4 12a.8.8 0 0 0-.7-.1l-2.5.6a2 2 0 0 1-1.9-.5L6.7 9.4a2 2 0 0 1-.5-1.9l.6-2.5A.8.8 0 0 0 6.7 4L4.3 1.5z"/></svg><svg width="26" height="20" viewBox="0 0 26 20" fill="none"><rect x="1" y="3" width="17" height="14" rx="3" fill="${tx}"/><path d="M18 8l7-4v12l-7-4V8z" fill="${tx}"/></svg></div></div>`;
        const igInStyle = `background:${bg};border-top:1px solid ${bdr};padding:8px 14px ${isIOS ? '28px' : '12px'};display:flex;align-items:center;min-height:64px;gap:10px;width:100%;box-sizing:border-box;`;
        const igInExport = `<div style="${igInStyle}"><div style="width:36px;height:36px;border-radius:50%;background:#0095f6;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><svg width="18" height="15" viewBox="0 0 18 15" fill="none"><rect x="1" y="2.5" width="16" height="12" rx="2" fill="white"/><circle cx="9" cy="8.5" r="3" fill="#0095f6"/></svg></div><div style="flex:1;border:1px solid ${inBdr};background:${inBg};border-radius:22px;padding:9px 16px;font-size:15px;color:${inTx};">Message...</div></div>`;
        const igInNoExport = `<div style="${igInStyle}"><div style="width:36px;height:36px;border-radius:50%;background:#0095f6;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><svg width="18" height="15" viewBox="0 0 18 15" fill="none"><rect x="1" y="2.5" width="16" height="12" rx="2" fill="white"/><circle cx="9" cy="8.5" r="3" fill="#0095f6"/></svg></div><div style="flex:1;border:1px solid ${inBdr};background:${inBg};border-radius:22px;padding:0 16px;min-height:36px;display:flex;align-items:center;position:relative;"><textarea id="ig-in-fld" placeholder="Message..." oninput="window.igDraft=this.value" onkeydown="if(event.key==='Enter' && !event.shiftKey) { event.preventDefault(); igUiSend(this.value); }" style="width:100%;height:22px;background:transparent;border:none;outline:none;font-size:15px;color:${tx};resize:none;font-family:inherit;line-height:22px;padding:0;margin:0;">${String(window.igDraft || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')}</textarea><div onclick="igUiToggle()" style="background:${igQm === 'sent' ? '#a855f7' : '#8e8e93'};color:#fff;font-size:9px;font-weight:700;padding:2px 6px;border-radius:10px;cursor:pointer;margin-left:4px;white-space:nowrap;user-select:none;">${igQm === 'sent' ? 'ME' : 'THEM'}</div></div></div>`;
        const ibar = `<div style="position:absolute;bottom:0;left:0;right:0;width:100%;z-index:110;"><div style="transform:translateY(-${kbHeight}px)"><div class="export-only">${igInExport}</div><div class="no-export">${igInNoExport}</div></div><div style="position:absolute;bottom:0;left:0;right:0;">${kbHtml}${isIOS ? HOME_IND() : ANDROID_HOME()}</div></div>`;
        const di = isIOS ? DI() : ANDROID_CAM(), sb = isIOS ? `<div style="height:${isIOS ? 54 : 36}px;background:${bg};display:flex;align-items:flex-end;justify-content:space-between;padding:0 24px 9px;position:relative;z-index:6;"><span style="font-size:15.5px;font-weight:600;color:${tx};">${sbT}</span><div style="display:flex;align-items:center;gap:6px;">${sbIco}</div></div>` : `<div style="height:${isIOS ? 54 : 36}px;background:${bg};display:flex;align-items:flex-end;justify-content:space-between;padding:0 18px 7px;position:relative;z-index:6;"><span style="font-size:14px;font-weight:600;color:${tx};">${sbT}</span><div style="display:flex;align-items:center;gap:6px;"><span style="font-size:10px;font-weight:700;color:${tx};">5G</span>${sbIco}</div></div>`;
        sc.innerHTML = `${di}${sb}${hdr}<div id="ig-cs" style="position:absolute;top:${(isIOS ? 54 : 36) + 52}px;left:0;right:0;bottom:${appInH + kbHeight}px;overflow-x:hidden;overflow-y:auto;background:${bg};"><div style="padding:24px 0 16px;display:flex;flex-direction:column;width:100%;box-sizing:border-box;">${bHtml}</div></div>${ibar}`;

        setTimeout(() => { const cs = sc.querySelector('#ig-cs'); if (cs) cs.scrollTop = cs.scrollHeight; }, 30);
      }
      window.igBuild = function () { saveFocus(); igBuildList(); igRender(); restoreFocus(); };
      window.igSetOS = function (os) { igOS = os; igBuild(); };
      window.igAddMsg = igAddMsg; window.igDelMsg = igDelMsg; window.igSetMT = igSetMT; window.igUpTxt = igUpTxt; window.igUpDate = igUpDate;
      window.igToggleReact = igToggleReact; window.igSetColor = igSetColor; window.igToggleQ = igToggleQ; window.igQuickSend = igQuickSend; window.igUiSend = igUiSend; window.igUiToggle = igUiToggle; window.igLoadAv = igLoadAv; window.igDL = igDL;
      _builders['ig'] = window.igBuild;
    }

    /* ══════════════════════════════════════════
       iMESSAGE BLOCK
    ══════════════════════════════════════════ */
    {
      let imMsgs = [{ id: 1, t: 'sent', type: 'text', txt: 'Hey! Are you free tomorrow evening?' }, { id: 2, t: 'recv', type: 'text', txt: 'Hey! Yes I should be. What do you have in mind?' }, { id: 3, t: 'sent', type: 'text', txt: 'Thinking we could grab dinner and then catch a movie if you\'re up for it 🎬' }];
      window._imMsgs = imMsgs;
      let imNid = 4, imOS = 'ios', imAvSrc = null, imQm = 'sent', imChatType = 'single'; window.imDraft = '';
      function imUiToggle() { imQm = imQm === 'sent' ? 'recv' : 'sent'; imRender(); setTimeout(() => { const inp = document.querySelector('#im-screen input[type="text"]'); if (inp) inp.focus(); }, 40); setTimeout(() => { const inp = document.querySelector('#im-screen input[type="text"]'); if (inp) inp.focus(); }, 40); }
      function imUiSend(txt) { if (!txt.trim()) return; imMsgs.push({ id: imNid++, t: imQm, type: 'text', txt: txt.trim() }); window.imDraft = ''; imBuild(); setTimeout(() => { const inp = document.querySelector('#im-screen input[type="text"]'); if (inp) inp.focus(); }, 40); }
      function imLoadAv(key, inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { imAvSrc = res; $('im-av-img').src = imAvSrc; $('im-av-img').classList.add('show'); $('im-av-ltr').style.display = 'none'; imBuild(); inp.value = ''; }); }
      function imAv(sz) { if (imAvSrc) return `<img src="${imAvSrc}" style="width:${sz}px;height:${sz}px;border-radius:50%;object-fit:cover;flex-shrink:0;">`; const n = ($('im-name')?.value || 'T')[0]?.toUpperCase() || 'T'; return `<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:linear-gradient(135deg,#636366,#3a3a3c);display:flex;align-items:center;justify-content:center;color:#fff;font-size:${Math.round(sz * .44)}px;font-weight:600;flex-shrink:0;">${n}</div>`; }
      function imSetChatType(t) { imChatType = t; $('im-ct-single').classList.toggle('on', t === 'single'); $('im-ct-group').classList.toggle('on', t === 'group'); $('im-single-sec').style.display = t === 'single' ? 'block' : 'none'; $('im-group-sec').style.display = t === 'group' ? 'block' : 'none'; imBuild(); }
      function imAddMsg(t, type) { imMsgs.push({ id: imNid++, t, type, txt: 'Type message...', imgSrc: null }); imBuild(); setTimeout(() => $('im-msg-list').scrollTop = 99999, 30); }
      function imDelMsg(id) { imMsgs = imMsgs.filter(m => m.id !== id); imBuild(); }
      function imSetMT(id, t) { imMsgs = imMsgs.map(m => m.id === id ? { ...m, t } : m); imBuild(); }
      function imUpTxt(id, v) { imMsgs = imMsgs.map(m => m.id === id ? { ...m, txt: v } : m); imRender(); }
      function imMv(i, d) { const j = i + d; if (j < 0 || j >= imMsgs.length) return;[imMsgs[i], imMsgs[j]] = [imMsgs[j], imMsgs[i]]; imBuild(); }
      function imLoadImg(id, inp, opts = {}) {
        const f = inp.files[0]; if (!f) return;
        if (opts.isDirect) { imMsgs.push({ id: imNid++, t: imQm, type: 'image', imgSrc: URL.createObjectURL(f) }); }
        else { imMsgs = imMsgs.map(m => m.id === id ? { ...m, imgSrc: URL.createObjectURL(f) } : m); }
        imBuild();
      }
      function imToggleQ() { imQm = imQm === 'sent' ? 'recv' : 'sent'; $('im-qmode-btn').textContent = imQm === 'sent' ? 'Me' : 'Them'; imRender(); }
      function imQuickSend() { const inp = $('im-qinp'), txt = inp.value.trim(); if (!txt) return; imUiSend(txt); inp.value = ''; }
      function imDL(w) { exportPhone('im-screen', 'im-shell', 'imessage', w, true); }
      function imBuildList() {
        const list = $('im-msg-list'); list.innerHTML = '';
        imMsgs.forEach((m, i) => {
          const d = document.createElement('div'); d.className = 'mi';
          d.draggable = true;
          d.ondragstart = (e) => handleDragStart(e, 'im', i);
          d.ondragover = handleDragOver;
          d.ondragend = handleDragEnd;
          d.ondrop = (e) => handleDrop(e, 'im', i);
          const extra = m.type === 'image' ? `<div class="img-zone" style="margin-top:4px;"><span>📷 Image</span><img class="ipv" src="${m.imgSrc || ''}" style="${m.imgSrc ? 'display:block;' : ''}"><input type="file" accept="image/*" onchange="imLoadImg(${m.id},this)"></div>` :
            `<textarea id="wa-ta-${m.id}" class="ta" oninput="imUpTxt(${m.id},this.value)">${m.txt}</textarea>`;
          d.innerHTML = `<div class="mih"><div class="tgl"><button id="im-bs-${m.id}" class="tb ${m.t === 'sent' ? 'ms' : ''}" onclick="imSetMT(${m.id},\'sent\')">Me</button><button id="im-br-${m.id}" class="tb ${m.t === 'recv' ? 'mr' : ''}" onclick="imSetMT(${m.id},\'recv\')">Them</button></div><div class="mia"><button id="wa-bup-${m.id}" class="ab mact-up">↑</button><button id="wa-bdn-${m.id}" class="ab mact-dn">↓</button><button id="wa-bdel-${m.id}" class="ab mact-del">✕</button></div></div>${extra}`;
          d.querySelector('.mact-up').onclick = () => imMv(i, -1); d.querySelector('.mact-dn').onclick = () => imMv(i, 1); d.querySelector('.mact-del').onclick = () => imDelMsg(m.id);
          list.appendChild(d);
        });
      }
      function imAv(sz) {
        const src = $('im-av-img')?.src;
        if (src && src.startsWith('data:')) return `<img src="${src}" style="width:${sz}px;height:${sz}px;border-radius:50%;object-fit:cover;">`;
        return `<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:#8e8e93;color:#fff;display:flex;align-items:center;justify-content:center;font-size:${sz * 0.4}px;font-weight:600;">👤</div>`;
      }
      function imRender() {
        const sc = $('im-screen'); if (!sc) return;
        const name = $('im-name')?.value || 'Tobias', grpName = $('im-group')?.value || 'Canyon Club', sbT = $('im-sbtime')?.value || '9:41';
        const delivery = $('im-delivery')?.value || 'Delivered', silenced = $('im-silenced')?.value || '', isGroup = imChatType === 'group';
        const isIOS = imOS === 'ios';
        const headerName = isGroup ? grpName : name;

        const isDark = _globalTheme === 'dark';
        const bg = isDark ? '#000' : '#fff', tx = isDark ? '#fff' : '#000';
        const topBg = isDark ? '#1c1c1e' : '#f2f2f7', bdr = isDark ? '#38383a' : '#c6c6c8';
        const sbIco = isDark ? SB_ICONS_WHITE : SB_ICONS_DARK;
        const rBg = isDark ? '#262628' : '#e9e9eb', silTx = isDark ? '#98989d' : '#636366';
        const inFill = isDark ? '#1c1c1e' : '#fff', inBdr = isDark ? '#38383a' : '#c6c6c8';

        let bubbles = '';
        imMsgs.forEach((m, i) => {
          const isSent = m.t === 'sent', isLast = !imMsgs[i + 1] || imMsgs[i + 1].t !== m.t;
          const showAvatar = !isSent && isLast;
          if (m.type === 'image' && m.imgSrc) {
            if (isSent) bubbles += `<div style="display:flex;flex-direction:column;align-items:flex-end;margin-bottom:${isLast ? '6px' : '2px'};padding-right:14px;"><img src="${m.imgSrc}" style="max-width:220px;border-radius:18px 18px 4px 18px;display:block;"></div>`;
            else bubbles += `<div style="display:flex;align-items:flex-end;gap:6px;margin-bottom:${isLast ? '6px' : '2px'};padding-left:14px;"><div style="width:28px;flex-shrink:0;">${showAvatar ? imAv(28) : ''}</div><img src="${m.imgSrc}" style="max-width:220px;border-radius:18px 18px 18px 4px;display:block;"></div>`;
            return;
          }
          const txt = esc(m.txt);
          if (isSent) bubbles += `<div style="display:flex;flex-direction:column;align-items:flex-end;margin-bottom:${isLast ? '6px' : '2px'};padding-right:14px;"><div style="background:#007aff;color:#fff;border-radius:${isLast ? '18px 18px 4px 18px' : '18px'};padding:10px 14px;max-width:75%;font-size:16px;line-height:1.4;word-break:break-word;">${txt}</div></div>`;
          else bubbles += `<div style="display:flex;align-items:flex-end;gap:6px;margin-bottom:${isLast ? '6px' : '2px'};padding-left:14px;"><div style="width:28px;flex-shrink:0;">${showAvatar ? imAv(28) : ''}</div><div style="background:${rBg};color:${tx};border-radius:${isLast ? '18px 18px 18px 4px' : '18px'};padding:10px 14px;max-width:75%;font-size:16px;line-height:1.4;word-break:break-word;">${txt}</div></div>`;
        });
        const delivNote = delivery ? `<div style="text-align:right;padding:2px 14px 8px;font-size:12px;color:#8e8e93;">${delivery}</div>` : '';
        const silNote = silenced ? `<div style="flex-shrink:0;text-align:center;margin:8px 20px;background:${rBg};border-radius:12px;padding:10px 14px;"><span style="font-size:13px;color:${silTx};">🔕 ${silenced}</span></div>` : '';
        const hdr = `<div style="flex-shrink:0;background:${topBg};border-bottom:0.5px solid ${bdr};display:flex;flex-direction:column;align-items:center;padding:8px 14px 10px;"><div style="display:flex;align-items:center;width:100%;justify-content:space-between;"><svg width="11" height="20" viewBox="0 0 11 20" fill="none"><path d="M9.5 1L1 10l8.5 9" stroke="#007aff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><div style="display:flex;flex-direction:column;align-items:center;gap:4px;flex:1;">${isGroup ? `<div style="position:relative;width:54px;height:42px;margin-bottom:2px;"><div style="position:absolute;top:0;left:0;z-index:1;border:2px solid ${bg};border-radius:50%;">${imAv(32)}</div><div style="position:absolute;bottom:0;right:0;z-index:2;border:2px solid ${bg};border-radius:50%;">${imAv(32)}</div></div>` : `<div style="width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#8e8e93,#636366);padding:2px;display:flex;align-items:center;justify-content:center;margin-bottom:2px;"><div style="width:40px;height:40px;border-radius:50%;background:${bg};padding:1px;display:flex;align-items:center;justify-content:center;">${imAv(36)}</div></div>`}<div style="font-size:12px;font-weight:600;color:${tx};">${headerName} <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style="display:inline;vertical-align:middle;margin-left:2px;"><path d="M1 5l3 3 5-6" stroke="${tx}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div><svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="10" stroke="#007aff" stroke-width="1.5"/><path d="M12 7v10M7 12h10" stroke="#007aff" stroke-width="1.5" stroke-linecap="round"/></svg></div></div>`;
        const appInH = 80;
        const kbHeight = window._showKeyboard ? (SAFE_BOT - appInH) : 0;
        const kbHtml = window._showKeyboard ? (isIOS ? iOS_KB(isDark) : Android_KB(isDark)) : '';

        const imInStyle = `background:${topBg};border-top:0.5px solid ${bdr};padding:8px 14px ${isIOS ? '34px' : '16px'};display:flex;align-items:center;min-height:80px;gap:8px;width:100%;box-sizing:border-box;`;
        const imInExport = `<div style="${imInStyle}"><svg width="30" height="30" viewBox="0 0 30 30" fill="none"><circle cx="15" cy="15" r="13.5" stroke="#007aff" stroke-width="1.6"/><path d="M15 9v12M9 15h12" stroke="#007aff" stroke-width="2" stroke-linecap="round"/></svg><div style="flex:1;background:${inFill};border:1px solid ${inBdr};border-radius:20px;padding:8px 16px;font-size:16px;color:#c0bbb4;">iMessage</div><svg width="30" height="30" viewBox="0 0 30 30" fill="none"><circle cx="15" cy="15" r="13.5" fill="#007aff"/><path d="M15 9v12M9 15h12" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg></div>`;
        const imInNoExport = `<div style="${imInStyle}"><label style="cursor:pointer;display:flex;"><input type="file" style="display:none" onchange="imLoadImg(null,this,{isDirect:true})"><svg width="30" height="30" viewBox="0 0 30 30" fill="none"><circle cx="15" cy="15" r="13.5" stroke="#007aff" stroke-width="1.6"/><path d="M15 9v12M9 15h12" stroke="#007aff" stroke-width="2" stroke-linecap="round"/></svg></label><div style="flex:1;background:${inFill};border:1px solid ${inBdr};border-radius:20px;padding:0 16px;min-height:36px;display:flex;align-items:center;position:relative;"><textarea id="im-in-fld" placeholder="iMessage" oninput="window.imDraft=this.value" onkeydown="if(event.key==='Enter' && !event.shiftKey) { event.preventDefault(); imUiSend(this.value); }" style="width:100%;height:22px;background:transparent;border:none;outline:none;font-size:16px;color:${tx};resize:none;font-family:inherit;line-height:22px;padding:0;margin:0;">${String(window.imDraft || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')}</textarea><div onclick="imUiToggle()" style="background:${imQm === 'sent' ? '#007aff' : '#8e8e93'};color:#fff;font-size:9px;font-weight:700;padding:2px 6px;border-radius:10px;cursor:pointer;margin-left:4px;white-space:nowrap;user-select:none;">${imQm === 'sent' ? 'ME' : 'THEM'}</div></div><svg width="30" height="30" viewBox="0 0 30 30" fill="none" onclick="imUiSend(this.previousElementSibling.querySelector('textarea').value)" style="cursor:pointer;"><circle cx="15" cy="15" r="13.5" fill="#007aff"/><path d="M15 9v12M9 15h12" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg></div>`;
        const inputH = `<div style="position:absolute;bottom:0;left:0;right:0;width:100%;z-index:110;"><div style="transform:translateY(-${kbHeight}px)"><div class="export-only">${imInExport}</div><div class="no-export">${imInNoExport}</div></div><div style="position:absolute;bottom:0;left:0;right:0;">${kbHtml}${HOME_IND()}</div></div>`;
        sc.style.background = topBg; sc.style.fontFamily = '-apple-system,BlinkMacSystemFont,sans-serif';
        sc.style.display = 'flex'; sc.style.flexDirection = 'column';
        const di = isIOS ? DI() : ANDROID_CAM(), sb = isIOS ? `<div style="height:54px;background:${topBg};display:flex;align-items:flex-end;justify-content:space-between;padding:0 24px 9px;position:relative;z-index:5;"><span style="font-size:15.5px;font-weight:600;color:${tx};">${sbT}</span><div style="display:flex;align-items:center;gap:6px;">${sbIco}</div></div>` : `<div style="height:36px;background:${topBg};display:flex;align-items:flex-end;justify-content:space-between;padding:0 20px 7px;position:relative;z-index:5;"><span style="font-size:14px;font-weight:600;color:${tx};">${sbT}</span><div style="display:flex;align-items:center;gap:6px;"><span style="font-size:10px;font-weight:700;color:${tx};">5G</span>${sbIco}</div></div>`;
        sc.innerHTML = `${di}${sb}${hdr}${silNote}<div id="im-cs" style="position:absolute;top:${(isIOS ? 54 : 36) + 84}px;left:0;right:0;bottom:${appInH + kbHeight}px;overflow-x:hidden;overflow-y:auto;background:${bg};"><div style="padding:24px 0 12px;display:flex;flex-direction:column;width:100%;box-sizing:border-box;">${bubbles}${delivNote}</div></div>${inputH}`;

        setTimeout(() => { const cs = sc.querySelector('#im-cs'); if (cs) cs.scrollTop = cs.scrollHeight; }, 30);
      }
      window.imBuild = function () { saveFocus(); imBuildList(); imRender(); restoreFocus(); };
      window.imSetOS = function (os) { imOS = os; imBuild(); };
      window.imSetChatType = imSetChatType; window.imAddMsg = imAddMsg; window.imDelMsg = imDelMsg; window.imSetMT = imSetMT; window.imUpTxt = imUpTxt;
      window.imLoadAv = imLoadAv; window.imLoadImg = imLoadImg; window.imToggleQ = imToggleQ; window.imQuickSend = imQuickSend; window.imUiSend = imUiSend; window.imUiToggle = imUiToggle; window.imDL = imDL;
      _builders['im'] = window.imBuild;
    }



    /* ══════════════════════════════════════════
       SNAPCHAT BLOCK (1-on-1, Dark Mode, Fixed Input)
    ══════════════════════════════════════════ */
    {
      let snapMsgs = [
        { id: 1, u: 'RECV', t: 'Heyyy! Is anyone here yet?', color: '#24D181' },
        { id: 2, u: 'SENT', t: 'Yep! Just found us a spot!', color: '#00AEFF' }
      ];
      window._scMsgs = snapMsgs;
      let snapNid = 3, snapAvSrc = null, snapQm = 'sent'; window.snapDraft = '';

      const SN_CAM = (isDark) => `<div style="width:34px;height:34px;background:${isDark ? '#1a1a1a' : '#e9edef'};border-radius:50%;display:flex;align-items:center;justify-content:center;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${isDark ? '#fff' : '#2d2d2d'}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></div>`;
      const SN_ROCKET = (isDark) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="${isDark ? '#999' : '#2d2d2d'}"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.71-2.12.71-2.12s-1.28 0-2.12-.71-.59-1.17-.59-1.17zm17.5-14c-4.5 0-9.5 3-10.5 8-.23 1.15.17 2.15.82 2.82l.68.68c.67.65 1.67 1.05 2.82.82 5-1 8-6 8-10.5z"/></svg>`;
      const SN_CARDS = (isDark) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${isDark ? '#999' : '#2d2d2d'}" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><path d="M7 7h10M7 12h10M7 17h10"/></svg>`;
      const SN_EMOJI = (isDark) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${isDark ? '#999' : '#2d2d2d'}" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>`;
      const SN_MIC = (isDark) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${isDark ? '#999' : '#2d2d2d'}" stroke-width="2.2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>`;

      function snapLoadAv(inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { snapAvSrc = res; $('snap-av-img').src = snapAvSrc; $('snap-av-img').style.display = 'block'; $('snap-av-ltr').style.display = 'none'; snapBuild(); inp.value = ''; }); }
      function snapAv(sz) { if (snapAvSrc) return `<img src="${snapAvSrc}" style="width:${sz}px;height:${sz}px;border-radius:50%;object-fit:cover;flex-shrink:0;">`; return `<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:#e9edef;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><svg width="${sz * .6}" height="${sz * .6}" viewBox="0 0 24 24" fill="#2d2d2d"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></div>`; }
      window.snapAv = snapAv;
      function snapToggleQ() { snapQm = snapQm === 'sent' ? 'recv' : 'sent'; $('sc-qmode-btn').textContent = snapQm === 'sent' ? 'Me' : 'Them'; }
      function snapQuickSend() { const inp = $('sc-qinp'), txt = inp.value.trim(); if (!txt) return; snapAddMsg(snapQm, txt); inp.value = ''; }
      function snapAddMsg(uKey, customTxt = null) {
        const u = uKey === 'sent' ? 'ME' : 'RECV';
        const c = uKey === 'sent' ? '#00AEFF' : '#24D181';
        snapMsgs.push({ id: snapNid++, u, t: customTxt || 'Type message...', color: c });
        snapBuild();
        setTimeout(() => $('sc-msg-list').scrollTop = 9999, 30);
      }
      function snapDelMsg(id) { snapMsgs = snapMsgs.filter(m => m.id !== id); snapBuild(); }
      function snapUpTxt(id, v) { snapMsgs = snapMsgs.map(m => m.id === id ? { ...m, t: v } : m); snapRender(); }
      function snapMv(i, d) { const j = i + d; if (j < 0 || j >= snapMsgs.length) return;[snapMsgs[i], snapMsgs[j]] = [snapMsgs[j], snapMsgs[i]]; snapBuild(); }

      function snapBuildList() {
        const list = $('sc-msg-list'); if (!list) return; list.innerHTML = '';
        snapMsgs.forEach((m, i) => {
          const d = document.createElement('div'); d.className = 'mi';
          d.draggable = true;
          d.ondragstart = (e) => handleDragStart(e, 'sc', i);
          d.ondragover = handleDragOver;
          d.ondragend = handleDragEnd;
          d.ondrop = (e) => handleDrop(e, 'sc', i);
          d.innerHTML = `<div class="mih">
            <div style="font-size:10px;font-weight:700;color:${m.color}">${m.u === 'RECV' ? ($('snap-name')?.value || 'Them').toUpperCase() : 'ME'}</div>
            <div class="mia"><button class="ab mact-up">↑</button><button class="ab mact-dn">↓</button><button class="ab mact-del">✕</button></div>
          </div>
          <textarea class="ta" oninput="snapUpTxt(${m.id},this.value)">${esc(m.t)}</textarea>`;
          d.querySelector('.mact-up').onclick = () => snapMv(i, -1);
          d.querySelector('.mact-dn').onclick = () => snapMv(i, 1);
          d.querySelector('.mact-del').onclick = () => snapDelMsg(m.id);
          list.appendChild(d);
        });
      }

      function snapRender() {
        const sc = $('sc-screen'), name = $('snap-name')?.value || 'Tobias', sbT = $('snap-sbtime')?.value || '11:27';
        if (!sc) return;
        const isDark = _globalTheme === 'dark', isIOS = _globalOS === 'ios';
        const bg = isDark ? '#000' : '#fff', tx = isDark ? '#eee' : '#000';
        const sbBg = isDark ? '#000' : '#fff', sbIcons = isDark ? SB_ICONS_WHITE : SB_ICONS_DARK;
        const inFill = isDark ? '#1a1a1a' : '#f2f2f2', inTx = isDark ? '#666' : '#8e8e93';
        const av = snapAv(38);

        let bubbles = '';
        snapMsgs.forEach((m, i) => {
          let uName = m.u === 'RECV' ? name.toUpperCase() : 'ME';
          let uColor = m.u === 'RECV' ? '#00AEEF' : '#FF0044';
          let uHtml = (i === 0 || snapMsgs[i - 1].u !== m.u) ? `<div style="font-size:10px;font-weight:800;color:${uColor};margin-top:14px;margin-bottom:2px;letter-spacing:1px;font-family:'Roboto',sans-serif;text-transform:uppercase;">${uName}</div>` : '';
          bubbles += `<div style="display:flex;gap:14px;margin-bottom:2px;">
            <div style="width:2.5px;background:${uColor};border-radius:10px;margin:3px 0;"></div>
            <div style="flex:1;">${uHtml}<div style="font-size:16px;color:${tx};line-height:1.3;font-family:'Roboto',sans-serif;">${esc(m.t)}</div></div>
          </div>`;
        });

        const isTypingDraft = (window.snapDraft || '').trim().length > 0;
        const endIcon = isTypingDraft
          ? `<div onclick="snapUiSend(window.snapDraft)" style="width:34px;height:34px;background:#00AEFF;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;margin-left:4px;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polyline points="22 2 15 22 11 13 2 9 22 2"/></svg></div>`
          : SN_MIC(isDark);

        const snapInExport = `<div style="background:${bg};padding:8px 12px ${isIOS ? '28px' : '16px'};border-top:1px solid ${isDark ? '#111' : '#f2f2f2'};display:flex;align-items:center;gap:10px;">
          <div style="width:34px;height:34px;background:${isDark ? '#1a1a1a' : '#e9edef'};border-radius:50%;display:flex;align-items:center;justify-content:center;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${isDark ? '#fff' : '#2d2d2d'}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></div>
          <div style="flex:1;background:${inFill};border-radius:24px;padding:12px 16px;font-size:15px;color:${inTx};font-family:Roboto,sans-serif;">Send a Chat</div>
          <div style="display:flex;gap:12px;align-items:center;">${SN_MIC(isDark)}${SN_EMOJI(isDark)}</div>
        </div>`;

        const snapInNoExport = `<div style="background:${bg};padding:8px 12px ${isIOS ? '28px' : '12px'};border-top:1px solid ${isDark ? '#111' : '#f2f2f2'};display:flex;align-items:center;gap:10px;">
          <div style="cursor:pointer;">${SN_CAM(isDark)}</div>
          <div style="flex:1;background:${inFill};border-radius:24px;padding:0 16px;min-height:42px;display:flex;align-items:center;position:relative;">
            <textarea id="sc-in-fld" placeholder="Send a Chat" rows="1" oninput="window.snapDraft=this.value; const iconDiv = this.parentElement.querySelector('.sc-end-icon'); if(iconDiv) iconDiv.innerHTML = this.value.trim().length > 0 ? \`<div onclick='snapUiSend(window.snapDraft)' style='width:34px;height:34px;background:#00AEFF;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;margin-left:4px;'><svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><line x1='22' y1='2' x2='11' y2='13'/><polyline points='22 2 15 22 11 13 2 9 22 2'/></svg></div>\` : \`${SN_MIC(isDark).replace(/"/g, "'")}\`;" onkeydown="if(event.key==='Enter' && !event.shiftKey) { event.preventDefault(); snapUiSend(this.value); }" style="width:100%;background:transparent;border:none;outline:none;font-size:15px;color:${tx};font-family:Roboto,sans-serif;resize:none;padding:10px 0;box-sizing:border-box;">${window.snapDraft || ''}</textarea>
            <div style="display:flex;gap:10px;align-items:center;">
              <div class="sc-end-icon">${isTypingDraft ? `<div onclick="snapUiSend(window.snapDraft)" style="width:34px;height:34px;background:#00AEFF;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;margin-left:4px;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polyline points="22 2 15 22 11 13 2 9 22 2"/></svg></div>` : SN_MIC(isDark)}</div>
              <div onclick="snapUiToggle()" style="background:${snapQm === 'sent' ? '#FF0044' : '#00AEEF'};color:#fff;font-size:8px;font-weight:800;padding:2px 5px;border-radius:10px;cursor:pointer;white-space:nowrap;user-select:none;text-transform:uppercase;">${snapQm === 'sent' ? 'ME' : 'THEM'}</div>
            </div>
          </div>
          <div style="display:flex;gap:12px;align-items:center;">
            <div style="cursor:pointer;">${SN_EMOJI(isDark)}</div>
            <div style="cursor:pointer;">${SN_CARDS(isDark)}</div>
            <div style="cursor:pointer;">${SN_ROCKET(isDark)}</div>
          </div>
        </div>`;

        const appInH = isIOS ? 72 : 62;
        const kbHeight = window._showKeyboard ? (SAFE_BOT - appInH) : 0;
        const kbHtml = window._showKeyboard ? (isIOS ? iOS_KB(isDark) : Android_KB(isDark)) : '';

        saveFocus();
        sc.innerHTML = `<div style="height:${isIOS ? 54 : 36}px;background:${sbBg};display:flex;align-items:flex-end;justify-content:space-between;padding:0 ${isIOS ? '24px' : '16px'} 9px;position:relative;z-index:5;">
          <span style="font-size:14.5px;font-weight:600;color:${tx};font-family:Roboto,sans-serif;">${sbT}</span>
          <div style="display:flex;align-items:center;gap:5px;">${isIOS ? '' : '<span style="font-size:10px;font-weight:700;margin-right:2px;">5G</span>'}${sbIcons}</div>
        </div>
        ${isIOS ? DI() : ANDROID_CAM()}
        <div style="height:52px;background:${bg};display:flex;align-items:center;padding:0 12px;gap:12px;border-bottom:1px solid ${isDark ? '#111' : '#f2f2f2'};box-sizing:border-box;">
          ${av}
          <div style="flex:1;"><div style="font-size:20px;font-weight:800;color:${tx};font-family:Roboto,sans-serif;">${esc(name)}</div></div>
          <div style="display:flex;gap:20px;align-items:center;">
            <div style="background:${isDark ? '#1a1a1a' : '#f2f2f2'};width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;"><svg width="18" height="18" viewBox="0 0 24 24" fill="${isDark ? '#999' : '#2d2d2d'}"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></div>
            <div style="background:${isDark ? '#1a1a1a' : '#f2f2f2'};width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;"><svg width="18" height="15" viewBox="0 0 22 18" fill="none" stroke="${isDark ? '#999' : '#2d2d2d'}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg></div>
            <svg width="12" height="20" viewBox="0 0 11 19" fill="none" style="transform:rotate(180deg);cursor:pointer;"><path d="M9.5 1.5L1.5 9.5L9.5 17.5" stroke="${isDark ? '#999' : '#2d2d2d'}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
        </div>
        <div id="sc-cs" style="position:absolute;top:${(isIOS ? 54 : 36) + 52}px;left:0;right:0;bottom:${appInH + kbHeight}px;background:${bg};overflow-y:auto;padding:12px;">
           <div style="display:flex;flex-direction:column;gap:0;width:100%;box-sizing:border-box;">${bubbles}</div>
         </div>

        <div style="position:absolute;bottom:0;left:0;right:0;width:100%;z-index:110;">
          <div style="transform:translateY(-${kbHeight}px)">
            <div class="export-only">${snapInExport}</div>
            <div class="no-export">${snapInNoExport}</div>
          </div>
          <div style="position:absolute;bottom:0;left:0;right:0;">${kbHtml}${isIOS ? HOME_IND() : ANDROID_HOME()}</div>
        </div>`;
        restoreFocus();
        setTimeout(() => { const cs = sc.querySelector('#sc-cs'); if (cs) cs.scrollTop = cs.scrollHeight; }, 30);
      }

      window.snapBuild = function () { saveFocus(); snapBuildList(); snapRender(); restoreFocus(); };
      window.scSetOS = function (os) { snapBuild(); }; // APPS key is sc
      _builders['sc'] = window.snapBuild;
      window.snapAddMsg = (u) => snapAddMsg(u); window.snapToggleQ = snapToggleQ; window.snapQuickSend = snapQuickSend; window.snapLoadAv = snapLoadAv;
      window.snapUpTxt = snapUpTxt;
      window.snapUiToggle = () => { snapQm = snapQm === 'sent' ? 'recv' : 'sent'; snapRender(); }
      window.snapUiSend = (txt) => { if (!txt.trim()) return; snapAddMsg(snapQm, txt); window.snapDraft = ''; snapBuild(); }
    }


    /* ══════════════════════════════════════════
       MESSENGER BLOCK
    ══════════════════════════════════════════ */
    {
      let fbMsgs = [{ id: 1, t: 'recv', type: 'text', txt: 'Hey! How are you doing? It\'s been a while 😊' }, { id: 2, t: 'sent', type: 'text', txt: 'I\'m doing great, thanks! Just been really busy with work lately.' }, { id: 3, t: 'recv', type: 'text', txt: 'Know that feeling! We should catch up soon though' }];
      window._fbMsgs = fbMsgs;
      let fbNid = 4, fbOS = 'ios', fbAvSrc = null, fbMyAvSrc = null, fbQm = 'sent'; window.fbDraft = '';
      function fbUiToggle() { fbQm = fbQm === 'sent' ? 'recv' : 'sent'; fbRender(); setTimeout(() => { const inp = document.querySelector('#fb-screen input[type="text"]'); if (inp) inp.focus(); }, 40); setTimeout(() => { const inp = document.querySelector('#fb-screen input[type="text"]'); if (inp) inp.focus(); }, 40); }
      function fbUiSend(txt) { if (!txt.trim()) return; fbMsgs.push({ id: fbNid++, t: fbQm, type: 'text', txt: txt.trim(), imgSrc: null }); window.fbDraft = ''; fbBuild(); setTimeout(() => { const inp = document.querySelector('#fb-screen input[type="text"]'); if (inp) inp.focus(); }, 40); }
      function fbLoadAv(inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { fbAvSrc = res; $('fb-av-img').src = fbAvSrc; $('fb-av-img').classList.add('show'); $('fb-av-ltr').style.display = 'none'; fbBuild(); inp.value = ''; }); }
      function fbLoadMyAv(inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { fbMyAvSrc = res; $('fb-my-av').src = fbMyAvSrc; $('fb-my-av').classList.add('show'); fbBuild(); inp.value = ''; }); }
      function fbAv(sz, src, ltr, bg = 'linear-gradient(135deg,#0084ff,#0073e6)') { if (src) return `<img src="${src}" style="width:${sz}px;height:${sz}px;border-radius:50%;object-fit:cover;flex-shrink:0;">`; const n = (ltr || 'M').toUpperCase(); return `<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:${bg};display:flex;align-items:center;justify-content:center;color:#fff;font-size:${Math.round(sz * .44)}px;font-weight:600;flex-shrink:0;">${n}</div>`; }
      function fbAddMsg(t, type) { const m = { id: fbNid++, t, type, txt: 'Type message...', imgSrc: null }; if (type === 'emoji') m.txt = '❤️'; fbMsgs.push(m); fbBuild(); setTimeout(() => $('fb-msg-list').scrollTop = 99999, 30); }
      function fbDelMsg(id) { fbMsgs = fbMsgs.filter(m => m.id !== id); fbBuild(); }
      function fbSetMT(id, t) { fbMsgs = fbMsgs.map(m => m.id === id ? { ...m, t } : m); fbBuild(); }
      function fbUpTxt(id, v) { fbMsgs = fbMsgs.map(m => m.id === id ? { ...m, txt: v } : m); fbRender(); }
      function fbMv(i, d) { const j = i + d; if (j < 0 || j >= fbMsgs.length) return;[fbMsgs[i], fbMsgs[j]] = [fbMsgs[j], fbMsgs[i]]; fbBuild(); }
      function fbLoadImg(id, inp, opts = {}) {
        const f = inp.files[0]; if (!f) return;
        if (opts.isDirect) { fbMsgs.push({ id: fbNid++, t: fbQm, type: 'image', imgSrc: URL.createObjectURL(f) }); }
        else { fbMsgs = fbMsgs.map(m => m.id === id ? { ...m, imgSrc: URL.createObjectURL(f) } : m); }
        fbBuild();
      }
      function fbToggleQ() { fbQm = fbQm === 'sent' ? 'recv' : 'sent'; $('fb-qmode-btn').textContent = fbQm === 'sent' ? 'Me' : 'Them'; fbRender(); }
      function fbQuickSend() { const inp = $('fb-qinp'), txt = inp.value.trim(); if (!txt) return; fbUiSend(txt); inp.value = ''; }
      function fbQuickSend() { const inp = $('fb-qinp'), txt = inp.value.trim(); if (!txt) return; fbMsgs.push({ id: fbNid++, t: fbQm, type: 'text', txt, imgSrc: null }); inp.value = ''; fbBuild(); }
      function fbDL(w) { exportPhone('fb-screen', 'fb-shell', 'messenger_' + fbOS, w, fbOS === 'ios'); }
      function fbBuildList() {
        const list = $('fb-msg-list'); list.innerHTML = '';
        fbMsgs.forEach((m, i) => {
          const d = document.createElement('div'); d.className = 'mi';
          d.draggable = true;
          d.ondragstart = (e) => handleDragStart(e, 'fb', i);
          d.ondragover = handleDragOver;
          d.ondragend = handleDragEnd;
          d.ondrop = (e) => handleDrop(e, 'fb', i);
          const extra = m.type === 'image' ? `<div class="img-zone" style="margin-top:4px;"><span>📷 Image</span><img class="ipv" src="${m.imgSrc || ''}" style="${m.imgSrc ? 'display:block;' : ''}"><input type="file" accept="image/*" onchange="fbLoadImg(${m.id},this)"></div>` :
            m.type === 'emoji' ? `<input class="inp" style="font-size:20px;padding:4px 8px;margin-top:4px;" value="${m.txt || '❤️'}" oninput="fbUpTxt(${m.id},this.value)" placeholder="Emoji">` :
              `<textarea id="wa-ta-${m.id}" class="ta" oninput="fbUpTxt(${m.id},this.value)">${m.txt}</textarea>`;
          d.innerHTML = `<div class="mih"><div class="tgl"><button id="fb-bs-${m.id}" class="tb ${m.t === 'sent' ? 'ms' : ''}" onclick="fbSetMT(${m.id},\'sent\')">Me</button><button id="fb-br-${m.id}" class="tb ${m.t === 'recv' ? 'mr' : ''}" onclick="fbSetMT(${m.id},\'recv\')">Them</button><span style="font-size:9px;color:#444;margin-left:4px;">${m.type}</span></div><div class="mia"><button id="wa-bup-${m.id}" class="ab mact-up">↑</button><button id="wa-bdn-${m.id}" class="ab mact-dn">↓</button><button id="wa-bdel-${m.id}" class="ab mact-del">✕</button></div></div>${extra}`;
          d.querySelector('.mact-up').onclick = () => fbMv(i, -1); d.querySelector('.mact-dn').onclick = () => fbMv(i, 1); d.querySelector('.mact-del').onclick = () => fbDelMsg(m.id);
          list.appendChild(d);
        });
      }
      function fbRender() {
        const sc = $('fb-screen'); if (!sc) return;
        const name = $('fb-name')?.value || 'Martha Craig', status = $('fb-status')?.value || 'Active now', sbT = $('fb-sbtime')?.value || '9:41', isIOS = fbOS === 'ios';
        const cName = ($('fb-name')?.value || 'M')[0]?.toUpperCase() || 'M';
        const tOff = isIOS ? 116 : 108, bOff = isIOS ? 80 : 68;

        const isDark = _globalTheme === 'dark';
        const bg = isDark ? '#000' : '#fff', tx = isDark ? '#e4e6eb' : '#000', subTx = isDark ? '#b0b3b8' : '#65676b';
        const bdr = isDark ? '#242526' : '#f0f0f0';
        const sbIco = isDark ? SB_ICONS_WHITE : SB_ICONS_DARK;
        const rBg = isDark ? '#303030' : '#f0f0f0';
        const inBg = isDark ? '#3a3b3c' : '#f0f0f0';

        let bubbles = '';
        fbMsgs.forEach((m, i) => {
          const isSent = m.t === 'sent', isLast = !fbMsgs[i + 1] || fbMsgs[i + 1].t !== m.t;
          const showAv = !isSent && isLast, txt = esc(m.txt);
          if (m.type === 'emoji') { bubbles += `<div style="display:flex;${isSent ? 'justify-content:flex-end;padding-right:14px;' : 'padding-left:50px;'}margin-bottom:${isLast ? '8px' : '2px'};"><span style="font-size:56px;line-height:1;">${txt}</span></div>`; return; }
          if (m.type === 'image' && m.imgSrc) {
            if (isSent) bubbles += `<div style="display:flex;justify-content:flex-end;padding-right:14px;margin-bottom:${isLast ? '8px' : '2px'};"><img src="${m.imgSrc}" style="max-width:210px;border-radius:18px;display:block;"></div>`;
            else bubbles += `<div style="display:flex;align-items:flex-end;gap:6px;margin-bottom:${isLast ? '8px' : '2px'};padding-left:14px;"><div style="width:28px;flex-shrink:0;">${showAv ? fbAv(28, fbAvSrc, cName) : ''}</div><img src="${m.imgSrc}" style="max-width:210px;border-radius:18px;display:block;"></div>`;
            return;
          }
          if (isSent) bubbles += `<div style="display:flex;justify-content:flex-end;padding-right:14px;margin-bottom:${isLast ? '8px' : '2px'};"><div style="background:#0084ff;color:#fff;border-radius:${isLast ? '20px 20px 4px 20px' : '20px'};padding:10px 14px;max-width:75%;font-size:15px;line-height:1.45;word-break:break-word;">${txt}</div></div>`;
          else bubbles += `<div style="display:flex;align-items:flex-end;gap:6px;margin-bottom:${isLast ? '8px' : '2px'};padding-left:14px;"><div style="width:28px;flex-shrink:0;">${showAv ? fbAv(28, fbAvSrc, cName) : ''}</div><div style="background:${rBg};color:${tx};border-radius:${isLast ? '20px 20px 20px 4px' : '20px'};padding:10px 14px;max-width:75%;font-size:15px;line-height:1.45;word-break:break-word;">${txt}</div></div>`;
        });
        const appInH = isIOS ? 80 : 68;
        const kbHeight = window._showKeyboard ? (SAFE_BOT - appInH) : 0;
        const kbHtml = window._showKeyboard ? (isIOS ? iOS_KB(isDark) : Android_KB(isDark)) : '';

        const hdr = `<div style="background:${bg};border-bottom:1px solid ${bdr};display:flex;align-items:center;padding:6px 14px 10px;gap:10px;height:52px;box-sizing:border-box;"><svg width="11" height="20" viewBox="0 0 11 20" fill="none"><path d="M9.5 1L1 10l8.5 9" stroke="#0084ff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><div style="position:relative;">${fbAv(42, fbAvSrc, cName)}<div style="position:absolute;bottom:1px;right:1px;width:10px;height:10px;border-radius:50%;background:#31a24c;border:2px solid ${bg};"></div></div><div style="flex:1;min-width:0;"><div style="font-size:16px;font-weight:700;color:${tx};">${name}</div><div style="font-size:12px;color:${subTx};">${status}</div></div><div style="display:flex;gap:18px;align-items:center;"><svg width="22" height="22" viewBox="0 0 22 22" fill="#0084ff"><path d="M4.3 1.5a.8.8 0 0 0-1.2-.1L2 2.5C1.4 3.1 1.2 3.9 1.4 4.6a20 20 0 0 0 4.8 7.7 20 20 0 0 0 7.7 4.8c.7.2 1.5 0 2.1-.6l1.1-1.1a.8.8 0 0 0-.1-1.2L14.4 12a.8.8 0 0 0-.7-.1l-2.5.6a2 2 0 0 1-1.9-.5L6.7 9.4a2 2 0 0 1-.5-1.9l.6-2.5A.8.8 0 0 0 6.7 4L4.3 1.5z"/></svg><div style="width:34px;height:34px;border-radius:50%;background:${isDark ? '#2f3031' : '#f0f2f5'};display:flex;align-items:center;justify-content:center;"><svg width="22" height="15" viewBox="0 0 22 15" fill="#0084ff"><path d="M14 5V2a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v12a1 0 0 0 1 1h11a1 0 0 0 1-1v-4l6 4V3l-7 4z"/></svg></div><svg width="20" height="20" viewBox="0 0 24 24" fill="#0084ff"><circle cx="12" cy="12" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="12" cy="18" r="2"/></svg></div></div>`;
        const myAvHTML = fbMyAvSrc ? `<img src="${fbMyAvSrc}" style="width:32px;height:32px;border-radius:50%;object-fit:cover;">` : `<div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#0084ff,#0073e6);display:flex;align-items:center;justify-content:center;color:#fff;font-size:13px;font-weight:600;">Y</div>`;
        const fbInStyle = `background:${bg};border-top:1px solid ${bdr};padding:8px 14px ${isIOS ? '28px' : '16px'};display:flex;align-items:center;min-height:68px;gap:10px;width:100%;box-sizing:border-box;`;
        const fbInExport = `<div style="${fbInStyle}">${myAvHTML}<div style="flex:1;background:${inBg};border-radius:20px;padding:9px 16px;font-size:15px;color:#c0bbb4;">Aa</div><svg width="30" height="30" viewBox="0 0 30 30" fill="#0084ff"><path d="M3 15L26 3 18 27l-5-7-10-5z"/></svg></div>`;
        const fbInNoExport = `<div style="${fbInStyle}"><label style="cursor:pointer;display:flex;"><input type="file" style="display:none" onchange="fbLoadImg(null,this,{isDirect:true})">${myAvHTML}</label><div style="flex:1;background:${inBg};border-radius:20px;padding:0 16px;min-height:36px;display:flex;align-items:center;position:relative;"><textarea id="fb-in-fld" placeholder="Aa" oninput="window.fbDraft=this.value" onkeydown="if(event.key==='Enter' && !event.shiftKey) { event.preventDefault(); fbUiSend(this.value); }" style="width:100%;height:22px;background:transparent;border:none;outline:none;font-size:15px;color:${tx};resize:none;font-family:inherit;line-height:22px;padding:0;margin:0;">${String(window.fbDraft || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')}</textarea><div onclick="fbUiToggle()" style="background:${fbQm === 'sent' ? '#0084ff' : '#8e8e93'};color:#fff;font-size:9px;font-weight:700;padding:2px 6px;border-radius:10px;cursor:pointer;margin-left:4px;white-space:nowrap;user-select:none;">${fbQm === 'sent' ? 'ME' : 'THEM'}</div></div><svg width="30" height="30" viewBox="0 0 30 30" fill="#0084ff" onclick="fbUiSend(this.previousElementSibling.querySelector('textarea').value)" style="cursor:pointer;"><path d="M3 15L26 3 18 27l-5-7-10-5z"/></svg></div>`;
        const inputH = `<div style="position:absolute;bottom:0;left:0;right:0;width:100%;z-index:110;"><div style="transform:translateY(-${kbHeight}px)"><div class="export-only">${fbInExport}</div><div class="no-export">${fbInNoExport}</div></div><div style="position:absolute;bottom:0;left:0;right:0;">${kbHtml}${isIOS ? HOME_IND() : ANDROID_HOME()}</div></div>`;
        const di = isIOS ? DI() : ANDROID_CAM(), sb = isIOS ? `<div style="height:54px;background:${bg};display:flex;align-items:flex-end;justify-content:space-between;padding:0 24px 9px;position:relative;z-index:5;"><span style="font-size:15.5px;font-weight:600;color:${tx};">${sbT}</span><div style="display:flex;align-items:center;gap:6px;">${sbIco}</div></div>` : `<div style="height:36px;background:${bg};display:flex;align-items:flex-end;justify-content:space-between;padding:0 16px 7px;position:relative;z-index:5;"><span style="font-size:14px;font-weight:600;color:${tx};">${sbT}</span><div style="display:flex;align-items:center;gap:6px;"><span style="font-size:10px;font-weight:700;color:${tx};">5G</span>${sbIco}</div></div>`;
        sc.style.background = bg;
        sc.innerHTML = `${di}${sb}${hdr}<div id="fb-cs" style="position:absolute;top:${(isIOS ? 54 : 36) + 52}px;left:0;right:0;bottom:${appInH + kbHeight}px;overflow-x:hidden;overflow-y:auto;background:${bg};"><div style="padding:24px 0 12px;display:flex;flex-direction:column;width:100%;box-sizing:border-box;">${bubbles}</div></div>${inputH}`;

        setTimeout(() => { const cs = sc.querySelector('#fb-cs'); if (cs) cs.scrollTop = cs.scrollHeight; }, 30);
      }
      window.fbBuild = function () { saveFocus(); fbBuildList(); fbRender(); restoreFocus(); };
      window.fbSetOS = function (os) { fbOS = os; fbBuild(); };
      window.fbAddMsg = fbAddMsg; window.fbDelMsg = fbDelMsg; window.fbSetMT = fbSetMT; window.fbUpTxt = fbUpTxt; window.fbMv = fbMv;
      window.fbLoadAv = fbLoadAv; window.fbLoadMyAv = fbLoadMyAv; window.fbLoadImg = fbLoadImg; window.fbToggleQ = fbToggleQ; window.fbQuickSend = fbQuickSend; window.fbUiSend = fbUiSend; window.fbUiToggle = fbUiToggle; window.fbDL = fbDL;
      _builders['fb'] = window.fbBuild;
    }

    /* ══ TAROT LIFE BLOCK ══ */
    {
      let tlMsgs = [{ id: 1, t: 'sent', type: 'text', txt: 'Birth Place: New Delhi, NCT, India', time: '5:52pm', tick: true }, { id: 2, t: 'recv', type: 'text', txt: 'Hello. How may I help you?', time: '5:52pm' }, { id: 3, t: 'recv', type: 'reply', txt: 'Mai apki iss', time: '6:00pm', replyName: 'Love', replyFile: 'Love Malhotra\nABC.pdf' }];
      window._tlMsgs = tlMsgs;
      let tlNid = 4, tlOS = 'ios', tlAvSrc = null, tlQm = 'sent', tlStar = 2, tlIm = 'active'; window.tlDraft = '';
      function tlUiToggle() { tlQm = tlQm === 'sent' ? 'recv' : 'sent'; tlRender(); setTimeout(() => { const inp = document.querySelector('#tl-screen input[type="text"]'); if (inp) inp.focus(); }, 40); setTimeout(() => { const inp = document.querySelector('#tl-screen input[type="text"]'); if (inp) inp.focus(); }, 40); }
      function tlUiSend(txt) { if (!txt.trim()) return; tlMsgs.push({ id: tlNid++, t: tlQm, type: 'text', txt: txt.trim(), time: 'Now', tick: tlQm === 'sent' }); window.tlDraft = ''; tlBuild(); setTimeout(() => { const inp = document.querySelector('#tl-screen input[type="text"]'); if (inp) inp.focus(); }, 40); }
      function tlLoadAv(inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { tlAvSrc = res; $('tl-av-img').src = tlAvSrc; $('tl-av-img').classList.add('show'); $('tl-av-ltr').style.display = 'none'; tlBuild(); inp.value = ''; }); }
      function tlAv(sz) { if (tlAvSrc) return `<img src="${tlAvSrc}" style="width:${sz}px;height:${sz}px;border-radius:50%;object-fit:cover;flex-shrink:0;border:2px solid #fff;">`; const n = ($('tl-name')?.value || 'P')[0]?.toUpperCase() || 'P'; return `<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:linear-gradient(135deg,#9b59b6,#6b2d8b);display:flex;align-items:center;justify-content:center;color:#fff;font-size:${Math.round(sz * .44)}px;font-weight:700;flex-shrink:0;border:2px solid #fff;">${n}</div>`; }
      function tlSetStar(n) { tlStar = n; const ss = document.querySelectorAll('#tl-star-row .star'); ss.forEach((s, i) => s.textContent = i < n ? '⭐' : '☆'); tlBuild(); }
      function tlAddMsg(t, type) { tlMsgs.push({ id: tlNid++, t, type, txt: 'Type here...', time: '6:00pm', tick: t === 'sent', replyName: 'Love', replyFile: 'Love Malhotra\nABC.pdf' }); tlBuild(); setTimeout(() => $('tl-msg-list').scrollTop = 99999, 30); }
      function tlDelMsg(id) { tlMsgs = tlMsgs.filter(m => m.id !== id); tlBuild(); }
      function tlSetMT(id, t) { tlMsgs = tlMsgs.map(m => m.id === id ? { ...m, t, tick: t === 'sent' } : m); tlBuild(); }
      function tlUpTxt(id, v) { tlMsgs = tlMsgs.map(m => m.id === id ? { ...m, txt: v } : m); tlRender(); }
      function tlUpTime(id, v) { tlMsgs = tlMsgs.map(m => m.id === id ? { ...m, time: v } : m); tlRender(); }
      function tlUpRN(id, v) { tlMsgs = tlMsgs.map(m => m.id === id ? { ...m, replyName: v } : m); tlRender(); }
      function tlUpRF(id, v) { tlMsgs = tlMsgs.map(m => m.id === id ? { ...m, replyFile: v } : m); tlRender(); }
      function tlMv(i, d) { const j = i + d; if (j < 0 || j >= tlMsgs.length) return;[tlMsgs[i], tlMsgs[j]] = [tlMsgs[j], tlMsgs[i]]; tlBuild(); }
      function tlToggleQ() { tlQm = tlQm === 'sent' ? 'recv' : 'sent'; $('tl-qmode-btn').textContent = tlQm === 'sent' ? 'Me' : 'Reader'; tlRender(); }
      function tlQuickSend() { const inp = $('tl-qinp'), txt = inp.value.trim(); if (!txt) return; tlUiSend(txt); inp.value = ''; }
      function tlDL(w) { exportPhone('tl-screen', 'tl-shell', 'tarotlife_' + tlOS, w, tlOS === 'ios'); }
      function tlBuildList() {
        const list = $('tl-msg-list'); list.innerHTML = '';
        const im = $('tl-inputmode')?.value || 'chat';
        $('tl-star-sec').style.display = im === 'ended' ? 'block' : 'none';
        tlMsgs.forEach((m, i) => {
          const d = document.createElement('div'); d.className = 'mi';
          d.draggable = true;
          d.ondragstart = (e) => handleDragStart(e, 'tl', i);
          d.ondragover = handleDragOver;
          d.ondragend = handleDragEnd;
          d.ondrop = (e) => handleDrop(e, 'tl', i);
          const isR = m.type === 'reply';
          d.innerHTML = `<div class="mih"><div class="tgl"><button id="tl-bs-${m.id}" class="tb ${m.t === 'sent' ? 'ms' : ''}" onclick="tlSetMT(${m.id},\'sent\')">User</button><button id="tl-br-${m.id}" class="tb ${m.t === 'recv' ? 'mr' : ''}" onclick="tlSetMT(${m.id},\'recv\')">Reader</button></div><div class="mia"><button id="wa-bup-${m.id}" class="ab mact-up">↑</button><button id="wa-bdn-${m.id}" class="ab mact-dn">↓</button><button id="wa-bdel-${m.id}" class="ab mact-del">✕</button></div></div><textarea id="wa-ta-${m.id}" class="ta" oninput="tlUpTxt(${m.id},this.value)">${m.txt}</textarea>${isR ? `<input class="inp" style="font-size:10px;padding:3px 7px;margin-top:3px;" value="${m.replyName || 'Love'}" oninput="tlUpRN(${m.id},this.value)" placeholder="Reply label"><input class="inp" style="font-size:10px;padding:3px 7px;margin-top:3px;" value="${(m.replyFile || '').replace(/<br>/g, '\n')}" oninput="tlUpRF(${m.id},this.value)" placeholder="Reply content">` : ''}<div class="row" style="margin-top:4px;gap:5px;"><input class="inp" style="font-size:10px;padding:3px 7px;width:75px;" value="${m.time || '6:00pm'}" oninput="tlUpTime(${m.id},this.value)" placeholder="6:00pm">${m.t === 'sent' ? `<label style="font-size:10px;color:#555;display:flex;align-items:center;gap:3px;"><input type="checkbox" ${m.tick ? 'checked' : ''} onchange="tlMsgs=tlMsgs.map(mm=>mm.id===${m.id}?{...mm,tick:this.checked}:mm);tlRender();"> Tick</label>` : ''}</div>`;
          d.querySelector('.mact-up').onclick = () => tlMv(i, -1); d.querySelector('.mact-dn').onclick = () => tlMv(i, 1); d.querySelector('.mact-del').onclick = () => tlDelMsg(m.id);
          list.appendChild(d);
        });
      }
      function tlRender() {
        const sc = $('tl-screen'); if (!sc) return;
        const name = $('tl-name')?.value || 'Patrick Rose', sub = $('tl-subtitle')?.value || 'Active now', sbT = $('tl-sbtime')?.value || '12:30', im = $('tl-inputmode')?.value || 'chat', isIOS = tlOS === 'ios';
        const TOP = isIOS ? 116 : 108, BOT = im === 'ended' ? (isIOS ? 82 : 72) : (isIOS ? 80 : 68);
        const wp = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cg fill='none' stroke='%23c8b89a' stroke-width='1' opacity='0.35'%3E%3Cpolygon points='20,5 22,15 32,15 24,21 27,31 20,25 13,31 16,21 8,15 18,15'/%3E%3Ccircle cx='70' cy='30' r='12'/%3E%3Cellipse cx='95' cy='75' rx='14' ry='6' transform='rotate(-20,95,75)'/%3E%3C/g%3E%3C/svg%3E")`;
        let bHtml = '';
        tlMsgs.forEach(m => {
          const isSent = m.t === 'sent', txt = esc(m.txt), isR = m.type === 'reply';
          const lines = (m.replyFile || '').split('\n'), rName = esc(m.replyName || 'Love'), isPDF = lines.some(l => l.toLowerCase().includes('.pdf'));
          const inner = isR ? `<div style="background:#7b3f8c;border-radius:8px;padding:10px 14px;margin-bottom:8px;"><div style="font-size:14px;font-weight:600;color:#fff;margin-bottom:4px;">${esc(lines[0] || '')}</div>${isPDF ? `<div style="display:flex;align-items:center;gap:6px;"><svg width="14" height="18" viewBox="0 0 14 18" fill="none"><rect x="1" y="1" width="12" height="16" rx="1.5" fill="#fff" opacity=".9"/><path d="M3 6h8M3 9h8M3 12h5" stroke="#7b3f8c" stroke-width="1.2" stroke-linecap="round"/></svg><span style="font-size:13px;color:#fff;">${esc(lines[1] || '')}</span></div>` : `<div style="font-size:13px;color:rgba(255,255,255,.9);">${lines.slice(1).map(esc).join('<br>')}</div>`}</div>` : '';
          const tick = m.tick ? `<svg width="16" height="10" viewBox="0 0 16 10" fill="none"><path d="M1 5l3 4L14 1" stroke="#22c55e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>` : '';
          if (isSent) bHtml += `<div style="display:flex;flex-direction:column;align-items:flex-end;margin-bottom:${isR ? '10px' : '6px'};padding-right:14px;">${isR ? `<div style="font-size:12px;color:#9b59b6;margin-bottom:3px;">↩ ${rName}</div>` : ''}<div style="background:#e8e4f5;border-radius:16px 16px 4px 16px;padding:12px 14px;max-width:80%;">${inner}<div style="font-size:14.5px;color:#1a1a1a;word-break:break-word;">${txt}</div><div style="text-align:right;margin-top:4px;display:flex;align-items:center;justify-content:flex-end;gap:4px;"><span style="font-size:11px;color:#999;">${m.time || ''}</span>${tick}</div></div></div>`;
          else bHtml += `<div style="display:flex;flex-direction:column;align-items:flex-start;margin-bottom:${isR ? '10px' : '6px'};padding-left:14px;">${isR ? `<div style="font-size:12px;color:#9b59b6;margin-bottom:3px;">↩ ${rName}</div>` : ''}<div style="background:#fff;border-radius:16px 16px 16px 4px;padding:12px 14px;max-width:80%;">${inner}<div style="font-size:14.5px;color:#1a1a1a;word-break:break-word;">${txt}</div><div style="text-align:right;margin-top:4px;"><span style="font-size:11px;color:#999;">${m.time || ''}</span></div></div></div>`;
        });
        const stars = Array.from({ length: 5 }, (_, i) => i < tlStar ? `<svg width="26" height="26" viewBox="0 0 24 24" fill="#f1c40f"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>` : `<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="#ccc" stroke-width="1.5"/></svg>`).join('');
        const appInH = im === 'ended' ? (isIOS ? 82 : 72) : (isIOS ? 80 : 68);
        const kbHeight = window._showKeyboard ? (SAFE_BOT - appInH) : 0;
        const kbHtml = window._showKeyboard ? (isIOS ? iOS_KB(window._globalTheme === 'dark') : Android_KB(window._globalTheme === 'dark')) : '';

        const tlInStyle = `background:#fff;border-top:1px solid #e8e0f0;width:100%;box-sizing:border-box;`;
        const tlInExport = im === 'ended' ? `<div style="${tlInStyle}padding:14px 20px ${isIOS ? '30px' : '16px'};display:flex;align-items:center;justify-content:space-between;"><span style="font-size:15px;color:#1a1a1a;font-weight:500;">Your Review</span><div style="display:flex;gap:3px;">${stars}</div></div>` : `<div style="${tlInStyle}padding:8px 14px ${isIOS ? '28px' : '14px'};display:flex;align-items:center;gap:10px;"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="12" stroke="#9b59b6" stroke-width="1.8"/><path d="M14 9v10M9 14h10" stroke="#9b59b6" stroke-width="2" stroke-linecap="round"/></svg><div style="flex:1;background:#f5f0fb;border:1px solid #ddd6f0;border-radius:22px;padding:10px 16px;font-size:15px;color:#c0b0d0;">Message</div><svg width="24" height="24" viewBox="0 0 24 24" fill="#9b59b6"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></div>`;
        const tlInNoExport = im === 'ended' ? tlInExport : `<div style="${tlInStyle}padding:8px 14px ${isIOS ? '28px' : '14px'};display:flex;align-items:center;gap:10px;"><svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="12" stroke="#9b59b6" stroke-width="1.8"/><path d="M14 9v12M9 14h10" stroke="#9b59b6" stroke-width="2" stroke-linecap="round"/></svg><div style="flex:1;background:#f5f0fb;border:1px solid #ddd6f0;border-radius:22px;padding:0 16px;min-height:36px;display:flex;align-items:center;position:relative;"><textarea id="tl-in-fld" placeholder="Message" oninput="window.tlDraft=this.value" onkeydown="if(event.key==='Enter' && !event.shiftKey) { event.preventDefault(); tlUiSend(this.value); }" style="width:100%;height:20px;background:transparent;border:none;outline:none;font-size:15px;color:#1a1a1a;resize:none;font-family:inherit;line-height:20px;padding:0;margin:0;">${String(window.tlDraft || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')}</textarea><div onclick="tlUiToggle()" style="background:${tlQm === 'sent' ? '#9b59b6' : '#8e8e93'};color:#fff;font-size:9px;font-weight:700;padding:2px 6px;border-radius:10px;cursor:pointer;margin-left:4px;white-space:nowrap;user-select:none;">${tlQm === 'sent' ? 'ME' : 'READER'}</div></div><svg width="24" height="24" viewBox="0 0 24 24" fill="#9b59b6" onclick="tlUiSend(this.previousElementSibling.querySelector('textarea').value)" style="cursor:pointer;"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></div>`;
        const ibar = `<div style="position:absolute;bottom:0;left:0;right:0;width:100%;background:#fff;z-index:110;"><div style="transform:translateY(-${kbHeight}px)"><div class="export-only" style="width:100%;">${tlInExport}</div><div class="no-export">${tlInNoExport}</div></div><div style="position:absolute;bottom:0;left:0;right:0;">${kbHtml}${isIOS ? HOME_IND() : ANDROID_HOME()}</div></div>`;
        const sbarBg = 'linear-gradient(135deg,#6b2d8b,#8b3fa8)';
        const sbar = isIOS ? `<div style="height:${isIOS ? 54 : 36}px;background:${sbarBg};display:flex;align-items:flex-end;justify-content:space-between;padding:0 24px 9px;position:relative;z-index:6;"><span style="font-size:15.5px;font-weight:600;color:#fff;">${sbT}</span><div style="display:flex;align-items:center;gap:6px;">${SB_ICONS_WHITE}</div></div>` : `<div style="height:${isIOS ? 54 : 36}px;background:${sbarBg};display:flex;align-items:flex-end;justify-content:space-between;padding:0 16px 7px;position:relative;z-index:6;"><span style="font-size:14px;font-weight:600;color:#fff;">${sbT}</span><div style="display:flex;align-items:center;gap:5px;">${SB_ICONS_WHITE}</div></div>`;
        const hdr = `<div style="background:${sbarBg};display:flex;align-items:center;padding:8px 16px 14px;gap:12px;height:52px;box-sizing:border-box;"><svg width="11" height="20" viewBox="0 0 11 20" fill="none"><path d="M9.5 1L1 10l8.5 9" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>${tlAv(44)}<div style="flex:1;min-width:0;"><div style="font-size:17px;font-weight:700;color:#fff;">${name}</div><div style="font-size:13px;color:#f1c40f;margin-top:2px;font-weight:500;">${sub}</div></div></div>`;
        sc.style.background = '#f5f0e8';
        const di = isIOS ? DI() : ANDROID_CAM();
        sc.style.background = '#f5f0e8';
        sc.innerHTML = `${di}${sbar}${hdr}<div id="tl-cs" style="position:absolute;top:${(isIOS ? 54 : 36) + 52}px;left:0;right:0;bottom:${appInH + kbHeight}px;overflow-x:hidden;overflow-y:auto;background-color:#f5f0e8;background-image:${wp};background-size:120px 120px;"><div style="padding:12px 0 16px;display:flex;flex-direction:column;width:100%;box-sizing:border-box;">${bHtml}</div></div>${ibar}`;

        setTimeout(() => { const cs = sc.querySelector('#tl-cs'); if (cs) cs.scrollTop = cs.scrollHeight; }, 30);
      }
      window.tlBuild = function () { saveFocus(); tlBuildList(); tlRender(); restoreFocus(); };
      window.tlSetStar = tlSetStar; window.tlAddMsg = tlAddMsg; window.tlDelMsg = tlDelMsg; window.tlSetMT = tlSetMT; window.tlUpTxt = tlUpTxt; window.tlUpTime = tlUpTime; window.tlUpRN = tlUpRN; window.tlUpRF = tlUpRF; window.tlToggleQ = tlToggleQ; window.tlQuickSend = tlQuickSend; window.tlUiSend = tlUiSend; window.tlUiToggle = tlUiToggle; window.tlLoadAv = tlLoadAv; window.tlDL = tlDL;
      _builders['tl'] = window.tlBuild;
    }

    /* ══ ANYTIME ASTRO BLOCK ══ */
    {
      let aaMsgs = [{ id: 1, t: 'sent', type: 'text', txt: 'Name :Love Malhotra\nGender :Male\nDOB : 1990-01-07', time: '5:52pm', tick: true, edited: false, deleted: false }, { id: 2, t: 'recv', type: 'text', txt: 'Hello. How may I help you?', time: '5:52pm', tick: false, edited: false, deleted: false }];
      window._aaMsgs = aaMsgs;
      let aaNid = 3, aaOS = 'ios', aaAvSrc = null, aaQm = 'sent'; window.aaDraft = '';
      function aaUiToggle() { aaQm = aaQm === 'sent' ? 'recv' : 'sent'; aaRender(); setTimeout(() => { const inp = document.querySelector('#aa-screen input[type="text"]'); if (inp) inp.focus(); }, 40); setTimeout(() => { const inp = document.querySelector('#aa-screen input[type="text"]'); if (inp) inp.focus(); }, 40); }
      function aaUiSend(txt) { if (!txt.trim()) return; aaMsgs.push({ id: aaNid++, t: aaQm, type: 'text', txt: txt.trim(), time: 'Now', tick: aaQm === 'sent', edited: false, deleted: false }); window.aaDraft = ''; aaBuild(); setTimeout(() => { const inp = document.querySelector('#aa-screen input[type="text"]'); if (inp) inp.focus(); }, 40); }
      function aaLoadAv(inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { aaAvSrc = res; $('aa-av-img').src = aaAvSrc; $('aa-av-img').classList.add('show'); $('aa-av-ltr').style.display = 'none'; aaBuild(); inp.value = ''; }); }
      function aaAv(sz, border = true) { const b = border ? 'border:2.5px solid #fff;' : ''; if (aaAvSrc) return `<img src="${aaAvSrc}" style="width:${sz}px;height:${sz}px;border-radius:50%;object-fit:cover;flex-shrink:0;${b}">`; const n = ($('aa-name')?.value || 'A')[0]?.toUpperCase() || 'A'; return `<div style="width:${sz}px;height:${sz}px;border-radius:50%;background:linear-gradient(135deg,#e74c3c,#c0392b);display:flex;align-items:center;justify-content:center;color:#fff;font-size:${Math.round(sz * .44)}px;font-weight:700;flex-shrink:0;${b}">${n}</div>`; }
      function aaAddMsg(t, type) {
        const defs = { text: { txt: 'Type here...', time: '6:00pm', tick: t === 'sent', edited: false, deleted: false }, reply: { txt: 'Message', time: '6:00pm', tick: t === 'sent', replyLabel: 'Love', replyContent: 'Love Malhotra\nABC.pdf', imgSrc: null }, product: { txt: '', time: '6:00pm', productName: 'Bal Ganesh Puja', productOldPrice: '5,100.00', productNewPrice: '2100.00', imgSrc: null, isReply: false, replyLabel: 'Acharyaa' }, lowbalance: { txt: 'Low Balance!!! Recharge your wallet to continue chatting', astroName: 'Acharyaa', time: '' }, voice: { txt: '', time: '5:52pm', duration: '0:06', imgSrc: null }, deleted: { txt: '', time: '5:52pm' } };
        aaMsgs.push({ id: aaNid++, t: t === 'both' ? 'recv' : t, type, ...(defs[type] || {}) }); aaBuild(); setTimeout(() => $('aa-msg-list').scrollTop = 99999, 30);
      }
      function aaDelMsg(id) { aaMsgs = aaMsgs.filter(m => m.id !== id); aaBuild(); }
      function aaSetMT(id, t) { aaMsgs = aaMsgs.map(m => m.id === id ? { ...m, t } : m); aaBuild(); }
      function aaUpF(id, f, v) { aaMsgs = aaMsgs.map(m => m.id === id ? { ...m, [f]: v } : m); aaRender(); }
      function aaMv(i, d) { const j = i + d; if (j < 0 || j >= aaMsgs.length) return;[aaMsgs[i], aaMsgs[j]] = [aaMsgs[j], aaMsgs[i]]; aaBuild(); }
      function aaLoadMsgImg(id, inp) { const f = inp.files[0]; if (!f) return; aaMsgs = aaMsgs.map(m => m.id === id ? { ...m, imgSrc: URL.createObjectURL(f) } : m); aaBuild(); }
      function aaToggleQ() { aaQm = aaQm === 'sent' ? 'recv' : 'sent'; $('aa-qmode-btn').textContent = aaQm === 'sent' ? 'Me' : 'Astro'; aaRender(); }
      function aaQuickSend() { const inp = $('aa-qinp'), txt = inp.value.trim(); if (!txt) return; aaUiSend(txt); inp.value = ''; }
      function aaDL(w) { exportPhone('aa-screen', 'aa-shell', 'anytimeastro_' + aaOS, w, aaOS === 'ios'); }
      function aaBuildList() {
        const list = $('aa-msg-list'); list.innerHTML = '';
        const mode = $('aa-inputmode')?.value || 'normal';
        $('aa-reply-sec').style.display = mode === 'reply' ? 'block' : 'none';
        $('aa-edit-sec').style.display = mode === 'edit' ? 'block' : 'none';
        aaMsgs.forEach((m, i) => {
          const d = document.createElement('div'); d.className = 'mi';
          d.draggable = true;
          d.ondragstart = (e) => handleDragStart(e, 'aa', i);
          d.ondragover = handleDragOver;
          d.ondragend = handleDragEnd;
          d.ondrop = (e) => handleDrop(e, 'aa', i);
          let extra = '';
          if (m.type === 'text') extra = `<div class="row" style="margin-top:3px;gap:4px;"><input class="inp" style="font-size:10px;padding:3px 7px;width:72px;" value="${m.time || ''}" oninput="aaUpF(${m.id},'time',this.value)" placeholder="5:52pm">${m.t === 'sent' ? `<label style="font-size:10px;color:#555;display:flex;align-items:center;gap:2px;"><input type="checkbox" ${m.tick ? 'checked' : ''} onchange="aaUpF(${m.id},'tick',this.checked)"> Tick</label>` : ''}<label style="font-size:10px;color:#555;display:flex;align-items:center;gap:2px;"><input type="checkbox" ${m.edited ? 'checked' : ''} onchange="aaUpF(${m.id},'edited',this.checked)"> Edited</label><label style="font-size:10px;color:#555;display:flex;align-items:center;gap:2px;"><input type="checkbox" ${m.deleted ? 'checked' : ''} onchange="aaUpF(${m.id},'deleted',this.checked)"> Del</label></div>`;
          else if (m.type === 'reply') extra = `<input class="inp" style="font-size:10px;padding:3px 7px;margin-top:3px;" value="${m.replyLabel || ''}" oninput="aaUpF(${m.id},'replyLabel',this.value)" placeholder="Reply label"><textarea id="wa-ta-${m.id}" class="ta" style="margin-top:3px;" oninput="aaUpF(${m.id},'replyContent',this.value)">${m.replyContent || ''}</textarea><input class="inp" style="font-size:10px;padding:3px 7px;margin-top:3px;" value="${m.time || ''}" oninput="aaUpF(${m.id},'time',this.value)" placeholder="6:00pm">`;
          else if (m.type === 'product') extra = `<input class="inp" style="font-size:10px;padding:3px 7px;margin-top:3px;" value="${m.productName || ''}" oninput="aaUpF(${m.id},'productName',this.value)" placeholder="Product name"><div class="row" style="margin-top:3px;gap:4px;"><input class="inp" style="font-size:10px;padding:3px 7px;" value="${m.productOldPrice || ''}" oninput="aaUpF(${m.id},'productOldPrice',this.value)" placeholder="Old price"><input class="inp" style="font-size:10px;padding:3px 7px;" value="${m.productNewPrice || ''}" oninput="aaUpF(${m.id},'productNewPrice',this.value)" placeholder="New price"></div><div class="img-zone" style="margin-top:3px;"><span>📷 Image</span><img class="ipv" src="${m.imgSrc || ''}" style="${m.imgSrc ? 'display:block;' : ''}"><input type="file" accept="image/*" onchange="aaLoadMsgImg(${m.id},this)"></div>`;
          else if (m.type === 'lowbalance') extra = `<input class="inp" style="font-size:10px;padding:3px 7px;margin-top:3px;" value="${m.txt || ''}" oninput="aaUpF(${m.id},'txt',this.value)" placeholder="Banner text"><input class="inp" style="font-size:10px;padding:3px 7px;margin-top:3px;" value="${m.astroName || ''}" oninput="aaUpF(${m.id},'astroName',this.value)" placeholder="Astro name">`;
          else if (m.type === 'voice') extra = `<div class="row" style="margin-top:3px;gap:4px;"><input class="inp" style="font-size:10px;padding:3px 7px;width:65px;" value="${m.duration || '0:06'}" oninput="aaUpF(${m.id},'duration',this.value)" placeholder="0:06"><input class="inp" style="font-size:10px;padding:3px 7px;width:65px;" value="${m.time || ''}" oninput="aaUpF(${m.id},'time',this.value)" placeholder="5:52pm"></div><div class="img-zone" style="margin-top:3px;"><span>📷 Image</span><img class="ipv" src="${m.imgSrc || ''}" style="${m.imgSrc ? 'display:block;' : ''}"><input type="file" accept="image/*" onchange="aaLoadMsgImg(${m.id},this)"></div>`;
          else if (m.type === 'deleted') extra = `<input class="inp" style="font-size:10px;padding:3px 7px;margin-top:3px;" value="${m.time || ''}" oninput="aaUpF(${m.id},'time',this.value)" placeholder="5:52pm">`;
          d.innerHTML = `<div class="mih"><div class="tgl"><button id="aa-bs-${m.id}" class="tb ${m.t === 'sent' ? 'ms' : ''}" onclick="aaSetMT(${m.id},\'sent\')">User</button><button id="aa-br-${m.id}" class="tb ${m.t === 'recv' ? 'mr' : ''}" onclick="aaSetMT(${m.id},\'recv\')">Astro</button><span style="font-size:9px;color:#444;margin-left:3px;">${m.type}</span></div><div class="mia"><button id="wa-bup-${m.id}" class="ab mact-up">↑</button><button id="wa-bdn-${m.id}" class="ab mact-dn">↓</button><button id="wa-bdel-${m.id}" class="ab mact-del">✕</button></div></div>${m.type === 'text' || m.type === 'reply' ? `<textarea id="wa-ta-${m.id}" class="ta" oninput="aaUpF(${m.id},'txt',this.value)">${m.txt || ''}</textarea>` : ''} ${extra}`;
          d.querySelector('.mact-up').onclick = () => aaMv(i, -1); d.querySelector('.mact-dn').onclick = () => aaMv(i, 1); d.querySelector('.mact-del').onclick = () => aaDelMsg(m.id);
          list.appendChild(d);
        });
      }
      function aaRender() {
        const sc = $('aa-screen'); if (!sc) return;
        const name = $('aa-name')?.value || 'Acharyaa', timer = $('aa-timer')?.value || 'online now', sbT = $('aa-sbtime')?.value || '12:30', isIOS = aaOS === 'ios', im = $('aa-inputmode')?.value || 'normal';
        const wp = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cg fill='none' stroke='%23e0d0d0' stroke-width='0.8' opacity='0.5'%3E%3Cpolygon points='15,3 17,11 25,11 19,16 21,24 15,19 9,24 11,16 5,11 13,11'/%3E%3Ccircle cx='65' cy='25' r='10'/%3E%3Ccircle cx='65' cy='25' r='6' opacity='0.3'/%3E%3Cellipse cx='80' cy='70' rx='12' ry='5' transform='rotate(-15,80,70)'/%3E%3Ccircle cx='80' cy='70' r='4'/%3E%3Cpolygon points='30,65 31,71 37,71 32,75 34,81 30,77 26,81 28,75 23,71 29,71'/%3E%3Cpath d='M5,45 Q10,38 15,45 Q20,52 25,45'/%3E%3Ccircle cx='90' cy='10' r='2' fill='%23e0d0d0' opacity='0.5'/%3E%3Ccircle cx='45' cy='90' r='1.5' fill='%23e0d0d0' opacity='0.5'/%3E%3C/g%3E%3C/svg%3E")`;
        let bHtml = '';
        aaMsgs.forEach(m => {
          const isSent = m.t === 'sent', txt = esc(m.txt);
          const edited = m.edited ? '<span style="font-size:11px;color:#999;">edited </span>' : '';
          const tick = m.tick ? `<svg width="16" height="10" viewBox="0 0 16 10" fill="none"><path d="M1 5.5l2.5 2.5L7 3" stroke="#3b82f6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 5.5l2.5 2.5L13 3" stroke="#3b82f6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>` : '';
          if (im === 'reply' && m.type === 'reply') {
            const lines = (m.replyContent || '').split('\n'), isP = lines.some(l => l.toLowerCase().includes('.pdf'));
            const rc = `<div style="border-left:3px solid #c0392b;background:#fde8e8;border-radius:6px;padding:8px 10px;margin-bottom:6px;"><div style="font-size:12px;font-weight:700;color:#c0392b;margin-bottom:2px;">${esc(lines[0] || 'Love Malhotra')}</div>${isP ? `<div style="display:flex;align-items:center;gap:5px;"><svg width="14" height="17" viewBox="0 0 14 17" fill="none"><rect x="1" y="1" width="12" height="15" rx="1.5" fill="#fde8e8" stroke="#c0392b" stroke-width="1"/><path d="M3 5h8M3 8h8M3 11h5" stroke="#c0392b" stroke-width="1" stroke-linecap="round"/></svg><span style="font-size:12px;color:#666;">${esc(lines[1] || 'ABC.pdf')}</span></div>` : `<div style="font-size:12px;color:#666;">${lines.slice(1).map(esc).join('<br>')}</div>`}${m.imgSrc ? `<img src="${m.imgSrc}" style="max-width:120px;border-radius:6px;margin-top:4px;">` : ''}</div>`;
            if (isSent) bHtml += `<div style="display:flex;flex-direction:column;align-items:flex-end;margin-bottom:8px;padding-right:14px;"><div style="font-size:12px;color:#c0392b;margin-bottom:3px;">↩ ${esc(m.replyLabel || 'Love')}</div><div style="background:#fde8e8;border-radius:14px 14px 4px 14px;padding:10px 12px;max-width:82%;box-shadow:0 1px 3px rgba(0,0,0,.08);">${rc}<div style="font-size:14.5px;color:#1a1a1a;word-break:break-word;">${txt}</div><div style="text-align:right;margin-top:4px;display:flex;align-items:center;justify-content:flex-end;gap:4px;"><span style="font-size:11px;color:#999;">${m.time || '6:00pm'}</span>${tick}</div></div></div>`;
            else bHtml += `<div style="display:flex;flex-direction:column;align-items:flex-start;margin-bottom:8px;padding-left:14px;"><div style="font-size:12px;color:#c0392b;margin-bottom:3px;">↩ ${esc(m.replyLabel || 'Love')}</div><div style="background:#fff;border-radius:14px 14px 14px 4px;padding:10px 12px;max-width:82%;box-shadow:0 1px 3px rgba(0,0,0,.08);">${rc}<div style="font-size:14.5px;color:#1a1a1a;word-break:break-word;">${txt}</div><div style="text-align:right;margin-top:4px;"><span style="font-size:11px;color:#999;">${m.time || '6:00pm'}</span></div></div></div>`;
            return;
          }
          if (m.type === 'lowbalance') {
            bHtml += `<div style="margin:8px 14px;background:#fff;border-radius:12px;padding:16px;box-shadow:0 1px 4px rgba(0,0,0,.08);"><div style="font-size:14.5px;color:#1a1a1a;line-height:1.5;text-align:center;">${esc(m.txt || 'Low Balance!!! Recharge your wallet to continue chatting')} ${esc(m.astroName || 'Acharyaa')}</div><div style="text-align:center;margin-top:10px;"><span style="font-size:14px;font-weight:600;color:#c0392b;">Recharge Now</span></div></div>`;
            return;
          }
          if (m.type === 'deleted') {
            const label = isSent ? 'You deleted this message' : 'This message was deleted';
            bHtml += `<div style="display:flex;${isSent ? 'justify-content:flex-end;padding-right:14px;' : 'padding-left:14px;'}margin-bottom:6px;"><div style="background:${isSent ? '#fde8e8' : '#f5f5f5'};border:1px solid ${isSent ? '#f5c6c6' : '#e0e0e0'};border-radius:12px;padding:9px 14px;display:flex;align-items:center;gap:6px;max-width:80%;"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="#999" stroke-width="1.3"/><line x1="5" y1="5" x2="11" y2="11" stroke="#999" stroke-width="1.3"/><line x1="11" y1="5" x2="5" y2="11" stroke="#999" stroke-width="1.3"/></svg><span style="font-size:13.5px;color:#888;font-style:italic;">${label}</span><span style="font-size:11px;color:#bbb;margin-left:4px;">${m.time || ''}</span></div></div>`;
            return;
          }
          if (m.type === 'voice') {
            const sAv = m.imgSrc ? `<img src="${m.imgSrc}" style="width:38px;height:38px;border-radius:50%;object-fit:cover;">` : `<div style="width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#e74c3c,#c0392b);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:14px;">A</div>`;
            bHtml += `<div style="padding-left:14px;margin-bottom:10px;"><div style="background:#fff;border-radius:14px;padding:10px 14px;max-width:85%;box-shadow:0 1px 4px rgba(0,0,0,.08);display:flex;align-items:center;gap:10px;">${sAv}<div style="flex:1;"><div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;"><svg width="20" height="20" viewBox="0 0 20 20" fill="#c0392b"><polygon points="6,4 16,10 6,16"/></svg><div style="flex:1;height:24px;display:flex;align-items:center;gap:1px;">${Array.from({ length: 32 }, (_, i) => `<div style="width:2.5px;height:${6 + Math.sin(i * 0.7) * 8 + Math.random() * 4}px;background:${i < 18 ? '#c0392b' : '#ddd'};border-radius:2px;"></div>`).join('')}</div></div><div style="display:flex;align-items:center;gap:8px;"><svg width="16" height="16" viewBox="0 0 16 16" fill="#888"><rect x="5" y="3" width="2" height="10" rx="1"/><rect x="9" y="3" width="2" height="10" rx="1"/></svg><span style="font-size:12px;color:#888;">${m.duration || '0:06'}</span><span style="font-size:11px;color:#bbb;margin-left:auto;">${m.time || '5:52pm'}</span></div></div></div></div>`;
            return;
          }
          if (m.type === 'product') {
            if (m.isReply) bHtml += `<div style="display:flex;flex-direction:column;align-items:flex-end;margin-bottom:8px;padding-right:14px;"><div style="font-size:12px;color:#c0392b;margin-bottom:3px;display:flex;align-items:center;gap:3px;">↩ <span>${esc(m.replyLabel || 'Acharyaa')}</span></div><div style="background:#fde8e8;border-radius:14px 14px 4px 14px;padding:0;overflow:hidden;max-width:82%;box-shadow:0 1px 3px rgba(0,0,0,.08);"><div style="display:flex;gap:10px;padding:10px 12px;align-items:center;">${m.imgSrc ? `<img src="${m.imgSrc}" style="width:50px;height:50px;border-radius:8px;object-fit:cover;flex-shrink:0;">` : `<div style="width:50px;height:50px;border-radius:8px;background:#eee;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;">🕉️</div>`}<div><div style="font-size:14px;font-weight:700;color:#1a1a1a;">${esc(m.productName || 'Bal Ganesh Puja')}</div><div style="font-size:12px;margin-top:2px;"><span style="text-decoration:line-through;color:#999;">₹${esc(m.productOldPrice || '5,100.00')}</span> <span style="color:#c0392b;font-weight:600;">₹${esc(m.productNewPrice || '2100.00')}</span></div></div></div><div style="text-align:right;padding:0 12px 8px;font-size:11px;color:#999;">${m.time || '6:00pm'}</div></div></div>`;
            else bHtml += `<div style="padding-left:14px;margin-bottom:10px;"><div style="background:#fff;border-radius:14px;overflow:hidden;max-width:85%;box-shadow:0 1px 4px rgba(0,0,0,.1);">${m.imgSrc ? `<img src="${m.imgSrc}" style="width:100%;height:120px;object-fit:cover;display:block;">` : `<div style="width:100%;height:100px;background:linear-gradient(135deg,#fde8e8,#f5c6c6);display:flex;align-items:center;justify-content:center;font-size:36px;">🕉️</div>`}<div style="padding:12px 14px;"><div style="font-size:15px;font-weight:700;color:#1a1a1a;margin-bottom:4px;">${esc(m.productName || 'Bal Ganesh Puja')}</div><div style="font-size:13px;margin-bottom:4px;"><span style="text-decoration:line-through;color:#999;">Rs. ${esc(m.productOldPrice || '5,100.00')}</span> <span style="color:#c0392b;font-weight:600;">Rs. ${esc(m.productNewPrice || '2100.00')}</span></div><div style="font-size:12px;color:#666;margin-bottom:10px;">Specifically performed to overcome obstacles...</div><div style="border-top:1px solid #f0e0e0;padding-top:10px;text-align:center;"><span style="font-size:13px;color:#c0392b;font-weight:600;">📎 Book Your Puja</span></div></div></div></div>`;
            return;
          }
          if (isSent) bHtml += `<div style="display:flex;flex-direction:column;align-items:flex-end;margin-bottom:5px;padding-right:14px;"><div style="background:#fde8e8;border-radius:14px 14px 4px 14px;padding:10px 14px;max-width:82%;box-shadow:0 1px 3px rgba(0,0,0,.07);"><div style="font-size:14.5px;color:#1a1a1a;line-height:1.5;word-break:break-word;white-space:pre-line;">${txt}</div><div style="text-align:right;margin-top:4px;display:flex;align-items:center;justify-content:flex-end;gap:4px;">${edited}<span style="font-size:11px;color:#999;">${m.time}</span>${tick}</div></div></div>`;
          else bHtml += `<div style="display:flex;flex-direction:column;align-items:flex-start;margin-bottom:5px;padding-left:14px;"><div style="background:#fff;border-radius:14px 14px 14px 4px;padding:10px 14px;max-width:82%;box-shadow:0 1px 3px rgba(0,0,0,.07);"><div style="font-size:14.5px;color:#1a1a1a;line-height:1.5;word-break:break-word;white-space:pre-line;">${txt}</div><div style="text-align:right;margin-top:4px;display:flex;align-items:center;justify-content:flex-end;gap:4px;">${edited}<span style="font-size:11px;color:#999;">${m.time}</span></div></div></div>`;
        });
        let topContext = '';
        if (im === 'reply') topContext = `<div style="background:#fde8e8;border-top:1px solid #f5c6c6;border-bottom:1px solid #f5c6c6;padding:8px 14px;display:flex;align-items:center;gap:10px;"><svg width="18" height="16" viewBox="0 0 18 16" fill="#c0392b"><path d="M7 3L1 8l6 5V9.5C11 9.5 15 11 16 15c0-6-4-8-9-8V3z"/></svg><div style="flex:1;"><div style="font-size:12px;color:#c0392b;font-weight:600;">${esc($('aa-replyto')?.value || 'Reply')}</div><div style="font-size:11px;color:#999;">${esc($('aa-replysub')?.value || 'Photos')}</div></div><svg width="18" height="18" viewBox="0 0 18 18" fill="none" onclick="$('aa-inputmode').value='normal';aaBuild();"><circle cx="9" cy="9" r="8" stroke="#ccc" stroke-width="1.3"/><line x1="6" y1="6" x2="12" y2="12" stroke="#ccc" stroke-width="1.3"/><line x1="12" y1="6" x2="6" y2="12" stroke="#ccc" stroke-width="1.3"/></svg></div>`;
        else if (im === 'edit') topContext = `<div style="background:#fff5f5;border-top:1px solid #f5c6c6;border-bottom:1px solid #f5c6c6;padding:8px 14px;display:flex;align-items:center;gap:10px;"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M11 2l3 3-8 8H3v-3l8-8z" stroke="#c0392b" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg><div style="flex:1;"><div style="font-size:12px;color:#c0392b;font-weight:600;">Edit Message</div><div style="font-size:12px;color:#666;">${esc($('aa-editcontent')?.value || 'Hi Astrologer')}</div></div><svg width="18" height="18" viewBox="0 0 18 18" fill="none" onclick="$('aa-inputmode').value='normal';aaBuild();"><circle cx="9" cy="9" r="8" stroke="#ccc" stroke-width="1.3"/><line x1="6" y1="6" x2="12" y2="12" stroke="#ccc" stroke-width="1.3"/><line x1="12" y1="6" x2="6" y2="12" stroke="#ccc" stroke-width="1.3"/></svg></div>`;

        const appInH = isIOS ? 80 : 66;
        const kbHeight = window._showKeyboard ? (SAFE_BOT - appInH) : 0;
        const kbHtml = window._showKeyboard ? (isIOS ? iOS_KB(window._globalTheme === 'dark') : Android_KB(window._globalTheme === 'dark')) : '';

        const aaInStyle = `background:#fff;border-top:1px solid #f0e0e0;padding:10px 14px ${isIOS ? '32px' : '12px'};display:flex;align-items:center;min-height:76px;gap:10px;width:100%;box-sizing:border-box;`;
        const aaInExport = `<div style="${aaInStyle}"><div style="flex:1;background:#f5f5f5;border-radius:24px;padding:9px 16px;font-size:15px;color:#c0bbb4;">Type here...</div><div style="width:40px;height:40px;border-radius:50%;background:#c0392b;display:flex;align-items:center;justify-content:center;"><svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>`;
        const aaInNoExport = `<div style="${aaInStyle}"><div style="flex:1;background:#f5f5f5;border-radius:24px;padding:0 16px;min-height:38px;display:flex;align-items:center;position:relative;"><textarea id="aa-in-fld" placeholder="Type here..." oninput="window.aaDraft=this.value" onkeydown="if(event.key==='Enter' && !event.shiftKey) { event.preventDefault(); aaUiSend(this.value); }" style="width:100%;height:22px;background:transparent;border:none;outline:none;font-size:15px;color:#1a1a1a;resize:none;font-family:inherit;line-height:22px;padding:0;margin:0;">${String(window.aaDraft || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')}</textarea><div onclick="aaUiToggle()" style="background:${aaQm === 'sent' ? '#c0392b' : '#8e8e93'};color:#fff;font-size:9px;font-weight:800;padding:2px 6px;border-radius:10px;cursor:pointer;margin-left:4px;white-space:nowrap;user-select:none;">${aaQm === 'sent' ? 'USER' : 'ASTRO'}</div></div><div onclick="aaUiSend(this.previousElementSibling.querySelector('textarea').value)" style="width:40px;height:40px;border-radius:50%;background:#c0392b;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;"><svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>`;
        const ibar = `<div style="position:absolute;bottom:0;left:0;right:0;width:100%;background:#fff;z-index:110;box-shadow: 0 -1px 4px rgba(0,0,0,0.03);"><div>${topContext}</div><div style="transform:translateY(-${kbHeight}px)"><div class="export-only" style="width:100%;">${aaInExport}</div><div class="no-export">${aaInNoExport}</div></div><div style="position:absolute;bottom:0;left:0;right:0;">${kbHtml}${isIOS ? HOME_IND() : ANDROID_HOME()}</div></div>`;
        const sbarbg = 'linear-gradient(135deg,#c0392b,#e74c3c)';
        const sbar = isIOS ? `<div style="height:${isIOS ? 54 : 36}px;background:${sbarbg};display:flex;align-items:flex-end;justify-content:space-between;padding:0 24px 9px;position:relative;z-index:6;"><span style="font-size:15.5px;font-weight:600;color:#fff;">${sbT}</span><div style="display:flex;align-items:center;gap:6px;">${SB_ICONS_WHITE}</div></div>` : `<div style="height:${isIOS ? 54 : 36}px;background:${sbarbg};display:flex;align-items:flex-end;justify-content:space-between;padding:0 16px 7px;position:relative;z-index:6;"><span style="font-size:14px;font-weight:600;color:#fff;">${sbT}</span><div style="display:flex;align-items:center;gap:5px;">${SB_ICONS_WHITE}</div></div>`;
        const hdr = `<div style="background:${sbarbg};display:flex;align-items:center;padding:6px 14px 12px;gap:12px;height:52px;box-sizing:border-box;"><svg width="11" height="20" viewBox="0 0 11 20" fill="none"><path d="M9.5 1L1 10l8.5 9" stroke="white" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>${aaAv(42)}<div style="flex:1;min-width:0;"><div style="font-size:17px;font-weight:700;color:#fff;line-height:1.2;">${name}</div><div style="font-size:12.5px;color:#ffd700;margin-top:1px;font-weight:500;">${timer}</div></div><div style="display:flex;align-items:center;gap:16px;"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h4A1.5 1.5 0 0 1 16 5.5V7" stroke="white" stroke-width="1.6" stroke-linecap="round"/><path d="M13 3v2" stroke="white" stroke-width="1.6" stroke-linecap="round"/><path d="M11.5 19h8.5a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v2.5" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 11h4v4h-4z" stroke="white" stroke-width="1.4" stroke-linejoin="round"/><circle cx="18" cy="13" r="1.2" fill="white"/><circle cx="6.5" cy="17.5" r="5" stroke="white" stroke-width="1.8"/><path d="M6.5 15v5M4 17.5h5" stroke="white" stroke-width="1.8" stroke-linecap="round"/></svg><div style="background:transparent;border:1.5px solid #fff;border-radius:20px;padding:4px 10px;"><span style="font-size:12px;font-weight:600;color:#fff;">End Chat</span></div></div></div>`;
        sc.style.background = '#f8f4f4';
        const di = isIOS ? DI() : ANDROID_CAM();
        sc.style.background = '#f8f4f4';
        sc.innerHTML = `${di}${sbar}${hdr}<div id="aa-cs" style="position:absolute;top:${(isIOS ? 54 : 36) + 52}px;left:0;right:0;bottom:${appInH + kbHeight}px;overflow-x:hidden;overflow-y:auto;background:${wp} #f8f4f4;"><div style="padding:20px 0 12px;display:flex;flex-direction:column;width:100%;box-sizing:border-box;">${bHtml}</div></div>${ibar}`;

        setTimeout(() => { const cs = sc.querySelector('#aa-cs'); if (cs) cs.scrollTop = cs.scrollHeight; }, 30);
      }
      window.aaBuild = function () { saveFocus(); aaBuildList(); aaRender(); restoreFocus(); };
      window.aaSetOS = function (os) { aaOS = os; aaBuild(); };
      window.aaAddMsg = aaAddMsg; window.aaDelMsg = aaDelMsg; window.aaSetMT = aaSetMT; window.aaUpF = aaUpF; window.aaMv = aaMv; window.aaLoadMsgImg = aaLoadMsgImg; window.aaToggleQ = aaToggleQ; window.aaQuickSend = aaQuickSend; window.aaUiSend = aaUiSend; window.aaUiToggle = aaUiToggle; window.aaLoadAv = aaLoadAv; window.aaDL = aaDL;
      _builders['aa'] = window.aaBuild;
    }

    /* ══ KOI URANAI BLOCK ══ */
    {
      let kuMsgs = [{ id: 1, type: 'sent', text: '元彼と復縁したいんですが、可能性はありますか？' }, { id: 2, type: 'recv', text: '来月の12日に彼から連絡がくるから、待っていて。' }];
      window._kuMsgs = kuMsgs;
      let kuNid = 3, kuOS = 'ios', kuQm = 'sent'; window.kuDraft = '';
      function kuUiToggle() { kuQm = kuQm === 'sent' ? 'recv' : 'sent'; kuRender(); setTimeout(() => { const inp = document.querySelector('#ku-screen input[type="text"]'); if (inp) inp.focus(); }, 40); setTimeout(() => { const inp = document.querySelector('#ku-screen input[type="text"]'); if (inp) inp.focus(); }, 40); }
      function kuUiSend(txt) { if (!txt.trim()) return; kuMsgs.push({ id: kuNid++, type: kuQm, text: txt.trim() }); window.kuDraft = ''; kuBuild(); setTimeout(() => { const inp = document.querySelector('#ku-screen input[type="text"]'); if (inp) inp.focus(); }, 40); }
      function kuParseT(s) { const m = (s || '').trim().match(/^(\d{1,2}):(\d{2})$/); return m ? +m[1] * 60 + +m[2] : null; }
      function kuFmtT(t) { const h = Math.floor(t / 60) % 12 || 12, m = String(t % 60).padStart(2, '0'), ap = t < 720 ? 'AM' : 'PM'; return `${h}:${m} ${ap}`; }
      function kuTimes() { const b = kuParseT($('ku-time')?.value) ?? 269; return kuMsgs.map((_, i) => kuFmtT(b + i)); }
      function kuAddMsg(type) { kuMsgs.push({ id: kuNid++, type, text: 'メッセージを入力...' }); kuBuild(); setTimeout(() => $('ku-msg-list').scrollTop = 99999, 30); }
      function kuDelMsg(id) { kuMsgs = kuMsgs.filter(m => m.id !== id); kuBuild(); }
      function kuSetType(id, t) { kuMsgs = kuMsgs.map(m => m.id === id ? { ...m, type: t } : m); kuBuild(); }
      function kuUpTxt(id, v) { kuMsgs = kuMsgs.map(m => m.id === id ? { ...m, text: v } : m); kuRender(); }
      function kuMv(i, d) { const j = i + d; if (j < 0 || j >= kuMsgs.length) return;[kuMsgs[i], kuMsgs[j]] = [kuMsgs[j], kuMsgs[i]]; kuBuild(); }
      function kuToggleQ() { kuQm = kuQm === 'sent' ? 'recv' : 'sent'; $('ku-qmode-btn').textContent = kuQm === 'sent' ? 'Me' : 'Reader'; kuRender(); }
      function kuQuickSend() { const inp = $('ku-qinp'), txt = inp.value.trim(); if (!txt) return; kuUiSend(txt); inp.value = ''; }
      function kuDL(w) { exportPhone('ku-screen', 'ku-shell', 'koiuranai', w, kuOS === 'ios'); }
      function kuBuildList() {
        const times = kuTimes(), list = $('ku-msg-list'); list.innerHTML = '';
        kuMsgs.forEach((m, i) => {
          const d = document.createElement('div'); d.className = 'mi';
          d.draggable = true;
          d.ondragstart = (e) => handleDragStart(e, 'ku', i);
          d.ondragover = handleDragOver;
          d.ondragend = handleDragEnd;
          d.ondrop = (e) => handleDrop(e, 'ku', i);
          d.innerHTML = `<div class="mih"><div class="tgl"><button class="tb ${m.type === 'recv' ? 'mr' : ''}" onclick="kuSetType(${m.id},'recv')">Reader</button><button class="tb ${m.type === 'sent' ? 'ms' : ''}" onclick="kuSetType(${m.id},'sent')">User</button></div><div class="mia"><button id="wa-bup-${m.id}" class="ab mact-up">↑</button><button id="wa-bdn-${m.id}" class="ab mact-dn">↓</button><button id="wa-bdel-${m.id}" class="ab mact-del">✕</button></div></div><textarea id="wa-ta-${m.id}" class="ta" oninput="kuUpTxt(${m.id},this.value)">${m.text}</textarea><div style="font-size:10px;color:#444;margin-top:3px;">⏱ ${times[i]}</div>`;
          d.querySelector('.mact-up').onclick = () => kuMv(i, -1); d.querySelector('.mact-dn').onclick = () => kuMv(i, 1); d.querySelector('.mact-del').onclick = () => kuDelMsg(m.id);
          list.appendChild(d);
        });
      }
      function kuRender() {
        const sc = $('ku-screen'); if (!sc) return;
        const times = kuTimes(), rName = $('ku-name')?.value || 'Sakura', rSub = $('ku-sub')?.value || 'Love Tarot', pts = $('ku-pts')?.value || '830', isIOS = kuOS === 'ios';
        const lastT = times.length ? times[times.length - 1].replace(/ AM| PM/, '') : '4:31';
        const sbar = isIOS ? `<div style="height:54px;background:#e8e4dc;display:flex;align-items:flex-end;justify-content:space-between;padding:0 24px 9px;position:relative;z-index:6;"><span style="font-size:15.5px;font-weight:600;color:#1a1a1a;">${lastT}</span><div style="display:flex;align-items:center;gap:6px;">${SB_ICONS_DARK}</div></div>` : `<div style="height:36px;background:#e8e4dc;display:flex;align-items:flex-end;justify-content:space-between;padding:0 16px 7px;position:relative;z-index:6;"><span style="font-size:14px;font-weight:600;color:#1a1a1a;">${lastT}</span><div style="display:flex;align-items:center;gap:5px;">${SB_ICONS_DARK}</div></div>`;
        const hdr = `<div style="background:#e8e4dc;display:flex;align-items:center;padding:6px 16px 10px;gap:10px;border-bottom:1px solid #d8d4cc;height:52px;box-sizing:border-box;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg><div style="flex:1;min-width:0;"><div style="font-family:Georgia,serif;font-size:22px;font-weight:700;color:#1a1a1a;line-height:1.1;">${rName}</div><div style="font-size:12px;color:#888;margin-top:1px;">${rSub}</div></div><div style="background:#b8942a;color:#1a1a1a;border-radius:20px;padding:6px 14px;font-size:14px;font-weight:700;display:flex;align-items:center;gap:5px;box-shadow:0 1px 3px rgba(0,0,0,0.1);"><span style="font-size:16px;">★</span><span>${pts}</span></div></div>`;

        let bHtml = '';
        kuMsgs.forEach((m, i) => {
          const isSent = m.type === 'sent', isLast = !kuMsgs[i + 1] || kuMsgs[i + 1].type !== m.type;
          const txt = m.text.replace(/\n/g, '<br>');
          const sR = isLast ? '18px 18px 4px 18px' : '18px', rR = isLast ? '4px 18px 18px 18px' : '18px', mb = isLast ? '8px' : '2px';
          if (isSent) bHtml += `<div style="align-self:flex-end;max-width:76%;margin-bottom:${mb};display:flex;flex-direction:column;align-items:flex-end;"><div style="background:#cec8be;border-radius:${sR};padding:12px 16px;font-size:16px;line-height:1.5;color:#1a1a1a;word-break:break-word;">${txt}</div><span style="font-size:11px;color:#b0aa9f;margin-top:3px;padding-right:4px;">${times[i]}</span></div>`;
          else bHtml += `<div style="align-self:flex-start;max-width:83%;margin-bottom:${mb};display:flex;flex-direction:column;align-items:flex-start;"><div style="background:#fff;border-radius:${rR};padding:12px 16px;font-size:16px;line-height:1.5;color:#1a1a1a;word-break:break-word;box-shadow:0 1px 2px rgba(0,0,0,.06);">${txt}</div><span style="font-size:11px;color:#aaa;margin-top:3px;padding-left:4px;">${times[i]}</span></div>`;
        });
        sc.style.background = '#e8e4dc';
        const appInH = isIOS ? 72 : 60;
        const kbHeight = window._showKeyboard ? (SAFE_BOT - appInH) : 0;
        const kbHtml = window._showKeyboard ? (isIOS ? iOS_KB(window._globalTheme === 'dark') : Android_KB(window._globalTheme === 'dark')) : '';

        const kuInStyle = `height:72px;background:#e8e4dc;border-top:1px solid #d8d4cc;display:flex;align-items:center;gap:10px;padding:0 16px ${isIOS ? '24px' : '12px'};width:100%;box-sizing:border-box;`;
        const kuInExport = `<div style="${kuInStyle}"><div style="flex:1;background:#fff;border-radius:24px;border:1px solid #d8d4cc;padding:9px 16px;font-size:15px;color:#c0bbb4;">Type your message...</div><div style="width:38px;height:38px;border-radius:50%;background:#b8942a;display:flex;align-items:center;justify-content:center;"><svg width="18" height="18" viewBox="0 0 24 24" fill="#1a1a1a"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>`;
        const kuInNoExport = `<div style="${kuInStyle}"><div style="flex:1;background:#fff;border-radius:24px;border:1px solid #d8d4cc;padding:0 12px 0 16px;min-height:36px;display:flex;align-items:center;position:relative;gap:6px;"><textarea id="ku-in-fld" placeholder="Type your message..." oninput="window.kuDraft=this.value" onkeydown="if(event.key==='Enter' && !event.shiftKey) { event.preventDefault(); kuUiSend(this.value); }" style="flex:1;height:22px;background:transparent;border:none;outline:none;font-size:15px;color:#1a1a1a;resize:none;font-family:inherit;line-height:22px;padding:0;margin:0;">${String(window.kuDraft || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')}</textarea><div onclick="kuUiToggle()" style="background:${kuQm === 'sent' ? '#b8942a' : '#8e8e93'};color:#1a1a1a;font-size:9px;font-weight:700;padding:2px 6px;border-radius:10px;cursor:pointer;white-space:nowrap;user-select:none;flex-shrink:0;">${kuQm === 'sent' ? 'USER' : 'READER'}</div></div><div onclick="kuUiSend(this.previousElementSibling.querySelector('textarea').value)" style="width:38px;height:38px;border-radius:50%;background:#b8942a;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;"><svg width="18" height="18" viewBox="0 0 24 24" fill="#1a1a1a"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>`;

        const inputH = `<div style="position:absolute;bottom:0;left:0;right:0;width:100%;z-index:110;"><div style="transform:translateY(-${kbHeight}px)"><div class="export-only">${kuInExport}</div><div class="no-export">${kuInNoExport}</div></div><div style="position:absolute;bottom:0;left:0;right:0;">${kbHtml}${isIOS ? HOME_IND() : ANDROID_HOME()}</div></div>`;
        const di = isIOS ? DI() : ANDROID_CAM();
        sc.innerHTML = `${di}${sbar}${hdr}<div id="ku-cs" style="position:absolute;top:${(isIOS ? 54 : 36) + 52}px;left:0;right:0;bottom:${appInH + kbHeight}px;overflow-x:hidden;overflow-y:auto;"><div style="padding:8px 16px 16px;display:flex;flex-direction:column;width:100%;box-sizing:border-box;"><div style="text-align:center;margin:6px 0 14px;"><span style="background:#d5d1ca;color:#888;font-size:12px;padding:4px 16px;border-radius:12px;">Today</span></div>${bHtml}</div></div>${inputH}`;


        setTimeout(() => { const cs = sc.querySelector('#ku-cs'); if (cs) cs.scrollTop = cs.scrollHeight; }, 30);
      }
      window.kuBuild = function () { saveFocus(); kuBuildList(); kuRender(); restoreFocus(); };
      window.kuAddMsg = kuAddMsg; window.kuDelMsg = kuDelMsg; window.kuSetType = kuSetType; window.kuUpTxt = kuUpTxt; window.kuMv = kuMv; window.kuToggleQ = kuToggleQ; window.kuQuickSend = kuQuickSend; window.kuUiSend = kuUiSend; window.kuUiToggle = kuUiToggle; window.kuDL = kuDL;
      _builders['ku'] = window.kuBuild;
    }

    /* ══ INIT ══ */
    (function () {
      // Standard setGlobalOS is already defined above
      setTimeout(() => {
        APPS.forEach(k => { if (window._builders && window._builders[k]) { const pw = $('pw-' + k); if (pw) pw.style.display = 'none'; try { window._builders[k](); } catch (e) { console.warn('init', k, e); } } });
        switchApp('wa');
        updateDLButtons('wa');
      }, 80);
    })();




    /* ═══════════════════════════════════════════════════════════
       ANIMATION STUDIO v3 — 60fps, MP4, Crystal Clear
       Uses: html2canvas frame capture → FFmpeg.wasm → MP4
    ═══════════════════════════════════════════════════════════ */

    let _animSpd = 'normal';
    let _animFmt = 'mp4';
    let _animRunning = false;
    let _animAbort = false;
    let _ffmpegLoaded = false;
    let _ffmpeg = null;

    const ANIM_SPEEDS = {
      slow: { gap: 2500, typingDur: 1800, label: '2.5s' },
      normal: { gap: 1500, typingDur: 1000, label: '1.5s' },
      fast: { gap: 800, typingDur: 500, label: '0.8s' }
    };

    /* ── Status helpers ── */
    function animSetStatus(msg, running) {
      const el = $('anim-status');
      if (!el) return;
      el.textContent = msg;
      el.className = 'anim-status' + (running ? ' running' : '');
    }
    function animSetProgress(pct, label) {
      const wrap = $('anim-prog-wrap');
      const fill = $('anim-prog-fill');
      if (!wrap || !fill) return;
      if (pct > 0) {
        wrap.style.display = 'block';
        fill.style.width = Math.min(100, pct * 100) + '%';
      } else {
        wrap.style.display = 'none';
        fill.style.width = '0%';
      }
      if (label) animSetStatus(label, true);
    }

    /* ── Speed / format setters ── */
    function setAnimSpd(spd, el) {
      _animSpd = spd;
      document.querySelectorAll('.spd-btn').forEach(b => b.classList.remove('spd-on'));
      el.classList.add('spd-on');
      const dur = ANIM_SPEEDS[spd].typingDur;
      const sl = $('typing-dur'); if (sl) sl.value = dur;
      const sv = $('typing-dur-val'); if (sv) sv.textContent = dur + 'ms';
    }
    function setAnimFmt(fmt, el) {
      _animFmt = fmt;
      document.querySelectorAll('.fmt-btn').forEach(b => b.classList.remove('fmt-on'));
      el.classList.add('fmt-on');
    }

    /* ── Sound ── */
    function animSound(isSent) {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.frequency.value = isSent ? 880 : 700;
        o.type = 'sine';
        g.gain.setValueAtTime(0.05, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
        o.start(); o.stop(ctx.currentTime + 0.1);
      } catch (e) { }
    }

    /* ── Chat scroll ── */
    function getAnimChatScroll() {
      return document.getElementById(_currentApp + '-cs');
    }

    /* ── Typing bubble ── */
    function buildTypingBubble() {
      const isDark = _globalTheme === 'dark';
      if (_currentApp === 'sc') {
        const name = ($('snap-name')?.value || 'Them').toUpperCase();
        const inFill = isDark ? '#1a1a1a' : '#f2f2f2';
        const d = document.createElement('div');
        d.id = 'anim-typing-bubble';
        d.style.cssText = 'display:flex;gap:10px;align-items:center;padding-left:14px;margin-bottom:8px;';
        d.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
              <div style="width:36px;height:36px;border-radius:50%;overflow:hidden;border:2px solid #24D181;background:#e9edef;display:flex;align-items:center;justify-content:center;">${window.snapAv ? window.snapAv(36) : ''}</div>
              <div style="font-size:8.5px;font-weight:800;color:#24D181;text-transform:uppercase;font-family:Roboto,sans-serif;">${name}</div>
           </div>
           <div style="background:${inFill};padding:6px 10px;border-radius:12px;display:flex;gap:3px;">
             <span class="tdot" style="width:5px;height:5px;"></span><span class="tdot" style="width:5px;height:5px;"></span><span class="tdot" style="width:5px;height:5px;"></span>
           </div>`;
        return d;
      }
      const colors = {
        wa: '#fff', ig: '#efefef', im: '#e9e9eb',
        fb: '#f0f0f0', tl: '#fff', aa: '#fff', ku: '#fff'
      };
      const bg = colors[_currentApp] || '#eee';
      const d = document.createElement('div');
      d.id = 'anim-typing-bubble';
      d.style.cssText = 'display:flex;align-items:flex-end;padding-left:14px;margin-bottom:6px;';
      d.innerHTML = '<div style="background:' + bg + ';border-radius:18px 18px 18px 4px;'
        + 'padding:11px 15px;display:flex;gap:4px;align-items:center;'
        + 'box-shadow:0 1px 3px rgba(0,0,0,.08);">'
        + '<span class="tdot"></span><span class="tdot"></span><span class="tdot"></span>'
        + '</div>';
      return d;
    }

    /* ══════════════════════════════════════════
       CORE ANIMATION RUNNER
       Steps:
       1. Full render → all messages visible
       2. Find bubble container via tool-cs id
       3. Get all msg elements (skip date label)
       4. Hide all via opacity+transform
       5. Reveal each with fade+upward animation
       6. Insert typing dots before recv msgs
    ══════════════════════════════════════════ */
    async function runAnimEngine(onFrame, onProgress) {
      // Rebuild to ensure clean state
      const buildFn = window[_currentApp + 'Build'];
      if (buildFn) buildFn();
      await new Promise(r => setTimeout(r, 150));

      const cs = getAnimChatScroll();
      if (!cs) { animSetStatus('❌ Chat scroll not found'); return false; }

      const bubblesWrap = cs.querySelector('div');
      if (!bubblesWrap) { animSetStatus('❌ Bubble container not found'); return false; }

      // Collect message elements (not date labels)
      const allChildren = Array.from(bubblesWrap.children);
      const msgEls = allChildren.filter(el => {
        const st = el.style;
        // Date labels: text-align center, single span child, no alignSelf
        const isDateLabel = (st.textAlign === 'center') ||
          (el.children.length === 1 && el.children[0].tagName === 'SPAN' && !st.alignSelf && !st.display);
        return !isDateLabel;
      });

      if (!msgEls.length) { animSetStatus('⚠ No messages to animate'); return false; }

      const useTyping = ($('opt-typing') || { checked: true }).checked;
      const useScroll = ($('opt-scroll') || { checked: true }).checked;
      const useSound = ($('opt-sound') || { checked: false }).checked;
      const typingDur = parseInt(($('typing-dur') || { value: '1000' }).value) || 1000;
      const cfg = ANIM_SPEEDS[_animSpd];

      /* Hide all messages instantly (no transition) */
      msgEls.forEach(el => {
        el.style.transition = 'none';
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px) scale(0.97)';
      });

      cs.scrollTop = 0;
      if (onFrame) await onFrame(); // capture initial blank state

      let _scrollTid = null;
      const smartScroll = (targetEl) => {
        if (!useScroll || !targetEl) return;
        if (_scrollTid) clearTimeout(_scrollTid);
        _scrollTid = setTimeout(() => {
          const csRect = cs.getBoundingClientRect();
          const elRect = targetEl.getBoundingClientRect();
          const OFFSET = 35; // optimal spacing from bottom
          if (elRect.bottom + OFFSET > csRect.bottom) {
            const overflow = (elRect.bottom + OFFSET) - csRect.bottom;
            cs.scrollTo({
              top: cs.scrollTop + overflow,
              behavior: 'smooth'
            });
          }
        }, 50);
      };

      /* Animate message by message */
      for (let i = 0; i < msgEls.length; i++) {
        if (_animAbort) break;

        const el = msgEls[i];

        /* Detect recv vs sent */
        const elStyle = el.getAttribute('style') || '';
        const isRecv = elStyle.includes('flex-start') ||
          (elStyle.includes('padding-left') && !elStyle.includes('padding-right:14') && !elStyle.includes('flex-end'));

        /* Typing bubble for received */
        if (isRecv && useTyping) {
          const typingEl = buildTypingBubble();
          typingEl.style.opacity = '0';
          typingEl.style.transform = 'translateY(6px)';
          typingEl.style.transition = 'none';
          bubblesWrap.insertBefore(typingEl, el);

          /* Fade in typing */
          await new Promise(r => setTimeout(r, 16));
          typingEl.style.transition = 'opacity .2s ease, transform .2s ease';
          typingEl.style.opacity = '1';
          typingEl.style.transform = 'translateY(0)';

          /* Capture typing frames */
          if (useScroll) smartScroll(typingEl);
          if (onFrame) {
            const typingFrames = Math.ceil(typingDur / (1000 / 60));
            for (let f = 0; f < typingFrames; f++) {
              if (_animAbort) break;
              await onFrame();
              await new Promise(r => setTimeout(r, 1000 / 60));
            }
          } else {
            await new Promise(r => setTimeout(r, typingDur));
          }

          if (_animAbort) { if (bubblesWrap.contains(typingEl)) bubblesWrap.removeChild(typingEl); break; }
          bubblesWrap.removeChild(typingEl);
        }

        /* Reveal message: fade + upward movement */
        /* Step 1: set start position */
        el.style.transition = 'none';
        el.style.opacity = '0';
        el.style.transform = 'translateY(12px) scale(0.97)';

        await new Promise(r => setTimeout(r, 16)); // 1 frame

        /* Step 2: apply animation */
        el.style.transition = 'opacity 0.32s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.32s cubic-bezier(0.34,1.3,0.64,1)';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0px) scale(1)';

        if (useSound) animSound(!isRecv);
        if (useScroll) {
          await new Promise(r => setTimeout(r, 50));
          smartScroll(el);
        }

        if (onProgress) onProgress((i + 1) / msgEls.length, i + 1, msgEls.length);

        /* Capture reveal frames (320ms at 60fps = ~19 frames) */
        if (onFrame) {
          const revealFrames = Math.ceil(320 / (1000 / 60));
          for (let f = 0; f < revealFrames; f++) {
            if (_animAbort) break;
            await onFrame();
            await new Promise(r => setTimeout(r, 1000 / 60));
          }
        }

        /* Wait between messages */
        if (i < msgEls.length - 1 && !_animAbort) {
          if (onFrame) {
            const waitFrames = Math.ceil(cfg.gap / (1000 / 60));
            for (let f = 0; f < waitFrames; f++) {
              if (_animAbort) break;
              await onFrame();
              await new Promise(r => setTimeout(r, 1000 / 60));
            }
          } else {
            await new Promise(r => setTimeout(r, cfg.gap));
          }
        }
      }
      return true;
    }

    /* ══ PREVIEW (no recording) ══ */
    async function animPreview() {
      if (_animRunning) return;
      _animRunning = true;
      _animAbort = false;

      $('btn-preview').disabled = true;
      $('btn-export').disabled = true;
      $('btn-stop').style.display = 'block';
      animSetStatus('▶ Animating...', true);
      animSetProgress(0);

      const ok = await runAnimEngine(null, (pct, cur, total) => {
        animSetStatus('▶ Message ' + cur + ' / ' + total, true);
        animSetProgress(pct);
      });

      _animRunning = false;
      $('btn-preview').disabled = false;
      $('btn-export').disabled = false;
      $('btn-stop').style.display = 'none';

      if (_animAbort) {
        animSetStatus('⏹ Stopped');
        /* Restore visibility */
        const cs = getAnimChatScroll();
        if (cs) {
          const wrap = cs.querySelector('div');
          if (wrap) Array.from(wrap.children).forEach(el => {
            el.style.transition = 'none';
            el.style.opacity = '1';
            el.style.transform = 'none';
          });
        }
      } else {
        animSetStatus('✅ Preview done!');
      }
      animSetProgress(0);
    }

    /* ══ STOP ══ */
    function animStop() { _animAbort = true; }

    /* ══ LOAD FFMPEG (via CDN) ══ */
    async function loadFFmpeg() {
      if (_ffmpegLoaded) return true;
      if (typeof FFmpeg === 'undefined') {
        animSetStatus('⏺ Loading FFmpeg core...', true);
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@ffmpeg/ffmpeg@0.11.6/dist/ffmpeg.min.js';
        document.head.appendChild(script);
        await new Promise(r => script.onload = r);
      }
      try {
        const { createFFmpeg } = FFmpeg;
        _ffmpeg = createFFmpeg({ log: false });
        await _ffmpeg.load();
        _ffmpegLoaded = true;
        return true;
      } catch (e) {
        console.error(e);
        animSetStatus('❌ FFmpeg failed (Needs absolute server/COOP headers)');
        return false;
      }
    }

    /* ══ VIDEO EXPORT — 1080×1920 High Quality ══ */
    /* ── IMAGE EXPORT (RESTORED) ── */
    function updateDLButtons(app) {
      // Left empty securely since button logic might be embedded directly
    }

    async function exportPhone(screenId, shellId, appName, withMockup, isIOS) {
      try {
        const el = document.getElementById(withMockup ? shellId : screenId);
        if (!el) return alert('Screen not found!');

        /* ── Hide interactive UI (labels, toggles) for clean export ── */
        document.body.classList.add('exporting');
        await new Promise(r => setTimeout(r, 100));

        const cs = document.getElementById(appName === 'fb' ? 'fb-cs' : (appName.substring(0, 2) + '-cs'));
        let oldO = ''; if (cs) { oldO = cs.style.overflowY; cs.style.overflowY = 'hidden'; }

        const w = document.createElement('div');
        w.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.8);color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;z-index:999999;';
        w.innerText = '📸 Generating ' + (withMockup ? 'Mockup' : 'UI') + ' Image...';
        document.body.appendChild(w);

        // Crisp resolution scaling
        const targetW = withMockup ? 1080 : 800;
        const scale = Math.max(3, targetW / el.offsetWidth); // Higher scale for better quality

        // backgroundColor: null ensures transparency for mockups
        const canvas = await html2canvas(el, {
          scale,
          useCORS: true,
          allowTaint: true,
          backgroundColor: withMockup ? null : '#ffffff',
          logging: false
        });

        if (cs) cs.style.overflowY = oldO;
        document.body.removeChild(w);
        document.body.classList.remove('exporting'); /* Restore UI */

        const a = document.createElement('a');
        a.href = canvas.toDataURL('image/png');
        a.download = `chatstudio_${appName}_${withMockup ? 'mockup' : 'ui'}.png`;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
      } catch (e) {
        document.body.classList.remove('exporting');
        console.error(e); alert('Failed to export image.');
      }
    }

    /* ── VIDEO EXPORT: Records the live CSS animation using screen capture ── */
    /* No html2canvas during export. The same smooth preview IS the video. */
    async function animExport() {
      if (_animRunning) return;
      if (!window.MediaRecorder) { animSetStatus('❌ MediaRecorder not supported.'); return; }

      _animRunning = true; _animAbort = false;
      $('btn-preview').disabled = true; $('btn-export').disabled = true; $('btn-stop').style.display = 'block';
      animSetProgress(0);

      try {
        /* ── Step 1: Start screen capture ── */
        animSetStatus('📺 Select "This Tab" in the sharing prompt...', true);
        let displayStream;
        try {
          displayStream = await navigator.mediaDevices.getDisplayMedia({
            video: { displaySurface: 'browser', frameRate: { ideal: 60, max: 60 }, width: { ideal: 3840 }, height: { ideal: 2160 } },
            audio: false,
            preferCurrentTab: true
          });
        } catch (e) {
          throw new Error('Screen share cancelled — please try again and click "Share"');
        }

        /* ── Step 2: Pipe screen → off-screen canvas → recorder ── */
        const vEl = document.createElement('video');
        vEl.srcObject = displayStream; vEl.muted = true; vEl.playsInline = true;
        await new Promise(r => { vEl.onloadedmetadata = r; setTimeout(r, 800); });
        await vEl.play();

        const OUT_W = 1080, OUT_H = 1920;
        const offCanvas = document.createElement('canvas');
        offCanvas.width = OUT_W; offCanvas.height = OUT_H;
        const offCtx = offCanvas.getContext('2d');

        const mimeTypes = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
        const mimeType = mimeTypes.find(m => { try { return MediaRecorder.isTypeSupported(m); } catch (e) { return false; } }) || 'video/webm';
        const recorder = new MediaRecorder(offCanvas.captureStream(60), { mimeType, videoBitsPerSecond: 20_000_000 });
        const chunks = [];
        recorder.ondataavailable = e => { if (e.data?.size > 0) chunks.push(e.data); };
        recorder.start(100);

        /* ── Step 3: Run the draw loop ── */
        let rafId;
        const shell = document.getElementById(_currentApp + '-shell');

        const drawLoop = () => {
          if (_animAbort) return;
          rafId = requestAnimationFrame(drawLoop);
          if (!shell || !vEl.videoWidth) return;

          try {
            const rect = shell.getBoundingClientRect();
            // Convert element coords to video stream pixel coords
            const scaleX = vEl.videoWidth / window.innerWidth;
            const scaleY = vEl.videoHeight / window.innerHeight;
            const sx = rect.left * scaleX;
            const sy = rect.top * scaleY;
            const sw = rect.width * scaleX;
            const sh = rect.height * scaleY;

            if (sw <= 0 || sh <= 0) return;

            // Fit the phone into 1080x1920 with letterboxing
            const fit = Math.min(OUT_W / sw, OUT_H / sh);
            const dw = sw * fit, dh = sh * fit;
            const dx = (OUT_W - dw) / 2, dy = (OUT_H - dh) / 2;

            offCtx.clearRect(0, 0, OUT_W, OUT_H);
            offCtx.drawImage(vEl, sx, sy, sw, sh, dx, dy, dw, dh);
          } catch (e) { }
        };
        rafId = requestAnimationFrame(drawLoop);

        /* ── Step 4: Hide interactive UI & Cursor for clean export ── */
        document.body.classList.add('exporting');
        document.body.style.cursor = 'none'; // Hide mouse cursor
        await new Promise(r => setTimeout(r, 150)); // let CSS apply before capture starts

        /* ── Step 5: Play the actual animation ── */
        animSetStatus('⏺ Recording...', true);
        await runAnimEngine(null, (pct, cur, total) => {
          animSetStatus(`⏺ Recording — message ${cur}/${total}`, true);
          animSetProgress(pct * 0.85);
        });

        if (!_animAbort) {
          /* Hold last frame for 4 seconds */
          animSetStatus('⏺ Holding final frame...', true);
          await new Promise(r => setTimeout(r, 4000));
        }

        /* ── Step 5: Stop capture ── */
        cancelAnimationFrame(rafId);
        displayStream.getTracks().forEach(t => t.stop());
        recorder.stop();
        animSetProgress(0.9);

        /* ── Step 6: Assemble & Download ── */
        await new Promise((resolve, reject) => {
          recorder.onstop = async () => {
            try {
              const blob = new Blob(chunks, { type: mimeType });
              if (blob.size < 5000) { reject(new Error('Video too short — try again')); return; }

              let finalBlob = blob; let ext = 'webm';

              if (_animFmt === 'mp4') {
                animSetStatus('⏺ Converting to MP4...', true);
                const loaded = await loadFFmpeg();
                if (loaded) {
                  const { fetchFile } = FFmpeg;
                  _ffmpeg.FS('writeFile', 'in.webm', await fetchFile(blob));
                  await _ffmpeg.run('-i', 'in.webm', '-c:v', 'libx264', '-preset', 'superfast', '-pix_fmt', 'yuv420p', 'out.mp4');
                  const data = _ffmpeg.FS('readFile', 'out.mp4');
                  finalBlob = new Blob([data.buffer], { type: 'video/mp4' });
                  ext = 'mp4';
                } else {
                  animSetStatus('⚠ MP4 needs Python server. Saved as WebM instead.', true);
                  await new Promise(r => setTimeout(r, 3000));
                }
              }

              const url = URL.createObjectURL(finalBlob);
              const a = document.createElement('a'); a.href = url;
              a.download = `chat_studio_${_currentApp}_1080x1920.${ext}`;
              document.body.appendChild(a); a.click(); document.body.removeChild(a);
              setTimeout(() => URL.revokeObjectURL(url), 2000);
              resolve(finalBlob.size);
            } catch (e) { reject(e); }
          };
          recorder.onerror = reject;
          setTimeout(() => reject(new Error('Recorder timed out')), 90000);
        }).then(size => {
          animSetProgress(1);
          animSetStatus(`✅ Done! ${Math.round(size / 1024)}KB — Smooth 60fps video saved.`, false);
          setTimeout(() => animSetProgress(0), 5000);
        });

      } catch (err) {
        console.error('Export error:', err);
        animSetStatus('❌ ' + err.message, false);
        animSetProgress(0);
      } finally {
        document.body.classList.remove('exporting');
        document.body.style.cursor = 'auto'; // Restore mouse cursor
        _animRunning = false;
        $('btn-preview').disabled = false; $('btn-export').disabled = false; $('btn-stop').style.display = 'none';
      }
    }
    /* ═══ end Animation Studio v3 ═══ */


  

    let _gvCropCb = null, _cropX = 0, _cropY = 0, _cropS = 1, _startX = 0, _startY = 0, _isDragging = false;
    window.openCropper = function (file, cb) {
      _gvCropCb = cb;
      const url = URL.createObjectURL(file);
      const img = document.getElementById('gv-crop-img');
      img.onload = () => {
        const scaleToFit = Math.max(300 / img.naturalWidth, 300 / img.naturalHeight);
        const zInp = document.getElementById('gv-crop-zoom');
        zInp.min = scaleToFit * 0.5;
        zInp.max = scaleToFit * 4.0;
        zInp.value = scaleToFit;
        _cropS = scaleToFit; _cropX = 0; _cropY = 0;
        updateCropTransform();
        document.getElementById('gv-cropper').style.display = 'flex';
      };
      img.src = url;
    };
    window.closeCropper = function () {
      document.getElementById('gv-cropper').style.display = 'none';
      document.getElementById('gv-crop-img').src = '';
      _gvCropCb = null;
    };
    window.saveCropper = function () {
      const img = document.getElementById('gv-crop-img');
      const canvas = document.createElement('canvas');
      canvas.width = 256; canvas.height = 256;
      const ctx = canvas.getContext('2d');
      const ratio = 256 / 300;
      ctx.fillStyle = '#111'; ctx.fillRect(0, 0, 256, 256);
      const px = (img.naturalWidth * _cropS) / 2;
      const py = (img.naturalHeight * _cropS) / 2;
      const targetX = 150 + _cropX - px;
      const targetY = 150 + _cropY - py;
      const targetW = img.naturalWidth * _cropS;
      const targetH = img.naturalHeight * _cropS;
      ctx.drawImage(img, targetX * ratio, targetY * ratio, targetW * ratio, targetH * ratio);
      canvas.toBlob((blob) => {
        if (_gvCropCb) _gvCropCb(URL.createObjectURL(blob));
        closeCropper();
      }, 'image/png', 1.0);
    };
    function updateCropTransform() { document.getElementById('gv-crop-img').style.transform = `translate(calc(-50% + ${_cropX}px), calc(-50% + ${_cropY}px)) scale(${_cropS})`; }
    document.getElementById('gv-crop-zoom').addEventListener('input', (e) => { _cropS = parseFloat(e.target.value); updateCropTransform(); });
    const stage = document.getElementById('gv-crop-stage');
    stage.addEventListener('pointerdown', (e) => { _isDragging = true; _startX = e.clientX - _cropX; _startY = e.clientY - _cropY; stage.style.cursor = 'grabbing'; });
    window.addEventListener('pointermove', (e) => { if (!_isDragging) return; _cropX = e.clientX - _startX; _cropY = e.clientY - _startY; updateCropTransform(); });
    window.addEventListener('pointerup', () => { if (_isDragging) { _isDragging = false; stage.style.cursor = 'grab'; } });
    stage.addEventListener('wheel', (e) => {
      e.preventDefault();
      const zoom = document.getElementById('gv-crop-zoom');
      const dir = e.deltaY < 0 ? 1 : -1;
      const step = parseFloat(zoom.max) * 0.05 * dir;
      let val = parseFloat(zoom.value) + step;
      val = Math.max(parseFloat(zoom.min), Math.min(parseFloat(zoom.max), val));
      zoom.value = val; _cropS = val; updateCropTransform();
    });
  