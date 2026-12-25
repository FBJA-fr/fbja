"""Cuts a committee member out of a photo and places the head like all the others.

Setup, once:  python -m venv .venv-portraits && .venv-portraits/Scripts/python -m pip install "rembg[cpu]"
Use:          .venv-portraits/Scripts/python scripts/portrait.py PHOTO SLUG HAIR CHIN CENTRE [OUTPUT_FOLDER]

HAIR, CHIN and CENTRE are pixels in the upright photo: the top of the hair, the bottom of the chin and the
middle of the face from the left. Everything runs on this computer; the first run downloads the model (about 200 MB).
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps
from rembg import new_session, remove

WIDTH, HEIGHT, HAIR_AT, HEAD = 640, 800, 45, 500  # the chin lands at 545

photo, slug = sys.argv[1:3]
hair, chin, centre = map(float, sys.argv[3:6])
folder = Path(sys.argv[6] if len(sys.argv) > 6 else Path(__file__).parent.parent / "public/images/portraits")

source = ImageOps.exif_transpose(Image.open(photo)).convert("RGB")
person = remove(source, session=new_session("birefnet-general-lite"))
person = person.crop((0, 0, person.width, person.height - 3))  # the model leaves a soft line at the bottom
left, _, right, _ = person.getchannel("A").getbbox()
cut_left, cut_right = left < 4, right > person.width - 4

scale = HEAD / (chin - hair)
person = person.resize((round(person.width * scale), round(person.height * scale)), Image.LANCZOS)
x, y = round(WIDTH / 2 - centre * scale), round(HAIR_AT - hair * scale)
# A shoulder the photo cuts off must meet the edge, or it ends in mid-air.
if cut_left:
    x = min(x, 0)
if cut_right:
    x = max(x, WIDTH - person.width)

canvas = Image.new("RGBA", (WIDTH, HEIGHT))
canvas.paste(person, (x, y))
target = folder / f"{slug}.webp"
canvas.save(target, quality=86, method=6)
print("saved", target)
if y + person.height < HEIGHT:
    print(f"WARNING: the body stops {HEIGHT - y - person.height}px above the bottom; use a photo showing more of the chest")
if (cut_left and x > 0) or (cut_right and x + person.width < WIDTH):
    print("WARNING: a cut-off shoulder does not reach the edge; use a wider photo")
if scale > 1.6:
    print(f"WARNING: enlarged {scale:.1f} times, may look soft; ask for a larger photo")
