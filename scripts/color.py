#!/usr/bin/env python3
"""色階與對比。只讀不改，結果印在畫面上。

用法：
  python3 color.py scale "#0f766e"              # 品牌色 → 10 階色票，加上帶同色相的灰階
  python3 color.py scale "#0f766e" --css        # 輸出成 CSS 變數
  python3 color.py check "#526077" "#ffffff"    # 兩個顏色的對比
  python3 color.py audit src/globals.css        # 檢查 token 檔裡每一組配對（明暗分開算）
看得懂 #hex、rgb()、hsl()、oklch() 與舊版 shadcn 的「222 84% 5%」；半透明與 color-mix() 會列為沒檢查。
"""
import argparse
import colorsys
import math
import re
import sys
from pathlib import Path

STEPS = (50, 100, 200, 300, 400, 500, 600, 700, 800, 900)
LIGHTNESS = (0.975, 0.945, 0.89, 0.81, 0.715, 0.63, 0.55, 0.47, 0.39, 0.29)
CHROMA = (0.12, 0.25, 0.48, 0.74, 0.94, 1.0, 1.0, 0.92, 0.78, 0.58)
GREY_CHROMA = 0.012

# (前景, 背景們, 最低對比)
PAIRS = [
    ("foreground", ("background",), 4.5),
    ("card-foreground", ("card",), 4.5),
    ("popover-foreground", ("popover",), 4.5),
    ("primary-foreground", ("primary", "primary-hover", "primary-pressed"), 4.5),
    ("secondary-foreground", ("secondary",), 4.5),
    ("accent-foreground", ("accent",), 4.5),
    ("destructive-foreground", ("destructive",), 4.5),
    ("muted-foreground", ("background", "card", "muted", "accent"), 4.5),
    ("primary", ("background", "card"), 4.5),
    ("destructive", ("background", "card"), 4.5),
    ("success", ("background", "card"), 4.5),
    ("warning", ("background", "card"), 4.5),
    ("input", ("background", "card"), 3.0),
    ("ring", ("background", "card"), 3.0),
]


def to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def to_gamma(c):
    return 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055


def oklch_to_linear(l, c, h):
    a, b = c * math.cos(math.radians(h)), c * math.sin(math.radians(h))
    x = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
    y = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
    z = (l - 0.0894841775 * a - 1.2914855480 * b) ** 3
    return (4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z,
            -1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z,
            -0.0041960863 * x - 0.7034186147 * y + 1.7076147010 * z)


def oklch_to_rgb(l, c, h):
    """超出 sRGB 時只降彩度，亮度與色相不變。"""
    def fits(chroma):
        return all(-0.0005 <= v <= 1.0005 for v in oklch_to_linear(l, chroma, h))
    if not fits(c):
        low, high = 0.0, c
        for _ in range(24):
            mid = (low + high) / 2
            low, high = (mid, high) if fits(mid) else (low, mid)
        c = low
    return tuple(to_gamma(min(1, max(0, v))) for v in oklch_to_linear(l, c, h))


def rgb_to_oklch(rgb):
    r, g, b = (to_linear(v) for v in rgb)
    x = (0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b) ** (1 / 3)
    y = (0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b) ** (1 / 3)
    z = (0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b) ** (1 / 3)
    l = 0.2104542553 * x + 0.7936177850 * y - 0.0040720468 * z
    a = 1.9779984951 * x - 2.4285922050 * y + 0.4505937099 * z
    b = 0.0259040371 * x + 0.7827717662 * y - 0.8086757660 * z
    return l, math.hypot(a, b), math.degrees(math.atan2(b, a)) % 360


def number(token, percent_of=1.0):
    return float(token[:-1]) / 100 * percent_of if token.endswith("%") else float(token)


