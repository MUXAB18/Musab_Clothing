#!/usr/bin/env python3
"""Puts the Musab logo on the garment pictures. Run from the project root after adding or replacing pictures.
Style pictures are stamped from a clean copy in data/nologo/, so running twice does not stack logos.
Product-page photos get separate see-through logo layers, because their colour is chosen on screen.
A new picture that replaces one already stamped: delete its copy in data/nologo/ first."""
import glob, os, shutil
from PIL import Image, ImageChops, ImageStat

LOGO = {k: Image.open(f'public/logo-musab-{k}.png').convert('RGBA') for k in ('light', 'dark')}
LOGO = {k: v.crop(v.getbbox()) for k, v in LOGO.items()}
TROUSERS = {'tapered-track-trousers', 'open-hem-trousers', 'cargo-joggers', 'side-stripe-trousers', 'scrub-trousers', 'cargo-work-trousers', 'trackpants'}
SHORTS = {'training-shorts', 'football-shorts', 'cargo-shorts', 'fleece-shorts', 'shorts'}
HOODED = {'pullover-hoodie', 'zip-up-hoodie', 'oversized-hoodie', 'quarter-zip-hoodie', 'sleeveless-hoodie', 'raglan-hoodie', 'windbreaker', 'hoodie'}
MAIN = ['tee', 'polo', 'hoodie', 'sweatshirt', 'denim', 'blazer', 'scrubs', 'industrial', 'jersey', 'team', 'active', 'track', 'trackpants', 'shorts']
# hand-placed where the usual spot lands on a zip, pocket, tape or opening: (name, view) -> (x, y) as shares of width and garment height
SPOT = {('hi-vis-vest', 'front'): (0.674, 0.42)}
for n in ('work-jacket', 'industrial'): SPOT.update({(n, 'front'): (0.665, 0.42), (n, 'back'): (0.5, 0.41)})

# style fronts with a pocket: (centre x, centre y, logo width) in pixels of the 1000x1100 picture
POCKET = {'pocket-tee': (665, 378, 108), 'pocket-polo': (654, 392, 108), 'v-neck-scrub-top': (665, 382, 108),
          'zip-neck-scrub-top': (664, 402, 110), 'lab-coat': (618, 312, 86),
          'coverall': (582, 238, 84)}

# denim and tailoring carry no print: the logo sits in the top corner of the picture instead
CORNER = ('trucker-jacket', 'oversized-trucker', 'denim-overshirt', 'sleeveless-denim-vest',
          'single-breasted', 'double-breasted', 'waistcoat', 'denim', 'blazer')  # last two: product-page photos

def corner(size):
    logo = LOGO['dark'].resize((160, round(160 * LOGO['dark'].height / LOGO['dark'].width)), Image.LANCZOS)
    out = Image.new('RGBA', size, (0, 0, 0, 0)); out.paste(logo, (size[0] - 185, 25))
    return out

def place(name, view, alpha):
    """Centre and width of the logo, or None for views that carry none."""
    if name in CORNER: return None
    W, H = alpha.size
    left, top, right, bottom = alpha.point(lambda v: 255 if v > 128 else 0).getbbox()
    h, mid = bottom - top, (left + right) / 2
    lower = name in TROUSERS or name in SHORTS
    if view == 'back' and lower: return None
    width = W * (0.165 if name in SHORTS else 0.085 if lower else 0.17 if view == 'back' else 0.115)
    if (name, view) in SPOT:
        x, y = SPOT[(name, view)]
        return x * W, top + y * h, width
    if view == 'back':
        return mid, top + h * (0.44 if name in HOODED else 0.2), width
    if lower:
        y = top + h * (0.66 if name in SHORTS else 0.24)
        row = [alpha.getpixel((x, int(y))) > 128 for x in range(W)] + [False]
        runs, start = [], None
        for x, on in enumerate(row):
            if on and start is None: start = x
            if not on and start is not None:
                if x - start > 40: runs.append((start, x))
                start = None
        a, b = runs[-1]
        return ((a + b) / 2 if len(runs) > 1 else a + (b - a) * 0.72), y, width
    return mid + W * 0.095, top + h * (0.37 if name in HOODED else 0.29), width

