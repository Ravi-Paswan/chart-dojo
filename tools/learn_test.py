#!/usr/bin/env python3
"""Chart Dojo Pro tests: validate the content, fuzz every drill generator and quiz item, check time zones and the
markdown renderer, play the course end to end (unit gating, review queue, every lesson and unit test), the practice
modes and reference screens, migrate v1 progress, and move progress between devices with a code.

    python tools/learn_test.py
"""
import json
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from serve import serve_in_thread  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP_PORT = 8331
OUT = os.path.join(ROOT, "out")
SEEDS = int(os.environ.get("SEEDS", "200"))
fails = []
sys.stdout.reconfigure(encoding="utf-8", errors="replace")


def check(name, cond, detail=""):
    print(("  ok   " if cond else "  FAIL ") + name + (f"  ({detail})" if detail and not cond else ""))
    if not cond:
        fails.append(name)


FUZZ = r"""
async (N) => {
  const { DRILLS, quizQ } = await import('./js/drills.js');
  const { LESSONS } = await import('./js/content.js');
  const { fvgs, swings } = await import('./js/market.js');
  const variants = {
    swingTap: [{type:'H'},{type:'L'}], fvgTap: [{dir:'bull'},{dir:'bear'}], liqZones: [{side:'bsl'},{side:'ssl'}],
    setupMC: [{forceKind:'valid'},{forceKind:'noMSS'},{forceKind:'premium'},{}], killzoneMC: [{}, {market:'fx'}, {market:'index'}],
  };
  // add every args object the lessons use
  for (const l of LESSONS) for (const d of [...l.drills, ...l.cards.filter(c => c.ex).map(c => c.ex)]) {
    if (!DRILLS[d.d] || !d.args || !Object.keys(d.args).length) continue;
    const v = (variants[d.d] ||= [{}]);
    if (!v.some(x => JSON.stringify(x) === JSON.stringify(d.args))) v.push(d.args);
  }
  const problems = [];
  const counts = {};
  const validate = (q, tag, name, args) => {
    if (!q.prompt || !q.kind || typeof q.check !== 'function') return problems.push(`${tag}: malformed`);
    if (q.candles) for (const c of q.candles) {
      if (![c.o, c.h, c.l, c.c].every(Number.isFinite) || c.h < Math.max(c.o, c.c) - 1e-9 || c.l > Math.min(c.o, c.c) + 1e-9) { problems.push(`${tag}: bad candle ${JSON.stringify(c)}`); break; }
    }
    if (q.times && q.times.length !== q.candles.length) problems.push(`${tag}: times/candles length`);
    const good = q.solve();
    if (!q.check(good).ok) problems.push(`${tag}: solve() rejected ${JSON.stringify(good)}`);
    const bad = q.wrong();
    if (q.check(bad).ok) problems.push(`${tag}: wrong() accepted ${JSON.stringify(bad)}`);
    if (q.kind === 'choice' && !q.options.some((o) => o.id === good.choice)) problems.push(`${tag}: answer not among options`);
    if (q.kind === 'choice' && new Set(q.options.map((o) => o.id)).size !== q.options.length) problems.push(`${tag}: duplicate option ids`);
    if (q.kind === 'choice' && new Set(q.options.map((o) => o.label)).size !== q.options.length) problems.push(`${tag}: duplicate option labels`);
    if (q.kind === 'zone' && !q.zones.includes(good.zone)) problems.push(`${tag}: zone answer missing`);
    if ((q.kind === 'candle' || q.kind === 'point') && (good.i < 0 || good.i >= q.candles.length)) problems.push(`${tag}: answer index out of range`);
    if (name !== 'quiz' && /choch|change of character|silver bullet|(?<![\d,])70\.5(?!\d)|consequent encroachment/i.test(q.prompt + ' ' + (q.why || '') + ' ' + JSON.stringify(q.reveal || []) + JSON.stringify(q.options || []))) problems.push(`${tag}: off-playlist wording`);
    // semantic spot-checks with the detectors
    if (name === 'fvgTap' && !fvgs(q.candles, 0.08).some((f) => f.dir === args.dir && Math.abs(f.i - good.i) <= 1)) problems.push(`${tag}: no real FVG at answer`);
    if (name === 'swingTap') { const sw = swings(q.candles, 2); if (!(args.type === 'H' ? sw.hi : sw.lo).includes(good.i)) problems.push(`${tag}: answer not a swing`); }
    if (name === 'setupMC' && q.full.length <= q.candles.length) problems.push(`${tag}: no future candles`);
    if (name === 'setupMC' && args.forceKind && q.setupKind !== args.forceKind) problems.push(`${tag}: kind ${q.setupKind}`);
    if (name === 'obTap') { const z = q.zoneList.find((x) => x.good); if (z.i2 - z.i1 < 1) problems.push(`${tag}: OB series shorter than 2 candles`); }
  };
  for (const [name, gen] of Object.entries(DRILLS)) {
    counts[name] = 0;
    for (const args of (variants[name] || [{}])) {
      for (let s = 1; s <= N; s++) {
        const seed = s * 1013 + name.length;
        const tag = `${name}${JSON.stringify(args)} seed ${seed}`;
        let q;
        try { q = gen(seed, args); } catch (e) { problems.push(`${tag}: threw ${e.message}`); continue; }
        counts[name]++;
        validate(q, tag, name, args);
        if (gen(seed, args).prompt !== q.prompt) problems.push(`${tag}: not deterministic`);
      }
    }
  }
  // every quiz item: options shuffled, the correct one is the original o[a]
  let quizN = 0; let firstPos = 0;
  for (const l of LESSONS) l.quiz.forEach((item, n) => {
    for (let s = 1; s <= 6; s++) {
      const q = quizQ(item, s * 31 + n, l.concept);
      quizN++;
      validate(q, `quiz ${l.id}#${n} seed ${s}`, 'quiz', {});
      if (q.options[0].id === String(item.a)) firstPos++;
      if (q.solve().choice !== String(item.a)) problems.push(`quiz ${l.id}#${n}: wrong answer id`);
    }
  });
  const unbuilt = [...new Set(LESSONS.flatMap(l => [...l.drills.map(d => d.d), ...l.cards.filter(c => c.ex).map(c => c.ex.d)]))].filter(d => !DRILLS[d]);
  // show a few problems per generator rather than the first 40 overall
  const per = {};
  const shown = problems.filter((x) => { const k = x.split(/[{ ]/)[0]; per[k] = (per[k] || 0) + 1; return per[k] <= 3; });
  return { problems: shown.slice(0, 60), total: problems.length, per, counts, quizN, firstPos, unbuilt };
}
"""

UNITS_JS = r"""
async () => {
  const { md, inline } = await import('./js/md.js');
  const T = await import('./js/time.js');
  const conv = (d, t) => T.nyTo(d, t, 'Asia/Kolkata').hm;
  return {
    md: md('**bold** and *it*\n- a\n- b\n\n1. one\n2. two\n<script>alert(1)</script>'),
    inline: inline('<img src=x onerror=alert(1)> **b**'),
    tz: {
      jan: conv('2026-01-15', '08:30'), jul: conv('2026-07-15', '08:30'),
      beforeSpring: conv('2026-03-07', '08:30'), afterSpring: conv('2026-03-09', '08:30'),
      beforeFall: conv('2026-10-31', '08:30'), afterFall: conv('2026-11-02', '08:30'),
      london: T.nyTo('2026-01-15', '02:00', 'Asia/Kolkata').hm, londonUK: T.nyTo('2026-03-10', '02:00', 'Europe/London').hm,
      midnight: T.nyTo('2026-06-01', '20:00', 'Asia/Kolkata'),
      dstJan: T.nyIsDst('2026-01-15'), dstJul: T.nyIsDst('2026-07-15'),
    },
  };
}
"""

