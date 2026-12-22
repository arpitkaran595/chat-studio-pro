import sys

fname = 'c:\\Users\\arpitkaran\\Music\\Chat Studio 2\\chat_studio_pro.html'
with open(fname, 'r', encoding='utf-8') as f:
    lines = f.readlines()

print(f'Total lines: {len(lines)}')

# Find both end markers
markers = [i for i, l in enumerate(lines) if 'end Animation Studio v3' in l]
print(f'End markers at lines: {[m+1 for m in markers]}')

if len(markers) < 2:
    print('Only one marker found - nothing to clean up')
    sys.exit(0)

first = markers[0]  # line index of first marker (the one we want to KEEP)
second = markers[1] # line index of second marker (the one we want to REMOVE along with old code before it)

# Keep everything up to and including first marker, then skip to after second marker
new_lines = lines[:first+1] + lines[second+1:]
print(f'Removing lines {first+2} to {second+1} ({second - first} lines of dead code)')

with open(fname, 'w', encoding='utf-8') as f:
    f.writelines(new_lines)

print(f'Done! New total lines: {len(new_lines)}')
