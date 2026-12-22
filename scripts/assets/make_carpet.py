"""Builds the hero carpet and the brushed signature from Kobe's own carpet photo (03).

carpet-dark.webp      seamless pile, darkened to sit between #15120F and #26201B
signature.webp        the finished signature: a darker, turned nap with a pile-dissolved edge
Run: python3 scripts/assets/make_carpet.py
"""
import json, re
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
UI = ROOT / "public/images/ui"
rng = np.random.default_rng(7)

# 1. one clean quadrant of the mirrored tile, low light removed so only pile is left
src = Image.open(ROOT / "public/images/raw/03-carpet-texture-tile.jpg").convert("L")
quad = src.crop((18, 14, 440, 214))
q = np.asarray(quad, float) - np.asarray(quad.filter(ImageFilter.GaussianBlur(14)), float)
q /= q.std()


def pile(w, h, p=112, step=64):
    """Seamless, non-mirrored pile: random patches, variance-preserving feather, wrapped."""
    acc, wt = np.zeros((h, w)), np.zeros((h, w))
    r = np.clip(np.minimum(np.arange(p), np.arange(p)[::-1]) / 40, 0, 1)
    win = np.outer(r, r) + 1e-4
    for y in range(0, h, step):
        for x in range(0, w, step):
            sy, sx = rng.integers(0, q.shape[0] - p), rng.integers(0, q.shape[1] - p)
            t = q[sy:sy + p, sx:sx + p]
            yy, xx = (np.arange(y, y + p) % h)[:, None], (np.arange(x, x + p) % w)[None]
            acc[yy, xx] += t * win
            wt[yy, xx] += win ** 2
    return acc / np.sqrt(wt)


LOW, HIGH = np.array([0x15, 0x12, 0x0F], float), np.array([0x2B, 0x25, 0x1F], float)


def tint(v):
    v = np.clip(v, 0, 1.55)[..., None]
    return np.clip(LOW + (HIGH - LOW) * v, 0, 255).astype(np.uint8)


ground = pile(512, 512)
Image.fromarray(tint(0.78 + 0.42 * ground)).save(UI / "carpet-dark.webp", quality=74, method=6)

# 2. the brush: distance to one hand-drawn path, dissolved through the pile
spec = json.loads((ROOT / "scripts/assets/signature-path.json").read_text())
W, H = spec["viewBox"]


def sample(d):
    n = [float(v) for v in re.findall(r"-?\d+(?:\.\d+)?", d)]
    pts, cur = [], np.array(n[:2])
    for i in range(2, len(n), 6):
        a, b, c = (np.array(n[i + k:i + k + 2]) for k in (0, 2, 4))
        t = np.linspace(0, 1, 60)[:, None]
        pts.append((1 - t) ** 3 * cur + 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3 * c)
        cur = c
    return np.concatenate(pts)


S = 4
gy, gx = np.mgrid[0:H:S, 0:W:S].astype(float)
best, lat, along = np.full(gx.shape, 1e9), np.zeros(gx.shape), np.zeros(gx.shape)
start = 0.0
for stroke in spec["strokes"]:
    p = sample(stroke)
    tan = np.gradient(p, axis=0)
    step = np.linalg.norm(tan, axis=1)
    run = start + np.cumsum(step)
    tan /= step[:, None] + 1e-9
    for (px, py), (tx, ty), s in zip(p, tan, run):
        dx, dy = gx - px, gy - py
        d = np.hypot(dx, dy)
        m = d < best
        best[m], along[m] = d[m], s
        lat[m] = (dx * ty - dy * tx)[m]
    start = run[-1] + 400


def up(a):
    return np.asarray(Image.fromarray(a.astype(np.float32)).resize((W, H), Image.BICUBIC))


def smooth(n, r):
    k = np.exp(-0.5 * (np.arange(-3 * r, 3 * r + 1) / r) ** 2)
    k /= k.sum()
    n = np.apply_along_axis(np.convolve, 0, n, k, "same")
    return np.apply_along_axis(np.convolve, 1, n, k, "same")


dist, lat, along = up(best), up(lat), up(along)
turned = pile(W + (-W % 64), H + (-H % 64))[:H, :W][::-1, ::-1]
wob = smooth(rng.standard_normal((H, W)), 14)
wob /= wob.std()

# bristles: noise stretched along the stroke, so the nap visibly lies the way the brush went
hair = rng.standard_normal((160, 400))
hair = (hair + np.roll(hair, 1, 1) + np.roll(hair, 2, 1)) / np.sqrt(3)
bristle = hair[np.clip((lat / 2.6 + 80).astype(int), 0, 159), (along / 15).astype(int) % 400]

half = spec["brush"] / 2
edge = half + 4.5 * wob - dist + 4.0 * turned
alpha = np.clip(edge / 9 + 0.45, 0, 1)
alpha = alpha * alpha * (3 - 2 * alpha)
shade = np.clip(lat / half, -1, 1)  # one side of the stroke sits a little deeper
strength = 0.62 + 0.085 * bristle - 0.035 * np.clip(turned, -2, 2.6) + 0.07 * shade
a = np.clip(alpha * strength, 0, 0.86)
rgba = np.zeros((H, W, 4), np.uint8)
rgba[..., :3] = (10, 8, 6)
rgba[..., 3] = (a * 255).astype(np.uint8)
out = Image.fromarray(rgba).resize((1040, round(1040 * H / W)), Image.LANCZOS)
out.save(UI / "signature.webp", quality=30, alpha_quality=34, method=6)

for f in ("carpet-dark.webp", "signature.webp"):
    print(f, round((UI / f).stat().st_size / 1024, 1), "KB")
