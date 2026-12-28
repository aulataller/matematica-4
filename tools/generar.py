"""Genera las páginas de los reels a partir de reels.json.

Uso (desde la raíz del repositorio):  python3 tools/generar.py

Por cada reel de reels.json, con su video en videos/<slug>.mp4, crea:
  r/<slug>/index.html   página que abre el QR del libro
  posters/<slug>.jpg    cuadro de portada (necesita ffmpeg)
  qr/<slug>.svg y .png  código QR en una sola tinta, para la maquetación
y rehace index.html (lista de todos los reels).

La dirección de cada reel es <base_url>/r/<slug>/ y no debe cambiar una vez
impresa: si el capítulo se renumera, se corrige "capitulo" en reels.json y se
vuelve a generar; el slug queda igual.
"""
import html, json, pathlib, subprocess, sys

import qrcode
import qrcode.image.svg

RAIZ = pathlib.Path(__file__).resolve().parent.parent
datos = json.loads((RAIZ / "reels.json").read_text(encoding="utf-8"))
BASE = datos["base_url"].rstrip("/")
LIBRO = datos["libro"]

ESTILO = """
:root { --fondo:#f9f7f1; --tinta:#2b2a28; --suave:#6b6760; --linea:#e4dfd3; }
* { box-sizing:border-box; }
body { margin:0; background:var(--fondo); color:var(--tinta);
  font-family:"STIX Two Text","Georgia","Times New Roman",serif; }
main { max-width:30rem; margin:0 auto; padding:1.2rem 1rem 2rem; }
.libro { font-size:.85rem; color:var(--suave); letter-spacing:.02em; margin:0 0 .3rem; }
h1 { font-size:1.35rem; font-weight:600; margin:0 0 .9rem; line-height:1.25; }
video { width:100%; aspect-ratio:9/16; background:var(--fondo); border:1px solid var(--linea); border-radius:10px; display:block; }
.tema { color:var(--suave); font-size:.95rem; margin:.8rem 0 0; }
a { color:var(--tinta); }
ul { list-style:none; padding:0; margin:0; }
li { border-top:1px solid var(--linea); padding:.7rem 0; }
li a { text-decoration:none; display:block; }
li span { display:block; color:var(--suave); font-size:.85rem; }
footer { margin-top:1.5rem; font-size:.8rem; color:var(--suave); }
"""


def ref(r):
    s = r["capitulo"].replace("C", "Capítulo ")
    return f'{s} {r["seccion"]}'.strip()


def pagina(titulo, cuerpo, nivel):
    pre = "../" * nivel
    return f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8"><script src="/conteo.js" defer></script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(titulo)} · {LIBRO}</title>
<style>{ESTILO}</style>
</head>
<body>
<main>
{cuerpo}
<footer><a href="{pre}">Todos los reels de {LIBRO}</a> · Ediciones del Aula Taller<br>© 2026 Alexis Marcelo Perissé</footer>
</main>
</body>
</html>
"""


def qr(url, slug):
    (RAIZ / "qr").mkdir(exist_ok=True)
    q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=2)
    q.add_data(url)
    q.make(fit=True)
    q.make_image(image_factory=qrcode.image.svg.SvgPathImage).save(RAIZ / "qr" / f"{slug}.svg")
    q.box_size = 20
    q.make_image(fill_color="black", back_color="white").save(RAIZ / "qr" / f"{slug}.png")


def poster(slug, seg):
    (RAIZ / "posters").mkdir(exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(seg), "-i",
                    str(RAIZ / "videos" / f"{slug}.mp4"), "-frames:v", "1",
                    "-vf", "scale=540:-2", "-q:v", "4",
                    str(RAIZ / "posters" / f"{slug}.jpg")], check=True)


items = []
for r in datos["reels"]:
    slug = r["slug"]
    if not (RAIZ / "videos" / f"{slug}.mp4").exists():
        sys.exit(f"Falta videos/{slug}.mp4")
    url = f"{BASE}/r/{slug}/"
    poster(slug, r.get("poster_s", 2))
    qr(url, slug)
    t = html.escape(r["titulo"])
    cuerpo = f"""<p class="libro">{LIBRO} · {html.escape(ref(r))}</p>
<h1>{t}</h1>
<video src="../../videos/{slug}.mp4" poster="../../posters/{slug}.jpg" controls playsinline preload="metadata"></video>
<p class="tema">{html.escape(r["tema"])}</p>"""
    d = RAIZ / "r" / slug
    d.mkdir(parents=True, exist_ok=True)
    (d / "index.html").write_text(pagina(r["titulo"], cuerpo, 2), encoding="utf-8")
    items.append(f'<li><a href="r/{slug}/">{t}<span>{html.escape(ref(r))} · {html.escape(r["tema"])}</span></a></li>')

lista = "<ul>\n" + "\n".join(items) + "\n</ul>" if items else '<p class="tema">Los videos de este libro están en preparación.</p>'
indice = f"""<p class="libro">Ediciones del Aula Taller</p>
<h1>Reels de {LIBRO}</h1>
{lista}"""
(RAIZ / "index.html").write_text(pagina("Reels", indice, 0).replace(
    f'<footer><a href="">Todos los reels de {LIBRO}</a> · Ediciones del Aula Taller<br>© 2026 Alexis Marcelo Perissé</footer>', '<footer>© 2026 Alexis Marcelo Perissé</footer>'), encoding="utf-8")
print(f"{len(items)} reels generados")
