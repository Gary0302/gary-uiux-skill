#!/usr/bin/env python3
"""掃描前端程式碼：手刻的輪子、罐頭設計、寫死的顏色、容易漏掉的無障礙問題。只讀不改。

用法：
  python3 scan_ui.py src/
  python3 scan_ui.py src/ --only wheel        # 只看可換成現成元件的地方
  python3 scan_ui.py src/ --only color        # 只看寫死的顏色
  python3 scan_ui.py src/ --json
在該行加註解 ui-ok 可以略過。命中代表「去看一眼」，不代表一定有錯。
"""
import argparse
import colorsys
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

EXTS = {".tsx", ".jsx", ".ts", ".js", ".vue", ".svelte", ".astro", ".html", ".css", ".scss"}
SKIP = {"node_modules", ".git", "dist", "build", ".next", "out", "coverage", "vendor", ".turbo", ".output"}

# (代號, 類別, 該行樣式, 檔案必須含有, 檔案不可含有, 說明)
RULES = [
    ("dnd", "wheel", r"\bonDrag(Start|End)\s*=|\bdraggable(=\{?[\"']?true|\s*>|\s+on)", None, r"@dnd-kit|react-dropzone|motion/react",
     "手刻拖曳 → sortable-list.tsx / kanban-board.tsx（@dnd-kit/react）"),
    ("dropzone", "wheel", r"onDrop\s*=\s*\{|dataTransfer\.files", None, r"react-dropzone|@dnd-kit",
     "手刻檔案拖放 → file-upload.tsx（react-dropzone）"),
    ("otp", "wheel", r"maxLength=\{?[\"']?1[\"'}]", None, r"input-otp",
     "一格一個 input 的驗證碼 → otp-form.tsx（input-otp）"),
    ("floating", "wheel", r"getBoundingClientRect\(\)", r"(?i)tooltip|popover|dropdown", r"@floating-ui|radix-ui|@base-ui|react-aria",
     "手算浮層位置 → popover.tsx / tooltip.tsx（@floating-ui/react）"),
    ("outside", "wheel", r"addEventListener\(\s*[\"'](mousedown|pointerdown|click)[\"']", r"\.contains\(", r"@floating-ui|radix-ui|@base-ui",
     "手刻「點外面關閉」→ popover.tsx，或原生 popover 屬性 / <dialog>"),
    ("calendar", "wheel", r"new Date\([^)]*\+\s*1,\s*0\)", None, r"daypicker|react-day-picker",
     "手算每月天數畫月曆 → date-picker.tsx（@daypicker/react）"),
    ("carousel", "wheel", r"translateX\(\s*-\$\{", None, r"embla|motion/react|radix-ui|@base-ui",
     "手刻輪播位移 → carousel.tsx（embla-carousel-react）"),
    ("toast", "wheel", r"(createContext|const|function)\W+\w*Toast(Context|Provider)\b", None, r"sonner|radix-ui|@base-ui",
     "手刻通知系統 → toaster.tsx（sonner）"),
    ("cmdk", "wheel", r"key(\.toLowerCase\(\))?\s*===?\s*[\"']k[\"']", None, r"cmdk|command-menu",
     "手刻 ⌘K → command-menu.tsx（cmdk）"),
    ("countup", "wheel", r"requestAnimationFrame", r"(?i)count.?up|easeOut|animate.?number", r"number-flow|motion/react",
     "手刻數字動畫 → stat.tsx（@number-flow/react）"),
    ("table", "wheel", r"\bset(Sort|SortBy|SortKey|SortOrder|Page|CurrentPage)\(", r"<table", r"@tanstack/",
     "手刻排序/分頁 → data-table.tsx（@tanstack/react-table）"),
    ("table-v8", "wheel", r"\buseReactTable\b", None, None,
     "TanStack Table v8 API。v9 改為 useTable + tableFeatures"),

    ("gradient-text", "slop", r"bg-clip-text|background-clip:\s*text", None, None, "漸層文字：改用純色，靠大小與字重做層級"),
    ("purple", "slop", r"(from|via|to)-(purple|violet|indigo|fuchsia)-\d|gradient\([^;{}]*", None, None, "紫/靛漸層是預設值，不是決定。顏色要有意義"),
    ("glass", "slop", r"backdrop-blur|backdrop-filter", None, None, "毛玻璃：後面真的有要看的內容才用，且只疊一層"),
    ("blob", "slop", r"(?<![\w-])blur-(2xl|3xl)\b|(?<!-)filter:\s*blur\(\s*(?:[2-9]\d|\d{3,})px", None, None, "模糊色塊：拿掉，背景用單色"),
    ("endless", "slop", r"animation:(?![^;{}]*(?i:spin|load|progress|pulse|shimmer|skeleton|indeterminate|caret|blink))[^;{}]*\binfinite\b", None, None, "停不下來的裝飾動畫：只有等待中的狀態可以一直動"),
    ("hover-move", "slop", r"hover:(scale|-?translate)", None, None, "hover 位移/放大：產品介面改成換背景色或邊框"),
    ("transition-all", "slop", r"transition-all\b|transition:\s*all", None, None, "寫明屬性：transition-colors、transition-[opacity,transform]"),
    ("big-radius", "slop", r"rounded-(2xl|3xl|\[(2|3)\dpx\])|border-radius:\s*(1[6-9]|[2-9]\d)px", None, None, "大圓角到處用：控制項 8px、容器 10px，最多 12px"),
    ("eyebrow", "slop", r"uppercase[^\"'`]*tracking-(wide|wider|widest)|tracking-(wide|wider|widest)[^\"'`]*uppercase|text-transform:\s*uppercase", None, None, "標題上方的全大寫小標：多半可以直接刪"),
    ("copy-en", "slop", r"(?i)\b(seamless(ly)?|supercharge|revolutioni[sz]e|effortless(ly)?|empower(s|ing)?|unlock (the|your)|elevate your|build the future|streamline your|best[- ]in[- ]class|enterprise-grade|cutting-edge|game[- ]chang(er|ing)|future-proof|world-class|mission-critical)\b", None, None, "空話文案：換成產品實際做的事"),
    ("copy-zh", "slop", r"賦能|一站式|無縫(整合|接軌|體驗)|釋放.{0,6}(潛能|潛力)|重新定義|全方位解決方案|引領未來", None, None, "空話文案：換成產品實際做的事"),
    ("filler", "slop", r"(?i)lorem ipsum|john doe|jane doe|acme (inc|corp)|sarah chen|northwind|王小明", None, None, "佔位內容：換成真實資料"),
    ("emoji", "slop", r"[\U0001F300-\U0001FAFF\u2705\u274C\u2728\u26A1]", r"<[A-Za-z]", None, "拿 emoji 當圖示：改用 SVG 圖示（lucide-react）"),

    ("side-stripe", "slop", r"(?<![\w-])border-l-(4|8|\[[3-9]px\])|border-(left|inline-start):\s*([3-9]|\d\d)px\s+solid", None, None, "卡片側邊的彩條：改用整圈邊框、淡底，或前面放圖示（目前選取的那一列例外）"),
    ("marquee", "slop", r"<marquee\b|animate-marquee|animation(-name)?:[^;{}]*marquee", None, None, "跑馬燈：停下來，全部排出來"),
    ("pulse-dot", "slop", r"animate-(ping|pulse)[^\"'`]*rounded-full|rounded-full[^\"'`]*animate-(ping|pulse)", None, r"(?i)skeleton", "閃動的圓點：只給真的即時的資料"),
    ("bounce", "slop", r"animate-bounce\b|(?i:\b(elastic|bounce)\.(in|out|inOut)\b)|ease(In|Out|InOut)(Elastic|Bounce)\b", None, None, "彈跳曲線：改用 ease-out；彈簧只給拖曳放開"),

    ("grey-on-colour", "color", r"(?<![\w:-])bg-(?:red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-[5-9]00\b[^\"'`]*(?<![\w:-])text-(slate|gray|zinc|neutral|stone)-\d|(?<![\w:-])text-(slate|gray|zinc|neutral|stone)-\d+[^\"'`]*(?<![\w:-])bg-(?:red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-[5-9]00\b", None, None,
     "彩色底上的灰字：改用同色的深階，或白色"),
    ("raw-scale", "color", r"(?<![\w-])(bg|text|border|ring|fill|stroke|from|via|to|divide|outline)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(50|[1-9]00|950)\b", None, None,
     "寫死色階：改用語意名稱（bg-primary、text-muted-foreground），深色與換品牌色才跟得上"),
    ("raw-hex", "color", r"(?<![\w-])(bg|text|border|ring|fill|stroke)-\[(#|rgb|hsl|oklch)|(?<![\w-])(color|background|backgroundColor|background-color|borderColor|border-color|fill|stroke)\s*[:=]\s*[\"'{`]*#[0-9a-fA-F]{3,8}\b", None, None,
     "寫死色碼：放進 token 再用語意名稱引用"),
    ("pure-black", "color", r"(?<![\w-])bg-black(?![/\w-])|background(-color)?:\s*(#000(000)?|black)\b", None, None,
     "整片純黑：深色模式用深灰，層級靠表面變亮"),

    ("div-click", "a11y", r"<(div|span|li|p)\b(?![^>]*\brole=)[^>]*\bonClick=", None, None, "不可聚焦的元素綁 onClick：改用 <button> 或 <a>"),
    ("outline", "a11y", r"(?<![\w:-])outline-none(?!.*(focus-visible|focus:ring|focus-within|focus:border))|outline:\s*(none|0)\b", None, None, "拿掉焦點框卻沒有替代樣式"),
    ("zoom", "a11y", r"user-scalable\s*=\s*no|maximum-scale\s*=\s*1\b", None, None, "禁止縮放：移除"),
    ("img-alt", "a11y", r"<img\b(?![^>]*\balt=)[^>]*>", None, None, "圖片缺 alt；純裝飾用 alt=\"\""),
    ("img-src", "a11y", r"<img\b[^>]*\bsrc=[\"'](#|)[\"']|https?://(placehold\.co|via\.placeholder\.com|picsum\.photos)", None, None, "圖片沒有真的來源"),
    ("animating", "a11y", r"\bif\s*\(\s*is(Animating|Transitioning)\b[^)]*\)\s*return", None, None, "動畫播放中擋操作：讓人隨時能按、能反悔"),
    ("mailto-form", "a11y", r"<form\b[^>]*\baction=[\"']mailto:", None, None, "mailto 表單：寄出前不能說「已送出」"),
    ("paste", "a11y", r"onPaste=\{[^}]*preventDefault", None, None, "擋貼上：密碼與驗證碼都不可以擋"),
    ("tiny", "a11y", r"text-\[(8|9|10)px\]|font-size:\s*(8|9|10)px", None, None, "字級小於 11px"),
    ("vh", "a11y", r"(?<![\w-])(min-)?h-screen\b|(?<![\w-])(min-)?height:\s*100vh", None, None, "手機上 100vh 比看得到的範圍高：App 外框用 dvh，行銷首屏用 svh"),
    ("z", "a11y", r"z-\[?\d{4,}\]?|z-index:\s*\d{4,}", None, None, "超大 z-index：用固定階層"),
]
KIND = {"wheel": "可換成現成元件", "slop": "罐頭設計", "color": "寫死的顏色", "a11y": "無障礙與手機"}