V1_STATE = {
    "v": 1, "lessons": {"candles": {"stars": 3, "at": 1}, "choch": {"stars": 2, "at": 2}}, "tests": {"u1": {"score": 1, "at": 3}},
    "xp": {"olddev": {"2026-12-01": 120, "2026-12-02": 40}}, "mastery": {"olddev": {"choch": {"r": 5, "w": 1}, "bos": {"r": 2, "w": 2}, "fvg": {"r": 9, "w": 0}, "silverbullet": {"r": 4, "w": 0}}},
    "arcade": {"olddev": {"speed": 12}}, "badges": {"first": 5, "speed15": 6}, "daily": {"2026-12-01": True},
    "settings": {"sound": True, "haptics": False, "goal": 100, "unlockAll": False, "updatedAt": 9}, "updatedAt": 10,
}


DAY_FUZZ = r"""
async (seeds) => {
  const G = await import('./js/daygen.js');
  const M = await import('./js/market.js');
  const bad = [];
  let n = 0, splitOk = true, noSetup = 0, rnd = 0;
  for (const id of G.TEMPLATE_IDS) for (let s = 1; s <= seeds; s++) {
    let d;
    try { d = G.dayGen(s * 7717 + 11, id); } catch (e) { bad.push(`${id} s${s}: ${e.message}`); continue; }
    n++;
    if (d.m5.length !== G.BARS || d.m1.length !== G.MINUTES) bad.push(`${id} s${s}: lengths`);
    const re = M.resample(d.m1, 5);
    if (re.some((c, i) => Math.abs(c.o - d.m5[i].o) + Math.abs(c.c - d.m5[i].c) + Math.abs(c.h - d.m5[i].h) + Math.abs(c.l - d.m5[i].l) > 1e-9)) splitOk = false;
    if (d.m1.some((c) => !(c.h >= Math.max(c.o, c.c) - 1e-9 && c.l <= Math.min(c.o, c.c) + 1e-9))) bad.push(`${id} s${s}: bad bar`);
    const plan = { bias: d.bias, draw: d.draw, window: d.window[0] };
    let t = null;
    if (d.setup === true) {
      const sg = d.dir === 'long' ? 1 : -1;
      const z = G.entryZones(d)[0];
      const at = (d.ev.dispEnd + 1) * 5;
      t = new G.Ticket({ side: d.dir, entry: sg > 0 ? z.hi : z.lo, stop: z.stopMin - sg * 0.05, targets: d.targets.map((x) => x.p), placedAt: at }, d.m1[at - 1].c);
      for (let m = at; m < G.MINUTES; m++) t.tick(d.m1[m], m);
      t.closeAt(G.MINUTES, d.m1[G.MINUTES - 1].c);
      // the wrong side must not score the decision
      const g2 = G.grade(d, plan, new G.Ticket({ side: d.dir === 'long' ? 'short' : 'long', type: 'market', stop: d.m1[at].c + sg * 3, targets: [], placedAt: at }, d.m1[at].c));
      if (g2.score > 30) bad.push(`${id} s${s}: wrong side scored ${g2.score}`);
    }
    const g = G.grade(d, plan, t);
    if (g.score !== 100 || (t && !(g.R > 0))) bad.push(`${id} s${s} mirror ${d.mirror}: score ${g.score}, R ${g.R}`);
    if (d.setup === false) {
      const g3 = G.grade(d, plan, new G.Ticket({ side: 'long', type: 'market', stop: d.m1[1000].c - 3, targets: [], placedAt: 1000 }, d.m1[1000].c));
      if (g3.score > 30) bad.push(`${id} s${s}: trading a no-setup day scored ${g3.score}`);
    }
  }
  for (let s = 1; s <= 300; s++) { if (G.dayGen(s * 31 + 5).setup === false) noSetup++; rnd++; }
  const a = G.dayGen(424242), z = G.dayGen(424242);
  const determinism = a.id === z.id && a.m1.every((c, i) => c.c === z.m1[i].c);
  return { bad, n, templates: G.TEMPLATE_IDS.length, splitOk, determinism, noSetupShare: noSetup / rnd };
}
"""

def answer_all(p, wrong_at=None, limit=40):
    """Answer every question in the current quiz (solve, except index wrong_at); return how many were answered."""
    n = 0
    for k in range(limit):
        if not p.locator(".quiz").count():
            break
        p.evaluate("(bad) => { const z = window.dojo._quiz; z.select(bad ? z.q.wrong() : z.q.solve()); }", k == wrong_at)
        p.click("[data-testid=check]")
        p.click("[data-testid=check]")
        n += 1
    return n


def page_through_lesson(p):
    pages = 0
    while p.locator("[data-testid=lesson-next]").count() and pages < 20:
        p.click("[data-testid=lesson-next]")
        pages += 1
    return pages


def mock_klines(route):
    """A stand-in for Binance's klines endpoint: smooth deterministic prices, finished candles only."""
    import math
    from urllib.parse import urlparse, parse_qs
    q = parse_qs(urlparse(route.request.url).query)
    iv = q["interval"][0]
    n = {"1m": 1, "5m": 5, "15m": 15, "1h": 60, "4h": 240, "1d": 1440}[iv]
    limit = int(q.get("limit", ["500"])[0])
    ms = n * 60000
    def price(m):
        return 30000 + 900 * math.sin(m / 1440.0) + 260 * math.sin(m / 97.0) + 70 * math.sin(m / 13.3) + 18 * math.sin(m / 2.1)
    if "startTime" in q:
        t0 = int(q["startTime"][0]) // ms * ms
        if t0 < int(q["startTime"][0]):
            t0 += ms
        ts = [t0 + k * ms for k in range(limit)]
    else:
        end = int(q["endTime"][0])
        last = (end + 1) // ms * ms - ms
        ts = [last - k * ms for k in range(limit)][::-1]
    rows = []
    for t in ts:
        m = t // 60000
        o, c = price(m), price(m + n)
        wig = 4 + 3 * n ** 0.5 * abs(math.sin(m * 1.7))
        h, l = max(o, c) + wig, min(o, c) - wig
        rows.append([t, f"{o:.2f}", f"{h:.2f}", f"{l:.2f}", f"{c:.2f}", f"{10 + 5 * abs(math.sin(m)):.3f}", t + ms - 1, "0", 1, "0", "0", "0"])
    route.fulfill(status=200, headers={"access-control-allow-origin": "*", "content-type": "application/json"}, body=json.dumps(rows))


