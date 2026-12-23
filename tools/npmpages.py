# Build public/npmpage/<pkg>.html: an npm-style page with the package's README, for the showcase viewer
# (npmjs.com cannot be framed). Usage: python tools/npmpages.py <showcase dir>
import json, re, subprocess, sys, urllib.request, html, datetime

root = sys.argv[1]
src = open(f'{root}/src/projects.js', encoding='utf8').read()
pkgs = re.findall(r"pkg\('([^']+)', '[^']*', '[^']*', '([^']+)'", src)

CSS = """
*{box-sizing:border-box}body{margin:0;background:#fff;color:#111;font:16px/1.6 'Source Sans 3',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif}
.top{height:6px;background:linear-gradient(90deg,#fb8817,#ff4b01,#c12127,#e02aff)}
header{border-bottom:1px solid #e5e5e5;padding:14px 32px;display:flex;align-items:center;gap:18px}
header svg{height:22px}header a.go{margin-left:auto;font:600 14px ui-monospace,monospace;color:#111;text-decoration:none;border:1px solid #ccc;padding:7px 14px;border-radius:4px}header a.go:hover{background:#f4f4f4}
.wrap{max-width:1120px;margin:0 auto;padding:28px 32px 80px;display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:48px}
.name{grid-column:1/-1}.name h1{margin:0;font-size:28px;font-weight:600}.name .meta{font:14px ui-monospace,monospace;color:#555}.name .meta b{color:#0a7d3e;font-weight:400}
aside h3{margin:0 0 6px;font-size:15px;color:#555;font-weight:600}aside .box{border:1px solid #ddd;border-radius:4px;padding:10px 14px;font:14px ui-monospace,monospace;margin-bottom:22px}
aside a{color:#111;word-break:break-all}aside .item{margin-bottom:22px;font-size:15px}
article h1,article h2{border-bottom:1px solid #eaecef;padding-bottom:.3em}article img{max-width:100%}article a{color:#cb3837}
article code{background:#f6f8fa;padding:.2em .4em;border-radius:4px;font-size:85%}article pre{background:#f6f8fa;padding:16px;border-radius:6px;overflow:auto}article pre code{background:none;padding:0}
article table{border-collapse:collapse;display:block;overflow:auto}article td,article th{border:1px solid #ddd;padding:6px 12px}
.markdown-heading .anchor{display:none}
@media(max-width:860px){.wrap{grid-template-columns:1fr}aside{order:-1}}
"""
LOGO = '<svg viewBox="0 0 780 250"><path fill="#231F20" d="M240,250h100v-50h100V0H240V250z M340,50h50v100h-50V50z M480,0v200h100V50h50v150h50V50h50v150h50V0H480z M0,200h100V50h50v150h50V0H0V200z"/></svg>'

for pid, name in pkgs:
    d = json.load(urllib.request.urlopen(f'https://registry.npmjs.org/{name}'))
    ver = d['dist-tags']['latest']; v = d['versions'][ver]
    readme = d.get('readme') or v.get('readme') or ''
    repo = (v.get('repository') or {}).get('url', '') if isinstance(v.get('repository'), dict) else (v.get('repository') or '')
    repo = re.sub(r'^git\+|\.git$', '', repo)
    body = subprocess.run(['gh', 'api', 'markdown', '--input', '-'], input=json.dumps({'text': readme, 'mode': 'gfm'}),
                          capture_output=True, text=True, encoding='utf8').stdout if readme.strip() else '<p>No README.</p>'
    body = re.sub(r'<a href="(https?:[^"]+)"', r'<a href="\1" target="_blank" rel="noopener"', body)
    when = d['time'].get(ver, '')[:10]
    url = f'https://www.npmjs.com/package/{name}'
    side = f'<h3>Install</h3><div class="box">&gt; npm i {html.escape(name)}</div>'
    if repo: side += f'<h3>Repository</h3><div class="item"><a href="{html.escape(repo)}" target="_blank" rel="noopener">{html.escape(re.sub(r"^https?://", "", repo))}</a></div>'
    side += f'<h3>Version</h3><div class="item">{html.escape(ver)}</div>'
    if v.get('license'): side += f'<h3>License</h3><div class="item">{html.escape(str(v["license"]))}</div>'
    page = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(name)} · npm</title><style>{CSS}</style></head><body>
<div class="top"></div><header>{LOGO}<a class="go" href="{url}" target="_blank" rel="noopener">View on npm ↗</a></header>
<div class="wrap"><div class="name"><h1>{html.escape(name)}</h1><div class="meta">{html.escape(ver)} • <b>Public</b> • Published {when}</div></div>
<article>{body}</article><aside>{side}</aside></div></body></html>"""
    open(f'{root}/public/npmpage/{name}.html', 'w', encoding='utf8').write(page)
    print(pid, name, ver, len(body))
