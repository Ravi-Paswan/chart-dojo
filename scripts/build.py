"""Build content/curriculum.json (expanded refs with YouTube timestamp URLs) and
add the lesson map to content/episodes.json. Run after editing content/course/*.json (the main course,
one lesson per episode) or content/units/*.json (the Topics library)."""
import json, glob, collections
EP = {e['ep']: e for e in json.load(open('content/episodes.json', encoding='utf-8'))['episodes']}
def exp(s):
    ep, mn = map(int, s.split('@'))
    return {"ep": ep, "t": mn * 60, "url": f"https://www.youtube.com/watch?v={EP[ep]['videoId']}&t={mn*60}s"}
course = [json.load(open(f, encoding='utf-8')) for f in sorted(glob.glob('content/course/e*.json'))]
topics = [json.load(open(f, encoding='utf-8')) for f in sorted(glob.glob('content/units/u*.json'))]
units = course + topics
cur = {"version": "2022-mentorship-2", "units": [], "topics": []}
epmap = collections.defaultdict(list)
for track, src_units in (('units', course), ('topics', topics)):
    for u in src_units:
        uu = {k: u[k] for k in ('id', 'title', 'sub', 'color')}; uu['lessons'] = []
        for l in u['lessons']:
            L = dict(l); L['src'] = [exp(s) for s in l['src']]
            L['quiz'] = [dict(q, src=exp(q['src'])) for q in l['quiz']]
            uu['lessons'].append(L)
            for s in l['src']:
                if l['id'] not in epmap[int(s.split('@')[0])]: epmap[int(s.split('@')[0])].append(l['id'])
        cur[track].append(uu)
json.dump(cur, open('content/curriculum.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
eps = json.load(open('content/episodes.json', encoding='utf-8'))
# episode lessons first (course order), then topic lessons by id
for e in eps['episodes']: e['lessons'] = sorted(epmap.get(e['ep'], []), key=lambda i: (not i.startswith('ep'), i))
json.dump(eps, open('content/episodes.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print('built', sum(len(u['lessons']) for u in units), 'lessons;', 'episodes w/o lessons:', [e['ep'] for e in eps['episodes'] if not e['lessons']])

# COURSE.md: the whole course in one readable file, regenerated with every build.
def mmss(t): return f"{t // 60}:{t % 60:02d}"
def ref(s): return f"[Ep {s['ep']} · {mmss(s['t'])}]({s['url']})"
md = ["# Chart Dojo Pro — course content (readable export)", "",
      "Generated from `content/course/*.json` (the main course, one lesson per episode) and `content/units/*.json` (the Topics library) by `scripts/build.py`. Edit the JSON, not this file. Correct answers are listed first; the app shuffles them.", ""]
for track, head in (('units', '# Part 1 — The course, episode by episode'), ('topics', '# Part 2 — Topics library')):
  md += [head, ""]
  for n, u in enumerate(cur[track]):
    md += [f"## {'Unit ' + str(n + 1).zfill(2) if track == 'units' else 'Topic ' + u['id'][1:]} — {u['title']}", f"*{u['sub']}*", ""]
    for l in u['lessons']:
        md += [f"### {l['icon']} {l['title']}  `{l['id']}`", "Sources: " + ", ".join(ref(s) for s in l['src']), "",
               "**Goals:** " + "; ".join(l['goals']), ""]
        for c in l['cards']: md += [f"**{c['h']}**" + (f"  _(worked example: `{c['ex']['d']}`)_" if 'ex' in c else ''), "", c['md'], ""]
        md += ["**Rules:**"] + [f"- {r}" for r in l['rules']] + ["", "**Common mistakes:**"] + [f"- {m}" for m in l['mistakes']] + [""]
        if l['drills']: md += ["**Drills:** " + ", ".join(f"`{d['d']}`" for d in l['drills']), ""]
        for i, q in enumerate(l['quiz'], 1):
            o = [q['o'][q['a']]] + [x for k, x in enumerate(q['o']) if k != q['a']]
            md += [f"{i}. {q['q']}", f"   - ✅ {o[0]}"] + [f"   - {x}" for x in o[1:]] + [f"   - *Why:* {q['why']} ({ref(q['src'])})", ""]
        md += [""]
open('COURSE.md', 'w', encoding='utf-8', newline='\n').write("\n".join(md).rstrip("\n") + "\n")
