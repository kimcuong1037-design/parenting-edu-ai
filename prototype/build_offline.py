"""将知行家 (AI 亲子实战伴侣) 模块化原型打包为单个零依赖离线可双击演示 HTML 文件（含 CSS/JS/插画全内联）。"""
from pathlib import Path
import base64
import re

root = Path(__file__).resolve().parent
dest = root.parent / "交付" / "知行家-AI亲子实战伴侣-全链路交互原型.html"

def inline_css(match):
    css_text = (root / match.group(1).split("?")[0]).read_text(encoding="utf-8")
    return f"<style>\n{css_text}\n</style>"

def inline_js(match):
    js_text = (root / match.group(1).split("?")[0]).read_text(encoding="utf-8")
    safe_js = re.sub(r"</script", r"<\\/script", js_text, flags=re.I)
    return f"<script>\n{safe_js}\n</script>"

def inline_assets(html_text):
    assets_dir = root / "assets"
    if not assets_dir.exists():
        return html_text
    mime_map = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp"}
    for img_path in sorted(assets_dir.iterdir()):
        if img_path.suffix.lower() in mime_map:
            b64 = base64.b64encode(img_path.read_bytes()).decode("ascii")
            data_uri = f"data:{mime_map[img_path.suffix.lower()]};base64,{b64}"
            html_text = html_text.replace(f"assets/{img_path.name}", data_uri)
    return html_text

html = (root / "index.html").read_text(encoding="utf-8")
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', inline_css, html)
html = re.sub(r'<script src="([^"]+)"></script>', inline_js, html)
html = inline_assets(html)

dest.parent.mkdir(parents=True, exist_ok=True)
dest.write_text(html, encoding="utf-8")
print(f"Bundled standalone prototype -> {dest} ({dest.stat().st_size} bytes)")
