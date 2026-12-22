import re

fname = 'c:\\Users\\arpitkaran\\Music\\Chat Studio 2\\chat_studio_pro.html'
with open(fname, 'r', encoding='utf-8') as f:
    text = f.read()

# Find the exact pattern around Step 4
m = re.search(r'(/\* ── Step 4: Play the actual animation ── \*/\s*animSetStatus)', text)
if m:
    start = m.start()
    print('Found at char:', start)
    print('Context:', repr(text[start-5:start+200]))
    
    # Replace: add body class before Step 4
    old = text[start:start + len("/* ── Step 4: Play the actual animation ── */\n    animSetStatus('⏺ Recording...', true);")]
    print('OLD:', repr(old))
else:
    # Try to find the animSetStatus recording call
    m2 = re.search(r"animSetStatus\('⏺ Recording\.\.\.', true\)", text)
    if m2:
        print('Recording status found at char:', m2.start())
        print('Context:', repr(text[m2.start()-50:m2.start()+150]))