PACKAGE_CHECKS = [
    (("react-beautiful-dnd",), "react-beautiful-dnd 已停止維護 → @dnd-kit/react"),
    (("framer-motion", "motion"), "framer-motion 與 motion 是同一套，留 motion"),
    (("@dnd-kit/core", "@dnd-kit/react"), "同時裝了新舊兩代 dnd-kit，擇一"),
    (("react-day-picker", "@daypicker/react"), "react-day-picker 與 @daypicker/react 是同一套，擇一"),
]
TOASTS = ("sonner", "react-hot-toast", "react-toastify", "notistack")


def is_purple_gradient(match: str) -> bool:
    """gradient(...) 裡要真的有紫或靛；Tailwind 類別名稱本身就說明了。"""
    if "gradient(" not in match:
        return True
    if re.search(r"\b(purple|violet|indigo|fuchsia)\b", match):
        return True
    for code in re.findall(r"#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-fA-F])", match):
        code = code if len(code) == 6 else "".join(c * 2 for c in code)
        hue, _, saturation = colorsys.rgb_to_hls(*(int(code[i:i + 2], 16) / 255 for i in (0, 2, 4)))
        if 235 <= hue * 360 <= 300 and saturation > 0.35:
            return True
    return False


CONFIRM = {"purple": is_purple_gradient}


