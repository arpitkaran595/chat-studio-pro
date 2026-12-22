with open('chat_studio_pro.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

print("=== export-only / no-export lines ===")
for i, l in enumerate(lines):
    if 'export-only' in l or 'no-export' in l:
        print(f'{i+1}: {l[:120].rstrip()}')

print("\n=== waRender / waBuild line numbers ===")
for i, l in enumerate(lines):
    if 'waRender' in l or 'waBuild' in l:
        print(f'{i+1}: {l[:80].rstrip()}')
