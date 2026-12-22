"""
Chat Studio Pro - MP4 Conversion Server
========================================
This server does two things:
1. Serves the HTML file with required COOP/COEP headers (needed for FFmpeg.wasm)
2. Provides a /convert endpoint: accepts a WebM blob, converts it to MP4 using
   imageio-ffmpeg (which bundles its own FFmpeg binary — no system install needed!)

Usage: python start_mp4_server.py
       The browser will open automatically.
"""

import os
import sys
import time
import threading
import tempfile
import subprocess
import webbrowser
from pathlib import Path

PORT = 8765  # Using a unique port to avoid conflicts

# ── Try Flask first, fallback to stdlib if not available ──────────────────────
try:
    from flask import Flask, request, send_file, Response
    import imageio_ffmpeg
    FLASK_OK = True
except ImportError:
    FLASK_OK = False

# ── imageio_ffmpeg provides a bundled FFmpeg binary ───────────────────────────
def get_ffmpeg():
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        return None

def webm_to_mp4(webm_bytes: bytes) -> bytes:
    """Convert WebM bytes to MP4 bytes using bundled FFmpeg."""
    ffmpeg = get_ffmpeg()
    if not ffmpeg:
        raise RuntimeError("FFmpeg binary not found. Run: pip install imageio-ffmpeg")

    with tempfile.TemporaryDirectory() as tmpdir:
        inp  = os.path.join(tmpdir, "input.webm")
        outp = os.path.join(tmpdir, "output.mp4")

        with open(inp, "wb") as f:
            f.write(webm_bytes)

        cmd = [
            ffmpeg,
            "-y",
            "-i", inp,
            "-c:v", "libx264",
            "-preset", "fast",
            "-crf", "16",
            "-pix_fmt", "yuv420p",
            "-movflags", "+faststart",
            outp
        ]
        result = subprocess.run(cmd, capture_output=True)
        if result.returncode != 0:
            stderr = result.stderr.decode(errors="replace")
            raise RuntimeError(f"FFmpeg failed:\n{stderr}")

        with open(outp, "rb") as f:
            return f.read()


def run_flask_server():
    app = Flask(__name__, static_folder=".", static_url_path="")

    def add_cors_headers(response):
        response.headers["Cross-Origin-Opener-Policy"]   = "same-origin"
        response.headers["Cross-Origin-Embedder-Policy"] = "require-corp"
        response.headers["Access-Control-Allow-Origin"]  = "*"
        response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
        return response

    @app.after_request
    def after_request(response):
        return add_cors_headers(response)

    @app.route("/")
    def index():
        return send_file("chat_studio_pro.html")

    @app.route("/convert", methods=["POST", "OPTIONS"])
    def convert():
        if request.method == "OPTIONS":
            r = Response("", 204)
            return add_cors_headers(r)

        webm_bytes = request.data
        if not webm_bytes or len(webm_bytes) < 1000:
            return Response("Invalid or empty WebM data", 400)

        try:
            mp4_bytes = webm_to_mp4(webm_bytes)
            r = Response(mp4_bytes, 200, mimetype="video/mp4")
            r.headers["Content-Disposition"] = 'attachment; filename="chat_studio.mp4"'
            return add_cors_headers(r)
        except Exception as e:
            return Response(str(e), 500)

    @app.route("/ping")
    def ping():
        ffmpeg = get_ffmpeg()
        r = Response("pong" if ffmpeg else "no-ffmpeg", 200)
        return add_cors_headers(r)

    print("=" * 62)
    print(" 🚀  CHAT STUDIO PRO — MP4 SERVER")
    print("=" * 62)
    print(f"\n  Open in Chrome/Edge:  http://localhost:{PORT}/")
    print("\n  Keep this window open while using Chat Studio.")
    print("  Press Ctrl+C to stop.\n")
    print("=" * 62 + "\n")

    ffmpeg = get_ffmpeg()
    if ffmpeg:
        print(f"  ✅ FFmpeg ready: {os.path.basename(ffmpeg)}")
    else:
        print("  ⚠️  FFmpeg not found — MP4 conversion will fail.")
        print("     Run:  pip install imageio-ffmpeg")
    print()

    # Open browser after short delay (skip in headless/24x7 mode)
    if "--no-browser" not in sys.argv and os.environ.get("CHAT_STUDIO_NO_BROWSER") != "1":
        def open_browser():
            time.sleep(1.2)
            webbrowser.open(f"http://localhost:{PORT}/")
        threading.Thread(target=open_browser, daemon=True).start()

    app.run(host="0.0.0.0", port=PORT, debug=False, threaded=True)


def run_stdlib_server():
    """Fallback: simple stdlib server that adds COOP headers (no /convert)."""
    import http.server
    import socketserver

    class Handler(http.server.SimpleHTTPRequestHandler):
        def end_headers(self):
            self.send_header("Cross-Origin-Opener-Policy",   "same-origin")
            self.send_header("Cross-Origin-Embedder-Policy", "require-corp")
            self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
            super().end_headers()
        def log_message(self, fmt, *args):
            pass  # silence request logs

    print("=" * 62)
    print(" 🚀  CHAT STUDIO PRO — BASIC SERVER (no MP4 conversion)")
    print("=" * 62)
    print(f"\n  Open:  http://localhost:{PORT}/chat_studio_pro.html")
    print("  NOTE: Flask not installed — MP4 conversion disabled.")
    print("  Run:  pip install flask imageio-ffmpeg\n")

    if "--no-browser" not in sys.argv and os.environ.get("CHAT_STUDIO_NO_BROWSER") != "1":
        def open_browser():
            time.sleep(1.2)
            webbrowser.open(f"http://localhost:{PORT}/chat_studio_pro.html")
        threading.Thread(target=open_browser, daemon=True).start()

    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n  Server stopped.")


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    if hasattr(sys.stderr, "reconfigure"):
        sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    os.chdir(Path(__file__).parent)
    if FLASK_OK:
        run_flask_server()
    else:
        print("Flask not found. Installing...")
        subprocess.run([sys.executable, "-m", "pip", "install", "flask", "imageio-ffmpeg", "-q"])
        run_stdlib_server()