def iter_files(root: Path):
    if root.is_file():
        yield root
        return
    for path in sorted(root.rglob("*")):
        if path.suffix in EXTS and path.is_file() and not SKIP & set(path.relative_to(root).parts):
            yield path


def scan_file(path: Path) -> list[dict]:
    try:
        text = path.read_text(encoding="utf-8")
    except (UnicodeDecodeError, OSError):
        return []
    if len(text) > 600_000 or ".min." in path.name:
        return []
    found = []
    lines = text.splitlines()
    for code, kind, pattern, need, forbid, message in RULES:
        if need and not re.search(need, text):
            continue
        if forbid and re.search(forbid, text):
            continue
        regex = re.compile(pattern)
        for match in regex.finditer(text):
            if code in CONFIRM and not CONFIRM[code](match[0]):
                continue
            number = text.count("\n", 0, match.start()) + 1
            line = lines[number - 1] if number <= len(lines) else ""
            stripped = line.strip()
            if "ui-ok" in line or stripped.startswith(("//", "*", "/*", "{/*", "<!--")):
                continue
            found.append({"rule": code, "kind": kind, "file": str(path), "line": number,
                          "message": message, "text": stripped[:110]})
    return found


def scan_packages(root: Path) -> list[str]:
    for folder in [root.resolve(), *root.resolve().parents][:4]:
        manifest = folder / "package.json"
        if manifest.is_file():
            try:
                data = json.loads(manifest.read_text(encoding="utf-8"))
            except (json.JSONDecodeError, OSError):
                return []
            deps = {**data.get("dependencies", {}), **data.get("devDependencies", {})}
            notes = [note for names, note in PACKAGE_CHECKS if all(n in deps for n in names)]
            toasts = [n for n in TOASTS if n in deps]
            if len(toasts) > 1:
                notes.append("裝了多套通知：" + "、".join(toasts) + "，擇一")
            return notes
    return []