def layer(base, spot, tone):
    """A see-through picture the size of `base` holding only the logo, shaded by the folds under it."""
    x, y, width = spot
    logo = LOGO[tone].resize((round(width), round(width * LOGO[tone].height / LOGO[tone].width)), Image.LANCZOS)
    box = (round(x - logo.width / 2), round(y - logo.height / 2))
    under = base.crop((*box, box[0] + logo.width, box[1] + logo.height))
    L = under.convert('L'); med = max(ImageStat.Stat(L, under.getchannel('A')).median[0], 1)
    shade = L.point(lambda v: int(255 * min(1.0, max(0.72, v / med * 0.97))))
    rgb = ImageChops.multiply(logo.convert('RGB'), Image.merge('RGB', (shade,) * 3))
    alpha = ImageChops.multiply(logo.getchannel('A').point(lambda v: int(v * 0.96)), under.getchannel('A'))
    out = Image.new('RGBA', base.size, (0, 0, 0, 0))
    out.paste(Image.merge('RGBA', (*rgb.split(), alpha)), box)
    return out

def tone_for(base, spot):
    x, y, w = spot
    part = base.crop((int(x - w / 2), int(y - w / 4), int(x + w / 2), int(y + w / 4)))
    return 'light' if ImageStat.Stat(part.convert('L'), part.getchannel('A')).median[0] < 140 else 'dark'

os.makedirs('data/nologo/styles', exist_ok=True)
# a renamed picture must not silently lose its hand-set spot
for n in [*POCKET, *(k for k, _ in SPOT if k not in MAIN)]: assert os.path.exists(f'public/styles/{n}-front.webp'), n
stamped = 0
for view, pic in (('front', 'front'), ('back', 'back')):
    for path in sorted(glob.glob(f'public/styles/*-{pic}.webp')):
        clean = 'data/nologo/styles/' + os.path.basename(path)
        if not os.path.exists(clean): shutil.copyfile(path, clean)
        name = os.path.basename(path)[:-len(f'-{pic}.webp')]
        base = Image.open(clean).convert('RGBA')
        spot = view == 'front' and POCKET.get(name) or place(name, view, base.getchannel('A'))
        if spot:
            base.alpha_composite(layer(base, spot, tone_for(base, spot)))
            base.save(path, quality=92, method=6); stamped += 1
    for pid in MAIN:
        base = Image.open(f'public/{pid}-{view}.webp').convert('RGBA')
        spot = place(pid, view, base.getchannel('A'))
        twin = view == 'front' and {'scrubs': 'v-neck-scrub-top'}.get(pid)
        if twin:  # same garment as a style picture: carry its pocket spot across by outline
            a = Image.open(f'data/nologo/styles/{twin}-front.webp').convert('RGBA').getchannel('A').point(lambda v: 255 if v > 128 else 0).getbbox()
            b = base.getchannel('A').point(lambda v: 255 if v > 128 else 0).getbbox()
            k = (b[3] - b[1]) / (a[3] - a[1]); x, y, w = POCKET[twin]
            spot = (b[0] + (x - a[0]) * k, b[1] + (y - a[1]) * k, w * k)
        for tone in ('light', 'dark'):
            out = corner(base.size) if pid in CORNER else layer(base, spot, tone) if spot else Image.new('RGBA', base.size, (0, 0, 0, 0))
            out.save(f'public/{pid}-{view}-logo-{tone}.webp', quality=92, method=6)

for name in CORNER[:-2]:
    for view in ('front', 'left', 'back', 'right'):
        path = f'public/styles/{name}-{view}.webp'; clean = f'data/nologo/styles/{name}-{view}.webp'
        if not os.path.exists(clean): shutil.copyfile(path, clean)
        base = Image.open(clean).convert('RGBA'); base.alpha_composite(corner(base.size))
        base.save(path, quality=92, method=6)

# contact sheet for checking by eye
for view in ('front', 'back'):
    files = sorted(glob.glob(f'public/styles/*-{view}.webp'))
    sheet = Image.new('RGB', (2000, 220 * ((len(files) + 9) // 10)), (232, 225, 210))
    for i, f in enumerate(files):
        im = Image.open(f).convert('RGBA'); im.thumbnail((200, 220)); sheet.paste(im, (i % 10 * 200, i // 10 * 220), im)
    sheet.save(f'data/nologo/sheet-{view}.png')
print('stamped', stamped, 'style pictures')
