"""Validate the content pack (content/course and content/units): schema, ids, answers, source refs (episode+minute exist),
and print a relevance score for each quiz source (keyword overlap with the transcript minute window)."""
import json, glob, re, sys, collections
EP = {e['ep']: e for e in json.load(open('content/episodes.json', encoding='utf-8'))['episodes']}
import os
TR = os.environ.get('TRANSCRIPTS', 'transcripts') + '/ep%02d.txt'
def minutes(ep):
    try: t = open(TR % ep, encoding='utf-8').read()
    except FileNotFoundError: return {}
    return {int(m.group(1)): m.group(2).lower() for m in re.finditer(r'\[(\d+)m\] (.*)', t)}
MIN = {e: minutes(e) for e in EP}
STOP = set('the a an of to and or is in on at for it that this be with as by are you your from its it\'s not no do does what which how why when price one'.split())
def parse(s):
    m = re.fullmatch(r'(\d+)@(\d+)', s); assert m, s
    return int(m.group(1)), int(m.group(2))
errs, warns, ids, concepts, drills = [], [], set(), collections.Counter(), collections.Counter()
low = []
nq = nl = 0
for f in sorted(glob.glob('content/course/e*.json')) + sorted(glob.glob('content/units/u*.json')):
    u = json.load(open(f, encoding='utf-8'))
    for L in u['lessons']:
        nl += 1
        if L['id'] in ids: errs.append('dup id ' + L['id'])
        ids.add(L['id']); concepts[L['concept']] += 1
        for k in ('title', 'icon', 'concept', 'src', 'goals', 'cards', 'rules', 'mistakes', 'drills', 'quiz'):
            if k not in L: errs.append(f"{L['id']} missing {k}")
        for s in L['src']:
            ep, mn = parse(s)
            if ep not in EP: errs.append(f"{L['id']} bad ep {s}")
            elif mn * 60 > EP[ep]['durationSec']: errs.append(f"{L['id']} minute beyond video {s}")
        for c in L['cards']:
            if 'ex' in c: drills[c['ex']['d']] += 1
        for d in L['drills']: drills[d['d']] += 1
        for q in L['quiz']:
            nq += 1
            if not (0 <= q['a'] < len(q['o'])): errs.append(f"{L['id']} bad answer idx: {q['q'][:40]}")
            if len(set(q['o'])) != len(q['o']): errs.append(f"{L['id']} dup options")
            ep, mn = parse(q['src'])
            if ep not in EP: errs.append(f"{L['id']} quiz bad ep {q['src']}"); continue
            if not MIN[ep]: continue  # transcripts not shipped with the pack; relevance check is optional
            win = ' '.join(MIN[ep].get(m, '') for m in (mn - 1, mn, mn + 1))
            if not win: errs.append(f"{L['id']} no transcript at {q['src']}"); continue
            kw = [w for w in re.findall(r"[a-z]+", (q['why'] + ' ' + q['o'][q['a']]).lower()) if len(w) > 3 and w not in STOP]
            hit = sum(1 for w in set(kw) if w in win)
            score = hit / max(1, len(set(kw)))
            if score < 0.25: low.append((round(score, 2), L['id'], q['src'], q['q'][:70]))
print(f"units ok; lessons={nl} quiz={nq} errors={len(errs)}")
for e in errs: print('ERR', e)
print('concepts', dict(concepts))
print('drill types', len(drills)); print(sorted(drills))
print('LOW-RELEVANCE quiz sources (check manually):', len(low))
for x in sorted(low): print(' ', x)
