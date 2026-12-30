#!/usr/bin/env python3
"""Embed X Posts' dataset (read-only) and any X-posts file into site/data/*.js so the
site also works when opened from disk. Source files are never modified."""
import json, glob, os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
data = json.load(open(os.path.join(ROOT, 'data.json')))
open(os.path.join(HERE, 'data', 'ai-data.js'), 'w').write('window.AID=' + json.dumps(data, ensure_ascii=False) + ';')
posts, src = [], None
for f in sorted(glob.glob(os.path.join(ROOT, '*.json'))):
    if os.path.basename(f) == 'data.json': continue
    if 'post' not in os.path.basename(f).lower() and 'x_' not in os.path.basename(f).lower(): continue
    try:
        j = json.load(open(f))
    except Exception:
        continue
    items = j if isinstance(j, list) else (j.get('posts') or j.get('items') or j.get('data') or [])
    if isinstance(items, list) and items:
        posts, src = items, os.path.basename(f); break
open(os.path.join(HERE, 'data', 'x-posts.js'), 'w').write('window.XPOSTS=' + json.dumps({'source_file': src, 'posts': posts}, ensure_ascii=False) + ';')
print('labs', len(data['labs']), 'timeline', len(data['timeline']), 'x posts', len(posts), 'from', src)