def parse(text):
    """回傳 0–1 的 (r, g, b)；看不懂或半透明就回 None。"""
    value = text.strip().lower()
    if match := re.fullmatch(r"#([0-9a-f]{3}|[0-9a-f]{6})", value):
        raw = match[1] if len(match[1]) == 6 else "".join(c * 2 for c in match[1])
        return tuple(int(raw[i:i + 2], 16) / 255 for i in (0, 2, 4))
    match = re.fullmatch(r"(rgb|hsl|oklch)a?\(([^()]*)\)", value)
    kind, body = (match[1], match[2]) if match else ("hsl", value)
    parts = re.split(r"[\s,]+", body.strip())
    if len(parts) != 3:
        return None
    if not match and not (parts[1].endswith("%") and parts[2].endswith("%")):
        return None
    try:
        if kind == "rgb":
            return tuple(number(p, 255) / 255 for p in parts)
        if kind == "hsl":
            hue = float(parts[0].removesuffix("deg")) % 360 / 360
            return colorsys.hls_to_rgb(hue, float(parts[2].rstrip("%")) / 100, float(parts[1].rstrip("%")) / 100)
        return oklch_to_rgb(number(parts[0]), number(parts[1], 0.4), float(parts[2].removesuffix("deg")))
    except ValueError:
        return None


def hexed(rgb):
    return "#" + "".join(f"{round(v * 255):02x}" for v in rgb)


def contrast(first, second):
    lum = [0.2126 * to_linear(r) + 0.7152 * to_linear(g) + 0.0722 * to_linear(b) for r, g, b in (first, second)]
    return (max(lum) + 0.05) / (min(lum) + 0.05)


def build_scale(rgb):
    """最接近的那一階就是原本的品牌色，其他階平順接過去。"""
    base_l, base_c, hue = rgb_to_oklch(rgb)
    anchor = min(range(len(STEPS)), key=lambda i: abs(LIGHTNESS[i] - base_l))
    top, bottom, target = LIGHTNESS[0], LIGHTNESS[-1], LIGHTNESS[anchor]
    colors = []
    for i, light in enumerate(LIGHTNESS):
        if i == anchor:
            colors.append(rgb)
            continue
        if 0 < anchor < len(STEPS) - 1:
            ratio = (top - light) / (top - target) if i < anchor else (light - bottom) / (target - bottom)
            light += (base_l - target) * ratio
        chroma = base_c * min(1.0, CHROMA[i] / CHROMA[anchor])
        colors.append(oklch_to_rgb(light, chroma, hue))
    grey_chroma = min(GREY_CHROMA, base_c)
    greys = [oklch_to_rgb(l, grey_chroma * (0.4 if i < 2 else 1), hue) for i, l in enumerate(LIGHTNESS)]
    return anchor, colors, greys


def need_color(text):
    rgb = parse(text)
    if rgb is None:
        sys.exit(f"看不懂這個顏色：{text}（例：#0f766e、oklch(0.52 0.09 185)）")
    return rgb


def cmd_scale(args):
    anchor, colors, greys = build_scale(need_color(args.color))
    if args.css:
        for name, row in (("brand", colors), ("grey", greys)):
            print("\n".join(f"  --{name}-{step}: {hexed(rgb)};" for step, rgb in zip(STEPS, row)))
        return 0
    white = (1.0, 1.0, 1.0)
    print("階     品牌色     對白底   灰階")
    for i, step in enumerate(STEPS):
        note = "  ← 你給的顏色" if i == anchor else ""
        print(f"{step:<6} {hexed(colors[i])}   {contrast(colors[i], white):5.2f}   {hexed(greys[i])}{note}")
    solid = next((s for s, rgb in zip(STEPS, colors) if contrast(rgb, white) >= 4.5), None)
    if solid:
        print(f"\n白字按鈕、白底連結從 {solid} 開始用（對白 4.5:1 以上）。")
    if solid and STEPS[anchor] < solid:
        print("你給的顏色對白不到 4.5:1：當底色時配深色字，白底上不要拿它寫字。")
    print("數字只是起點，最後放進真的畫面看。")
    return 0


