# Sinh public/og-image.png (1200x630) và public/favicon.ico bằng code thuần Python (không ảnh ngoài).
# Chạy: python3 scripts/gen_assets.py
import struct
import zlib
import os

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')


def png(w, h, pix):
    raw = b''.join(b'\x00' + bytes(pix[y * w * 3:(y + 1) * w * 3]) for y in range(h))

    def chunk(t, d):
        c = struct.pack('>I', len(d)) + t + d
        return c + struct.pack('>I', zlib.crc32(t + d) & 0xFFFFFFFF)

    return (b'\x89PNG\r\n\x1a\n'
            + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0))
            + chunk(b'IDAT', zlib.compress(raw, 9))
            + chunk(b'IEND', b''))


# OG image 1200x630: nền gradient tối, vignette, vạch đỏ sẫm ngang
W, H = 1200, 630
pix = bytearray(W * H * 3)
for y in range(H):
    for x in range(W):
        t = y / H
        r = 10 + 16 * t
        g = 10 + 16 * t
        b = 15 + 22 * t
        dx = (x - W / 2) / (W / 2)
        dy = (y - H / 2) / (H / 2)
        v = min(1.0, (dx * dx + dy * dy) * 0.45)
        k = 1 - v * 0.7
        r, g, b = int(r * k), int(g * k), int(b * k)
        if abs(y - 470) < 3 and 300 < x < 900:
            r, g, b = 139, 0, 0
        i = (y * W + x) * 3
        pix[i], pix[i + 1], pix[i + 2] = r, g, b
with open(os.path.join(ROOT, 'og-image.png'), 'wb') as f:
    f.write(png(W, H, pix))

# Favicon 32x32: đĩa đỏ sẫm với chấm vàng (đèn dầu), đóng gói trong ICO (PNG-in-ICO)
S = 32
fp = bytearray(S * S * 3)
for y in range(S):
    for x in range(S):
        d = ((x - 15.5) ** 2 + (y - 15.5) ** 2) ** 0.5
        r, g, b = (139, 0, 0) if d < 14 else (10, 10, 15)
        if ((x - 15.5) ** 2 + (y - 14) ** 2) ** 0.5 < 4:
            r, g, b = 245, 166, 35
        i = (y * S + x) * 3
        fp[i], fp[i + 1], fp[i + 2] = r, g, b
p = png(S, S, fp)
ico = struct.pack('<HHH', 0, 1, 1) + struct.pack('<BBBBHHII', S, S, 0, 0, 1, 32, len(p), 22) + p
with open(os.path.join(ROOT, 'favicon.ico'), 'wb') as f:
    f.write(ico)
print('ok')
