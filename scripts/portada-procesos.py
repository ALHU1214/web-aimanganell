"""Saca las portadas del blog (dibujos propios, sin bancos de fotos).
Uso, desde la raíz del repo:  python scripts/portada-procesos.py salida.jpg [ancho] [calidad: rayos por punto] [caída] [escena]
Escenas, en scripts/: portada-procesos.html (la de siempre) y portada-mapa.html (Google Maps)."""
import base64, functools, http.server, io, sys, threading, time
from PIL import Image
from playwright.sync_api import sync_playwright

salida = sys.argv[1]
ancho = int(sys.argv[2]) if len(sys.argv) > 2 else 1600
spp = int(sys.argv[3]) if len(sys.argv) > 3 else 1600
caida = sys.argv[4] if len(sys.argv) > 4 else ""  # otra forma de caer las hojas
escena = sys.argv[5] if len(sys.argv) > 5 else "portada-procesos.html"


class Callado(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Callado, directory="."))
threading.Thread(target=srv.serve_forever, daemon=True).start()
t = time.time()
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
    pg = b.new_page()
    pg.goto(f"http://127.0.0.1:{srv.server_port}/scripts/{escena}?w={ancho}&h={ancho * 9 // 16}&spp={spp}&caida={caida}")
    pg.wait_for_function("window.listo", timeout=540000)
    fallo = pg.evaluate("window.fallo")
    if fallo:
        sys.exit(fallo)
    print(pg.evaluate("window.gpu"))
    datos = pg.evaluate("document.getElementById('c').toDataURL('image/png')")
    b.close()
Image.open(io.BytesIO(base64.b64decode(datos.split(",")[1]))).convert("RGB").save(salida, quality=88, optimize=True, progressive=True)
print(f"{salida} en {time.time() - t:.0f} s")
