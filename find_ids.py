import os
os.environ['PYTHONIOENCODING'] = 'utf-8'
content = open(r'chat_studio_pro.html', encoding='utf-8', errors='ignore').read()
terms = ['id="anim-status"', 'id="btn-preview"', 'id="btn-export"', 'id="btn-stop"', 'anim-panel', 'probeLocalServer']
for term in terms:
    idx = content.find(term)
    if idx >= 0:
        linenum = content[:idx].count('\n') + 1
        print(f'{term}: line {linenum}')
    else:
        print(f'{term}: NOT FOUND')
