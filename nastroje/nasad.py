"""Nahraje schválenou testovací verzi do webu: python3 nastroje/nasad.py <složka s testovací verzí>
Zkopíruje soubory hry, přidá hlavičky webu a ke každému skriptu číslo verze, aby prohlížeče nedržely staré soubory."""
import sys,re,shutil,hashlib,pathlib
z=pathlib.Path(sys.argv[1]);w=pathlib.Path(__file__).resolve().parent.parent
h=(z/'index.html').read_text()
HL='<meta name="description" content="Mourek: česká plošinovka s kocourem a hádankami."><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Mourek"><meta name="theme-color" content="#0d0719"><link rel="icon" href="ikona.png?v=klubko1"><link rel="apple-touch-icon" href="ikona.png?v=klubko1"><link rel="manifest" href="hra.webmanifest">\n'
k='<link rel="stylesheet" href="https://fonts';assert h.count(k)==1;h=h.replace(k,HL+k)
def v(m):
    f=m[1];shutil.copy(z/f,w/f);return f'src="{f}?v={hashlib.sha256((w/f).read_bytes()).hexdigest()[:8]}"'
h,n=re.subn(r'src="([a-z]+\.js)"',v,h);assert n>=17
(w/"voice.js").unlink(missing_ok=True);(w/"index.html").write_text(h);print(n,'skriptů')
