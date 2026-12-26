#!/usr/bin/env python3
"""找現成元件。寫任何互動元件之前先跑這支。

用法：
  python3 find_component.py "拖放上傳"
  python3 find_component.py "text reveal on scroll" --limit 8
  python3 find_component.py "loading" --library react-bits --license mit
  python3 find_component.py "按鈕" --tier S,A          # 只看某幾級
  python3 find_component.py --list                     # 目錄：所有分類與每一級的數量
  python3 find_component.py --kind form --tier S       # 列出一整個分類
  python3 find_component.py --micro                    # 列出全部微動畫
"""
import argparse
import csv
import json
import re
import sys
from pathlib import Path

DATA = Path(__file__).resolve().parent.parent / "data" / "components.csv"
KINDS = {k["id"]: k for k in json.loads(DATA.with_name("kinds.json").read_text(encoding="utf-8"))}

# 中文說法 → 索引裡的英文用詞（索引描述多半是英文）
SYNONYMS = {
    "上傳": "upload dropzone", "拖放": "drop drag dropzone", "拖曳": "drag drop sortable", "排序": "sort sortable",
    "看板": "kanban board", "表格": "table", "資料表": "table", "日期": "date calendar", "日曆": "calendar date",
    "月曆": "calendar date", "時間": "time", "驗證碼": "otp code", "指令": "command", "搜尋": "search",
    "輪播": "carousel slider", "圖片": "image gallery", "相簿": "gallery", "通知": "toast notification",
    "提示": "tooltip hint", "浮層": "popover floating", "彈出": "popover", "對話框": "dialog modal", "抽屜": "drawer sheet",
    "選單": "menu dropdown", "導覽": "nav navigation", "側欄": "sidebar", "分頁籤": "tabs", "頁籤": "tabs",
    "按鈕": "button", "卡片": "card", "輸入": "input", "表單": "form field", "開關": "switch toggle",
    "進度": "progress", "載入": "loading loader skeleton", "骨架": "skeleton", "數字": "number counter", "倒數": "countdown timer",
    "文字": "text", "標題": "heading headline title", "打字": "typing typewriter", "背景": "background", "漸層": "gradient",
    "粒子": "particles", "游標": "cursor pointer", "滾動": "scroll", "捲動": "scroll", "視差": "parallax",
    "進場": "reveal entrance fade", "動畫": "animated animation", "邊框": "border", "光": "glow light beam",
    "語音": "voice audio", "思考": "thinking", "頭像": "avatar", "地圖": "map", "地球": "globe", "時間軸": "timeline",
    "手風琴": "accordion", "折疊": "accordion collapsible disclosure", "樹": "tree", "比較": "compare comparison",
    "評價": "testimonial", "圖表": "chart", "程式碼": "code", "複製": "copy", "空狀態": "empty state", "虛擬": "virtual",
    "刪除": "delete destructive", "確認": "confirm", "復原": "undo", "按讚": "like heart", "收藏": "favorite like",
    "評分": "rating", "權限": "allow permission", "引用": "citation source", "用量": "usage token", "徽章": "badge",
}
GROUPS = ["按鈕與動作", "開關、選擇、輸入", "等待與進度", "通知與徽章", "數字與文字變化", "展開、切換、浮層",
          "清單與拖曳", "表單流程", "AI 介面", "進場與捲動", "滑鼠互動與裝飾"]
STOP = {"a", "an", "the", "and", "or", "of", "for", "to", "on", "in", "with", "its", "that", "是", "的"}


def tokens(text: str) -> list[str]:
    spaced = re.sub(r"(?<=[a-z0-9])(?=[A-Z])", " ", text)
    words = re.findall(r"[a-z0-9]+|[\u4e00-\u9fff]+", spaced.lower())
    # 簡單去複數，讓 buttons 對得上 button
    return [w[:-1] if len(w) > 3 and w.endswith("s") and not w.endswith("ss") else w for w in words if w not in STOP]


def expand(query: str) -> list[tuple[str, float]]:
    terms = [(t, 1.0) for t in tokens(query)]
    # 中文沒有空格，長詞另外拆成兩字一組，「刪除確認」才對得到只寫「確認」的項目
    for word in tokens(query):
        if "\u4e00" <= word[0] <= "\u9fff" and len(word) > 2:
            terms += [(word[i:i + 2], 0.5) for i in range(len(word) - 1)]
    for zh, en in SYNONYMS.items():
        if zh in query:
            terms += [(t, 0.8) for t in tokens(en)]
            terms.append((zh, 1.0))
    best: dict[str, float] = {}
    for term, weight in terms:
        best[term] = max(weight, best.get(term, 0))
    return list(best.items())


TIER_BONUS = {"S": 1.0, "A": 0.5, "B": 0.0, "C": -1.5}


