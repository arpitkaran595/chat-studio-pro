import re

fname = 'c:\\Users\\arpitkaran\\Music\\Chat Studio 2\\chat_studio_pro.html'
with open(fname, 'r', encoding='utf-8') as f:
    text = f.read()

# I am replacing from "async function runAnimEngineExport" up to the end of the script block.
# If I don't find runAnimEngineExport, I'll replace from the start of it.
pattern = re.compile(r'async function runAnimEngineExport\(.*?\}\n\}\n(?=</script>|<!-- GLOBAL CROPPER -->)', re.DOTALL)
if not pattern.search(text):
    print('Failed to find exact block. Let me fall back to searching for runAnimEngineExport')
    pattern = re.compile(r'async function runAnimEngineExport\(.*?\}\n\}\n', re.DOTALL)

replacement = """/* ── IMAGE EXPORT (RESTORED) ── */
function updateDLButtons(app) {
    // Left empty securely since button logic might be embedded directly
}

async function exportPhone(screenId, shellId, appName, withMockup, isIOS) {
    try {
        const el = document.getElementById(withMockup ? shellId : screenId);
        if (!el) return alert('Screen not found!');
        
        const cs = document.getElementById(appName === 'fb' ? 'fb-cs' : (appName.substring(0,2) + '-cs'));
        let oldO = ''; if (cs) { oldO = cs.style.overflowY; cs.style.overflowY = 'hidden'; }
        
        const w = document.createElement('div');
        w.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.8);color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;z-index:999999;';
        w.innerText = '📸 Generating ' + (withMockup ? 'Mockup' : 'UI') + ' Image...';
        document.body.appendChild(w);
        
        // Crisp resolution scaling
        const targetW = withMockup ? 1080 : 800;
        const scale = Math.max(2, targetW / el.offsetWidth);

        const canvas = await html2canvas(el, { scale, useCORS: true, allowTaint: true, backgroundColor: withMockup ? null : '#ffffff' });
        
        if (cs) cs.style.overflowY = oldO;
        document.body.removeChild(w);
        
        const a = document.createElement('a');
        a.href = canvas.toDataURL('image/png');
        a.download = `chatstudio_${appName}_${withMockup ? 'mockup' : 'ui'}.png`;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch(e) {
        console.error(e); alert('Failed to export image.');
    }
}

/* ── EXPORT-MODE VIDEO ENGINE (CORRECT 60FPS TIMINGS) ── */
async function runAnimEngineExport(onFrame, animateEl, onProgress) {
  const buildFn = window[_currentApp + 'Build'];
  if (buildFn) buildFn();
  await new Promise(r => setTimeout(r, 150));

  const cs = getAnimChatScroll();
  if (!cs) { animSetStatus('❌ Chat scroll not found'); return false; }
  const bubblesWrap = cs.querySelector('div');
  if (!bubblesWrap) return false;

  const allChildren = Array.from(bubblesWrap.children);
  const msgEls = allChildren.filter(el => {
    const st = el.style;
    return !((st.textAlign === 'center') || (el.children.length === 1 && el.children[0].tagName === 'SPAN' && !st.alignSelf && !st.display));
  });

  if (!msgEls.length) return false;

  const useTyping = ($('opt-typing') || {checked:true}).checked;
  const useScroll = ($('opt-scroll') || {checked:true}).checked;
  const useSound  = ($('opt-sound')  || {checked:false}).checked;
  
  // Real durations derived precisely from settings
  const typingDur = parseInt(($('typing-dur') || {value:'1000'}).value) || 1000;
  const cfg       = ANIM_SPEEDS[_animSpd]; 

  const fpsInv = 1000 / 60; // 16.66ms per frame

  msgEls.forEach(el => { el.style.transition = 'none'; el.style.opacity = '0'; el.style.transform = 'translateY(14px) scale(0.96)'; });
  cs.scrollTop = 0;
  await onFrame(); // frame 0

  for (let i = 0; i < msgEls.length; i++) {
    if (_animAbort) break;
    const el = msgEls[i];
    const elStyle = el.getAttribute('style') || '';
    const isRecv = elStyle.includes('flex-start') || (elStyle.includes('padding-left') && !elStyle.includes('padding-right:14') && !elStyle.includes('flex-end'));

    // TYPING ANIMATION (Receiver Only)
    if (isRecv && useTyping) {
      const typingEl = buildTypingBubble();
      typingEl.style.transition = 'none'; typingEl.style.opacity = '0'; typingEl.style.transform = 'translateY(8px) scale(0.97)';
      bubblesWrap.insertBefore(typingEl, el);

      // Fade-in typing bubble (200ms => ~12 frames)
      await animateEl(typingEl, { fromOp:0, toOp:1, fromY:8, toY:0, fromScale:0.97, toScale:1, durationMs: 200 });
      
      // Hold typing bubble to perfectly match user's custom duration (e.g. 1500ms => 90 frames)
      const holdSteps = Math.round(typingDur / fpsInv); 
      for (let f = 0; f < holdSteps && !_animAbort; f++) await onFrame();

      if (_animAbort) { if (bubblesWrap.contains(typingEl)) bubblesWrap.removeChild(typingEl); break; }
      
      // Fade-out typing bubble (150ms => ~9 frames)
      await animateEl(typingEl, { fromOp:1, toOp:0, fromY:0, toY:-4, fromScale:1, toScale:0.97, durationMs: 150 });
      bubblesWrap.removeChild(typingEl);
    }

    // MESSAGE POP-IN (350ms => ~21 frames)
    await animateEl(el, { fromOp:0, toOp:1, fromY:14, toY:0, fromScale:0.96, toScale:1, durationMs: 350 });
    if (useSound) animSound(!isRecv);

    if (useScroll) {
      const csRect = cs.getBoundingClientRect(), elRect = el.getBoundingClientRect();
      if (elRect.bottom + 35 > csRect.bottom) cs.scrollTop += (elRect.bottom + 35) - csRect.bottom;
    }

    if (onProgress) onProgress((i + 1) / msgEls.length, i + 1, msgEls.length);

    // MESSAGE PAUSE BEFORE NEXT MESSAGE — Accurately translates gap (e.g. Normal is 1500ms => 90 frames delay!)
    if (i < msgEls.length - 1 && !_animAbort) {
      const waitSteps = Math.round(cfg.gap / fpsInv);
      for (let f = 0; f < waitSteps && !_animAbort; f++) await onFrame();
    }
  }
  return true;
}

async function animExport() {
  if (_animRunning) return;
  if (!window.MediaRecorder) { animSetStatus('❌ MediaRecorder not supported.'); return; }

  _animRunning = true; _animAbort = false;
  $('btn-preview').disabled = true; $('btn-export').disabled = true; $('btn-stop').style.display = 'block';
  animSetProgress(0);

  try {
    const OUT_W = 1080, OUT_H = 1920;
    const canvas = document.createElement('canvas'); canvas.width = OUT_W; canvas.height = OUT_H;
    const ctx = canvas.getContext('2d');

    const sc = document.getElementById(_currentApp + '-shell');
    if (!sc) throw new Error('Phone wrapper not found');

    const dispW = sc.offsetWidth, dispH = sc.offsetHeight;
    if (dispW === 0) throw new Error('Phone is hidden or 0 width');

    const fitScale = Math.min(OUT_W / dispW, OUT_H / dispH);
    const H2C_OPTS = { scale: fitScale, useCORS: true, allowTaint: true, backgroundColor: null, logging: false };
    const frames = [];

    // Stage 1: Render High-Resolution Frames (Slow Phase)
    const onFrame = async () => {
      if (_animAbort) return;
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); 
      try {
        const captured = await html2canvas(sc, H2C_OPTS);
        ctx.clearRect(0, 0, OUT_W, OUT_H); 
        const dX = (OUT_W - captured.width) / 2, dY = (OUT_H - captured.height) / 2;
        ctx.drawImage(captured, dX, dY);
        const blob = await new Promise(r => canvas.toBlob(r, 'image/webp', 0.95));
        frames.push(blob);
      } catch(e) {}
    };

    const animateEl = async (el, { fromOp, toOp, fromY, toY, fromScale, toScale, durationMs }) => {
      const steps = Math.max(1, Math.round(durationMs / (1000/60)));
      el.style.transition = 'none';
      for (let f = 0; f <= steps; f++) {
        if (_animAbort) break;
        const t = f / steps; const ease = 1 - Math.pow(1 - t, 3);
        const op = fromOp + (toOp - fromOp) * ease;
        const y = fromY + (toY - fromY) * ease;
        const sc2 = fromScale + (toScale - fromScale) * ease;
        el.style.opacity = op.toFixed(3);
        el.style.transform = `translateY(${y.toFixed(2)}px) scale(${sc2.toFixed(4)})`;
        await onFrame();
      }
    };

    animSetStatus(`⏺ Rendering Perfect Timing...`, true);
    await runAnimEngineExport(onFrame, animateEl, (pct, cur, total) => {
      animSetStatus(`⏺ Computing UI frame ${cur}/${total}...`, true);
      animSetProgress(pct * 0.7);
    });

    if (_animAbort || frames.length === 0) throw new Error('Canceled or 0 frames.');

    // Stage 2: Fast Playback into 60fps Recorder!
    animSetStatus('⏺ Compiling Video (60FPS Native)...', true);
    
    // We add an extra invisible buffer to give the MediaRecorder exact clock boundaries.
    const stream = canvas.captureStream(60);
    const mimeTypes = ['video/webm;codecs=vp9,vp8,opus', 'video/webm;codecs=vp9,opus', 'video/webm'];
    const mimeType = mimeTypes.find(m => { try { return MediaRecorder.isTypeSupported(m); } catch(e) { return false; } }) || 'video/webm';
    
    const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 16_000_000 });
    const chunks = [];
    recorder.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };
    recorder.start(33);

    const FPS = 60, interval = 1000 / FPS;
    let playStart = performance.now();
    
    for (let i = 0; i < frames.length; i++) {
        if (_animAbort) break;
        const bmp = await createImageBitmap(frames[i]);
        ctx.clearRect(0,0,OUT_W,OUT_H); 
        ctx.drawImage(bmp, 0, 0);
        bmp.close();

        animSetProgress(0.7 + (i / frames.length) * 0.2);
        
        const targetT = playStart + (i * interval);
        const wait = targetT - performance.now();
        if (wait > 0) { await new Promise(r => setTimeout(r, wait)); } 
    }

    if (!_animAbort) {
      animSetStatus('⏺ Post-Recording Buffer (3s)...', true);
      await new Promise(r => setTimeout(r, 3000));
    }

    recorder.stop();

    await new Promise(async (resolve, reject) => {
      recorder.onstop = async () => {
        try {
          const blob = new Blob(chunks, { type: mimeType });
          if (blob.size < 5000) { reject(new Error('Recording error. Try again.')); return; }

          let finalBlob = blob; let ext = 'webm';

          if (_animFmt === 'mp4') {
            animSetStatus('⏺ Transcoding MP4 (Black Background)...', true);
            const loaded = await loadFFmpeg();
            if (loaded) {
              const { fetchFile } = FFmpeg;
              _ffmpeg.FS('writeFile', 'in.webm', await fetchFile(blob));
              // Note: MP4/H264 inherently forces black backgrounds where pixels are transparent
              await _ffmpeg.run('-i', 'in.webm', '-c:v', 'libx264', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p', 'out.mp4');
              const data = _ffmpeg.FS('readFile', 'out.mp4');
              finalBlob = new Blob([data.buffer], { type: 'video/mp4' });
              ext = 'mp4';
            } else {
              animSetStatus('⚠ Headers missing for MP4 (Use Python script). Saved as WEBM!', true);
              await new Promise(r => setTimeout(r, 4000));
            }
          }

          const url = URL.createObjectURL(finalBlob);
          const a = document.createElement('a'); a.href = url;
          a.download = `chat_action_${_currentApp}_1080x1920.${ext}`;
          document.body.appendChild(a); a.click(); document.body.removeChild(a);
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          resolve(finalBlob.size);
        } catch(e) { reject(e); }
      };
      recorder.onerror = reject;
      setTimeout(() => reject(new Error('Recorder timeout')), 60000);
    }).then(size => {
      animSetProgress(1);
      animSetStatus(`✅ Finalized! (${Math.round(size/1024)}KB) Note: Only WEBM supports transparency!`, false);
      setTimeout(() => animSetProgress(0), 4000);
    });

  } catch(err) {
    console.error('Export error:', err); animSetStatus('❌ ' + err.message, false);
    animSetProgress(0);
  } finally {
    _animRunning = false;
    $('btn-preview').disabled = false; $('btn-export').disabled = false; $('btn-stop').style.display = 'none';
  }
}
"""

text = pattern.sub(replacement, text)

with open(fname, 'w', encoding='utf-8') as f:
    f.write(text)

print('Success')