def main():
    os.makedirs(OUT, exist_ok=True)
    print("0. Content pack")
    env = dict(os.environ, PYTHONUTF8="1")
    v = subprocess.run([sys.executable, "scripts/validate.py"], cwd=ROOT, capture_output=True, text=True, env=env)
    first = (v.stdout.splitlines() or ["(no output)"])[0]
    check("scripts/validate.py passes", v.returncode == 0 and "errors=0" in v.stdout, first + v.stderr[-300:])
    cur = json.load(open(os.path.join(ROOT, "content", "curriculum.json"), encoding="utf-8"))
    tracks = cur["units"] + cur["topics"]  # main course (one lesson per episode) + Topics library
    n_lessons = sum(len(u["lessons"]) for u in tracks)
    n_units = len(tracks)
    n_topic_lessons = sum(len(u["lessons"]) for u in cur["topics"])

    srv = serve_in_thread(APP_PORT)
    errors = []
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(channel="chrome")
            ctx = b.new_context(service_workers="block", viewport={"width": 400, "height": 860}, is_mobile=True, has_touch=True)
            p = ctx.new_page()
            p.on("pageerror", lambda e: errors.append(f"PAGE ERROR {e}"))
            p.on("console", lambda m: m.type == "error" and errors.append(f"console.error {m.text}"))
            base = f"http://127.0.0.1:{APP_PORT}/"

            print(f"1. Drill generators ({SEEDS} seeds each) and quiz items")
            p.goto(base + "index.html")
            p.wait_for_selector(".today-hero")
            res = p.evaluate(FUZZ, SEEDS)
            for line in res["problems"]:
                print("     " + line)
            if res["total"]:
                print("     problems per generator:", res["per"])
            check(f"all generators valid ({sum(res['counts'].values())} questions, {len(res['counts'])} generators)", res["total"] == 0, f"{res['total']} problems")
            check(f"all quiz items answerable ({res['quizN']} shuffled)", res["total"] == 0)
            check("quiz options are shuffled (correct answer not always first)", res["firstPos"] < res["quizN"] * 0.6, f"{res['firstPos']}/{res['quizN']} first")
            print(f"     drills referenced by lessons but not built yet ({len(res['unbuilt'])}): {' '.join(sorted(res['unbuilt']))}")

            print("2. Markdown renderer and time zones")
            u = p.evaluate(UNITS_JS)
            check("md renders bold/italic/lists", "<b>bold</b>" in u["md"] and "<i>it</i>" in u["md"] and "<ul><li>a</li>" in u["md"] and "<ol><li>one</li>" in u["md"], u["md"])
            check("md escapes HTML", "<script" not in u["md"] and "&lt;script&gt;" in u["md"] and "<img" not in u["inline"], u["inline"])
            tz = u["tz"]
            check("NY 08:30 → IST 19:00 in January (EST)", tz["jan"] == "19:00", tz["jan"])
            check("NY 08:30 → IST 18:00 in July (EDT)", tz["jul"] == "18:00", tz["jul"])
            check("spring DST change (8 Mar 2026): 19:00 before, 18:00 after", tz["beforeSpring"] == "19:00" and tz["afterSpring"] == "18:00", tz)
            check("fall DST change (1 Nov 2026): 18:00 before, 19:00 after", tz["beforeFall"] == "18:00" and tz["afterFall"] == "19:00", tz)
            check("London killzone 02:00 NY → 12:30 IST in winter", tz["london"] == "12:30", tz["london"])
            check("US/UK DST gap week: NY 02:00 → 06:00 London on 10 Mar", tz["londonUK"] == "06:00", tz["londonUK"])
            check("crossing midnight reports a day shift", tz["midnight"]["hm"] == "05:30" and tz["midnight"]["dayShift"] == 1, tz["midnight"])
            check("DST detection", tz["dstJan"] is False and tz["dstJul"] is True)

            print("3. First lesson: goals, sources, cards, rules, quiz, review queue")
            p.screenshot(path=os.path.join(OUT, "pro-home.png"))
            check("continue button", p.locator("[data-testid=continue]").count() == 1)
            check("every unit is open", p.locator(".unit-mini .um.locked").count() == 0, p.locator(".unit-mini .um.locked").count())
            p.click("[data-testid=continue]")
            p.wait_for_selector(".lesson-page")
            check("intro shows goals", p.locator(".goals li").count() >= 1)
            chips = p.locator("[data-testid=sources] .src-chip")
            href = chips.first.get_attribute("href") if chips.count() else ""
            check("sources strip links to YouTube at a timestamp", chips.count() >= 1 and "youtube.com/watch?v=" in href and "&t=" in href, href)
            p.screenshot(path=os.path.join(OUT, "pro-intro.png"))
            saw_rules = False
            for _ in range(20):
                if p.locator(".callout.rules").count():
                    saw_rules = p.locator(".callout.mistakes").count() == 1
                    p.screenshot(path=os.path.join(OUT, "pro-rules.png"))
                if not p.locator("[data-testid=lesson-next]").count():
                    break
                p.click("[data-testid=lesson-next]")
            check("rules + common mistakes page before the quiz", saw_rules)
            check("quiz started", p.locator(".quiz").count() == 1)
            p.screenshot(path=os.path.join(OUT, "pro-quiz.png"))
            p.evaluate("() => { const z = window.dojo._quiz; z.select(z.q.wrong()); }")
            p.click("[data-testid=check]")
            check("wrong answer shows a source chip", p.locator(".q-feedback .src-chip").count() == 1)
            p.screenshot(path=os.path.join(OUT, "pro-wrong.png"))
            p.click("[data-testid=check]")
            answer_all(p)
            p.wait_for_selector(".result")
            p.screenshot(path=os.path.join(OUT, "pro-result.png"))
            st = p.evaluate("() => { const P = window.dojo.P, s = P.get(); return { xp: P.totalXp(), lessons: s.lessons, srs: s.srs, badges: Object.keys(s.badges) } }")
            first_id = cur["units"][0]["lessons"][0]["id"]
            n_quiz0 = len(cur["units"][0]["lessons"][0]["quiz"])
            check("lesson finished with 2 stars (one mistake)", st["lessons"].get(first_id, {}).get("stars") == 2, st["lessons"])
            check(f"all {n_quiz0} quiz items entered the review queue", sum(1 for k in st["srs"] if k.startswith(f"q:{first_id}:")) == n_quiz0, list(st["srs"]))
            missed = [c for c in st["srs"].values() if c["box"] == 1]
            check("the missed item is in box 1, the rest in box 2", len(missed) == 1 and sum(1 for c in st["srs"].values() if c["box"] == 2) == n_quiz0 - 1, st["srs"])
            check("first badge", "first" in st["badges"])
            p.click("[data-testid=result-continue]")
            p.wait_for_selector(".lesson-page")
            check("result goes on to the next lesson", p.url.endswith("#/lesson/" + cur["units"][0]["lessons"][1]["id"]), p.url)
            p.reload()
            p.wait_for_selector(".lesson-page")
            check("progress persists after reload", p.evaluate("() => window.dojo.P.totalXp()") == st["xp"])

            print("4. Everything is open; finish unit 0 and pass its optional test")
            for l in cur["units"][0]["lessons"][1:]:
                p.evaluate(f"() => {{ location.hash = '#/lesson/{l['id']}'; }}")
                p.wait_for_selector(".lesson-page")
                page_through_lesson(p)
                answer_all(p)
                p.wait_for_selector(".result")
            p.evaluate("() => { location.hash = '#/'; }")
            p.wait_for_selector(".today-hero")
            u1 = cur["units"][1]
            check("unit 1 is open before the test", p.evaluate(f"() => window.dojo.P.lessonUnlocked('{u1['lessons'][0]['id']}')") is True)
            check("home now points to the unit test", "unit test" in p.inner_text(".today-hero").lower())
            p.click("[data-testid=continue]")
            p.wait_for_selector(".quiz")
            answer_all(p)
            p.wait_for_selector(".result")
            check("unit test passed", "passed" in p.inner_text(".result").lower(), p.inner_text(".result")[:80])
            check("unit 1 still open after passing", p.evaluate(f"() => window.dojo.P.lessonUnlocked('{u1['lessons'][0]['id']}')") is True)

            print("4b. Two tracks: episode course and Topics library")
            p.evaluate("() => { location.hash = '#/course'; }")
            p.wait_for_selector(".units")
            check(f"course lists {len(cur['units'])} episode units", p.locator(".unit").count() == len(cur["units"]), p.locator(".unit").count())
            ep_ids = [l["id"] for u in cur["units"] for l in u["lessons"]]
            check("course lessons follow the episodes in order", ep_ids == sorted(ep_ids) and all(i.startswith("ep") for i in ep_ids), ep_ids[:5])
            p.screenshot(path=os.path.join(OUT, "pro-course.png"), full_page=True)
            p.click("[data-testid=topics-link]")
            p.wait_for_selector(".units")
            check("Topics page opens from the course", p.url.endswith("#/topics"), p.url)
            check(f"Topics lists {len(cur['topics'])} topic units", p.locator(".unit").count() == len(cur["topics"]), p.locator(".unit").count())
            p.screenshot(path=os.path.join(OUT, "pro-topics.png"), full_page=True)
            t0 = cur["topics"][0]["lessons"]
            p.evaluate(f"() => {{ location.hash = '#/lesson/{t0[0]['id']}'; }}")
            p.wait_for_selector(".lesson-page")
            check("topic lesson closes back to Topics", p.get_attribute(".f-close", "href") == "#/topics")
            check("topic lesson labelled as a topic", "topic 00" in p.inner_text(".lesson-page").lower(), p.inner_text(".lesson-page")[:60])
            page_through_lesson(p)
            answer_all(p)
            p.wait_for_selector(".result")
            p.click("[data-testid=result-continue]")
            p.wait_for_selector(".lesson-page")
            check("topic lesson result goes to the next topic lesson", p.url.endswith("#/lesson/" + t0[1]["id"]), p.url)
            check("topic progress counts on the profile", p.evaluate(f"() => !!window.dojo.P.get().lessons['{t0[0]['id']}']"))

            print("5. Daily review pulls due cards first")
            n_due = p.evaluate("() => { const s = window.dojo.P.get(); for (const c of Object.values(s.srs)) c.due = '2000-01-01'; return window.dojo.P.srsDue().length; }")
            p.evaluate("() => { location.hash = '#/'; }")
            p.wait_for_selector(".today-hero")
            check("home shows due cards", p.inner_text("[data-testid=review] .count").strip() == str(n_due), p.inner_text("[data-testid=review]"))
            p.click("[data-testid=review]")
            p.wait_for_selector(".quiz")
            p.screenshot(path=os.path.join(OUT, "pro-review.png"))
            answered = answer_all(p)
            p.wait_for_selector(".result")
            left = p.evaluate("() => window.dojo.P.srsDue().length")
            check(f"review took {min(n_due, 15)} due cards and cleared them", answered == min(n_due, 15) and left == max(0, n_due - 15), f"answered {answered}, due {n_due}, left {left}")
            check("review marked for today", p.evaluate("() => !!window.dojo.P.get().reviews[window.dojo.P.today()]"))

            print("6. Every lesson + unit test renders and completes")
            p.evaluate("() => window.dojo.P.setSetting('unlockAll', true)")
            done = 0
            routes = [f"#/lesson/{l['id']}" for un in tracks for l in un["lessons"]] + [f"#/test/{un['id']}" for un in tracks]
            for route in routes:
                p.evaluate(f"() => {{ location.hash = '{route}'; }}")
                p.wait_for_timeout(60)
                if route.startswith("#/lesson/"):
                    ex = 0
                    while p.locator("[data-testid=lesson-next]").count() and ex < 20:
                        if p.locator(".ex-chart svg").count() == 0 and p.locator(".example:not([hidden])").count():
                            print("     example missing chart on", route)
                        p.click("[data-testid=lesson-next]")
                        ex += 1
                answer_all(p)
                if p.locator(".result").count():
                    done += 1
                else:
                    print("     stuck on", route)
            check(f"all {n_lessons} lessons + {n_units} tests complete", done == n_lessons + n_units, done)
            check("graduate badge after passing every test", "graduate" in p.evaluate("() => Object.keys(window.dojo.P.get().badges)"))

            print("7. Practice: simulator, speed, survival")
            p.evaluate("() => { location.hash = '#/sim'; }")
            p.wait_for_selector("[data-side]")
            p.screenshot(path=os.path.join(OUT, "pro-sim.png"))
            for rnd in range(10):
                p.wait_for_selector("[data-side]:not([disabled])")
                p.evaluate("() => { const s = window.dojo._sim; s.decide(s.q.setupKind === 'valid' ? s.q.trade.side : 'wait'); }")
                p.wait_for_selector(".q-check:not([hidden])", timeout=8000)
                if rnd == 0:
                    p.screenshot(path=os.path.join(OUT, "pro-sim-result.png"))
                p.click(".q-check")
            p.wait_for_selector(".result")
            check("simulator: 10/10 on-model", "10/10" in p.inner_text(".result"))
            p.evaluate("() => { location.hash = '#/survival'; }")
            p.wait_for_selector(".quiz")
            for _ in range(3):
                p.evaluate("() => { const z = window.dojo._quiz; z.select(z.q.wrong()); }")
                p.click("[data-testid=check]")
                if p.inner_text("[data-testid=check]") == "See results":
                    p.click("[data-testid=check]")
                    break
                p.click("[data-testid=check]")
            p.wait_for_selector(".result")
            check("survival ends after 3 misses", True)
            p.evaluate("() => { location.hash = '#/speed'; }")
            p.wait_for_selector(".quiz")
            p.evaluate("() => { const z = window.dojo._quiz; z.select(z.q.solve()); }")
            p.click("[data-testid=check]")
            p.wait_for_timeout(700)
            check("speed mode auto-advances", p.locator(".quiz .q-check[disabled]").count() == 1)

            print("8. Reference: cheat sheet, glossary, episodes")
            p.evaluate("() => { location.hash = '#/ref/sheet'; }")
            p.wait_for_selector(".sheet-item")
            check(f"cheat sheet lists all {n_topic_lessons} topic lessons' rules", p.locator(".sheet-item").count() == n_topic_lessons)
            p.fill("[data-search]", "candle 1")
            check("cheat sheet search filters", 0 < p.locator(".sheet-item:not([hidden])").count() < n_topic_lessons)
            p.evaluate("() => { location.hash = '#/ref/glossary'; }")
            p.wait_for_selector(".g-item")
            n_terms = len(json.load(open(os.path.join(ROOT, "content", "glossary.json"), encoding="utf-8")))
            check(f"glossary shows {n_terms} terms", p.locator(".g-item").count() == n_terms)
            p.evaluate("() => { location.hash = '#/ref/episodes'; }")
            p.wait_for_selector(".ep")
            check("episode guide lists 41 episodes", p.locator(".ep").count() == 41)
            p.screenshot(path=os.path.join(OUT, "pro-episodes.png"))
            p.evaluate("() => { location.hash = '#/me'; }")
            p.wait_for_selector(".srs-boxes")
            p.screenshot(path=os.path.join(OUT, "pro-profile.png"), full_page=True)

            print("9. Move progress with a code; migrate the original app's v1 progress")
            p.click("[data-testid=export]")
            code = p.input_value("[data-testid=code-box]")
            xp_a = p.evaluate("() => window.dojo.P.totalXp()")
            check("export code made", code.startswith("DOJO2:") and len(code) > 100)
            ctx2 = b.new_context(service_workers="block", viewport={"width": 1280, "height": 860})
            ctx2.add_init_script(f"if (!sessionStorage.getItem('seeded')) {{ localStorage.setItem('chartdojo.v1', {json.dumps(json.dumps(V1_STATE))}); sessionStorage.setItem('seeded', '1'); }}")
            p2 = ctx2.new_page()
            p2.on("pageerror", lambda e: errors.append(f"PAGE ERROR (device 2) {e}"))
            p2.goto(base + "index.html")
            p2.wait_for_selector(".today-hero")
            m = p2.evaluate("() => { const P = window.dojo.P, s = P.get(); return { v: s.v, xp: P.totalXp(), mss: P.mastery('mss'), fvg: P.mastery('fvg'), lessons: Object.keys(s.lessons).length, badges: Object.keys(s.badges), goal: s.settings.goal, from: s.migratedFrom, v1kept: !!localStorage.getItem('chartdojo.v1') } }")
            check("v1 progress migrated: XP, settings, badges kept", m["v"] == 2 and m["xp"] == 160 and m["goal"] == 100 and "speed15" in m["badges"] and m["from"] == 1, m)
            check("v1 CHoCH + BOS mastery folded into MSS; lessons start fresh", m["mss"]["r"] == 7 and m["mss"]["w"] == 3 and m["fvg"]["r"] == 9 and m["lessons"] == 0, m)
            check("v1 save left untouched", m["v1kept"])
            p2.screenshot(path=os.path.join(OUT, "pro-desktop-home.png"))
            p2.evaluate("() => { location.hash = '#/me'; }")
            p2.wait_for_selector(".transfer")
            p2.click("[data-testid=import]")
            p2.fill("[data-testid=code-box]", "garbage")
            p2.click("[data-testid=apply-code]")
            check("bad code rejected", p2.evaluate("() => window.dojo.P.totalXp()") == 160)
            p2.click("[data-testid=import]")
            p2.fill("[data-testid=code-box]", code)
            p2.click("[data-testid=apply-code]")
            p2.wait_for_timeout(300)
            check("progress combined on device 2", p2.evaluate("() => window.dojo.P.totalXp()") == xp_a + 160, p2.evaluate("() => window.dojo.P.totalXp()"))
            check("lessons, tests and review cards came across", p2.evaluate(f"() => {{ const s = window.dojo.P.get(); return Object.keys(s.lessons).length === {n_lessons} && Object.keys(s.srs).length > 50 && window.dojo.P.testPassed('{cur['units'][-1]['id']}'); }}"))
            v1code = "DOJO1:" + __import__("base64").b64encode(json.dumps(dict(V1_STATE, xp={"dev3": {"2026-11-01": 33}})).encode()).decode()
            p2.click("[data-testid=import]")
            p2.fill("[data-testid=code-box]", v1code)
            p2.click("[data-testid=apply-code]")
            p2.wait_for_timeout(200)
            check("an old DOJO1 code still imports", p2.evaluate("() => window.dojo.P.totalXp()") == xp_a + 160 + 33)
            ctx2.close()

            print("10. Tools maths, tools screens, theme")
            t = p.evaluate("""async () => {
              const T = await import('./js/views/tools.js');
              const a = T.sizeFutures({ equity: 50000, riskPct: 1, stopPts: 10, sym: 'ES' });
              const b = T.sizeFutures({ equity: 10000, riskPct: 1, stopPts: 10, sym: 'NQ' });
              const c = T.sizeFx({ equity: 10000, riskPct: 1, stopPips: 20, sym: 'EURUSD' });
              const s1 = T.stopRule({ side: 'long', entry: 100, stop: 90, target: 120, price: 111 });
              const s2 = T.stopRule({ side: 'short', entry: 100, stop: 110, target: 80, price: 84 });
              const s3 = T.stopRule({ side: 'long', entry: 100, stop: 90, target: 120, price: 105 });
              const d = T.drawdownLedger({ start: 10000, base: 1, trades: [{ r: -1 }, { r: -1 }, { r: -1 }, { r: 2 }, { r: 2 }] });
              return { a, b, c, s1, s2, s3, lv: d.rows.map((r) => r.nextLevel), risk: d.rows.map((r) => r.riskPct) };
            }""")
            check("ES: $500 risk, 10pt stop → 1 contract ($500)", t["a"]["contracts"] == 1 and t["a"]["actual"] == 500, t["a"])
            check("NQ too big for $100 → falls back to 5 MNQ", t["b"]["contracts"] == 0 and t["b"]["alt"]["sym"] == "MNQ" and t["b"]["alt"]["contracts"] == 5, t["b"])
            check("EURUSD: $100 over 20 pips → 0.5 lots", abs(t["c"]["lots"] - 0.5) < 1e-9, t["c"])
            check("stop rule: 55% of the way → tighten by 25% of risk", t["s1"]["stage"] == "tighten" and abs(t["s1"]["newStop"] - 92.5) < 1e-9, t["s1"])
            check("stop rule: short at 80% → stop to entry", t["s2"]["stage"] == "entry" and t["s2"]["newStop"] == 100, t["s2"])
            check("stop rule: 25% of the way → hold", t["s3"]["stage"] == "hold" and t["s3"]["newStop"] == 90)
            check("drawdown: 1 → ½ → ¼ → ¼, full again after recovering", t["risk"][:4] == [1, 0.5, 0.25, 0.25] and t["lv"][-1] == 1, t)
            for tab, sel in [("clock", ".big-clock"), ("size", "[data-testid=size-out]"), ("stop", "[data-testid=stop-out]"), ("drawdown", "[data-testid=dd-next]")]:
                p.evaluate(f"() => {{ location.hash = '#/tools/{tab}'; }}")
                p.wait_for_selector(sel)
                check(f"tools: {tab} screen renders", p.locator(sel).count() >= 1)
            p.evaluate("() => { location.hash = '#/tools/size'; }")
            p.wait_for_selector("#sz-eq")
            p.select_option("#sz-sym", "ES")
            p.fill("#sz-eq", "100000"); p.fill("#sz-risk", "1"); p.fill("#sz-stop", "10")
            p.wait_for_timeout(100)
            check("size form updates live (100k, 1%, 10pt ES → 2)", p.inner_text("[data-testid=size-out]").strip().startswith("2"), p.inner_text("[data-testid=size-out]"))
            p.evaluate("() => window.dojo.P.setSetting('theme', 'dark')")
            p.evaluate("async () => (await import('./js/theme.js')).applyTheme()")
            check("dark theme applies", p.evaluate("() => document.documentElement.dataset.theme") == "dark")
            bg = p.evaluate("() => getComputedStyle(document.body).backgroundColor")
            check("dark background", bg == "rgb(17, 17, 16)", bg)
            p.evaluate("() => window.dojo.P.setSetting('theme', 'light')")
            p.evaluate("async () => (await import('./js/theme.js')).applyTheme()")
            check("light theme applies", p.evaluate("() => document.documentElement.dataset.theme") == "light")
            bg = p.evaluate("() => getComputedStyle(document.body).backgroundColor")
            check("light background", bg == "rgb(243, 242, 238)", bg)
            p.evaluate("() => { location.hash = '#/practice'; }")
            p.wait_for_selector("#mobbar [data-theme-toggle]")
            p.click("#mobbar [data-theme-toggle]")
            check("toggle switch flips light → dark and saves it", p.evaluate("[document.documentElement.dataset.theme, window.dojo.P.get().settings.theme].join()") == "dark,dark")
            p.click("#mobbar [data-theme-toggle]")
            check("toggle switch flips back to light", p.evaluate("document.documentElement.dataset.theme") == "light" and p.get_attribute("#mobbar [data-theme-toggle]", "aria-checked") == "true")
            p.evaluate("() => window.dojo.P.setSetting('theme', 'dark')")
            p.evaluate("async () => (await import('./js/theme.js')).applyTheme()")

            print("11. Trade the Day: every template plays and grades")
            res = p.evaluate(DAY_FUZZ, max(10, SEEDS // 5))
            for line in res["bad"][:12]:
                print("     " + line)
            check(f"{res['n']} days across {res['templates']} templates: model trade scores 100 with R > 0, no-setup days reward standing aside", not res["bad"], f"{len(res['bad'])} problems")
            check("1m bars add back up to the 5m bars", res["splitOk"])
            check("same seed, same day", res["determinism"])
            check("no-setup share is about a quarter", 0.15 <= res["noSetupShare"] <= 0.4, res["noSetupShare"])
            # a full session through the UI: plan, play to the setup, place the model order, finish, journal
            p.evaluate("() => { location.hash = '#/day/two-fvg'; }")
            p.wait_for_selector("[data-act=start]")
            D = p.evaluate("() => { const d = window.dojo._day.D; return { bias: d.bias, draw: d.draw, window: d.window[0], dir: d.dir, disp: d.ev.dispEnd, fvg: d.ev.fvg, sb: d.stopBeyond, t: d.targets.map((x) => x.p) }; }")
            for k in ("bias", "draw", "window"):
                p.click(f'[data-pick="{k}:{D[k]}"]')
            p.click("[data-act=start]")
            p.wait_for_selector("#ch-live svg")
            check("session view renders the live chart", p.locator("#ch-live svg rect.body").count() > 20)
            p.evaluate("(m) => window.dojo._day.advance(m - window.dojo._day.st.m)", (D["disp"] + 1) * 5)
            p.click(f"[data-side={D['dir']}]")
            sg = 1 if D["dir"] == "long" else -1
            entry = D["fvg"]["hi"] if sg > 0 else D["fvg"]["lo"]
            stop = (D["sb"] if D["sb"] is not None else D["fvg"]["c1"]) - sg * 0.05
            p.evaluate("([e, s, t]) => { const k = window.dojo._day; k.setField('entry', e); k.setField('stop', s); k.setField('t1', t[0]); if (t[1] != null) k.setField('t2', t[1]); }", [entry, stop, D["t"]])
            p.click("[data-act=place]")
            check("order is working", p.evaluate("() => window.dojo._day.ticket && window.dojo._day.ticket.state") in ("pending", "open"))
            p.click("[data-act=finish]")
            p.wait_for_selector(".day-score")
            rv = p.evaluate("() => window.dojo._day.review")
            check("on-model session scores 100 with a positive R", rv["score"] == 100 and rv["R"] > 0, rv)
            check("result recorded", p.evaluate("() => Object.values(window.dojo.P.get().days).some((d) => d.template === 'two-fvg' && d.score === 100)"))
            p.fill("#jn-note", "I expected the run below the lows, then the shift and the stab into the second gap.")
            p.click("[data-act=save]")
            check("journal entry saved from the session", p.evaluate("() => window.dojo.P.journalList().some((e) => e.source === 'day' && e.day.template === 'two-fvg' && e.note.startsWith('I expected'))"))
            # a no-setup day: standing aside is the winning decision
            p.evaluate("() => { location.hash = '#/day/no-displacement'; }")
            p.wait_for_selector("[data-act=start]")
            D2 = p.evaluate("() => { const d = window.dojo._day.D; return { bias: d.bias, draw: d.draw, window: d.window[0] }; }")
            for k in ("bias", "draw", "window"):
                p.click(f'[data-pick="{k}:{D2[k]}"]')
            p.click("[data-act=start]")
            p.wait_for_selector("[data-act=notrade]")
            p.click("[data-act=notrade]")
            p.wait_for_selector(".day-score")
            check("no trade on a no-setup day scores 100", p.evaluate("() => window.dojo._day.review.score") == 100)

            print("12. Journal: entries, detail, edit, filters, weekly review, transfer")
            p.evaluate("() => { location.hash = '#/journal'; }")
            p.wait_for_selector(".j-item")
            n0 = p.locator(".j-item").count()
            check("journal lists the saved session entry", n0 >= 1)
            p.evaluate("() => { location.hash = '#/journal/new'; }")
            p.wait_for_selector("#jform")
            p.fill("#jf-instrument", "NQ"); p.select_option("#jf-side", "long"); p.fill("#jf-r", "abc")
            p.click("#jform button[type=submit]")
            check("editor rejects a non-number R", "number" in p.inner_text("#jf-err"))
            p.fill("#jf-r", "1.5"); p.fill("#jf-note", "I waited for the run on the equal lows.")
            p.click("#jform button[type=submit]")
            p.wait_for_selector(".j-notetext")
            jid = p.evaluate("() => location.hash.split('/')[2]")
            check("manual entry saved and shown", "equal lows" in p.inner_text(".j-notetext") and "+1.5R" in p.inner_text(".j-headline"))
            p.evaluate("(id) => { location.hash = '#/journal/' + id + '/edit'; }", jid)
            p.wait_for_selector("#jform")
            p.fill("#jf-r", "-1")
            p.click("#jform button[type=submit]")
            p.wait_for_selector(".j-headline")
            check("edit updates the entry", "−1.0R" in p.inner_text(".j-headline"))
            p.evaluate("() => { location.hash = '#/journal/new'; }")
            p.wait_for_selector("#jform")
            p.fill("#jf-instrument", "ES"); p.select_option("#jf-side", "none"); p.fill("#jf-note", "I stood aside.")
            p.click("#jform button[type=submit]")
            p.wait_for_selector(".j-notetext")
            p.evaluate("() => { location.hash = '#/journal'; }")
            p.wait_for_selector("[data-filter=trade]")
            total = p.locator(".j-item").count()
            p.click("[data-filter=none]")
            check("filter: no-trade entries only", p.locator(".j-item:not([hidden])").count() == 1 and total >= 3, (total, p.locator(".j-item:not([hidden])").count()))
            sess = p.evaluate("() => window.dojo.P.journalList().find((e) => e.source === 'day').id")
            p.evaluate("(id) => { location.hash = '#/journal/' + id; }", sess)
            p.wait_for_selector("#j-chart svg")
            check("session entry redraws its chart from the seed", p.locator("#j-chart svg rect.body").count() > 40)
            p.evaluate("() => { location.hash = '#/journal/week'; }")
            p.wait_for_selector("#wkform")
            p.select_option("#wk-highDay", "Tuesday"); p.fill("#wk-note", "I stood aside on the no-setup day.")
            p.click("#wkform button[type=submit]")
            p.wait_for_timeout(100)
            wk = p.evaluate("() => window.dojo.P.journalList().filter((e) => e.kind === 'week')")
            check("weekly review saved", len(wk) == 1 and wk[0]["highDay"] == "Tuesday")
            p.evaluate("() => { location.hash = '#/journal'; }")
            p.wait_for_selector(".j-item")
            check("weekly review is not listed as an entry", p.locator(".j-item").count() == total)
            moved = p.evaluate("""() => {
              const P = window.dojo.P;
              const code = P.exportCode();
              const data = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code.slice(6)), (c) => c.charCodeAt(0))));
              const other = P._test.merge(P._test.blank(), data);
              return Object.values(other.journal).filter((e) => !e.deleted).length;
            }""")
            check("journal travels in the move-progress code", moved == total + 1, moved)
            p.evaluate("(id) => { location.hash = '#/journal/' + id; }", jid)
            p.wait_for_selector("[data-act=del]")
            p.once("dialog", lambda d: d.accept())
            p.click("[data-act=del]")
            p.wait_for_selector("#jl")
            check("delete removes the entry", p.evaluate("(id) => !window.dojo.P.journalList().some((e) => e.id === id)", jid))

            print("13. Market replay: real-data engine (mocked Binance), broker, chart, missions, journal, resume")
            ctx3 = b.new_context(service_workers="block", viewport={"width": 1280, "height": 860})
            ctx3.route("**/api/v3/klines*", mock_klines)
            p3 = ctx3.new_page()
            p3.on("pageerror", lambda e: errors.append(f"PAGE ERROR (replay) {e}"))
            p3.on("console", lambda m: m.type == "error" and errors.append(f"console.error (replay) {m.text}"))
            p3.goto(base + "index.html#/practice")
            p3.wait_for_selector("[data-testid=replay-hero]")
            check("practice hub leads with market replay", p3.locator("[data-testid=missions] .mission").count() == 4 and p3.locator("[data-testid=day]").count() == 1)
            bt = p3.evaluate("""async () => {
              const { Broker } = await import('./js/replay.js');
              const out = {};
              let b = new Broker();
              out.err = b.place({ side: 'long', type: 'market', sl: 110, tp: 120 }, 0, 100);
              b.place({ side: 'long', type: 'market', sl: 90, tp: 120 }, 0, 100);
              out.none = b.onBar({ t: 1, o: 101, h: 105, l: 95, c: 100 });
              out.tp = b.onBar({ t: 2, o: 100, h: 121, l: 99, c: 120 }).r;
              b = new Broker();
              b.place({ side: 'long', type: 'market', sl: 90, tp: 120 }, 0, 100);
              out.both = b.onBar({ t: 1, o: 100, h: 125, l: 85, c: 100 });
              b = new Broker();
              b.place({ side: 'short', type: 'market', sl: 110, tp: 80 }, 0, 100);
              out.gap = b.onBar({ t: 1, o: 115, h: 116, l: 112, c: 113 }).r;
              b = new Broker();
              b.place({ side: 'long', type: 'limit', price: 95, sl: 90, tp: 110 }, 0, 100);
              out.rest = !!b.order && !b.pos;
              b.onBar({ t: 1, o: 99, h: 99, l: 94, c: 96 });
              out.fill = b.pos && b.pos.entry;
              out.be = b.modify({ sl: 95 }, 97);
              out.beTrade = b.onBar({ t: 2, o: 96, h: 96, l: 94.5, c: 95 });
              return out;
            }""")
            check("broker refuses a stop on the wrong side", bool(bt["err"]), bt["err"])
            check("broker: target hit pays 2R", bt["none"] is None and bt["tp"] == 2, bt)
            check("broker: stop and target inside one minute counts the stop", bt["both"]["why"] == "stop" and bt["both"]["r"] == -1, bt["both"])
            check("broker: a gap through the stop fills at the open", bt["gap"] == -1.5, bt["gap"])
            check("broker: limit rests, then fills at its price", bt["rest"] and bt["fill"] == 95, bt)
            check("broker: breakeven stop closes at 0R", bt["be"] == "" and bt["beTrade"]["why"] == "breakeven" and bt["beTrade"]["r"] == 0, bt["beTrade"])
            start = p3.evaluate("async () => (await import('./js/replay.js')).nyAt('2024-03-12', '07:00')")
            p3.evaluate(f"() => {{ location.hash = '#/replay/BTCUSDT/{start}/nyam'; }}")
            p3.wait_for_function("window.dojo._replay && (window.dojo._replay.ready || window.dojo._replay.error)", timeout=20000)
            check("replay loads", p3.evaluate("!window.dojo._replay.error && window.dojo._replay.feed.time") == start, p3.evaluate("window.dojo._replay.error"))
            NOLOOK = """() => {
              const f = window.dojo._replay.feed;
              const T = { '1m': 1, '5m': 5, '15m': 15, '1h': 60, '4h': 240, '1d': 1440 };
              const bad = [];
              for (const [tf, m] of Object.entries(T)) {
                const s = f.bars(tf);
                const last = s[s.length - 1];
                const ms = m * 60000;
                if (last.t >= f.time) bad.push(tf + ' starts after the clock');
                if (s.some((b, i) => i && b.t <= s[i - 1].t)) bad.push(tf + ' out of order');
                const rev = f.m1.slice(0, f.cursor + 1).filter((b) => Math.floor(b.t / ms) * ms === last.t);
                if (rev.length && (last.o !== rev[0].o || last.c !== f.price || last.h !== Math.max(...rev.map((b) => b.h)) || last.l !== Math.min(...rev.map((b) => b.l)))) bad.push(tf + ' differs from the revealed 1m bars');
              }
              return bad;
            }"""
            nl = p3.evaluate(NOLOOK)
            check("no lookahead at the start: every timeframe ends at the clock", not nl, nl)
            for _ in range(7):
                p3.click("[data-act=step]")
                p3.wait_for_function("!window.dojo._replay.st.busy")
            nl = p3.evaluate(NOLOOK)
            t1 = p3.evaluate("window.dojo._replay.feed.time")
            check("7 steps on 5m move the clock 35 minutes, still no lookahead", t1 == start + 35 * 60000 and not nl, (t1 - start) / 60000)
            p3.click("[data-tf='1h']")
            p3.click("[data-act=step]")
            p3.wait_for_function("!window.dojo._replay.st.busy")
            t2 = p3.evaluate("window.dojo._replay.feed.time")
            check("a step on 1h lands on the next hour", t2 % 3600000 == 0 and t2 > t1, t2)
            p3.click("[data-tf='5m']")
            check("key levels drawn", p3.evaluate("window.dojo._replay.lines().filter((l) => l.kind === 'level').length") >= 3)
            # drawings with the pointer
            box = p3.locator("#rp-chart canvas").bounding_box()
            p3.click("[data-tool=hline]")
            p3.mouse.click(box["x"] + 300, box["y"] + 200)
            p3.click("[data-tool=trend]")
            p3.mouse.click(box["x"] + 200, box["y"] + 300)
            p3.mouse.click(box["x"] + 420, box["y"] + 160)
            p3.click("[data-tool=fib]")
            p3.mouse.move(box["x"] + 250, box["y"] + 350)
            p3.mouse.down()
            p3.mouse.move(box["x"] + 330, box["y"] + 250, steps=6)
            p3.mouse.move(box["x"] + 400, box["y"] + 150, steps=6)
            p3.mouse.up()
            kinds = p3.evaluate("window.dojo._replay.chart.S.drawings.map((d) => d.type).join(',')")
            check("draw a line, a trend line (click-click) and a fib (drag)", kinds == "hline,trend,fib", kinds)
            p3.click("[data-tf='15m']")
            check("drawings survive a timeframe change", p3.evaluate("window.dojo._replay.chart.S.drawings.length") == 3)
            p3.keyboard.press("Delete")
            check("Delete removes the selected drawing", p3.evaluate("window.dojo._replay.chart.S.drawings.length") == 2)
            p3.click("[data-tf='5m']")
            # a market long, closed by hand
            p3.click("[data-side=long]")
            p3.wait_for_selector("[data-act=place]")
            dl = p3.evaluate("window.dojo._replay.lines().filter((l) => l.kind.startsWith('d-')).map((l) => l.kind).join(',')")
            check("ticket previews stop and target lines", dl == "d-sl,d-tp", dl)
            p3.click("[data-act=place]")
            pos = p3.evaluate("window.dojo._replay.broker.pos")
            check("market order fills at the last price", pos and pos["entry"] == p3.evaluate("window.dojo._replay.feed.price"), pos)
            check("ticket locks while a position is open", p3.locator("[data-side=long]").is_disabled())
            p3.click("[data-act=step]")
            p3.wait_for_function("!window.dojo._replay.st.busy")
            p3.click("[data-act=close]")
            check("closed trade is listed", p3.locator(".rp-trow").count() == 1)
            # a short bracket left to run until the stop or target
            p3.click("[data-side=short]")
            p3.wait_for_selector("[data-act=place]")
            p3.click("[data-act=place]")
            p3.select_option("#rp-jump", "16:00")
            p3.wait_for_function("!window.dojo._replay.st.busy && !document.querySelector('#rp-jump').disabled", timeout=20000)
            tr = p3.evaluate("window.dojo._replay.broker.trades[1] || null")
            ok = tr and ((tr["why"] == "target" and tr["r"] >= 1.99) or (tr["why"] == "stop" and tr["r"] <= -0.99))
            check("bracket order runs to its stop or target while jumping", ok, tr)
            check("jump stopped at the mission end, then on to 16:00", p3.evaluate("window.dojo._replay.st.endWarned"))
            p3.click("[data-act=finish]")
            p3.wait_for_selector(".rp-result")
            rec = p3.evaluate("Object.values(window.dojo.P.get().replays)[0]")
            check("finishing records the session with its trades", rec and rec["n"] == 2 and rec["symbol"] == "BTCUSDT", rec and rec.get("n"))
            check("replay badge earned", "replay1" in p3.evaluate("Object.keys(window.dojo.P.get().badges)"))
            p3.click(".rp-result [data-act=save]")
            je = p3.evaluate("window.dojo.P.journalList().find((e) => e.source === 'replay')")
            check("save to journal makes a replay entry", je and je["instrument"] == "BTCUSDT" and je["replay"]["origin"] == start, je and je.get("instrument"))
            p3.click(".rp-result [data-act=keep]")
            check("keep replaying hides the results", p3.locator("#rp-overlay").is_hidden())
            p3.evaluate("() => { location.hash = '#/practice'; }")
            p3.wait_for_selector("[data-testid=replay-resume]")
            check("practice shows the replay stats", "2" in p3.inner_text(".rp-stats"))
            p3.click("[data-testid=replay-resume]")
            p3.wait_for_function("window.dojo._replay && window.dojo._replay.ready", timeout=20000)
            res = p3.evaluate("[window.dojo._replay.chart.S.drawings.length, window.dojo._replay.broker.trades.length, window.dojo._replay.feed.time]")
            check("resume restores drawings, trades and the clock", res[0] == 2 and res[1] == 2 and res[2] > start, res)
            p3.evaluate("() => { location.hash = '#/journal'; }")
            p3.wait_for_selector(".j-item")
            check("journal tags replay entries", p3.locator(".j-item[data-src=replay]").count() == 1)
            # the bias mission blocks play until the call is made
            s0 = p3.evaluate("async () => (await import('./js/replay.js')).nyAt('2024-03-13', '00:00')")
            p3.evaluate(f"() => {{ location.hash = '#/replay/ETHUSDT/{s0}/bias'; }}")
            p3.wait_for_function("window.dojo._replay && window.dojo._replay.ready", timeout=20000)
            check("bias mission: play is locked before the call", p3.locator("[data-act=play]").is_disabled())
            p3.click("[data-bias=bullish]")
            check("bias mission: the call unlocks play", not p3.locator("[data-act=play]").is_disabled())
            p3.select_option("#rp-jump", "16:00")
            p3.wait_for_function("!window.dojo._replay.st.busy && !document.querySelector('#rp-jump').disabled", timeout=20000)
            p3.click("[data-act=finish]")
            p3.wait_for_selector(".rp-result")
            check("bias call is judged at 16:00", p3.locator(".rp-verdict").count() == 1, p3.inner_text(".rp-result"))
            p3.evaluate("() => { location.hash = '#/practice'; }")
            p3.wait_for_selector("#drill-q")
            p3.fill("#drill-q", "fvg")
            shown = p3.evaluate("[...document.querySelectorAll('.drill-group')].filter((g) => !g.hidden).length")
            check("drill search narrows the library", 0 < shown < 10, shown)
            p3.fill("#rf-date", "2023-05-02")
            p3.click("[data-testid=replay-start]")
            p3.wait_for_function("location.hash.startsWith('#/replay/BTCUSDT/')")
            check("start form opens a replay at the chosen day", p3.evaluate("location.hash.split('/')[3]") == str(p3.evaluate("async () => (await import('./js/replay.js')).nyAt('2023-05-02', '07:00')")))
            p3.wait_for_function("window.dojo._replay && window.dojo._replay.ready", timeout=20000)

            print("13b. News days: real CPI, PPI, NFP and FOMC dates in replay")
            nd = json.load(open(os.path.join(ROOT, "content", "news.json"), encoding="utf-8"))
            n_news = len(nd["days"])
            n_fomc = sum(1 for e in nd["days"] if "FOMC" in e[1:])
            p3.evaluate("() => { location.hash = '#/practice'; }")
            p3.wait_for_selector("[data-testid=news-missions]")
            hub = p3.evaluate("""async () => {
              const { nyYmd, nyHm } = await import('./js/replay.js');
              const { kindsOn } = await import('./js/news.js');
              return [...document.querySelectorAll('[data-news]')].map((a) => {
                const [, , sym, t, m] = a.getAttribute('href').split('/');
                return { kind: a.dataset.news, m, ok: kindsOn(nyYmd(+t)).includes(a.dataset.news), hm: nyHm(+t) };
              });
            }""")
            check("practice shows a card per release, each on a real day of that release", len(hub) == 4 and all(h["ok"] and h["m"] == "news-" + h["kind"].lower() for h in hub), hub)
            check("8:30 releases start at 07:00, FOMC at 13:00", [h["hm"] for h in hub] == ["07:00", "07:00", "07:00", "13:00"], hub)
            p3.click("[data-testid=news-all]")
            p3.wait_for_selector(".news-row")
            check("news page lists every real news day", p3.locator(".news-row").count() == n_news, (p3.locator(".news-row").count(), n_news))
            check("news page shows the course's news rules with sources", p3.locator(".news-rules li").count() >= 6 and p3.locator(".news-rules .src-chip").count() >= 6)
            p3.click(".news-bar [data-kind=FOMC]")
            p3.wait_for_function(f"document.querySelectorAll('.news-row').length === {n_fomc}")
            check("the FOMC filter keeps only FOMC days", p3.evaluate("[...document.querySelectorAll('.news-row')].every((r) => r.textContent.includes('FOMC'))"))
            p3.select_option("#news-sym", "SOLUSDT")
            n_sol = p3.locator(".news-row").count()
            check("a later-listed market only offers days it has data for", 0 < n_sol < n_fomc, n_sol)
            p3.select_option("#news-sym", "BTCUSDT")
            p3.click(".news-row[data-day='2024-06-12']")
            p3.wait_for_function("window.dojo._replay && window.dojo._replay.ready", timeout=20000)
            ns = p3.evaluate("({ m: window.dojo._replay.M.id, rel: window.dojo._replay.REL.map((r) => r.label + ' ' + r.hm), marks: window.dojo._replay.chart.S.marks.map((m) => m.label), jumps: [...document.querySelectorAll('#rp-jump option')].map((o) => o.value) })")
            check("a CPI + FOMC day opens the FOMC mission with every release", ns["m"] == "news-fomc" and ns["rel"] == ["CPI 08:30", "FOMC 14:00", "FOMC press conference 14:30"], ns)
            check("the releases are marked on the chart and in the jump menu", len(ns["marks"]) == 3 and "14:00" in ns["jumps"] and "14:30" in ns["jumps"], ns)
            check("study note on FOMC days", p3.locator(".rp-study").count() == 1)
            p3.select_option("#rp-speed", "16")
            p3.click("[data-act=play]")
            p3.wait_for_function("!window.dojo._replay.st.playing", timeout=60000)
            t_pause = p3.evaluate("window.dojo._replay.feed.time")
            check("play pauses itself at the 14:00 statement", t_pause == p3.evaluate("async () => (await import('./js/replay.js')).nyAt('2024-06-12', '14:00')"), t_pause)
            check("the panel counts down to each release", p3.inner_text("[data-rel='1']") == "now" and p3.inner_text("[data-rel='2']") == "in 30 min", p3.inner_text("[data-testid=news-releases]"))
            p3.click("[data-act=finish]")
            p3.wait_for_selector(".rp-result")
            check("no trades on an FOMC day is called the learner's result", "what ICT recommends" in p3.inner_text(".rp-result"))
            check("news day recorded and badge earned", p3.evaluate("Object.values(window.dojo.P.get().replays).some((r) => r.mission === 'news-fomc')") and "news1" in p3.evaluate("Object.keys(window.dojo.P.get().badges)"))
            p3.click(".rp-result [data-act=new]")
            p3.wait_for_function("window.dojo._replay && window.dojo._replay.ready", timeout=20000)
            nx = p3.evaluate("""async () => {
              const { nyYmd } = await import('./js/replay.js');
              const { kindsOn } = await import('./js/news.js');
              const r = window.dojo._replay;
              return { m: r.M.id, fomc: kindsOn(nyYmd(r.feed.time)).includes('FOMC') };
            }""")
            check("'new random day' on a news mission picks another real FOMC day", nx["m"] == "news-fomc" and nx["fomc"], nx)
            p3.evaluate("() => { localStorage.removeItem('chartdojo.replay'); location.hash = '#/news/FOMC'; }")
            p3.wait_for_selector(".news-row")
            check("the news page marks the day you played", p3.locator(".news-row[data-day='2024-06-12'][data-played]").count() == 1 and p3.locator(".news-row[data-played]").count() == 1 and "1" in p3.inner_text(".kind-stats"))
            cpi_t = p3.evaluate("async () => (await import('./js/replay.js')).nyAt('2024-03-12', '07:00')")
            p3.evaluate(f"() => {{ location.hash = '#/replay/ETHUSDT/{cpi_t}'; }}")
            p3.wait_for_function("window.dojo._replay && window.dojo._replay.ready", timeout=20000)
            check("a free replay on a CPI day tags and marks the release", "CPI" in p3.inner_text(".f-title") and p3.evaluate("window.dojo._replay.chart.S.marks.length") == 1)
            ctx3.close()

            ctx.close()
            b.close()
    finally:
        srv.shutdown()
    for e in errors:
        print("  " + e)
    print(f"\n{len(fails)} failed checks, {len(errors)} page errors")
    sys.exit(1 if fails or errors else 0)


if __name__ == "__main__":
    main()