def score(row: dict, terms: list[tuple[str, float]]) -> float:
    name = tokens(row["name"])
    body = tokens(" ".join((row["description"], row["category"], row["group"], row["purpose_zh"])))
    total = 0.0
    for term, weight in terms:
        cjk = "\u4e00" <= term[0] <= "\u9fff"
        in_name = any(term in w for w in name) if cjk else term in name
        in_body = any(term in w for w in body) if cjk else term in body
        partial = not cjk and len(term) > 3 and any(w.startswith(term) for w in name)
        total += weight * (3 if in_name else 1.5 if partial else 0) + weight * (1 if in_body else 0)
    if total and row["library"] == "本機模板":
        total += 2.5  # 已經驗證過、附繁中與無障礙處理，優先
    if total:
        total += TIER_BONUS.get(row["tier"], 0)
    return total


def show(row: dict) -> None:
    print(f"\n{row['name']}  [{row['tier']} 級 · {row['library']} · {KINDS[row['kind']]['zh']} · {row['license']}]")
    print(f"  {row['purpose_zh'] or row['description']}")
    facts = [f"減少動態：{row['reduced_motion']}" if row["reduced_motion"] else "", f"查證：{row['verified']}", row["note"]]
    print("  " + "；".join(f for f in facts if f))
    print(f"  取得：{row['install']}")
    if row["dependencies"]:
        print(f"  依賴：{row['dependencies']}")
    print(f"  位置：{row['url']}")


def list_micro(rows: list[dict]) -> None:
    group = None
    for row in sorted((r for r in rows if r["group"]), key=lambda r: (GROUPS.index(r["group"]), "SABC".index(r["tier"]))):
        if row["group"] != group:
            group = row["group"]
            print(f"\n== {group} ==")
        print(f"  {row['tier']}  {row['name']}（{row['library']}）{row['purpose_zh']}")


def list_kinds(rows: list[dict]) -> None:
    print("分類（--kind 用左邊的代號）              S    A    B    C")
    for kind, label in KINDS.items():
        inside = [r["tier"] for r in rows if r["kind"] == kind]
        # 中文字佔兩格，補空白要照顯示寬度算
        pad = " " * max(1, 24 - 2 * len(label["zh"]))
        print(f"  {kind:<12}{label['zh']}{pad}" + "".join(f"{inside.count(t):>5}" for t in "SABC"))


def list_kind(rows: list[dict], kind: str) -> None:
    print(f"== {KINDS[kind]['zh']} ==")
    # 同一級裡，附在 skill 裡的模板排最前
    for row in sorted((r for r in rows if r["kind"] == kind), key=lambda r: ("SABC".index(r["tier"]), r["library"] != "本機模板")):
        print(f"  {row['tier']}  {row['name']}（{row['library']}）{row['purpose_zh'] or row['description']}")


def main() -> int:
    parser = argparse.ArgumentParser(description="搜尋現成元件")
    parser.add_argument("query", nargs="?", default="")
    parser.add_argument("--list", action="store_true", help="列出所有分類與數量")
    parser.add_argument("--kind", choices=list(KINDS), help="只看某個分類；沒有關鍵字時整類列出")
    parser.add_argument("--micro", action="store_true", help="列出全部微動畫，可搭 --tier、--library、--license")
    parser.add_argument("--tier", help="只看這些級別，例如 S 或 S,A")
    parser.add_argument("--limit", type=int, default=6)
    parser.add_argument("--library", help="只看某個來源，例如 react-bits、cult-ui")
    parser.add_argument("--license", choices=["any", "mit"], default="any",
                        help="mit = 排除 Commons Clause 與 Aceternity（要做元件庫或販售模板時必用）")
    args = parser.parse_args()

    with DATA.open(encoding="utf-8", newline="") as handle:
        rows = list(csv.DictReader(handle))
    if args.library:
        rows = [r for r in rows if args.library.lower() in r["library"].lower()]
    if args.license == "mit":
        rows = [r for r in rows if r["license"] == "MIT"]

    if args.tier:
        wanted = {t.strip().upper() for t in args.tier.split(",")}
        rows = [r for r in rows if r["tier"] in wanted]
    if args.micro:
        list_micro(rows)
        return 0
    if args.list:
        list_kinds(rows)
        return 0
    if args.kind and not args.query:
        list_kind(rows, args.kind)
        return 0
    if args.kind:
        rows = [r for r in rows if r["kind"] == args.kind]
    if not args.query:
        parser.error("請給關鍵字；要看目錄用 --list，要看一整類用 --kind")

    terms = expand(args.query)
    ranked = sorted(((score(r, terms), i, r) for i, r in enumerate(rows)), key=lambda x: (-x[0], x[1]))
    hits = [(s, r) for s, _, r in ranked if s >= 1][: args.limit]
    if not hits:
        print(f"沒有找到「{args.query}」。換英文關鍵字再試一次；仍沒有就查 references/components.md 的選擇順序。")
        return 1
    for _, r in hits:
        show(r)
    return 0


if __name__ == "__main__":
    sys.exit(main())
