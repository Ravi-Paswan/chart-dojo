# Chart Dojo 🥋🕯️

Learn **ICT & Smart Money Concepts** by playing. Every question is drawn on a freshly generated chart, so you can't memorise answers. You have to read the price action.

- **7 units, 21 lessons**: candles → structure → BOS / CHoCH → liquidity & sweeps → FVGs, order blocks & breakers → premium / discount & OTE → killzones (with IST times), Power of 3, Silver Bullet → the full trade model and risk.
- **Tap-the-chart drills**: tap the FVG, the CHoCH candle, the sweep, the order block, the OTE zone…
- **Trade Simulator**: long, short or wait on live setups, then watch them play out, scored in R.
- **Arcade**: Speed Spot (60 s) and Survival (3 lives).
- XP, levels, daily streak and goal, badges, mastery per concept, a cheat sheet, and **Wick** the mascot.
- Works offline and installs as an app. Progress is saved on each device; move it between devices with a copy-paste code (Profile → Move your progress).

Unofficial study tool, not affiliated with ICT. Charts are simulated. Educational only, not financial advice.

## Run locally

```
python tools/serve.py        # → http://localhost:8090
```

## Tests

```
pip install playwright        # uses your installed Chrome
python tools/learn_test.py    # fuzzes every question generator + plays the whole app
```

## Deploy

GitHub Pages from the `main` branch, root folder. When you ship a change, bump `VERSION` in `sw.js`.
