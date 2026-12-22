fname = 'c:\\Users\\arpitkaran\\Music\\Chat Studio 2\\chat_studio_pro.html'
with open(fname, 'r', encoding='utf-8') as f:
    text = f.read()

# ─────────────────────────────────────────────────────────────
# FIX 1: iOS WhatsApp header icons — wrong order/icons
# Current: Video-camera-broken, Phone (only 2 icons)
# Correct: Phone, Video, Three-dots (3 icons, matching reference)
# ─────────────────────────────────────────────────────────────
OLD_IOS_ICONS = '<div style=\\"display:flex;gap:20px;\\"><svg width=\\"26\\" height=\\"19\\" viewBox=\\"0 0 26 19\\" fill=\\"${hdrIco}\\"><path d=\\"M16 7V3a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v13a1 0 0 0 1 1h13a1 0 0 0 1-1v-4l7 4V3l-7 4z\\"/></svg><svg width=\\"22\\" height=\\"22\\" viewBox=\\"0 0 22 22\\" fill=\\"${hdrIco}\\"><path d=\\"M4.3 1.5a.8.8 0 0 0-1.2-.1L2 2.5C1.4 3.1 1.2 3.9 1.4 4.6a20 20 0 0 0 4.8 7.7 20 20 0 0 0 7.7 4.8c.7.2 1.5 0 2.1-.6l1.1-1.1a.8.8 0 0 0-.1-1.2L14.4 12a.8.8 0 0 0-.7-.1l-2.5.6a2 2 0 0 1-1.9-.5L6.7 9.4a2 2 0 0 1-.5-1.9l.6-2.5A.8.8 0 0 0 6.7 4L4.3 1.5z\\"/></svg></div>'

# Simpler: search for the actual characters in the file
old_ios = ('<div style="display:flex;gap:20px;">'
           '<svg width="26" height="19" viewBox="0 0 26 19" fill="${hdrIco}">'
           '<path d="M16 7V3a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v13a1 0 0 0 1 1h13a1 0 0 0 1-1v-4l7 4V3l-7 4z"/>'
           '</svg>'
           '<svg width="22" height="22" viewBox="0 0 22 22" fill="${hdrIco}">'
           '<path d="M4.3 1.5a.8.8 0 0 0-1.2-.1L2 2.5C1.4 3.1 1.2 3.9 1.4 4.6a20 20 0 0 0 4.8 7.7 20 20 0 0 0 7.7 4.8c.7.2 1.5 0 2.1-.6l1.1-1.1a.8.8 0 0 0-.1-1.2L14.4 12a.8.8 0 0 0-.7-.1l-2.5.6a2 2 0 0 1-1.9-.5L6.7 9.4a2 2 0 0 1-.5-1.9l.6-2.5A.8.8 0 0 0 6.7 4L4.3 1.5z"/>'
           '</svg></div>')

new_ios = ('<div style="display:flex;gap:20px;align-items:center;">'
           # Phone icon
           '<svg width="22" height="22" viewBox="0 0 22 22" fill="${hdrIco}">'
           '<path d="M4.3 1.5a.8.8 0 0 0-1.2-.1L2 2.5C1.4 3.1 1.2 3.9 1.4 4.6a20 20 0 0 0 4.8 7.7 20 20 0 0 0 7.7 4.8c.7.2 1.5 0 2.1-.6l1.1-1.1a.8.8 0 0 0-.1-1.2L14.4 12a.8.8 0 0 0-.7-.1l-2.5.6a2 2 0 0 1-1.9-.5L6.7 9.4a2 2 0 0 1-.5-1.9l.6-2.5A.8.8 0 0 0 6.7 4L4.3 1.5z"/>'
           '</svg>'
           # Video icon
           '<svg width="26" height="19" viewBox="0 0 26 19" fill="${hdrIco}">'
           '<path d="M16 7V3a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-4l7 4V3l-7 4z"/>'
           '</svg>'
           # Three dots
           '<svg width="5" height="18" viewBox="0 0 5 18" fill="${hdrIco}">'
           '<circle cx="2.5" cy="2" r="2.1"/><circle cx="2.5" cy="9" r="2.1"/><circle cx="2.5" cy="16" r="2.1"/>'
           '</svg>'
           '</div>')

if old_ios in text:
    text = text.replace(old_ios, new_ios, 1)
    print('FIX 1: iOS header icons replaced OK')
else:
    print('FIX 1: FAILED - could not find iOS icons pattern!')
    # Debug: search for part of it
    import re
    m = re.search(r'display:flex;gap:20px.*?</div>', text)
    if m: print('Found partial:', repr(m.group(0)[:200]))

# ─────────────────────────────────────────────────────────────
# FIX 2: Add CSS to hide .no-export elements during screen-capture export
# ─────────────────────────────────────────────────────────────
old_css = '.export-only { display: none; }'
new_css = ('.export-only { display: none; }\n'
           '    /* Screen-capture export mode: hide interactive elements */\n'
           '    body.exporting .no-export { display: none !important; }\n'
           '    body.exporting .export-only { display: block !important; width: 100%; }')

if old_css in text:
    text = text.replace(old_css, new_css, 1)
    print('FIX 2: Export CSS added OK')
else:
    print('FIX 2: FAILED - could not find .export-only CSS!')

# ─────────────────────────────────────────────────────────────
# FIX 3: In animExport(), add body.exporting class before recording, remove after
# ─────────────────────────────────────────────────────────────
old_step4 = "    /* ─── Step 4: Play the actual animation ─── */\n    animSetStatus('⏺ Recording...', true);\n    await runAnimEngine(null, (pct, cur, total) => {"
new_step4 = ("    /* ─── Step 4: Hide interactive UI elements for clean export ─── */\n"
             "    document.body.classList.add('exporting');\n"
             "    /* Small delay so CSS applies before recording starts */\n"
             "    await new Promise(r => setTimeout(r, 100));\n\n"
             "    /* ─── Step 5: Play the actual animation ─── */\n"
             "    animSetStatus('⏺ Recording...', true);\n"
             "    await runAnimEngine(null, (pct, cur, total) => {")

if old_step4 in text:
    text = text.replace(old_step4, new_step4, 1)
    print('FIX 3: exporting class injection OK')
else:
    print('FIX 3: FAILED - searching for alternate pattern...')
    if "Step 4: Play the actual animation" in text:
        # Try without the exact whitespace
        import re
        m = re.search(r'/\* ── Step 4: Play the actual animation ── \*/', text)
        if m: print('  Found at char', m.start())

# ─────────────────────────────────────────────────────────────
# FIX 4: Remove exporting class in the finally block
# ─────────────────────────────────────────────────────────────
old_finally = ("  } finally {\n"
               "    _animRunning = false;\n"
               "    $('btn-preview').disabled = false; $('btn-export').disabled = false; $('btn-stop').style.display = 'none';\n"
               "  }\n"
               "}")

new_finally = ("  } finally {\n"
               "    document.body.classList.remove('exporting');\n"
               "    _animRunning = false;\n"
               "    $('btn-preview').disabled = false; $('btn-export').disabled = false; $('btn-stop').style.display = 'none';\n"
               "  }\n"
               "}")

if old_finally in text:
    text = text.replace(old_finally, new_finally, 1)
    print('FIX 4: finally cleanup OK')
else:
    print('FIX 4: FAILED - could not find finally block')

with open(fname, 'w', encoding='utf-8') as f:
    f.write(text)

print('\nAll done!')
