# Анимированная шапка для README (GitHub): brand/header.svg.
# Шрифты и картинки встроены (data URI) — GitHub показывает SVG как картинку без внешних загрузок.
# Тексты — из канона (D:\CareerStudio\CANON.md). Запуск: python -I make_header.py
import base64, io, pathlib
from fontTools import subset
from fontTools.ttLib import TTFont
from PIL import Image

HERE = pathlib.Path(__file__).parent
ROOT = HERE.parent
FONTS = ROOT / 'home' / 'fonts'

NAME = 'Arseni Atrokhov'
TITLE = 'AI Game Developer & Prototyper'
SUB = 'I take an idea to a playable build in days: I write the spec and sign off, AI agents write the code.'
STATUS = 'Open to work · remote, Gomel or Minsk'
FACTS = ['80+ browser games and prototypes · 40+ solo', '3 Roblox games', '400+ game teardowns · ≈150 Roblox',
         '6.5 years teaching programming · ≈14,000 student sessions', '4 months on contract at a game studio']
URL = 'condrusarsen.github.io/ai-game-lab'
TICK = '   ✦   '.join(FACTS) + '   ✦   '
BAR = 'Arseni OS 5.0'

def font(file, text):
    f = TTFont(str(FONTS / file))
    opt = subset.Options(); opt.flavor = 'woff2'; opt.layout_features = ['kern', 'liga']
    s = subset.Subsetter(opt); s.populate(text=text); s.subset(f)
    buf = io.BytesIO(); f.flavor = 'woff2'; f.save(buf)
    return base64.b64encode(buf.getvalue()).decode()

def img(path, size, fmt='PNG', q=82, circle=False):
    im = Image.open(path).convert('RGBA'); im.thumbnail((size, size), Image.LANCZOS)
    buf = io.BytesIO()
    if fmt == 'JPEG': im.convert('RGB').save(buf, 'JPEG', quality=q)
    else: im.save(buf, 'PNG', optimize=True)
    return f"data:image/{fmt.lower()};base64," + base64.b64encode(buf.getvalue()).decode()

def width(file, text, size):
    f = TTFont(str(FONTS / file)); cmap = f.getBestCmap(); hm = f['hmtx']; upm = f['head'].unitsPerEm
    return sum(hm[cmap.get(ord(c), cmap[32])][0] for c in text) * size / upm
TW = round(width('inter-latin-600-normal.woff2', TICK, 17), 1)

unb = font('unbounded-latin-800-normal.woff2', NAME + BAR + '80+3400+')
inter = font('inter-latin-600-normal.woff2', TITLE + SUB + STATUS + TICK + URL + '▶ Enter the system ')
me = img(ROOT / 'home' / 'img' / 'me.jpg', 220, 'JPEG')
icons = [img(ROOT / 'desk' / 'img' / 'ic' / f'{n}.png', 132) for n in ('games', 'build', 'chat')]

