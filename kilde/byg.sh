#!/bin/bash
# Henter den nyeste app fra $1 og lægger login på. Alt andet i public/ (konto.js, konfig.js) bliver stående.
set -e; cd "$(dirname "$0")"; A=${1:?mappe med appen}
for f in core foto flag butik body body-data lang-food lang-ui; do cp "$A/$f.js" public/; done
mkdir -p public/foto; cp "$A"/foto/*.webp public/foto/
python3 - "$A" <<'P'
import sys,re
s=open(sys.argv[1]+'/index.html').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
r('src="/_blob/${esc(encodeURIComponent(f.a))}"','src="${window.KONTO?KONTO.pic(f.a):\'\'}" data-pic="${esc(f.a)}"')
r('<script src="core.js"></script>','<script src="konfig.js"></script><script src="konto.js"></script><script src="core.js"></script>')
i=s.index('function vSet(){');j=s.index('</div></section>`}',i);s=s[:j]+"</div></section>${window.KONTO?KONTO.html():''}`}"+s[j+len('</div></section>`}'):]
csp=re.search(r"Content-Security-Policy: (.*)",open('public/_headers').read()).group(1).replace("frame-ancestors 'none'; ",'')
s=re.sub(r'<meta name="claude:search"[^>]*>\n?','<meta http-equiv="Content-Security-Policy" content="'+csp+'">\n<meta name="robots" content="noindex">\n<meta name="referrer" content="no-referrer">\n<link rel="manifest" href="app.webmanifest"><link rel="icon" href="ikon.png"><link rel="apple-touch-icon" href="ikon.png"><meta name="theme-color" content="#7d1238">\n',s)
assert s.count('Familiens madplan')==3;s=s.replace('Familiens madplan','Fooday')
open('public/index.html','w').write(s)
P
