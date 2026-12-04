from PIL import Image, ImageDraw
import os
os.chdir(os.path.join(os.path.dirname(__file__), '..'))
def icon(size, scale, path):
    S = size * 4
    im = Image.new('RGB', (S, S), '#1d1c1a'); d = ImageDraw.Draw(im)
    step = S * scale / 3; r = step * .34
    for y in range(3):
        for x in range(3):
            cx, cy = S/2 + (x-1)*step, S/2 + (y-1)*step
            n = y*3 + x
            d.ellipse([cx-r, cy-r, cx+r, cy+r], fill='#ff6b4a' if n < 7 else '#4a4741')
    im.resize((size, size), Image.LANCZOS).save(path)
for s, sc, n in [(192,.8,'icon-192'),(512,.8,'icon-512'),(512,.62,'maskable-512'),(180,.76,'apple-180'),(1024,.76,'store-1024')]:
    icon(s, sc, f'icons/{n}.png')
