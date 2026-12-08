"""将知行家 (AI 亲子实战伴侣) 模块化原型打包为单个零依赖离线可双击演示 HTML 文件。"""
from pathlib import Path
import re

root = Path(__file__).resolve().parent
dest = root.parent / "交付" / "知行家-AI亲子实战伴侣-全链路交互原型.html"

def inline_css(match):
    css_text = (root / match.group(1)).read_text(encoding="utf-8")
    return f"<style>\n{css_text}\n</style>"

def inline_js(match):
    js_text = (root / match.group(1)).read_text(encoding="utf-8")
    safe_js = re.sub(r"</script", r"<\\/script", js_text, flags=re.I)
    return f"<script>\n{safe_js}\n</script>"

html = (root / "index.html").read_text(encoding="utf-8")
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', inline_css, html)
html = re.sub(r'<script src="([^"]+)"></script>', inline_js, html)

dest.parent.mkdir(parents=True, exist_ok=True)
dest.write_text(html, encoding="utf-8")
print(f"Bundled standalone prototype -> {dest} ({dest.stat().st_size} bytes)")
