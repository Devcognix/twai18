"""Render the brand raster assets from source: public/og.png (1200x630) from og.html, and PNG icons from public/icon.svg.
Usage (from apps/web): python3 scripts/brand/render.py   (needs: pip install playwright && playwright install chromium)"""
import pathlib
from playwright.sync_api import sync_playwright
here = pathlib.Path(__file__).resolve().parent
pub = here.parent.parent / "public"
svg = (pub / "icon.svg").read_text()
with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1200, "height": 630})
    pg.goto((here / "og.html").as_uri()); pg.wait_for_timeout(600)
    pg.screenshot(path=str(pub / "og.png"))
    for size, name in [(180, "apple-touch-icon.png"), (512, "icon-512.png"), (32, "favicon-32.png")]:
        pg.set_viewport_size({"width": size, "height": size})
        sized = svg.replace("<svg ", '<svg width="%d" height="%d" ' % (size, size), 1)
        pg.set_content('<html><body style="margin:0;background:transparent">' + sized + "</body></html>")
        pg.screenshot(path=str(pub / name), omit_background=True)
    b.close()
print("ok")