def main() -> int:
    parser = argparse.ArgumentParser(description="掃描手刻的輪子、罐頭設計、寫死的顏色與無障礙問題")
    parser.add_argument("path", type=Path)
    parser.add_argument("--only", choices=list(KIND))
    parser.add_argument("--max", type=int, default=5, help="每條規則最多列幾處（預設 5）")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()
    if not args.path.exists():
        print(f"找不到路徑：{args.path}", file=sys.stderr)
        return 2

    files = list(iter_files(args.path))
    seen, results = set(), []
    for item in (hit for path in files for hit in scan_file(path)):
        key = (item["rule"], item["file"], item["line"])
        if key not in seen and (not args.only or item["kind"] == args.only):
            seen.add(key)
            results.append(item)
    notes = scan_packages(args.path) if args.only in (None, "wheel") else []

    if args.json:
        print(json.dumps({"files": len(files), "packages": notes, "findings": results}, ensure_ascii=False, indent=2))
        return 0

    print(f"掃了 {len(files)} 個檔案，{len(results)} 處要看。")
    for note in notes:
        print(f"  套件：{note}")
    groups = defaultdict(list)
    for item in results:
        groups[(item["kind"], item["rule"])].append(item)
    for kind, label in KIND.items():
        rules = [(rule, items) for (k, rule), items in groups.items() if k == kind]
        if not rules:
            continue
        print(f"\n== {label} ==")
        for rule, items in sorted(rules, key=lambda x: -len(x[1])):
            print(f"\n[{rule}] {items[0]['message']}（{len(items)} 處）")
            for item in items[: args.max]:
                print(f"  {item['file']}:{item['line']}  {item['text']}")
            if len(items) > args.max:
                print(f"  …還有 {len(items) - args.max} 處")
    return 0


if __name__ == "__main__":
    sys.exit(main())