def cmd_check(args):
    ratio = contrast(need_color(args.first), need_color(args.second))
    verdict = "內文可用" if ratio >= 4.5 else "只能用在大字、圖示、邊框" if ratio >= 3 else "不夠"
    print(f"{ratio:.2f}:1  {verdict}")
    return 0 if ratio >= 4.5 else 1


def read_tokens(text):
    """:root（與 @theme）算明色；.dark 或 data-theme=dark 疊在明色上算暗色。"""
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    light, dark = {}, {}
    # 列印用的顏色不是畫面上的顏色
    text = re.sub(r"@media[^{]*\bprint\b[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}", "", text)
    # 把 @media (prefers-color-scheme: dark) 裡的 :root 改寫成 .dark，後面只要認一種
    media = re.compile(r"@media[^{]*prefers-color-scheme:\s*dark[^{]*\{((?:[^{}]*\{[^{}]*\})*)[^{}]*\}")
    text = media.sub(lambda m: re.sub(r":root", ".dark", m[1]), text)
    for selector, body in re.findall(r"([^{};]+)\{([^{}]*)\}", text):
        found = {k.removeprefix("color-"): v.strip() for k, v in re.findall(r"--([\w-]+)\s*:\s*([^;]+)", body)}
        found = {k: v for k, v in found.items() if v != f"var(--{k})"}
        parts = [p.strip() for p in selector.split(",")]
        if any(re.search(r"\.dark\b|data-theme=[\"']?dark", p) for p in parts):
            dark.update(found)
        if any(re.search(r":root|@theme|data-theme=[\"']?light", p) and "dark" not in p for p in parts):
            light.update(found)
    return light, dark


def resolve(name, tokens, depth=0):
    value = tokens.get(name)
    match = re.fullmatch(r"(?:hsl\(\s*)?var\(--([\w-]+)\)\s*\)?", value or "")
    if match and depth < 8:
        return resolve(match[1].removeprefix("color-"), tokens, depth + 1)
    return parse(value) if value else None


def cmd_audit(args):
    if not args.file.is_file():
        sys.exit(f"找不到檔案：{args.file}")
    light, dark = read_tokens(args.file.read_text(encoding="utf-8"))
    modes = [("明色", light)] + ([("暗色", {**light, **dark})] if dark else [])
    failed = checked = 0
    for label, tokens in modes:
        skipped = []
        for front, backs, minimum in PAIRS:
            for back in backs:
                if front not in tokens or back not in tokens:
                    continue
                pair = resolve(front, tokens), resolve(back, tokens)
                if None in pair:
                    skipped.append(f"{front}／{back}")
                    continue
                checked += 1
                ratio = contrast(*pair)
                if ratio < minimum:
                    failed += 1
                    print(f"[{label}] {front} 在 {back} 上：{ratio:.2f}，要 {minimum}")
        if skipped:
            print(f"[{label}] 沒檢查（半透明或看不懂的寫法）：{'、'.join(skipped)}")
    if not checked:
        print("沒有找到可以配對的 token（需要 shadcn 式的名稱，例如 --background、--foreground）。名稱不同時，用 color.py check 逐組量。")
        return 2
    print(f"檢查 {checked} 組，{failed} 組不合格。" + ("" if dark else "沒有暗色設定。"))
    return 1 if failed else 0


def main():
    parser = argparse.ArgumentParser(description="色階與對比")
    sub = parser.add_subparsers(dest="command", required=True)
    scale = sub.add_parser("scale", help="一個品牌色產生 10 階與灰階")
    scale.add_argument("color")
    scale.add_argument("--css", action="store_true")
    scale.set_defaults(run=cmd_scale)
    check = sub.add_parser("check", help="兩個顏色的對比")
    check.add_argument("first")
    check.add_argument("second")
    check.set_defaults(run=cmd_check)
    audit = sub.add_parser("audit", help="檢查 CSS token 檔")
    audit.add_argument("file", type=Path)
    audit.set_defaults(run=cmd_audit)
    args = parser.parse_args()
    return args.run(args)


if __name__ == "__main__":
    sys.exit(main())
