"""Gabungkan src/ jadi satu index.html yang jalan offline. Pakai: python3 build.py"""
import re,base64,pathlib
r=pathlib.Path(__file__).parent; s=r/'src'; h=(s/'index.html').read_text()
f=''.join("@font-face{font-family:'%s';font-weight:%d;font-display:swap;src:url(data:font/woff2;base64,%s)}"%(n,w,base64.b64encode((s/'font'/p).read_bytes()).decode()) for n,w,p in [('Barlow',500,'barlow-500.woff2'),('Barlow',600,'barlow-600.woff2'),('Barlow',700,'barlow-700.woff2'),('Barlow Condensed',700,'barlow-condensed-700.woff2'),('Share Tech Mono',400,'share-tech-mono-400.woff2')])
h=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>\n?','',h)
h=h.replace('<link rel="stylesheet" href="style.css">','<style>'+f+(s/'style.css').read_text()+'</style>')
h=re.sub(r'<script src="([\w.]+)"></script>',lambda m:'<script>'+(s/m[1]).read_text()+'</script>\n',h)
h=re.sub(r'<meta name="claude:search"[^>]*>\n?','<meta name="description" content="Game horor komedi: jaga kos lewat CCTV, bedakan penghuni dari yang cuma mirip."><link rel="icon" href="icon-192.png"><link rel="apple-touch-icon" href="icon-192.png">\n<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes">\n',h)
(r/'index.html').write_text(h); print('index.html',len(h)//1024,'KB')
