"""Small cases for color.py and scan_ui.py. Run: python3 site/scripts/tools_test.py"""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

SCRIPTS = Path(__file__).resolve().parents[2] / "scripts"
failed = 0


def run(script, *args):
    done = subprocess.run([sys.executable, SCRIPTS / script, *map(str, args)], capture_output=True, text=True)
    return done.returncode, done.stdout


def check(name, ok, detail=""):
    global failed
    failed += not ok
    print(("ok   " if ok else "FAIL ") + name + ("" if ok else f": {detail}"))


def rules(folder, name, text):
    file = Path(folder) / name
    file.write_text(text, encoding="utf-8")
    return {f["rule"] for f in json.loads(run("scan_ui.py", file, "--json")[1])["findings"]}


with tempfile.TemporaryDirectory() as d:
    css = Path(d) / "t.css"
    base = ":root{--background:#fff;--foreground:#111}\n.dark{--background:#111;--foreground:#eee}\n"
    css.write_text(base + "@media print{\n:root{--foreground:#111}\n.dark{--background:#fff;--foreground:#fff}\n}\n", encoding="utf-8")
    code, out = run("color.py", "audit", css)
    check("audit ignores print colours", code == 0, out)
    css.write_text(base.replace("#eee", "#222") + "@media print { .dark { --foreground: #eee } }", encoding="utf-8")
    code, out = run("color.py", "audit", css)
    check("audit still finds a real failure next to print colours", code == 1 and "暗色" in out, out)
    css.write_text(":root{--background:#fff;--foreground:#111}@media (prefers-color-scheme: dark){:root{--background:#111;--foreground:#222}}", encoding="utf-8")
    check("audit still reads the system dark mode", run("color.py", "audit", css)[0] == 1)

    for name, file, text, rule, expected in [
        ("shadcn progress is not a carousel", "progress.tsx", 'import * as P from "@radix-ui/react-progress"\nx = { transform: `translateX(-${100 - v}%)` }', "carousel", False),
        ("a hand-made carousel is", "slides.tsx", "x = { transform: `translateX(-${i * 100}%)` }", "carousel", True),
        ("Radix toast is not hand-made", "toast.tsx", 'import * as T from "@radix-ui/react-toast"\nconst ToastProvider = T.Provider', "toast", False),
        ("a hand-made toast is", "toasts.tsx", "const ToastContext = createContext(null)", "toast", True),
        ("max-h-screen is fine", "a.tsx", '<div className="max-h-screen">', "vh", False),
        ("h-screen is not", "b.tsx", '<div className="md:h-screen">', "vh", True),
        ("min-h-screen is not", "c.tsx", '<div className="min-h-screen">', "vh", True),
        ("100vh in CSS is not", "d.css", ".a { min-height: 100vh; }", "vh", True),
        ("purple gradient in CSS", "e.css", ".a { background: linear-gradient(135deg, #4f7cff, #7c3aed); }", "purple", True),
        ("green gradient in CSS", "f.css", ".a { background: linear-gradient(135deg, #0f766e, #14b8a6); }", "purple", False),
        ("one purple without a gradient", "g.css", ".a { color: #7c3aed; }", "purple", False),
        ("large radius in CSS", "h.css", ".a { border-radius: 24px; }", "big-radius", True),
        ("pill and small radius in CSS", "i.css", ".a { border-radius: 999px; } .b { border-radius: 10px; }", "big-radius", False),
        ("uppercase label in CSS", "j.css", ".a { text-transform: uppercase; letter-spacing: .1em; }", "eyebrow", True),
        ("blurred blob in CSS", "k.css", ".a { filter: blur(80px); }", "blob", True),
        ("blurred blob in Tailwind", "l.tsx", '<div className="absolute blur-3xl" />', "blob", True),
        ("small blur", "m.css", ".a { filter: blur(4px); }", "blob", False),
        ("endless decoration", "n.css", ".a { animation: drift 28s ease-in-out infinite alternate; }", "endless", True),
        ("a spinner may run forever", "o.css", ".a { animation: spin 1s linear infinite; }", "endless", False),
    ]:
        found = rules(d, file, text)
        check(name, (rule in found) == expected, found)

print(f"{failed} failed" if failed else "all passed")
sys.exit(1 if failed else 0)
