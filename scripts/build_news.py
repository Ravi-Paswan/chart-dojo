"""Build content/news.json: the real US news days the News replay uses.

Sources (public, no key):
  - CPI, PPI and the Employment Situation (non-farm payrolls): release dates from ALFRED (St. Louis Fed), taken as
    the vintage dates of each report's not-seasonally-adjusted headline series (CPIAUCNS, PPIACO, PAYNSA). Those
    change only on the main monthly release, not on seasonal-factor or benchmark revision days. Every date is also
    checked against ALFRED's release-date list for the report (rid 10, 46, 50).
  - FOMC: scheduled meeting dates from federalreserve.gov (the statement comes on the meeting's last day).
    Unscheduled meetings, notation votes and cancelled meetings are left out.

Release times are fixed: CPI, PPI and NFP at 08:30 New York, the FOMC statement at 14:00 with the press conference at
14:30. Any month with two main-release dates for one report is dropped and reported rather than guessed.

Usage: python scripts/build_news.py [--cache DIR]   (DIR keeps the downloads, so a rerun can work offline)
"""

import datetime as dt
import html
import json
import os
import re
import sys
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "content", "news.json")
FIRST = "2020-01-01"  # the replay's real data starts here
UA = "chart-dojo-content-build/1.0"

BLS = {
    "CPI": {"series": "CPIAUCNS", "rid": 10},
    "PPI": {"series": "PPIACO", "rid": 46},
    "NFP": {"series": "PAYNSA", "rid": 50},
}
FOMC_PAGES = [
    "https://www.federalreserve.gov/monetarypolicy/fomchistorical2020.htm",
    "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm",
]
KINDS = {
    "CPI": {"name": "CPI", "long": "Consumer Price Index", "time": "08:30", "impact": "red"},
    "PPI": {"name": "PPI", "long": "Producer Price Index", "time": "08:30", "impact": "orange"},
    "NFP": {"name": "NFP", "long": "Employment Situation (non-farm payrolls)", "time": "08:30", "impact": "red"},
    "FOMC": {"name": "FOMC", "long": "FOMC statement and rate decision", "time": "14:00", "also": "14:30", "impact": "red"},
}
MONTHS = {m: i for i, m in enumerate(["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], 1)}
MON3 = {m[:3]: i for m, i in MONTHS.items()}


def fetch(url, cache, name):
    path = os.path.join(cache, name) if cache else None
    if path and os.path.exists(path):
        return open(path, encoding="utf-8").read()
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        body = r.read().decode("utf-8", "replace")
    if path:
        open(path, "w", encoding="utf-8").write(body)
    return body


def bls_dates(kind, cfg, cache, today, warn):
    page = fetch(f"https://alfred.stlouisfed.org/series/downloaddata?seid={cfg['series']}", cache, f"vint_{cfg['series']}.html")
    m = re.search(r'id="form_selected_vintage_dates".*?</select>', page, re.S)
    if not m:
        raise SystemExit(f"{kind}: no vintage-date list on the ALFRED page")
    vint = sorted(set(re.findall(r'value="(\d{4}-\d{2}-\d{2})"', m.group(0))))
    rel = set(re.findall(r"^(\d{4}-\d{2}-\d{2})\s*$", fetch(f"https://alfred.stlouisfed.org/release/downloaddates?rid={cfg['rid']}&ff=txt", cache, f"rd_{cfg['rid']}.txt"), re.M))
    if len(rel) < 100:
        raise SystemExit(f"{kind}: ALFRED release-date list looks wrong ({len(rel)} dates)")
    out = []
    for d in vint:
        if not FIRST <= d <= today:
            continue
        if d not in rel:
            warn.append(f"{kind} {d}: a vintage date that is not in the release list, dropped")
            continue
        out.append(d)
    by_month = {}
    for d in out:
        by_month.setdefault(d[:7], []).append(d)
    keep = []
    for ym, ds in sorted(by_month.items()):
        if len(ds) > 1:
            warn.append(f"{kind} {ym}: two release dates {ds}, month dropped")
            continue
        keep.append(ds[0])
    return keep


def fomc_dates(cache, today, warn):
    out = set()
    # 2020: one heading per meeting, e.g. "January 28-29 Meeting - 2020", "March 15 (unscheduled) Meeting - 2020"
    hist = fetch(FOMC_PAGES[0], cache, "fomc2020.html")
    for title in re.findall(r"<h5[^>]*>([^<]*Meeting - 2020)</h5>", hist):
        t = html.unescape(title).strip()
        if re.search(r"unscheduled|cancel|notation|conference call", t, re.I):
            continue
        m = re.match(r"([A-Za-z]+)(?:/([A-Za-z]+))?\s+(\d+)(?:-(\d+))?\s+Meeting - (\d{4})", t)
        if not m:
            warn.append(f"FOMC: could not read '{t}'")
            continue
        mon1, mon2, d1, d2, y = m.groups()
        mon = mon2 or mon1
        out.add(dt.date(int(y), MONTHS.get(mon.lower()) or MON3[mon.lower()[:3]], int(d2 or d1)).isoformat())
    # 2021 on: year panels with month / date cells
    cur = fetch(FOMC_PAGES[1], cache, "fomc.html")
    parts = re.split(r"(\d{4}) FOMC Meetings", cur)
    for k in range(1, len(parts) - 1, 2):
        y = int(parts[k])
        body = parts[k + 1]
        cells = re.findall(r'fomc-meeting__(month|date)[^"]*"[^>]*>(?:<strong>)?([^<]*)<', body)
        month = None
        for kind, val in cells:
            val = html.unescape(val).strip()
            if kind == "month":
                month = val
                continue
            if month is None:
                continue
            if re.search(r"unscheduled|cancel|notation", val, re.I):
                month = None
                continue
            m = re.match(r"(\d+)(?:-(\d+))?\*?$", val)
            if not m:
                warn.append(f"FOMC {y}: could not read '{month} {val}'")
                month = None
                continue
            last_mon = month.split("/")[-1].strip().lower()
            mi = MONTHS.get(last_mon) or MON3.get(last_mon[:3])
            out.add(dt.date(y, mi, int(m.group(2) or m.group(1))).isoformat())
            month = None
    return sorted(d for d in out if FIRST <= d <= today)


def main():
    cache = None
    if "--cache" in sys.argv:
        cache = sys.argv[sys.argv.index("--cache") + 1]
        os.makedirs(cache, exist_ok=True)
    today = (dt.date.today() - dt.timedelta(days=1)).isoformat()  # only days whose session is complete
    warn = []
    days = {}
    counts = {}
    for kind, cfg in BLS.items():
        ds = bls_dates(kind, cfg, cache, today, warn)
        counts[kind] = len(ds)
        for d in ds:
            days.setdefault(d, []).append(kind)
    ds = fomc_dates(cache, today, warn)
    counts["FOMC"] = len(ds)
    for d in ds:
        days.setdefault(d, []).append("FOMC")
    bad = [d for d in days if dt.date.fromisoformat(d).weekday() >= 5]
    for d in bad:
        warn.append(f"{d} {days[d]}: falls on a weekend, dropped")
        del days[d]
    order = list(KINDS)
    events = [[d, *sorted(ks, key=order.index)] for d, ks in sorted(days.items())]
    doc = {
        "about": "Real US news days since 2020. CPI, PPI and NFP dates: ALFRED (St. Louis Fed) vintage dates of CPIAUCNS, PPIACO and PAYNSA, checked against ALFRED's release-date lists. FOMC: scheduled meetings from federalreserve.gov. Built by scripts/build_news.py.",
        "built": dt.date.today().isoformat(),
        "kinds": KINDS,
        "days": events,
    }
    with open(OUT, "w", encoding="utf-8", newline="\n") as f:
        f.write("{\n")
        f.write(f' "about": {json.dumps(doc["about"])},\n "built": {json.dumps(doc["built"])},\n')
        f.write(' "kinds": {\n' + ",\n".join(f"  {json.dumps(k)}: {json.dumps(v)}" for k, v in KINDS.items()) + "\n },\n")
        f.write(' "days": [\n' + ",\n".join(f"  {json.dumps(e)}" for e in events) + "\n ]\n}\n")
    for w in warn:
        print("note:", w)
    print(f"news days: {len(events)} ({', '.join(f'{k} {v}' for k, v in counts.items())}), {events[0][0]} to {events[-1][0]}")


if __name__ == "__main__":
    main()