W, H = 1200, 360
esc = lambda s: s.replace('&', '&amp;').replace('<', '&lt;')
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="{esc(NAME)} — {esc(TITLE)}">
<title>{esc(NAME)} — {esc(TITLE)}. {esc(STATUS)}</title>
<defs>
<style>
@font-face{{font-family:U;src:url(data:font/woff2;base64,{unb}) format("woff2");font-weight:800}}
@font-face{{font-family:I;src:url(data:font/woff2;base64,{inter}) format("woff2");font-weight:600}}
.u{{font-family:U,'Arial Black',sans-serif;font-weight:800}}
.i{{font-family:I,'Segoe UI',Arial,sans-serif;font-weight:600}}
.o1{{animation:d1 14s ease-in-out infinite alternate}} .o2{{animation:d2 18s ease-in-out infinite alternate}}
@keyframes d1{{to{{transform:translate(120px,40px)}}}} @keyframes d2{{to{{transform:translate(-140px,-30px)}}}}
.tk{{animation:tk 40s linear infinite}} @keyframes tk{{to{{transform:translateX(-{TW}px)}}}}
.dot{{animation:p 2s ease-out infinite;transform-origin:center;transform-box:fill-box}} @keyframes p{{0%{{opacity:.9;transform:scale(1)}}100%{{opacity:0;transform:scale(2.6)}}}}
.f1{{animation:fl 6s ease-in-out infinite}} .f2{{animation:fl 6s ease-in-out -2s infinite}} .f3{{animation:fl 6s ease-in-out -4s infinite}}
@keyframes fl{{50%{{transform:translateY(-10px)}}}}
.in{{animation:in 1s cubic-bezier(.2,.8,.2,1) both}} .d2{{animation-delay:.15s}} .d3{{animation-delay:.3s}} .d4{{animation-delay:.45s}}
@keyframes in{{from{{opacity:0;transform:translateY(14px)}}}}
.cur{{animation:bl 1.1s steps(1) infinite}} @keyframes bl{{50%{{opacity:0}}}}
@media (prefers-reduced-motion:reduce){{*{{animation:none!important}}}}
</style>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c1150"/><stop offset=".55" stop-color="#120d2b"/><stop offset="1" stop-color="#0c0820"/></linearGradient>
<radialGradient id="g1"><stop offset="0" stop-color="#8b5cff" stop-opacity=".75"/><stop offset="1" stop-color="#8b5cff" stop-opacity="0"/></radialGradient>
<radialGradient id="g2"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".5"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>
<linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".45" stop-color="#ffd23f"/><stop offset="1" stop-color="#f4b400"/></linearGradient>
<clipPath id="card"><rect width="{W}" height="{H}" rx="28"/></clipPath>
<clipPath id="ava"><circle cx="118" cy="168" r="62"/></clipPath>
<clipPath id="band"><rect x="0" y="300" width="{W}" height="60"/></clipPath>
</defs>
<g clip-path="url(#card)">
<rect width="{W}" height="{H}" fill="url(#bg)"/>
<circle class="o1" cx="300" cy="40" r="300" fill="url(#g1)"/>
<circle class="o2" cx="1020" cy="300" r="280" fill="url(#g2)"/>
<circle cx="820" cy="-40" r="220" fill="url(#g1)" opacity=".6"/>
<!-- строка меню -->
<rect width="{W}" height="40" fill="#fff" fill-opacity=".06"/><rect y="40" width="{W}" height="1" fill="#fff" fill-opacity=".1"/>
<rect x="18" y="10" width="20" height="20" rx="6" fill="url(#gold)"/><text x="28" y="25" text-anchor="middle" class="u" font-size="12" fill="#2b1d00">A</text>
<text x="48" y="25" class="u" font-size="13" fill="#fff">{BAR}</text>
<circle class="dot" cx="{W-292}" cy="20" r="5" fill="#5ee6a0"/><circle cx="{W-292}" cy="20" r="5" fill="#5ee6a0"/>
<text x="{W-280}" y="25" class="i" font-size="13" fill="#e9e4ff">{esc(STATUS)}</text>
<!-- карточка -->
<g class="in"><circle cx="118" cy="168" r="70" fill="none" stroke="url(#gold)" stroke-width="5"/>
<image href="{me}" x="56" y="106" width="124" height="124" clip-path="url(#ava)" preserveAspectRatio="xMidYMid slice"/>
<circle cx="168" cy="216" r="10" fill="#5ee6a0" stroke="#120d2b" stroke-width="4"/></g>
<text x="214" y="138" class="u in d2" font-size="44" fill="#fff" letter-spacing="-1">{esc(NAME)}</text>
<text x="216" y="176" class="i in d3" font-size="21" fill="#ffd23f">{esc(TITLE)}</text>
<text x="216" y="210" class="i in d3" font-size="15.5" fill="#cfc6f5">{esc(SUB)}</text>
<g class="in d4"><rect x="216" y="232" width="200" height="40" rx="20" fill="url(#gold)"/>
<text x="316" y="257" text-anchor="middle" class="i" font-size="15" fill="#2b1d00">▶ Enter the system</text>
<text x="434" y="257" class="i" font-size="14" fill="#a99ee0">{URL}<tspan class="cur" fill="#ffd23f">▌</tspan></text></g>
<!-- 3D-иконки -->
<g class="f1"><rect x="930" y="74" width="96" height="96" rx="26" fill="url(#glass)" stroke="#fff" stroke-opacity=".22"/><image href="{icons[0]}" x="938" y="82" width="80" height="80"/></g>
<g class="f2"><rect x="1046" y="128" width="96" height="96" rx="26" fill="url(#glass)" stroke="#fff" stroke-opacity=".22"/><image href="{icons[1]}" x="1054" y="136" width="80" height="80"/></g>
<g class="f3"><rect x="940" y="190" width="96" height="96" rx="26" fill="url(#glass)" stroke="#fff" stroke-opacity=".22"/><image href="{icons[2]}" x="948" y="198" width="80" height="80"/></g>
<!-- бегущая строка фактов -->
<rect y="300" width="{W}" height="60" fill="#000" fill-opacity=".28"/><rect y="300" width="{W}" height="1" fill="#fff" fill-opacity=".1"/>
<g clip-path="url(#band)"><g class="tk"><text x="0" y="337" class="i" font-size="17" fill="#f3efff" xml:space="preserve">{esc(TICK*2)}</text></g></g>
</g>
<rect x=".5" y=".5" width="{W-1}" height="{H-1}" rx="27.5" fill="none" stroke="#fff" stroke-opacity=".14"/>
</svg>'''
(HERE / 'header.svg').write_text(svg, encoding='utf-8')
print('header.svg', len(svg) // 1024, 'KB')
