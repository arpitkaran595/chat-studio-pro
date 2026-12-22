import re
import os

path = r'c:\Users\arpitkaran\Music\Chat Studio 2\chat_studio_pro.html'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. HTML INJECTION (Right before </body>)
cropper_html = """
<!-- GLOBAL CROPPER -->
<style>
#gv-cropper { position:fixed; top:0; left:0; right:0; bottom:0; background:rgba(0,0,0,0.85); backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px); z-index:999999; display:none; align-items:center; justify-content:center; flex-direction:column; user-select:none; }
#gv-crop-stage { position:relative; width:300px; height:300px; overflow:hidden; border-radius:12px; background:#111; touch-action:none; }
#gv-crop-img { position:absolute; transform-origin:center; transform:translate(-50%, -50%) scale(1); top:50%; left:50%; cursor:grab; pointer-events:none; min-width:10px; min-height:10px; }
#gv-crop-mask { position:absolute; top:0; left:0; width:100%; height:100%; box-shadow:0 0 0 9999px rgba(0,0,0,0.65); border-radius:50%; pointer-events:none; border:2px solid rgba(255,255,255,0.4); box-sizing:border-box; }
#gv-crop-controls { margin-top:24px; display:flex; flex-direction:column; align-items:center; gap:20px; width:300px; }
.gv-btn-row { display:flex; gap:12px; width:100%; }
.gv-btn { flex:1; padding:12px; border-radius:8px; border:none; cursor:pointer; font-weight:600; font-size:15px; transition:transform 0.1s; }
.gv-btn:active { transform:scale(0.97); }
.gv-btn.cancel { background:#333; color:#fff; }
.gv-btn.save { background:#00ff88; color:#000; }
input[type=range].gv-slider { -webkit-appearance:none; width:100%; height:4px; background:#444; border-radius:2px; outline:none; }
input[type=range].gv-slider::-webkit-slider-thumb { -webkit-appearance:none; width:20px; height:20px; background:#fff; border-radius:50%; cursor:pointer; box-shadow:0 2px 5px rgba(0,0,0,0.3); }
</style>
<div id="gv-cropper">
  <div style="font-size:20px; font-weight:600; color:#fff; margin-bottom:20px; letter-spacing:-0.4px;">Adjust Display Picture</div>
  <div id="gv-crop-stage">
     <img id="gv-crop-img" src="" draggable="false">
     <div id="gv-crop-mask"></div>
  </div>
  <div id="gv-crop-controls">
     <div style="display:flex; align-items:center; width:100%; gap:12px;">
       <span style="font-size:20px;color:#888;font-weight:300;">-</span>
       <input type="range" id="gv-crop-zoom" class="gv-slider" min="0.1" max="3" step="0.01" value="1">
       <span style="font-size:20px;color:#888;font-weight:300;">+</span>
     </div>
     <div class="gv-btn-row">
       <button class="gv-btn cancel" onclick="closeCropper()">Cancel</button>
       <button class="gv-btn save" onclick="saveCropper()">Apply Crop</button>
     </div>
  </div>
</div>
<script>
let _gvCropCb = null, _cropX = 0, _cropY = 0, _cropS = 1, _startX = 0, _startY = 0, _isDragging = false;
window.openCropper = function(file, cb) {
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
window.closeCropper = function() {
  document.getElementById('gv-cropper').style.display = 'none';
  document.getElementById('gv-crop-img').src = '';
  _gvCropCb = null;
};
window.saveCropper = function() {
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
window.addEventListener('pointerup', () => { if(_isDragging) { _isDragging = false; stage.style.cursor = 'grab'; } });
stage.addEventListener('wheel', (e) => {
  e.preventDefault();
  const zoom = document.getElementById('gv-crop-zoom');
  const dir = e.deltaY < 0 ? 1 : -1;
  const step = parseFloat(zoom.max) * 0.05 * dir;
  let val = parseFloat(zoom.value) + step;
  val = Math.max(parseFloat(zoom.min), Math.min(parseFloat(zoom.max), val));
  zoom.value = val; _cropS = val; updateCropTransform();
});
</script>
</body>
"""

if 'id="gv-cropper"' not in content:
    content = content.replace('</body>', cropper_html)

