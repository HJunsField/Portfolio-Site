#!/usr/bin/env python3
"""Build the portable standalone HTML from the active modular static site."""
from pathlib import Path
import argparse
import base64
import hashlib
import json
p=Path(__file__).resolve().parents[1]
args=argparse.ArgumentParser()
args.add_argument("--output",default="dist/UNSEEN.html")
args=args.parse_args()
manifest=json.loads((p/"tools/asset-manifest.json").read_text())
html=(p/"index.html").read_text()
html=html.replace('<link rel="stylesheet" href="styles.css">','<style>'+(p/"styles.css").read_text()+'</style>')
html=html.replace('<script src="app.js"></script>','<script>'+(p/"app.js").read_text()+'</script>')
for name,meta in sorted(manifest.items(),key=lambda item:-len(item[0])):
    # Responsive derivatives are modular-only; embedded originals are selected without network.
    if meta.get("portable") is False: continue
    data=(p/name).read_bytes()
    if hashlib.sha256(data).hexdigest()!=meta["sha256"]:
        print("NOTE: asset updated:",name)
    html=html.replace(name,"data:"+meta["mime"]+";base64,"+base64.b64encode(data).decode())
out=Path(args.output)
if not out.is_absolute():out=p/out
out.parent.mkdir(parents=True,exist_ok=True)
out.write_text(html)
print("Built",out.name,"SHA256",hashlib.sha256(html.encode()).hexdigest())
