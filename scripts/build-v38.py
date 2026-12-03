from pathlib import Path
import re
root = Path(__file__).resolve().parent.parent
source = (root / "ofsetcenter-v37.html").read_bytes().decode("utf-8")
pattern = re.compile(r"<style\b([^>]*)>([\s\S]*?)</style\s*>", re.I)
matches = list(pattern.finditer(source))
assert len(matches) == 38, f"Expected 38 CSS blocks, found {len(matches)}"
assert not any(re.search(r"url\s*\(|@import\b", m[2], re.I) for m in matches), "Review CSS relative paths"
out = root / "assets/v38/css"
out.mkdir(parents=True, exist_ok=True)
index = 0
def extract(m):
    global index
    index += 1
    name = f"block-{index:02}.css"
    (out / name).write_bytes(m[2].encode("utf-8"))
    return f'<link rel="stylesheet" href="assets/v38/css/{name}"{m[1]}>'
html = pattern.sub(extract, source)
assert index == 38
(root / "ofsetcenter-v38.html").write_bytes(html.encode("utf-8"))
print("Generated V38 HTML and 38 ordered CSS files.")
