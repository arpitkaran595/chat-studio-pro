import re

fname = 'c:\\Users\\arpitkaran\\Music\\Chat Studio 2\\chat_studio_pro.html'
with open(fname, 'r', encoding='utf-8') as f:
    text = f.read()

# Pattern to replace from animExport() to the end of runAnimEngineExport
pattern = re.compile(r'async function animExport\(\) \{.*?(?=/\* ═══ end Animation Studio v3 ═══ \*/)', re.DOTALL)

replacement = """async function animExport() {
  if (_animRunning) return;
  if (!window.MediaRecorder) { animSetStatus('❌ MediaRecorder not supported.'); return; }

  _animRunning = true; _animAbort = false;
  $('btn-preview').disabled = true; $('btn-export').disabled = true; $('btn-stop').style.display = 'block';
  animSetProgress(0);

  try {
    // CAPTURE THE SHELL (Phone Casing) NOT JUST THE SCREEN!
    const sc = document.getElementById(_currentApp + '-shell');
    animSetStatus('⏺ Please select EXACTLY "This Tab" and click Share...', true);
    
    let displayStream;
    try {
      displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: { displaySurface: "browser", width: { ideal: 1920 }, height: { ideal: 1080 }, frameRate: { ideal: 60 } },
        audio: false, preferCurrentTab: true
      });
    } catch(e) { throw new Error('Screen recording cancelled'); }

    animSetStatus('⏺ Setting up capture...', true);
    
    const v = document.createElement('video');
    v.srcObject = displayStream; v.muted = true; v.playsInline = true;
    await new Promise(r => { v.onloadedmetadata = r; setTimeout(r, 1000); });
    v.play();

    const OUT_W = 1080, OUT_H = 1920;
    const canvas = document.createElement('canvas');
    canvas.width = OUT_W; canvas.height = OUT_H;
    const ctx = canvas.getContext('2d');

    const mimeTypes = ['video/webm;codecs=vp9,vp8,opus', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
    const mimeType = mimeTypes.find(m => { try { return MediaRecorder.isTypeSupported(m); } catch(e) { return false; } }) || 'video/webm';

    const stream = canvas.captureStream(60);
    const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 16_000_000 });
    const chunks = [];
    recorder.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };
    recorder.start(33);

    animSetStatus('⏺ Recording...', true);

    let raf;
    const drawFrame = () => {
      raf = requestAnimationFrame(drawFrame);
      if (_animAbort) return;

      const rect = sc.getBoundingClientRect();
      const scaleX = v.videoWidth / window.innerWidth;
      const scaleY = v.videoHeight / window.innerHeight;
      
      const sx = rect.left * scaleX; 
      const sy = Math.max(0, rect.top * scaleY);
      const sw = rect.width * scaleX; 
      const sh = rect.height * scaleY;
      
      const fitScale = Math.min(OUT_W / sw, OUT_H / sh);
      const dW = sw * fitScale; 
      const dH = sh * fitScale;
      const dX = (OUT_W - dW) / 2; 
      const dY = (OUT_H - dH) / 2;

      // Transparent Background! This creates a true, transparent video in WebM!
      ctx.clearRect(0, 0, OUT_W, OUT_H);
      
      try { ctx.drawImage(v, sx, sy, sw, sh, dX, dY, dW, dH); } catch(e){}
    };
    raf = requestAnimationFrame(drawFrame);

    // Run the smooth native CSS algorithm!
    await runAnimEngine(null, (pct, cur, total) => {
      animSetStatus(`⏺ Recording (Hardware smooth 60fps)...`, true);
      animSetProgress(pct * 0.88);
    });

    if (!_animAbort) {
      animSetStatus('⏺ Holding final frame...', true);
      await new Promise(r => setTimeout(r, 4000));
    }

    cancelAnimationFrame(raf);
    recorder.stop();
    displayStream.getTracks().forEach(t => t.stop());

    await new Promise(async (resolve, reject) => {
      recorder.onstop = async () => {
        try {
          const blob = new Blob(chunks, { type: mimeType });
          if (blob.size < 5000) { reject(new Error('Recording too short (try again)')); return; }

          let finalBlob = blob; let ext = 'webm';

          if (_animFmt === 'mp4') {
            animSetStatus('⏺ Transcoding MP4 (WebAssembly)...', true);
            const loaded = await loadFFmpeg();
            if (loaded) {
              const { fetchFile } = FFmpeg;
              _ffmpeg.FS('writeFile', 'in.webm', await fetchFile(blob));
              await _ffmpeg.run('-i', 'in.webm', '-c:v', 'libx264', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p', 'out.mp4');
              const data = _ffmpeg.FS('readFile', 'out.mp4');
              finalBlob = new Blob([data.buffer], { type: 'video/mp4' });
              ext = 'mp4';
            } else {
              animSetStatus('⚠ Server Headers Missing. MP4 blocked! Saved as WebM.', true);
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
      animSetStatus(`✅ Downloaded! (${Math.round(size/1024)}KB) Note: Only WebM has transparency.`, false);
      setTimeout(() => animSetProgress(0), 5000);
    });

  } catch(err) {
    if(err.message === 'Screen recording cancelled') animSetStatus('❌ Canceled by user', false);
    else { console.error('Export error:', err); animSetStatus('❌ ' + err.message, false); }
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
