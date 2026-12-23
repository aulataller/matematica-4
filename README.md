# Reels de Matemática 4 · Aula Taller

Microvideos verticales que acompañan el libro *Matemática 4*. Cada reel tiene una
página propia, y los códigos QR del libro apuntan a esas páginas:

    https://aulataller.github.io/matematica-4/r/<slug>/

| Reel | Libro | Dirección |
|---|---|---|

## Estructura

- `videos/<slug>.mp4`: el video (9:16).
- `reels.json`: catálogo (título, capítulo, sección, tema, segundo del cuadro de portada).
- `r/<slug>/index.html`: página que abre el QR (generada).
- `qr/<slug>.svg` y `.png`: QR en una sola tinta, para la maquetación (generados).
- `posters/<slug>.jpg`: cuadro de portada (generado).
- `tools/generar.py`: arma páginas, QR, portadas e índice desde `reels.json`.

## Agregar o reemplazar un reel

1. Copiar el MP4 a `videos/<slug>.mp4` (slug corto, en minúsculas, por tema y no por
   número de capítulo, para que no cambie si el libro se renumera).
2. Agregar o editar su entrada en `reels.json`.
3. Correr `python3 tools/generar.py` (necesita `pip install "qrcode[pil]"` y `ffmpeg`).
4. Subir los cambios a `main`. GitHub Pages publica en uno o dos minutos.

Para reemplazar un video ya impreso en el libro se sobrescribe el MP4 con el mismo
slug: el QR sigue funcionando. Nunca cambiar ni borrar un slug que ya está en un QR impreso.