# 2. JS LOADAV REPLACEMENTS
# waLoadAv
wa_old = r"function waLoadAv(inp) { const f = inp.files[0]; if (!f) return; waAvSrc = URL.createObjectURL(f); $('wa-av-img').src = waAvSrc; $('wa-av-img').classList.add('show'); $('wa-av-ltr').style.display = 'none'; waBuild(); }"
wa_new = r"function waLoadAv(inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { waAvSrc = res; $('wa-av-img').src = waAvSrc; $('wa-av-img').classList.add('show'); $('wa-av-ltr').style.display = 'none'; waBuild(); inp.value=''; }); }"
content = content.replace(wa_old, wa_new)

# igLoadAv
ig_old = r"function igLoadAv(inp) { const f = inp.files[0]; if (!f) return; igAvSrc = URL.createObjectURL(f); $('ig-av-img').src = igAvSrc; $('ig-av-img').classList.add('show'); $('ig-av-ltr').style.display = 'none'; igBuild(); }"
ig_new = r"function igLoadAv(inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { igAvSrc = res; $('ig-av-img').src = igAvSrc; $('ig-av-img').classList.add('show'); $('ig-av-ltr').style.display = 'none'; igBuild(); inp.value=''; }); }"
content = content.replace(ig_old, ig_new)

# imLoadAv
im_old = r"function imLoadAv(key, inp) { const f = inp.files[0]; if (!f) return; imAvSrc = URL.createObjectURL(f); $('im-av-img').src = imAvSrc; $('im-av-img').classList.add('show'); $('im-av-ltr').style.display = 'none'; imBuild(); }"
im_new = r"function imLoadAv(key, inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { imAvSrc = res; $('im-av-img').src = imAvSrc; $('im-av-img').classList.add('show'); $('im-av-ltr').style.display = 'none'; imBuild(); inp.value=''; }); }"
content = content.replace(im_old, im_new)

# fbLoadAv
fb_old = r"function fbLoadAv(inp) { const f = inp.files[0]; if (!f) return; fbAvSrc = URL.createObjectURL(f); $('fb-av-img').src = fbAvSrc; $('fb-av-img').classList.add('show'); $('fb-av-ltr').style.display = 'none'; fbBuild(); }"
fb_new = r"function fbLoadAv(inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { fbAvSrc = res; $('fb-av-img').src = fbAvSrc; $('fb-av-img').classList.add('show'); $('fb-av-ltr').style.display = 'none'; fbBuild(); inp.value=''; }); }"
content = content.replace(fb_old, fb_new)

# fbLoadMyAv (this might be present under Messenger. Let's find it. If it exists, replace using regex)
content = re.sub(r"function fbLoadMyAv\(inp\)\s*\{\s*const f = inp\.files\[0\];\s*if \(\!f\) return;\s*fbMyAvSrc = URL\.createObjectURL\(f\);\s*\$\('fb-my-av'\)\.src = fbMyAvSrc;\s*\$\('fb-my-av'\)\.classList\.add\('show'\);\s*fbBuild\(\);\s*\}",
r"function fbLoadMyAv(inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { fbMyAvSrc = res; $('fb-my-av').src = fbMyAvSrc; $('fb-my-av').classList.add('show'); fbBuild(); inp.value=''; }); }", content)

# tlLoadAv
tl_old = r"function tlLoadAv(inp) { const f = inp.files[0]; if (!f) return; tlAvSrc = URL.createObjectURL(f); $('tl-av-img').src = tlAvSrc; $('tl-av-img').classList.add('show'); $('tl-av-ltr').style.display = 'none'; tlBuild(); }"
tl_new = r"function tlLoadAv(inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { tlAvSrc = res; $('tl-av-img').src = tlAvSrc; $('tl-av-img').classList.add('show'); $('tl-av-ltr').style.display = 'none'; tlBuild(); inp.value=''; }); }"
content = content.replace(tl_old, tl_new)

# aaLoadAv
aa_old = r"function aaLoadAv(inp) { const f = inp.files[0]; if (!f) return; aaAvSrc = URL.createObjectURL(f); $('aa-av-img').src = aaAvSrc; $('aa-av-img').classList.add('show'); $('aa-av-ltr').style.display = 'none'; aaBuild(); }"
aa_new = r"function aaLoadAv(inp) { const f = inp.files[0]; if (!f) return; window.openCropper(f, (res) => { aaAvSrc = res; $('aa-av-img').src = aaAvSrc; $('aa-av-img').classList.add('show'); $('aa-av-ltr').style.display = 'none'; aaBuild(); inp.value=''; }); }"
content = content.replace(aa_old, aa_new)

with open(path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Cropper Injected Successfully!")
