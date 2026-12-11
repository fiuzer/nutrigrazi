"""Gera as imagens do site (AVIF/WebP/JPEG), a og-image, o favicon.svg e o apple-touch-icon.

Uso:  python tools/gerar_imagens.py [pasta_das_fotos_originais]
Padrão da pasta: ../nutrigrazi-main/public/images (contém 1.jpeg e 2.jpeg, 1066x1600).
Requer Pillow (com AVIF/WebP) e fontTools (para converter woff2 -> ttf temporário).
Nenhum TTF fica no site: as conversões vão para uma pasta temporária.
"""
import sys, tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont

RAIZ = Path(__file__).resolve().parent.parent
FOTOS = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ.parent / "nutrigrazi-main" / "public" / "images"
SAIDA = RAIZ / "assets" / "img"
FONTES = RAIZ / "assets" / "fonts"
SAIDA.mkdir(parents=True, exist_ok=True)

# Caixas de corte (esq, topo, dir, base) — DESIGN.md seção 8
CORTE_HERO = (0, 230, 1066, 1296)    # 1:1
CORTE_SOBRE = (0, 200, 1066, 1532)   # ~4:5
CORTE_OG = (0, 150, 1066, 1493)

def salvar(img, base, larguras, proporcao):
    """Salva AVIF q50, WebP q75 e JPEG q78 progressivo para cada largura."""
    for w in larguras:
        h = round(w * proporcao)
        r = img.resize((w, h), Image.LANCZOS)
        r.save(SAIDA / f"{base}-{w}.avif", quality=50, speed=2)
        r.save(SAIDA / f"{base}-{w}.webp", quality=75, method=6)
        r.save(SAIDA / f"{base}-{w}.jpg", quality=78, progressive=True, optimize=True)

hero = Image.open(FOTOS / "2.jpeg").convert("RGB").crop(CORTE_HERO)
salvar(hero, "hero", [320, 480, 640, 800], 1.0)

sobre_orig = Image.open(FOTOS / "1.jpeg").convert("RGB")
sobre = sobre_orig.crop(CORTE_SOBRE)
salvar(sobre, "sobre", [360, 480, 640, 800, 1066], 1.25)

# ---------- fontes temporárias para a OG ----------
tmp = Path(tempfile.mkdtemp())
def ttf(nome, eixo):
    p = tmp / f"{nome}.ttf"
    if not p.exists():  # converte uma vez (no Windows o arquivo fica travado após aberto)
        f = TTFont(FONTES / f"{nome}.woff2"); f.flavor = None; f.save(p)
    return p

def fonte(nome, tam, peso):
    p = ttf(nome, peso)
    fo = ImageFont.truetype(str(p), tam)
    try:
        fo.set_variation_by_axes([peso])
    except Exception as e:
        print("aviso: eixo variável não aplicado em", nome, e)
    return fo

def texto(d, xy, t, fo, cor, tracking=0):
    x, y = xy
    if not tracking:
        d.text((x, y), t, font=fo, fill=cor); return
    for ch in t:
        d.text((x, y), ch, font=fo, fill=cor)
        x += fo.getlength(ch) + tracking

og = Image.new("RGB", (1200, 630), "#fdfbf7")
d = ImageDraw.Draw(og)
d.rectangle((0, 0, 15, 630), fill="#567856")
foto = sobre_orig.crop(CORTE_OG).resize((500, 630), Image.LANCZOS)
og.paste(foto, (700, 0))
texto(d, (72, 96), "NUTRICIONISTA · CRN-3 43973", fonte("inter-var", 26, 600), "#4a684a", 3)
lora500 = fonte("lora-var", 96, 500)
texto(d, (72, 150), "Graziela", lora500, "#2d2d2d")
texto(d, (72, 250), "Cervilla", lora500, "#2d2d2d")
it = fonte("lora-var-italic", 40, 400)
texto(d, (72, 400), "Emagrecimento com", it, "#9a5540")
texto(d, (72, 452), "qualidade de vida", it, "#9a5540")
texto(d, (72, 550), "Vila Leopoldina · São Paulo · Online", fonte("inter-var", 26, 500), "#6b655e")
og.save(SAIDA / "og-image.jpg", quality=85, progressive=True, optimize=True)

# ---------- favicon.svg (círculo sálvia + "G") e apple-touch-icon ----------
# O "G" é desenhado como texto SVG com fallback serifado (arquivo minúsculo, sem fonte embutida).
(RAIZ / "favicon.svg").write_text(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#567856"/>'
    '<text x="32" y="44" text-anchor="middle" font-family="Lora,Georgia,serif" font-size="38" font-weight="500" fill="#fff">G</text></svg>\n',
    encoding="utf-8")
ic = Image.new("RGB", (180, 180), "#567856")
di = ImageDraw.Draw(ic)
fg = fonte("lora-var", 110, 500)
bb = di.textbbox((0, 0), "G", font=fg)
di.text(((180 - (bb[2] - bb[0])) / 2 - bb[0], (180 - (bb[3] - bb[1])) / 2 - bb[1]), "G", font=fg, fill="#ffffff")
ic.save(RAIZ / "apple-touch-icon.png", optimize=True)
print("ok")
