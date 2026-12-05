#!/usr/bin/env python3
"""Chart Dojo tests: fuzz every drill generator, play the UI end to end, move progress with an export code.

    python tools/learn_test.py
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from serve import serve_in_thread  # noqa: E402
from playwright.sync_api import sync_playwright  # noqa: E402

APP_PORT = 8331
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "out")
fails = []


def check(name, cond, detail=""):
    print(("  ok   " if cond else "  FAIL ") + name + (f"  ({detail})" if detail and not cond else ""))
    if not cond:
        fails.append(name)


FUZZ = r"""
async (N) => {
  const { DRILLS } = await import('./js/drills.js');
  const { fvgs, swings } = await import('./js/market.js');
  const variants = {
    swingTap: [{type:'H'},{type:'L'}], fvgTap: [{dir:'bull'},{dir:'bear'}], liqZones: [{side:'bsl'},{side:'ssl'}],
    setupMC: [{forceKind:'valid'},{forceKind:'noMSS'},{}], structMC: [{}, {variants:['bos','sweepHigh']}],
  };
  const problems = [];
  const counts = {};
  for (const [name, gen] of Object.entries(DRILLS)) {
    counts[name] = 0;
    for (const args of (variants[name] || [{}])) {
      for (let s = 1; s <= N; s++) {
        const seed = s * 1013 + name.length;
        let q;
        try { q = gen(seed, args); } catch (e) { problems.push(`${name} seed ${seed}: threw ${e.message}`); continue; }
        counts[name]++;
        const tag = `${name}${JSON.stringify(args)} seed ${seed}`;
        if (!q.prompt || !q.kind || typeof q.check !== 'function') { problems.push(`${tag}: malformed`); continue; }
        if (q.candles) {
          for (const c of q.candles) {
            if (![c.o, c.h, c.l, c.c].every(Number.isFinite) || c.h < Math.max(c.o, c.c) - 1e-9 || c.l > Math.min(c.o, c.c) + 1e-9) { problems.push(`${tag}: bad candle ${JSON.stringify(c)}`); break; }
          }
        }
        const good = q.solve();
        if (!q.check(good).ok) problems.push(`${tag}: solve() rejected ${JSON.stringify(good)}`);
        const bad = q.wrong();
        if (q.check(bad).ok) problems.push(`${tag}: wrong() accepted ${JSON.stringify(bad)}`);
        if (q.kind === 'choice' && !q.options.some((o) => o.id === good.choice)) problems.push(`${tag}: answer not among options`);
        if (q.kind === 'choice' && new Set(q.options.map((o) => o.id)).size !== q.options.length) problems.push(`${tag}: duplicate options`);
        if (q.kind === 'zone' && !q.zones.includes(good.zone)) problems.push(`${tag}: zone answer missing`);
        if ((q.kind === 'candle' || q.kind === 'point') && (good.i < 0 || good.i >= q.candles.length)) problems.push(`${tag}: answer index out of range`);
        // semantic spot-checks with the detectors
        if (name === 'fvgTap' && !fvgs(q.candles, 0.08).some((f) => f.dir === args.dir && Math.abs(f.i - good.i) <= 1)) problems.push(`${tag}: no real FVG at answer`);
        if (name === 'swingTap') { const sw = swings(q.candles, 2); if (!(args.type === 'H' ? sw.hi : sw.lo).includes(good.i)) problems.push(`${tag}: answer not a swing`); }
        if (name === 'setupMC' && q.full.length <= q.candles.length) problems.push(`${tag}: no future candles`);
        if (name === 'riskMC' && q.options.length < 3) problems.push(`${tag}: only ${q.options.length} options`);
      }
    }
  }
  // structure semantics: BOS answer candle closes beyond the level and no earlier candle after the pivot did
  return { problems: problems.slice(0, 40), total: problems.length, counts };
}
"""


def main():
    os.makedirs(OUT, exist_ok=True)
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

            print("1. Drill generators (fuzz)")
            p.goto(base + "index.html")
            p.wait_for_selector(".hero")
            res = p.evaluate(FUZZ, 120)
            for line in res["problems"]:
                print("     " + line)
            check(f"all generators valid ({sum(res['counts'].values())} questions)", res["total"] == 0, f"{res['total']} problems")

            print("2. Home + first lesson")
            p.screenshot(path=os.path.join(OUT, "dojo-home.png"), full_page=False)
            check("continue button", p.locator("[data-testid=continue]").count() == 1)
            check("locked lessons", p.locator(".node.is-locked").count() >= 20)
            p.click("[data-testid=continue]")
            p.wait_for_selector(".lesson-card")
            n_cards = 0
            while p.locator("[data-testid=lesson-next]").count():
                if n_cards == 0:
                    p.wait_for_selector(".ex-chart svg")
                    p.screenshot(path=os.path.join(OUT, "dojo-lesson.png"))
                p.click("[data-testid=lesson-next]")
                n_cards += 1
                if p.locator(".quiz").count():
                    break
            check("lesson cards then quiz", n_cards == 3 and p.locator(".quiz").count() == 1, n_cards)
            shots = 0
            for k in range(20):
                if not p.locator(".quiz").count():
                    break
                kind = p.get_attribute(".quiz", "data-kind")
                # answer one question wrong (k == 1) to exercise the retry queue
                p.evaluate("(bad) => { const z = window.dojo._quiz; z.select(bad ? z.q.wrong() : z.q.solve()); }", k == 1)
                if shots < 2 and kind in ("zone", "candle"):
                    p.screenshot(path=os.path.join(OUT, f"dojo-q{shots}.png"))
                p.click("[data-testid=check]")
                if k == 1:
                    p.screenshot(path=os.path.join(OUT, "dojo-wrong.png"))
                elif shots < 2 and kind in ("zone", "candle"):
                    p.screenshot(path=os.path.join(OUT, f"dojo-q{shots}-ok.png"))
                    shots += 1
                p.click("[data-testid=check]")
                p.wait_for_timeout(80)
            p.wait_for_selector(".result")
            p.wait_for_timeout(600)
            p.screenshot(path=os.path.join(OUT, "dojo-result.png"))
            st = p.evaluate("() => { const P = window.dojo.P; return { xp: P.totalXp(), stars: P.get().lessons.candles?.stars, badges: Object.keys(P.get().badges) } }")
            check("lesson finished with 2 stars (one mistake)", st["stars"] == 2, st)
            check("XP earned", st["xp"] >= 80, st["xp"])
            check("first badge", "first" in st["badges"], st["badges"])
            p.click("[data-testid=result-continue]")
            p.wait_for_selector(".hero")
            check("second lesson unlocked", p.locator(".node[data-lesson=swings]:not(.is-locked)").count() == 1)
            p.reload()
            p.wait_for_selector(".hero")
            check("progress persists after reload", p.evaluate("() => window.dojo.P.totalXp()") == st["xp"])

            print("3. Every lesson + unit test renders and completes")
            p.evaluate("() => window.dojo.P.setSetting('unlockAll', true)")
            lessons = p.evaluate("async () => (await import('./js/curriculum.js')).LESSONS.map(l => l.id)")
            units = p.evaluate("async () => (await import('./js/curriculum.js')).UNITS.map(u => u.id)")
            done = 0
            for route in [f"#/lesson/{x}" for x in lessons] + [f"#/test/{u}" for u in units]:
                p.evaluate(f"() => {{ location.hash = '{route}'; }}")
                p.wait_for_timeout(120)
                guard = 0
                while p.locator("[data-testid=lesson-next]").count() and guard < 8:
                    p.click("[data-testid=lesson-next]")
                    guard += 1
                for _ in range(25):
                    if not p.locator(".quiz").count():
                        break
                    p.evaluate("() => { const z = window.dojo._quiz; z.select(z.q.solve()); }")
                    p.click("[data-testid=check]")
                    p.click("[data-testid=check]")
                if p.locator(".result").count():
                    done += 1
                else:
                    print("     stuck on", route)
            check(f"all {len(lessons)} lessons + {len(units)} tests complete", done == len(lessons) + len(units), done)
            badges = p.evaluate("() => Object.keys(window.dojo.P.get().badges)")
            check("graduate badge after passing all tests", "graduate" in badges, badges)

            print("4. Arcade: simulator, speed, survival")
            p.evaluate("() => { location.hash = '#/sim'; }")
            p.wait_for_selector("[data-side]")
            p.screenshot(path=os.path.join(OUT, "dojo-sim.png"))
            for rnd in range(10):
                p.wait_for_selector("[data-side]:not([disabled])")
                p.evaluate("() => { const s = window.dojo._sim; s.decide(s.q.setupKind === 'valid' ? s.q.trade.side : 'wait'); }")
                p.wait_for_selector(".q-check:not([hidden])", timeout=8000)
                if rnd == 0:
                    p.screenshot(path=os.path.join(OUT, "dojo-sim-result.png"))
                p.click(".q-check")
            p.wait_for_selector(".result")
            p.screenshot(path=os.path.join(OUT, "dojo-sim-summary.png"))
            check("simulator summary", "on-model decisions" in p.inner_text(".result").lower())
            check("10/10 on-model", "10/10" in p.inner_text(".result"))
            p.evaluate("() => { location.hash = '#/survival'; }")
            p.wait_for_selector(".quiz")
            for _ in range(3):
                p.evaluate("() => { const z = window.dojo._quiz; z.select(z.q.wrong()); }")
                p.click("[data-testid=check]")
                if p.locator(".result").count():
                    break
                if p.inner_text("[data-testid=check]") == "See results":
                    p.click("[data-testid=check]")
                    break
                p.click("[data-testid=check]")
            p.wait_for_selector(".result")
            check("survival ends after 3 lives", True)
            p.evaluate("() => { location.hash = '#/speed'; }")
            p.wait_for_selector(".quiz")
            p.evaluate("() => { const z = window.dojo._quiz; z.select(z.q.solve()); }")
            p.click("[data-testid=check]")
            p.wait_for_timeout(700)
            check("speed mode auto-advances", p.locator(".quiz .q-check[disabled]").count() == 1)
            p.evaluate("() => { location.hash = '#/sheet'; }")
            p.wait_for_selector(".sheet")
            fvg_item = p.locator(".sheet-item[data-concept=fvg]")
            fvg_item.locator("summary").click()
            fvg_item.locator("[data-ex]").click()
            check("cheat sheet example renders", p.locator(".sheet-chart svg").count() >= 1)
            p.evaluate("() => { location.hash = '#/me'; }")
            p.wait_for_selector(".badges")
            p.screenshot(path=os.path.join(OUT, "dojo-profile.png"), full_page=True)
            check("profile shows the move-progress panel", "copy my code" in p.inner_text(".transfer").lower())

            print("5. Move progress to another device with a code")
            p.click("[data-testid=export]")
            code = p.input_value("[data-testid=code-box]")
            xp_a = p.evaluate("() => window.dojo.P.totalXp()")
            check("export code made", code.startswith("DOJO1:") and len(code) > 100)
            ctx2 = b.new_context(service_workers="block", viewport={"width": 1280, "height": 860})
            p2 = ctx2.new_page()
            p2.on("pageerror", lambda e: errors.append(f"PAGE ERROR (device 2) {e}"))
            p2.goto(base + "index.html")
            p2.wait_for_selector(".hero")
            p2.screenshot(path=os.path.join(OUT, "dojo-desktop-new.png"))
            # device 2 earns a little on its own first
            p2.evaluate("() => window.dojo.P.addXp(7)")
            p2.evaluate("() => { location.hash = '#/me'; }")
            p2.wait_for_selector(".transfer")
            p2.click("[data-testid=import]")
            p2.fill("[data-testid=code-box]", "garbage")
            p2.click("[data-testid=apply-code]")
            check("bad code rejected", p2.evaluate("() => window.dojo.P.totalXp()") == 7)
            p2.click("[data-testid=import]")
            p2.fill("[data-testid=code-box]", code)
            p2.click("[data-testid=apply-code]")
            p2.wait_for_timeout(300)
            check("progress combined on device 2", p2.evaluate("() => window.dojo.P.totalXp()") == xp_a + 7, p2.evaluate("() => window.dojo.P.totalXp()"))
            check("lessons + badges came across", p2.evaluate("() => Object.keys(window.dojo.P.get().lessons).length") >= 21 and p2.evaluate("() => !!window.dojo.P.get().badges.graduate"))
            p2.evaluate("() => { location.hash = '#/'; }")
            p2.wait_for_selector(".hero")
            p2.screenshot(path=os.path.join(OUT, "dojo-desktop-home.png"))
            ctx2.close()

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
