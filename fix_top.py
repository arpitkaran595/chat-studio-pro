import re

fname = 'c:\\Users\\arpitkaran\\Music\\Chat Studio 2\\chat_studio_pro.html'
with open(fname, 'r', encoding='utf-8') as f:
    code = f.read()

# Replace any occurrence of SAFE_TOP inside the renderers with (isIOS ? 54 : 36)
# except its own declaration.
def repl(m):
    return m.group(1) + "(isIOS ? 54 : 36)" + m.group(2)

# Using regex to find ${SAFE_TOP} or ${SAFE_TOP + XX}
# specifically inside template literals or math inside them.
code = re.sub(r'\$\{SAFE_TOP\}', r'${isIOS ? 54 : 36}', code)
code = re.sub(r'\$\{SAFE_TOP \+ (\d+)\}', r'${(isIOS ? 54 : 36) + \1}', code)

with open(fname, 'w', encoding='utf-8') as f:
    f.write(code)

print("Status Bar fixed!")
