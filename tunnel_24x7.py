"""
Chat Studio 2 - 24x7 Public HTTPS Tunnel (localhost.run via built-in OpenSSH)
Runs continuously in the background, auto-reconnects on drop, and always writes
the latest live public URL to GLOBAL_LINK.txt.
"""

import os
import re
import sys
import time
import subprocess
from pathlib import Path
from datetime import datetime

BASE_DIR = Path(__file__).parent
LINK_FILE = BASE_DIR / "GLOBAL_LINK.txt"
LOG_FILE = BASE_DIR / "tunnel_24x7.log"
URL_RE = re.compile(r"https://[a-zA-Z0-9.-]+\.lhr\.life")


def log(msg: str):
    ts = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    line = f"[{ts}] {msg}\n"
    try:
        with open(LOG_FILE, "a", encoding="utf-8", errors="replace") as f:
            f.write(line)
    except Exception:
        pass


def save_link(url: str):
    ts = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    content = (
        f"Chat Studio 2 - Live Global Link\n"
        f"================================\n"
        f"{url}\n\n"
        f"Local Link:  http://localhost:8765/\n"
        f"Updated At:  {ts}\n"
        f"Note: Free localhost.run links refresh on PC reboot or reconnect.\n"
        f"      Open this file anytime to get the latest active link.\n"
    )
    LINK_FILE.write_text(content, encoding="utf-8")
    log(f"LIVE GLOBAL URL: {url}")


def run_forever():
    ssh_exe = r"C:\Windows\System32\OpenSSH\ssh.exe"
    if not os.path.exists(ssh_exe):
        ssh_exe = "ssh"

    cmd = [
        ssh_exe,
        "-T",
        "-o", "StrictHostKeyChecking=no",
        "-o", "UserKnownHostsFile=NUL",
        "-o", "ServerAliveInterval=30",
        "-o", "ServerAliveCountMax=3",
        "-o", "ExitOnForwardFailure=yes",
        "-R", "80:127.0.0.1:8765",
        "nokey@localhost.run",
    ]

    log("24x7 Tunnel Manager started.")
    last_url = None

    while True:
        log("Starting SSH tunnel to localhost.run (127.0.0.1:8765)...")
        try:
            proc = subprocess.Popen(
                cmd,
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                text=True,
                encoding="utf-8",
                errors="replace",
                creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
            )
            assert proc.stdout is not None
            for line in proc.stdout:
                m = URL_RE.search(line)
                if m:
                    url = m.group(0)
                    if url != last_url:
                        last_url = url
                        save_link(url)
            code = proc.wait()
            log(f"SSH tunnel exited with code {code}. Reconnecting in 5 seconds...")
        except Exception as e:
            log(f"Tunnel error: {e}. Reconnecting in 5 seconds...")
        time.sleep(5)


if __name__ == "__main__":
    os.chdir(BASE_DIR)
    run_forever()
