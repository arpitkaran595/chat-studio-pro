import re

fname = 'c:\\Users\\arpitkaran\\Music\\Chat Studio 2\\chat_studio_pro.html'
with open(fname, 'r', encoding='utf-8') as f:
    code = f.read()

# Fix imRender missing isIOS
code = code.replace(
    'const headerName = isGroup ? grpName : name;',
    'const isIOS = imOS === \'ios\';\n        const headerName = isGroup ? grpName : name;'
)

# Fix bottom calculation for dynamic keyboard height
# In strings like: id="wa-cs" style="position:absolute;top:${SAFE_TOP + 52}px;left:0;right:0;bottom:${SAFE_BOT}px;
# We want to change bottom:${SAFE_BOT}px to bottom:${appInH + kbHeight}px
old_pattern = r'bottom:\$\{SAFE_BOT\}px'
new_pattern = r'bottom:${appInH + kbHeight}px'

count = len(re.findall(old_pattern, code))
print(f'Found {count} occurrences of bottom:${{SAFE_BOT}}px.')

code = re.sub(old_pattern, new_pattern, code)

with open(fname, 'w', encoding='utf-8') as f:
    f.write(code)

print('Patched successfully!')
