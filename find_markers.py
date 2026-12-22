with open('chat_studio_pro.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# Find where the new end marker was placed and where the old duplicate content starts
new_end = -1
old_end = -1
for i, l in enumerate(lines):
    if 'end Animation Studio v3' in l:
        if new_end == -1:
            new_end = i
        else:
            old_end = i

print(f'First end marker: line {new_end+1}')
print(f'Second end marker: line {old_end+1}')

# Show content around first end marker
print('\n--- Around first end marker ---')
for i in range(max(0, new_end-2), min(len(lines), new_end+8)):
    print(f'{i+1}: {repr(lines[i][:100])}')
