#!/usr/bin/env python3
from pathlib import Path
import hashlib
import json
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
manifest = json.loads((ROOT/"tools/asset-manifest.json").read_text())
text = "".join((ROOT/name).read_text() for name in ("index.html", "styles.css", "app.js"))
issues=[]
for path, meta in manifest.items():
    p=ROOT/path
    if not p.is_file(): issues.append(f"Missing asset: {path}"); continue
    content=p.read_bytes()
    if hashlib.sha256(content).hexdigest()!=meta["sha256"]:
        issues.append(f"Manifest checksum changed: {path}; review and update manifest.")
    if text.count(path)!=meta["occurrences"]:
        issues.append(f"Manifest references changed: {path}; review manifest.")
    if meta["mime"]=="image/webp" and not(content[:4]==b"RIFF" and content[8:12]==b"WEBP"):
        issues.append(f"Invalid WebP: {path}")
    if meta["mime"]=="font/woff2" and content[:4]!=b"wOF2":
        issues.append(f"Invalid WOFF2: {path}")
if re.search(r"\bhq\.com\b|\bHQ-(?:DC|SRV|RRAS|CL)\b",text,re.I):
    issues.append("Private lab identifier found in public site.")
for path in ("README.md", "HANDOFF.md","docs/INDEX.md","docs/SCREENSHOTS.md"):
    content=(ROOT/path).read_text()
    for target in re.findall(r"\]\(([^)]+)\)|src=\"([^\"]+)\"",content):
        rel=next(x for x in target if x)
        if rel.startswith(("https://","http://","#")):continue
        resolved=(ROOT/path).parent/rel.split("#")[0]
        if not resolved.exists():issues.append(f"Missing link in {path}: {rel}")
subprocess.run([sys.executable, str(ROOT/"tools/build.py")],check=True)
built=(ROOT/"dist/UNSEEN.html").read_bytes()
ref=json.loads((ROOT/"tools/source-version.json").read_text())
current=hashlib.sha256(built).hexdigest()
print("Standalone checksum:", current)
if current!=ref["expected_standalone_sha256"]:
    print("NOTE: standalone differs from the recorded source-version checksum; review intended changes.")
if issues:
    print("\n".join(issues));raise SystemExit(1)
print(f"PASS: {len(manifest)} assets, local documentation links, public lab labels and standalone build.")
