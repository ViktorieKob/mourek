"""Nahraje psí hru do webu: python3 nastroje/nasad_psi.py <složka s testovací verzí>
Zkopíruje soubory do složky pejsci/ a přidá hlavičky webu a čísla verzí skriptů."""
import sys,re,shutil,hashlib,pathlib
z=pathlib.Path(sys.argv[1]);w=pathlib.Path(__file__).resolve().parent.parent/'pejsci';w.mkdir(exist_ok=True)
h=(z/'index.html').read_text()
HL='<meta name="description" content="Psí pátračky: Džejna a Meggie řeší případy v parku."><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Pejsci"><meta name="theme-color" content="#8fc75e"><link rel="icon" href="ikona.png?v=klubko1"><link rel="apple-touch-icon" href="ikona.png?v=klubko1"><link rel="manifest" href="hra.webmanifest">\n'
k='<link rel="stylesheet" href="https://fonts';assert h.count(k)==1;h=h.replace(k,HL+k)
def v(m):
    f=m[1];shutil.copy(z/f,w/f);return f'src="{f}?v={hashlib.sha256((w/f).read_bytes()).hexdigest()[:8]}"'
h,n=re.subn(r'src="([a-z]+\.js)"',v,h);assert n>=8
shutil.copy(z/'ikona.png',w/'ikona.png');(w/'index.html').write_text(h);print(n,'skriptů psí hry')
