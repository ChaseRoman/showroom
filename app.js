(() => {
  "use strict";
  const CATS = window.SHOWROOM_CATEGORIES || [];
  const OFFICIAL = window.SHOWROOM_OFFICIAL || {};
  const catParam = new URLSearchParams(location.search).get("cat");
  const D = CATS.find((c) => c.id === (catParam || localStorage.getItem("showroom:cat"))) || CATS[0];
  localStorage.setItem("showroom:cat", D.id);
  const NS = `showroom:${D.id}:`;

  // ---------- helpers ----------
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (n) => (n == null || !isFinite(n) ? "—" : "$" + Math.round(n).toLocaleString());
  const num = (n, d = 0) => (n == null || !isFinite(n) ? "—" : Number(n).toLocaleString(undefined, { maximumFractionDigits: d }));
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  };
  const toast = (msg) => {
    const t = $("#toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => (t.hidden = true), 2200);
  };

  const SEG = D.segments;
  const PT = { gas: "Gas", hybrid: "Hybrid", phev: "Plug-in hybrid", ev: "Electric" };
  const IIHS_RANK = { "TSP+": 2, TSP: 1 };
  const DEFAULT_DEST = 1500;

  const FEAT = {};
  D.featureGroups.forEach((g) => g.features.forEach(([k, label]) => (FEAT[k] = { label, group: g.id })));

  // ---------- estimate markers ----------
  const EST_TITLE = "Estimate: not confirmed on the manufacturer's site";
  const mk = (flag, title = EST_TITLE) => (flag ? `<sup class="est" title="${title}">≈</sup>` : "");
  const vEst = (v, k) => v.est.has("all") || v.est.has(k);
  const tEst = (t, k) => t.est.has("all") || t.est.has(k);
  const priceMk = (t) => tEst(t, "price") ? mk(true, "Estimated price: no official price found")
    : tEst(t, "destination") ? mk(true, "Official MSRP + estimated destination fee") : "";

  // ---------- paint name -> color family ----------
  const COLOR_RULES = [
    ["black", /black|ebony|onyx|obsidian|panthera|abyss|carbon|jet|raven|noir|caviar/],
    ["silver", /silver|platinum|quartz|ice|steel|chrome|rhodium(?! white)/],
    ["white", /white|ivory|snow|glacier|glacial|frost|chalk|blizzard|wind chill|pearl white|summit|alabaster/],
    ["gray", /gr[ae]y|graphite|gunmetal|magnetite|magnetic|wolf|cement|slate|titanium|ash|stone|meteor|steel|avalanche|polymetal|machine/],
    ["blue", /blue|navy|lake|ocean|sapphire|cobalt|azure|denim|deepwater|daybreak|vapor/],
    ["red", /red|ruby|crimson|garnet|cherry|burgundy|maroon|mahogany/],
    ["green", /green|jade|forest|olive|sage|moss|cypress|marsh/],
    ["brown", /brown|bronze|copper|terrain|tan|beige|sand|champagne|portobello|caramel|desert|mocha|zircon/],
    ["orange", /orange|yellow|gold|sunset/],
  ];
  function paintFamily(name) {
    const n = name.toLowerCase();
    const words = n.split(/\s+/);
    for (let i = words.length - 1; i >= 0; i--) for (const [fam, re] of COLOR_RULES) if (re.test(words[i])) return fam;
    for (const [fam, re] of COLOR_RULES) if (re.test(n)) return fam;
    return null;
  }

  // ---------- data loading: estimates + official overlay ----------
  function resolveTrims(list, vid) {
    const out = [];
    list.forEach((t, i) => {
      const parent = t.base ? out.find((x) => x.name === t.base) : out[i - 1];
      if (t.base && !parent) console.warn(`${vid}: base trim "${t.base}" not found`);
      const { msrpEst, ...inheritable } = parent || {};
      const m = { ...inheritable, ...t };
      const f = new Set(t.features ? [] : parent ? parent.features : []);
      [...(t.features || []), ...(t.adds || [])].forEach((x) => {
        if (!FEAT[x]) console.warn(`${vid} ${t.name}: unknown feature "${x}"`);
        f.add(x);
      });
      (t.removes || []).forEach((x) => f.delete(x));
      m.features = f;
      delete m.adds; delete m.removes; delete m.base;
      out.push(m);
    });
    return out;
  }
  const TRIM_FIELDS = ["powertrain", "engine", "hp", "mpg", "mpge", "range", "tow", "drive", "seats", "wheels", "clearance"];
  const allEst = (trims) => trims.map((t, i) => ({ ...t, idx: i, est: new Set(["all"]), featEst: new Set() }));

  function mergeVehicle(e) {
    const estTrims = resolveTrims(e.trims, e.id).map((t) => ({ ...t, price: t.msrp }));
    const off = (OFFICIAL[D.id] || {})[e.id];
    const v = { ...e, name: `${e.make} ${e.model}`, official: !!off, est: new Set(), images: { exterior: [], interior: [] }, sources: [], paints: null };
    if (!off) { v.est.add("all"); v.trims = allEst(estTrims); return v; }
    v.year = off.year || e.year; v.checked = off.checked; v.sources = off.sources || []; v.offNotes = off.notes;
    v.images = { exterior: [], interior: [], ...(off.images || {}) };
    v.dims = {};
    for (const k of Object.keys(e.dims)) {
      if (off.dims?.[k] != null) v.dims[k] = off.dims[k]; else { v.dims[k] = e.dims[k]; v.est.add(k); }
    }
    if (off.warranty) v.warranty = off.warranty; else v.est.add("warranty");
    if (off.colors?.length) { v.paints = off.colors; v.colors = [...new Set(off.colors.map(paintFamily).filter(Boolean))]; }
    else v.est.add("colors");
    ["iihs", "nhtsa", "reliability"].forEach((k) => v.est.add(k));
    if (!off.trims?.length) { v.est.add("trims"); v.trims = allEst(estTrims); return v; }
    v.trims = resolveTrims(off.trims, e.id).map((t, i) => {
      const like = estTrims.find((x) => x.name === t.like) || estTrims.find((x) => x.powertrain === t.powertrain) || estTrims[0];
      if (t.like && like.name !== t.like) console.warn(`${e.id} ${t.name}: like trim "${t.like}" not found`);
      const m = { name: t.name, idx: i, est: new Set(), featEst: new Set() };
      for (const k of TRIM_FIELDS) {
        if (t[k] != null) m[k] = t[k];
        else { m[k] = like[k] ?? null; if (m[k] != null) m.est.add(k); }
      }
      if (m.powertrain === "gas" || m.powertrain === "hybrid") { m.mpge = null; m.range = null; m.est.delete("mpge"); m.est.delete("range"); }
      if (m.powertrain === "ev") { m.mpg = null; m.est.delete("mpg"); }
      if (t.msrp != null) {
        m.msrp = t.msrp; m.price = t.msrp + (off.destination ?? DEFAULT_DEST);
        if (off.destination == null) m.est.add("destination");
      } else { m.price = t.priceEst ?? like.price; m.est.add("price"); }
      m.features = new Set(t.features);
      if (!off.featuresComplete) like.features.forEach((f) => { if (!m.features.has(f)) { m.features.add(f); m.featEst.add(f); } });
      return m;
    });
    return v;
  }
  const VEH = D.vehicles.map(mergeVehicle);
  const byId = Object.fromEntries(VEH.map((v) => [v.id, v]));

  // ---------- state ----------
  const DEFAULT_BUILD = () => ({
    r: { segments: [], powertrains: [], drive: "any", minSeats: 0, secondRow: "any", iihs: "any", nhtsa: "any", colors: [] },
    n: {}, f: {}, sort: "match",
  });
  const DEFAULT_OWN = { miles: 12000, years: 5, gas: 3.25, premium: 0.8, elec: 0.16, phevPct: 50 };

  let build = loadBuildFromHash() || store.get(NS + "build", null) || DEFAULT_BUILD();
  build = { ...DEFAULT_BUILD(), ...build, r: { ...DEFAULT_BUILD().r, ...(build.r || {}) } };
  let own = { ...DEFAULT_OWN, ...store.get(NS + "own", {}) };
  let compare = store.get(NS + "compare", []).filter((c) => byId[c.id]);
  let notes = store.get(NS + "notes", {});
  let browseSort = { key: "msrp", dir: 1 };

  function loadBuildFromHash() {
    const m = location.hash.match(/b=([^&]+)/);
    if (!m) return null;
    try { return JSON.parse(decodeURIComponent(escape(atob(m[1])))); } catch { return null; }
  }
  const saveBuild = () => store.set(NS + "build", build);
  const saveCompare = () => { store.set(NS + "compare", compare); updateCounts(); };
  const saveNotes = () => { store.set(NS + "notes", notes); updateCounts(); };

  // ---------- requirement definitions ----------
  const seatParse = (s) => ({ count: parseInt(s, 10), type: s.endsWith("c") ? "captains" : "bench" });
  const seatLabel = (s) => { const p = seatParse(s); return `${p.count} (${p.type === "captains" ? "captain's chairs" : "bench"})`; };

  const NUM_REQS = [
    { key: "maxPrice", group: "basics", label: "Max price", short: "Price", min: 30000, max: 160000, step: 2500, dir: "max", fmt: money, get: (v, t) => t.price },
    { key: "legroom3", group: "space", label: "Min 3rd-row legroom", short: "3rd-row legroom", min: 26, max: 37, step: 0.5, dir: "min", fmt: (x) => num(x, 1) + '"', get: (v) => v.dims.legroom3 },
    { key: "cargo3", group: "space", label: "Min cargo behind 3rd row", short: "Cargo behind 3rd", min: 10, max: 42, step: 1, dir: "min", fmt: (x) => num(x, 1) + " cu ft", get: (v) => v.dims.cargo3 },
    { key: "cargoMax", group: "space", label: "Min max cargo (rows folded)", short: "Max cargo", min: 65, max: 145, step: 5, dir: "min", fmt: (x) => num(x, 1) + " cu ft", get: (v) => v.dims.cargoMax },
    { key: "maxLength", group: "space", label: "Max length (garage fit)", short: "Length", min: 188, max: 226, step: 1, dir: "max", fmt: (x) => num(x, 1) + '"', get: (v) => v.dims.length },
    { key: "clearance", group: "space", label: "Min ground clearance", short: "Ground clearance", min: 6.5, max: 12, step: 0.5, dir: "min", fmt: (x) => num(x, 1) + '"', get: (v, t) => t.clearance ?? v.dims.clearance },
    { key: "tow", group: "perf", label: "Min towing capacity", short: "Towing", min: 0, max: 10000, step: 500, dir: "min", fmt: (x) => num(x) + " lbs", get: (v, t) => t.tow },
    { key: "hp", group: "perf", label: "Min horsepower", short: "Horsepower", min: 150, max: 1000, step: 25, dir: "min", fmt: (x) => num(x) + " hp", get: (v, t) => t.hp },
    { key: "mpg", group: "perf", label: "Min combined MPG (EVs always pass)", short: "MPG", min: 15, max: 38, step: 1, dir: "min", fmt: (x) => num(x) + " mpg", get: (v, t) => (t.powertrain === "ev" ? Infinity : t.mpg) },
    { key: "range", group: "perf", label: "Min EV range (EVs only)", short: "EV range", min: 200, max: 380, step: 10, dir: "min", fmt: (x) => num(x) + " mi", get: (v, t) => (t.powertrain === "ev" ? t.range : null) },
    { key: "reliability", group: "safety", label: "Min est. reliability", short: "Est. reliability", min: 1, max: 5, step: 1, dir: "min", fmt: (x) => `${x}/5`, get: (v) => v.reliability },
  ];
  // slider ranges come from the data so any category works
  for (const q of NUM_REQS) {
    if (q.key === "reliability") continue;
    const vals = [];
    VEH.forEach((v) => v.trims.forEach((t) => { const x = q.get(v, t); if (x != null && isFinite(x)) vals.push(x); }));
    if (!vals.length) { q.hidden = true; continue; }
    q.min = Math.floor(Math.min(...vals) / q.step) * q.step;
    q.max = Math.ceil(Math.max(...vals) / q.step) * q.step;
    if (q.min === q.max) q.hidden = true;
  }
  const isAny = (q, val) => val == null || (q.dir === "min" ? val <= q.min : val >= q.max);

  const CHOICES = {
    segments: { group: "basics", label: "Segment", multi: true, opts: Object.entries(SEG) },
    powertrains: { group: "basics", label: "Powertrain", multi: true, opts: Object.entries(PT) },
    drive: { group: "basics", label: "Drivetrain", opts: [["any", "Any"], ["awd", "AWD / 4WD"]] },
    minSeats: { group: "basics", label: "Seats", opts: [[0, "Any"], [6, "6+"], [7, "7+"], [8, "8"]] },
    secondRow: { group: "basics", label: "2nd row", opts: [["any", "Any"], ["captains", "Captain's chairs"], ["bench", "Bench"]] },
    colors: { group: "exterior", label: "Exterior color available", multi: true, opts: Object.keys(D.colors).map((c) => [c, c[0].toUpperCase() + c.slice(1)]), swatch: true },
    iihs: { group: "safety", label: "IIHS award", opts: [["any", "Any"], ["tsp", "Top Safety Pick+ or TSP"], ["tspp", "TSP+ only"]] },
    nhtsa: { group: "safety", label: "NHTSA overall", opts: [["any", "Any"], ["5", "5 stars"]] },
  };

  // ---------- cost ----------
  function costPerMile(v, t) {
    const gas = own.gas + (v.premiumFuel ? own.premium : 0);
    const kwh = (mpge) => (33.7 / mpge) * own.elec;
    if (t.powertrain === "ev") return kwh(t.mpge);
    if (t.powertrain === "phev") { const e = own.phevPct / 100; return e * kwh(t.mpge) + (1 - e) * (gas / t.mpg); }
    return gas / t.mpg;
  }
  const fuelTotal = (v, t) => costPerMile(v, t) * own.miles * own.years;
  const totalCost = (v, t) => t.price + fuelTotal(v, t);
  const effLabel = (t) => t.powertrain === "ev" ? `${t.mpge} MPGe · ${t.range} mi` : t.powertrain === "phev" ? `${t.mpg} mpg · ${t.range} mi EV` : `${t.mpg} mpg`;

  // ---------- evaluation ----------
  function evaluate(v, t) {
    const r = build.r, fails = [], niceMet = [], niceMissed = [];
    if (r.segments.length && !r.segments.includes(v.segment)) fails.push(`${SEG[v.segment]} segment`);
    if (r.powertrains.length && !r.powertrains.includes(t.powertrain)) fails.push(`${PT[t.powertrain]} only`);
    if (r.drive === "awd" && !t.drive.some((d) => d === "AWD" || d === "4WD")) fails.push(`${t.drive.join("/")} only`);
    const seatOk = t.seats.some((s) => { const p = seatParse(s); return p.count >= r.minSeats && (r.secondRow === "any" || p.type === r.secondRow); });
    if (!seatOk) fails.push(`Seats ${t.seats.map(seatLabel).join(" / ")}`);
    const need = r.iihs === "tspp" ? 2 : r.iihs === "tsp" ? 1 : 0;
    if ((IIHS_RANK[v.iihs] || 0) < need) fails.push(`IIHS: ${v.iihs || "no award"}`);
    if (r.nhtsa === "5" && v.nhtsa !== 5) fails.push(`NHTSA: ${v.nhtsa ? v.nhtsa + "-star" : "not rated"}`);
    if (r.colors.length && !r.colors.some((c) => v.colors.includes(c))) fails.push("Color not offered");
    for (const q of NUM_REQS) {
      const want = build.n[q.key];
      if (isAny(q, want)) continue;
      const val = q.get(v, t);
      if (val == null) continue;
      const ok = q.dir === "max" ? val <= want : val >= want;
      if (!ok) fails.push(`${q.short} ${q.fmt(val)}`);
    }
    for (const [k, s] of Object.entries(build.f)) {
      const has = t.features.has(k);
      if (s === "must" && !has) fails.push(`No ${FEAT[k].label.toLowerCase()}`);
      if (s === "nice") (has ? niceMet : niceMissed).push(k);
    }
    return { fails, niceMet, niceMissed };
  }

  const niceTotal = () => Object.values(build.f).filter((s) => s === "nice").length;

  function computeResults() {
    return VEH.map((v) => {
      const evals = v.trims.map((t) => ({ t, ...evaluate(v, t) }));
      const passing = evals.filter((e) => !e.fails.length);
      let value = null, best = null, near = null;
      if (passing.length) {
        value = passing.reduce((a, e) => (e.t.price < a.t.price ? e : a));
        best = passing.reduce((a, e) => (e.niceMet.length > a.niceMet.length || (e.niceMet.length === a.niceMet.length && e.t.price < a.t.price) ? e : a));
      } else {
        near = evals.reduce((a, e) => (e.fails.length < a.fails.length || (e.fails.length === a.fails.length && e.t.price < a.t.price) ? e : a));
      }
      return { v, evals, passing, value, best, near };
    });
  }

  const SORTS = {
    match: (x) => [-(x.best?.niceMet.length ?? 0), x.main.t.price],
    price: (x) => [x.main.t.price],
    total: (x) => [totalCost(x.v, x.main.t)],
    legroom3: (x) => [-x.v.dims.legroom3],
    cargo3: (x) => [-x.v.dims.cargo3],
    cargoMax: (x) => [-x.v.dims.cargoMax],
    tow: (x) => [-x.main.t.tow],
    efficiency: (x) => [costPerMile(x.v, x.main.t)],
    reliability: (x) => [-x.v.reliability, x.main.t.price],
    hp: (x) => [-x.main.t.hp],
  };
  const cmpKeys = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };

  // ---------- filters UI ----------
  const GROUPS = [
    ["basics", "Budget & basics"],
    ["space", "Space & size"],
    ["perf", "Performance, towing & efficiency"],
    ["exterior", "Exterior"],
    ["interior", "Interior"],
    ["tech", "Tech & driver assist"],
    ["safety", "Safety & reliability"],
    ["own", "Cost-to-own assumptions"],
  ];
  const openGroups = new Set(store.get(NS + "open-groups", ["basics", "space", "interior"]));

  function renderFilters() {
    const html = GROUPS.map(([gid, glabel]) => {
      let body = "";
      for (const [key, c] of Object.entries(CHOICES)) if (c.group === gid) body += choiceHTML(key, c);
      for (const q of NUM_REQS) if (q.group === gid && !q.hidden) body += sliderHTML(q);
      const fg = D.featureGroups.find((g) => g.id === gid);
      if (fg) body += `<div class="feat-grid">${fg.features.map(([k, l]) => featHTML(k, l)).join("")}</div>`;
      if (gid === "own") body += ownHTML();
      const cnt = groupCount(gid);
      return `<details class="fgroup" data-group="${gid}" ${openGroups.has(gid) ? "open" : ""}>
        <summary>${glabel}${cnt ? `<span class="gcount">${cnt}</span>` : ""}</summary><div class="fbody">${body}</div></details>`;
    }).join("");
    $("#filters").innerHTML = html;
  }

  function groupCount(gid) {
    let n = 0;
    for (const [key, c] of Object.entries(CHOICES)) if (c.group === gid) {
      const val = build.r[key];
      if (c.multi ? val.length : val !== "any" && val !== 0) n++;
    }
    for (const q of NUM_REQS) if (q.group === gid && !isAny(q, build.n[q.key])) n++;
    const fg = D.featureGroups.find((g) => g.id === gid);
    if (fg) n += fg.features.filter(([k]) => build.f[k]).length;
    return n;
  }

  function choiceHTML(key, c) {
    const val = build.r[key];
    const chips = c.opts.map(([v, l]) => {
      const on = c.multi ? val.includes(v) : String(val) === String(v);
      const sw = c.swatch ? `<i class="swatch" style="background:${D.colors[v]}"></i>` : "";
      return `<button class="chip ${on ? "on" : ""}" data-choice="${key}" data-val="${esc(v)}">${sw}${esc(l)}</button>`;
    }).join("");
    return `<div class="field"><div class="flabel">${c.label}${c.multi ? ' <span class="muted">(any of)</span>' : ""}</div><div class="chips">${chips}</div></div>`;
  }

  function sliderHTML(q) {
    const val = build.n[q.key];
    const pos = isAny(q, val) ? (q.dir === "min" ? q.min : q.max) : val;
    return `<div class="field slider">
      <div class="flabel">${q.label} <output id="out-${q.key}" class="${isAny(q, val) ? "muted" : "set"}">${isAny(q, val) ? "Any" : (q.dir === "max" ? "≤ " : "≥ ") + q.fmt(val)}</output></div>
      <input type="range" data-num="${q.key}" min="${q.min}" max="${q.max}" step="${q.step}" value="${pos}">
    </div>`;
  }

  function featHTML(k, l) {
    const s = build.f[k] || "none";
    return `<button class="feat ${s}" data-feat="${k}"><span>${esc(l)}</span><em>${s === "must" ? "Must" : s === "nice" ? "Nice" : ""}</em></button>`;
  }

  function ownHTML() {
    const f = (k, label, step) => `<label class="own"><span>${label}</span><input type="number" data-own="${k}" value="${own[k]}" step="${step}" min="0"></label>`;
    return `<div class="own-grid">
      ${f("miles", "Miles per year", 1000)}${f("years", "Years of ownership", 1)}
      ${f("gas", "Regular gas $/gal", 0.05)}${f("premium", "Premium upcharge $/gal", 0.05)}
      ${f("elec", "Electricity $/kWh", 0.01)}${f("phevPct", "PHEV % electric miles", 5)}
    </div><p class="muted small">Used for the fuel/energy estimate. Vehicles that need premium fuel include the upcharge.</p>`;
  }

  // filter events (delegated)
  $("#filters").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-choice]");
    const feat = e.target.closest("[data-feat]");
    if (chip) {
      const key = chip.dataset.choice, c = CHOICES[key];
      let v = chip.dataset.val;
      if (typeof c.opts[0][0] === "number") v = Number(v);
      if (c.multi) {
        const arr = build.r[key];
        build.r[key] = arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
      } else build.r[key] = v;
      changed(true);
    } else if (feat) {
      const k = feat.dataset.feat, cur = build.f[k];
      const next = !cur ? "nice" : cur === "nice" ? "must" : null;
      if (next) build.f[k] = next; else delete build.f[k];
      changed(true);
    }
  });
  $("#filters").addEventListener("input", (e) => {
    const el = e.target;
    if (el.dataset.num) {
      const q = NUM_REQS.find((x) => x.key === el.dataset.num);
      const val = Number(el.value);
      if (isAny(q, val)) delete build.n[q.key]; else build.n[q.key] = val;
      const out = $(`#out-${q.key}`);
      out.textContent = isAny(q, val) ? "Any" : (q.dir === "max" ? "≤ " : "≥ ") + q.fmt(val);
      out.className = isAny(q, val) ? "muted" : "set";
      changed(false);
    } else if (el.dataset.own) {
      const v = parseFloat(el.value);
      if (!isNaN(v)) { own[el.dataset.own] = v; store.set(NS + "own", own); renderAll(false); }
    }
  });
  $("#filters").addEventListener("toggle", (e) => {
    const d = e.target.closest("details.fgroup"); if (!d) return;
    d.open ? openGroups.add(d.dataset.group) : openGroups.delete(d.dataset.group);
    store.set(NS + "open-groups", [...openGroups]);
  }, true);

  function changed(rerenderFilters) {
    saveBuild();
    if (location.hash) history.replaceState(null, "", location.pathname);
    if (rerenderFilters) renderFilters();
    else $$("details.fgroup").forEach((d) => {
      const s = $("summary", d), cnt = groupCount(d.dataset.group);
      const g = GROUPS.find((x) => x[0] === d.dataset.group)[1];
      s.innerHTML = g + (cnt ? `<span class="gcount">${cnt}</span>` : "");
    });
    renderAll(false);
  }

  // ---------- results UI ----------
  const dots = (n) => `<span class="dots" title="${n}/5">${"●".repeat(n)}<span class="off">${"●".repeat(5 - n)}</span></span>`;
  const ptList = (v) => [...new Set(v.trims.map((t) => PT[t.powertrain]))].join(" / ");

  function statGrid(v, t) {
    return `<dl class="stats">
      <div><dt>3rd-row legroom</dt><dd>${num(v.dims.legroom3, 1)}"${mk(vEst(v, "legroom3"))}</dd></div>
      <div><dt>Cargo 3rd / 2nd / max</dt><dd>${num(v.dims.cargo3, 1)} / ${num(v.dims.cargo2, 1)} / ${num(v.dims.cargoMax, 1)}${mk(vEst(v, "cargo3") || vEst(v, "cargo2") || vEst(v, "cargoMax"))}</dd></div>
      <div><dt>Towing</dt><dd>${num(t.tow)} lbs${mk(tEst(t, "tow"))}</dd></div>
      <div><dt>Efficiency</dt><dd>${effLabel(t)}${mk(tEst(t, "mpg") || tEst(t, "mpge") || tEst(t, "range"))}</dd></div>
      <div><dt>Power</dt><dd>${num(t.hp)} hp · ${t.drive.join("/")}${mk(tEst(t, "hp") || tEst(t, "drive"))}</dd></div>
      <div><dt>Seats</dt><dd>${t.seats.map((s) => seatParse(s).count + (seatParse(s).type === "captains" ? "C" : "B")).join(" · ")}${mk(tEst(t, "seats"))}</dd></div>
      <div><dt>Safety</dt><dd>${v.iihs || "—"}${v.nhtsa ? ` · ${v.nhtsa}★` : ""}${mk(true, "Safety ratings not yet checked against IIHS / NHTSA")}</dd></div>
      <div><dt>Est. reliability</dt><dd>${dots(v.reliability)}</dd></div>
      <div><dt>${own.years}-yr fuel/energy</dt><dd>${money(fuelTotal(v, t))}</dd></div>
    </dl>`;
  }

  const dataBadge = (v) => v.official
    ? (v.est.has("trims")
      ? `<span class="badge part" title="Some specs confirmed; trims and prices are still estimates">Partly official</span>`
      : `<span class="badge ok" title="Checked against manufacturer sources ${esc(v.checked || "")}">Official data</span>`)
    : `<span class="badge est" title="Not yet checked against the manufacturer's site">Estimates</span>`;

  function cardHTML(x, mode) {
    const { v } = x, e = x.main, t = e.t, nt = niceTotal();
    const fav = notes[v.id]?.fav;
    let body = "";
    if (mode === "match") {
      const b = x.best, pct = nt ? Math.round((b.niceMet.length / nt) * 100) : 100;
      body += `<div class="sub">Cheapest trim with your must-haves · ${x.passing.length} of ${v.trims.length} trims qualify</div>`;
      if (nt) {
        body += `<div class="score"><div class="bar"><i style="width:${(e.niceMet.length / nt) * 100}%"></i></div><span>${e.niceMet.length}/${nt} nice-to-haves</span></div>`;
        if (e.niceMissed.length) body += `<div class="missing">Missing: ${e.niceMissed.map((k) => `<span class="tag">${esc(FEAT[k].label)}</span>`).join("")}</div>`;
        if (b !== e && b.niceMet.length > e.niceMet.length) {
          body += `<div class="upsell">⬆ <b>${esc(b.t.name)}</b> (${money(b.t.price)}, +${money(b.t.price - t.price)}) gets ${b.niceMet.length}/${nt} nice-to-haves${pct === 100 ? " — everything you want" : ""}.</div>`;
        }
      }
    } else {
      body += `<div class="fails">Misses: ${e.fails.map((f) => `<span class="tag bad">${esc(f)}</span>`).join("")}</div>`;
    }
    const img = v.images.exterior[0];
    return `<article class="card ${mode}">
      ${img ? `<div class="hero" data-detail="${v.id}"><img src="${esc(img)}" alt="${esc(v.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.remove()"></div>` : ""}
      <div class="card-head">
        <div>
          <div class="eyebrow">${v.year} · ${SEG[v.segment]} · ${ptList(v)}</div>
          <h3><a href="#" data-detail="${v.id}">${esc(v.name)}</a></h3>
        </div>
        <button class="fav ${fav ? "on" : ""}" data-fav="${v.id}" title="Favorite">${fav ? "♥" : "♡"}</button>
      </div>
      <div class="trim-line"><span class="trim">${esc(t.name)}</span><span class="price">${money(t.price)}${priceMk(t)}</span></div>
      <div class="engine muted small">${esc(t.engine)} · ${PT[t.powertrain]} ${dataBadge(v)}</div>
      ${body}
      ${statGrid(v, t)}
      ${v.note ? `<p class="note">${esc(v.note)}</p>` : ""}
      <div class="card-actions">
        <button class="btn small" data-detail="${v.id}">Trims &amp; details</button>
        <button class="btn small ghost" data-add="${v.id}" data-trim="${t.idx}">${inCompare(v.id, t.idx) ? "✓ In compare" : "+ Compare"}</button>
      </div>
    </article>`;
  }

  function renderBuild() {
    const res = computeResults();
    const matches = res.filter((x) => x.value).map((x) => ({ ...x, main: x.value }));
    const near = res.filter((x) => !x.value && x.near.fails.length <= 2).map((x) => ({ ...x, main: x.near }));
    const far = res.length - matches.length - near.length;
    const sorter = SORTS[build.sort] || SORTS.match;
    matches.sort((a, b) => cmpKeys(sorter(a), sorter(b)));
    near.sort((a, b) => a.near.fails.length - b.near.fails.length || cmpKeys(sorter(a), sorter(b)));

    $("#sortSel").value = build.sort;
    $("#summary").innerHTML = `<b>${matches.length}</b> of ${res.length} vehicles match` + (near.length ? ` · <b>${near.length}</b> close` : "");
    $("#matches").innerHTML = matches.length ? matches.map((x) => cardHTML(x, "match")).join("")
      : `<div class="empty">Nothing meets every must-have. Check the close calls below, or loosen a requirement.</div>`;
    $("#nearWrap").innerHTML = near.length ? `<details class="near" ${matches.length < 4 ? "open" : ""}>
        <summary>Close calls: missing 1–2 must-haves (${near.length})</summary>
        <div class="cards">${near.map((x) => cardHTML(x, "near")).join("")}</div></details>` : "";
    if (far) $("#nearWrap").innerHTML += `<p class="muted small center">${far} other vehicle${far > 1 ? "s miss" : " misses"} 3 or more must-haves.</p>`;
    renderActiveChips();
  }

  function renderActiveChips() {
    const chips = [];
    for (const [key, c] of Object.entries(CHOICES)) {
      const val = build.r[key];
      if (c.multi && val.length) chips.push([`r:${key}`, `${c.label}: ${val.map((v) => c.opts.find((o) => o[0] === v)?.[1]).join(", ")}`]);
      else if (!c.multi && val !== "any" && val !== 0) chips.push([`r:${key}`, `${c.label}: ${c.opts.find((o) => String(o[0]) === String(val))?.[1]}`]);
    }
    for (const q of NUM_REQS) if (!isAny(q, build.n[q.key])) chips.push([`n:${q.key}`, `${q.short} ${q.dir === "max" ? "≤" : "≥"} ${q.fmt(build.n[q.key])}`]);
    for (const [k, s] of Object.entries(build.f)) chips.push([`f:${k}`, FEAT[k].label, s]);
    $("#activeChips").innerHTML = chips.length
      ? chips.map(([id, l, s]) => `<button class="achip ${s || "must"}" data-clear="${id}">${esc(l)} ✕</button>`).join("")
      : `<span class="muted small">No requirements yet. Pick what matters in Your build and the list narrows as you go.</span>`;
  }

  $("#activeChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-clear]"); if (!b) return;
    const [kind, key] = b.dataset.clear.split(":");
    if (kind === "r") build.r[key] = DEFAULT_BUILD().r[key];
    if (kind === "n") delete build.n[key];
    if (kind === "f") delete build.f[key];
    changed(true);
  });
  $("#sortSel").addEventListener("change", (e) => { build.sort = e.target.value; saveBuild(); renderBuild(); });
  $("#resetBtn").addEventListener("click", () => { if (confirm("Clear all requirements?")) { build = DEFAULT_BUILD(); changed(true); } });
  $("#shareBtn").addEventListener("click", async () => {
    const url = location.origin + location.pathname + "#b=" + btoa(unescape(encodeURIComponent(JSON.stringify(build))));
    try { await navigator.clipboard.writeText(url); toast("Link copied"); } catch { prompt("Copy this link:", url); }
  });
  $("#toggleFilters").addEventListener("click", () => {
    $("#filterPanel").classList.toggle("open");
    $("#toggleFilters").textContent = $("#filterPanel").classList.contains("open") ? "Show results" : "Edit build";
  });

  // ---------- compare ----------
  const inCompare = (id, idx) => compare.some((c) => c.id === id && c.trim === idx);
  function addCompare(id, idx) {
    if (inCompare(id, idx)) { compare = compare.filter((c) => !(c.id === id && c.trim === idx)); toast("Removed from compare"); }
    else {
      if (compare.length >= 4) { toast("Compare holds 4 vehicles. Remove one first."); return; }
      compare.push({ id, trim: idx }); toast(`Added ${byId[id].name} ${byId[id].trims[idx].name}`);
    }
    saveCompare(); renderAll(false);
  }

  function renderCompare() {
    const cols = compare.map((c) => ({ v: byId[c.id], t: byId[c.id].trims[c.trim] ?? byId[c.id].trims[0] }));
    if (!cols.length) { $("#compareBody").innerHTML = `<div class="empty">Add up to 4 vehicles with <b>+ Compare</b> from the Build or All vehicles tabs.</div>`; return; }
    const diffOnly = $("#diffOnly").checked;
    const E = (k) => (v, t) => tEst(t, k), VE = (k) => (v) => vEst(v, k);
    const rows = [
      ["Pricing"],
      ["MSRP (incl. destination)", (v, t) => t.price, money, "min", null, (v, t) => tEst(t, "price") || tEst(t, "destination")],
      [`Est. ${own.years}-yr fuel / energy`, fuelTotal, money, "min"],
      ["MSRP + fuel", totalCost, money, "min"],
      ["My best quote", (v) => notes[v.id]?.quote ? Number(notes[v.id].quote) : null, money, "min"],
      ["Powertrain"],
      ["Type", (v, t) => PT[t.powertrain]],
      ["Engine", (v, t) => t.engine, undefined, null, null, E("engine")],
      ["Horsepower", (v, t) => t.hp, num, "max", null, E("hp")],
      ["MPG (combined)", (v, t) => (t.powertrain === "ev" ? null : t.mpg), num, "max", null, E("mpg")],
      ["MPGe", (v, t) => t.mpge ?? null, num, "max", null, E("mpge")],
      ["Electric range (mi)", (v, t) => t.range ?? null, num, "max", null, E("range")],
      ["Towing (lbs)", (v, t) => t.tow, num, "max", null, E("tow")],
      ["Drivetrain", (v, t) => t.drive.join(" / "), undefined, null, null, E("drive")],
      ["Premium fuel", (v, t) => (t.powertrain === "ev" ? "—" : v.premiumFuel ? "Required/recommended" : "No"), undefined, null, null, () => true],
      ["Space"],
      ["Seating", (v, t) => t.seats.map(seatLabel).join("<br>"), undefined, null, null, E("seats")],
      ["3rd-row legroom (in)", (v) => v.dims.legroom3, (x) => num(x, 1), "max", null, VE("legroom3")],
      ["Cargo behind 3rd (cu ft)", (v) => v.dims.cargo3, (x) => num(x, 1), "max", null, VE("cargo3")],
      ["Cargo behind 2nd (cu ft)", (v) => v.dims.cargo2, (x) => num(x, 1), "max", null, VE("cargo2")],
      ["Max cargo (cu ft)", (v) => v.dims.cargoMax, (x) => num(x, 1), "max", null, VE("cargoMax")],
      ["Length (in)", (v) => v.dims.length, (x) => num(x, 1), null, null, VE("length")],
      ["Ground clearance (in)", (v, t) => t.clearance ?? v.dims.clearance, (x) => num(x, 1), "max", null, (v, t) => (t.clearance == null ? vEst(v, "clearance") : tEst(t, "clearance"))],
      ["Wheels (in)", (v, t) => t.wheels, num, null, null, E("wheels")],
      ["Safety & ownership"],
      ["IIHS award", (v) => v.iihs || "None / not rated", undefined, null, null, () => true],
      ["NHTSA overall", (v) => (v.nhtsa ? `${v.nhtsa} stars` : "Not rated"), undefined, null, null, () => true],
      ["Est. reliability", (v) => v.reliability, (x) => dots(x), "max"],
      ["Warranty (basic / powertrain, yrs)", (v) => `${v.warranty[0]} / ${v.warranty[1]}`, undefined, null, null, VE("warranty")],
      ["Colors offered", (v) => v.colors.map((c) => `<i class="swatch" title="${c}" style="background:${D.colors[c]}"></i>`).join(""), undefined, null, null, VE("colors")],
      ["Data source", (v) => (v.official ? `Manufacturer (${v.checked})` : "Estimates only")],
      ["My rating", (v) => notes[v.id]?.rating || null, (x) => "★".repeat(x), "max"],
    ];
    D.featureGroups.forEach((g) => {
      rows.push([g.label]);
      g.features.forEach(([k, l]) => rows.push([l, (v, t) => t.features.has(k), (x) => (x ? '<span class="yes">✓</span>' : '<span class="no">—</span>'), null, k, (v, t) => t.features.has(k) && (tEst(t, "x") || t.featEst.has(k))]));
    });

    let html = `<div class="table-wrap"><table class="data compare"><thead><tr><th></th>${cols.map((c, i) => `
      <th><div class="ch-name"><a href="#" data-detail="${c.v.id}">${esc(c.v.name)}</a><button class="x" data-remove="${i}" title="Remove">✕</button></div>
      <select data-trimsel="${i}">${c.v.trims.map((t) => `<option value="${t.idx}" ${t.idx === c.t.idx ? "selected" : ""}>${esc(t.name)}</option>`).join("")}</select></th>`).join("")}</tr></thead><tbody>`;
    for (const [label, get, fmt = (x) => x ?? "—", best, fk, estFn] of rows) {
      if (!get) { html += `<tr class="sect"><th colspan="${cols.length + 1}">${label}</th></tr>`; continue; }
      const vals = cols.map((c) => get(c.v, c.t));
      const distinct = new Set(vals.map(String));
      if (diffOnly && distinct.size < 2) continue;
      let bestVal = null;
      if (best && cols.length > 1 && distinct.size > 1) {
        const nums = vals.filter((x) => typeof x === "number" && isFinite(x));
        if (nums.length) bestVal = best === "min" ? Math.min(...nums) : Math.max(...nums);
      }
      const pref = fk && build.f[fk] ? `<span class="pill ${build.f[fk]}">${build.f[fk] === "must" ? "Must" : "Nice"}</span>` : "";
      html += `<tr><th>${label} ${pref}</th>${vals.map((x, i) => `<td class="${bestVal != null && x === bestVal ? "best" : ""}">${x == null || x === "" ? "—" : fmt(x) + (estFn ? mk(estFn(cols[i].v, cols[i].t)) : "")}</td>`).join("")}</tr>`;
    }
    $("#compareBody").innerHTML = html + "</tbody></table></div>";
  }

  $("#compareBody").addEventListener("click", (e) => {
    const b = e.target.closest("[data-remove]");
    if (b) { compare.splice(Number(b.dataset.remove), 1); saveCompare(); renderAll(false); }
  });
  $("#compareBody").addEventListener("change", (e) => {
    const s = e.target.closest("[data-trimsel]");
    if (s) { compare[Number(s.dataset.trimsel)].trim = Number(s.value); saveCompare(); renderAll(false); }
  });
  $("#diffOnly").addEventListener("change", renderCompare);
  $("#clearCompare").addEventListener("click", () => { compare = []; saveCompare(); renderAll(false); });

  // ---------- browse ----------
  const BROWSE_COLS = [
    ["name", "Vehicle", (v) => v.name, (v) => `<a href="#" data-detail="${v.id}">${esc(v.name)}</a>`],
    ["trim", "Trim", (v, t) => t.name],
    ["msrp", "MSRP", (v, t) => t.price, (v, t) => money(t.price) + priceMk(t)],
    ["segment", "Segment", (v) => SEG[v.segment]],
    ["pt", "Powertrain", (v, t) => PT[t.powertrain]],
    ["hp", "HP", (v, t) => t.hp],
    ["eff", "MPG / range", (v, t) => (t.powertrain === "ev" ? 100 + t.range / 10 : t.mpg), (v, t) => effLabel(t)],
    ["tow", "Tow", (v, t) => t.tow, (v, t) => num(t.tow)],
    ["seats", "Seats", (v, t) => Math.max(...t.seats.map((s) => seatParse(s).count)), (v, t) => t.seats.map((s) => seatParse(s).count + (s.endsWith("c") ? "C" : "B")).join(" ")],
    ["legroom3", "3rd row", (v) => v.dims.legroom3],
    ["cargo3", "Cargo 3rd", (v) => v.dims.cargo3],
    ["cargoMax", "Cargo max", (v) => v.dims.cargoMax],
    ["length", "Length", (v) => v.dims.length],
    ["iihs", "IIHS", (v) => IIHS_RANK[v.iihs] || 0, (v) => v.iihs || "—"],
    ["rel", "Rel.", (v) => v.reliability, (v) => dots(v.reliability)],
    ["feat", "Features", (v, t) => t.features.size],
    ["", "", () => 0, (v, t) => `<button class="btn tiny ghost" data-add="${v.id}" data-trim="${t.idx}">${inCompare(v.id, t.idx) ? "✓" : "+"}</button>`],
  ];
  function renderBrowse() {
    const q = $("#browseSearch").value.trim().toLowerCase();
    const matchOnly = $("#browseMatchOnly").checked;
    let rows = [];
    VEH.forEach((v) => v.trims.forEach((t) => {
      if (q && !`${v.year} ${v.name} ${t.name} ${SEG[v.segment]} ${PT[t.powertrain]}`.toLowerCase().includes(q)) return;
      const ok = !evaluate(v, t).fails.length;
      if (matchOnly && !ok) return;
      rows.push({ v, t, ok });
    }));
    const col = BROWSE_COLS.find((c) => c[0] === browseSort.key);
    rows.sort((a, b) => {
      const x = col[2](a.v, a.t), y = col[2](b.v, b.t);
      return (typeof x === "string" ? x.localeCompare(y) : x - y) * browseSort.dir;
    });
    $("#browseTable").innerHTML = `<thead><tr>${BROWSE_COLS.map(([k, l]) => `<th ${k ? `data-sort="${k}"` : ""} class="${k === browseSort.key ? "sorted " + (browseSort.dir > 0 ? "asc" : "desc") : ""}">${l}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(({ v, t, ok }) => `<tr class="${ok ? "ok" : ""}">${BROWSE_COLS.map((c) => `<td>${c[3] ? c[3](v, t) : esc(c[2](v, t))}</td>`).join("")}</tr>`).join("")}</tbody>`;
  }
  $("#browseTable").addEventListener("click", (e) => {
    const th = e.target.closest("[data-sort]"); if (!th) return;
    const k = th.dataset.sort;
    browseSort = browseSort.key === k ? { key: k, dir: -browseSort.dir } : { key: k, dir: 1 };
    renderBrowse();
  });
  $("#browseSearch").addEventListener("input", renderBrowse);
  $("#browseMatchOnly").addEventListener("change", renderBrowse);

  function galleryHTML(v) {
    const imgs = [...v.images.exterior.map((u) => [u, "Exterior"]), ...v.images.interior.map((u) => [u, "Interior"])];
    if (!imgs.length) return "";
    return `<div class="gallery">${imgs.map(([u, l]) => `<a href="${esc(u)}" target="_blank" rel="noopener" title="${l}"><img src="${esc(u)}" alt="${esc(v.name)} ${l.toLowerCase()}" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.remove()"><span>${l}</span></a>`).join("")}</div>
      <p class="muted small credit">Photos: ${esc(v.make)}, shown from the manufacturer's website.</p>`;
  }

  // ---------- detail dialog ----------
  function openDetail(id) {
    const v = byId[id], n = notes[id] || {};
    const evals = v.trims.map((t) => ({ t, ...evaluate(v, t) }));
    const q = encodeURIComponent(`${v.year} ${v.name}`);
    const featRows = D.featureGroups.map((g) => `<tr class="sect"><th colspan="${v.trims.length + 1}">${g.label}</th></tr>` +
      g.features.map(([k, l]) => {
        const s = build.f[k];
        return `<tr class="${s ? "pref-" + s : ""}"><th>${esc(l)}${s ? ` <span class="pill ${s}">${s === "must" ? "Must" : "Nice"}</span>` : ""}</th>${v.trims.map((t) => `<td>${t.features.has(k) ? '<span class="yes">✓</span>' + mk(tEst(t, "x") || t.featEst.has(k), "Unconfirmed: carried over from estimates") : '<span class="no">—</span>'}</td>`).join("")}</tr>`;
      }).join("")).join("");

    $("#detailBody").innerHTML = `
      <div class="dhead">
        <div><div class="eyebrow">${v.year} · ${SEG[v.segment]} · ${ptList(v)}</div><h2>${esc(v.name)}</h2></div>
        <button class="x big" data-close>✕</button>
      </div>
      ${v.note ? `<p class="note">${esc(v.note)}</p>` : ""}
      ${galleryHTML(v)}
      <div class="datasrc ${v.official ? "ok" : "est"}">
        ${v.official
          ? `<b>Official data</b> checked ${esc(v.checked)}. Values marked <sup class="est">≈</sup> are still estimates.${v.offNotes ? `<br><span class="small">${esc(v.offNotes)}</span>` : ""}
             <details><summary>Sources (${v.sources.length})</summary><ul>${v.sources.map((u) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\//, ""))}</a></li>`).join("")}</ul></details>`
          : `<b>Estimates only.</b> This vehicle hasn't been checked against the manufacturer's site yet.`}
      </div>
      <div class="links">
        <a href="${esc(v.url)}" target="_blank" rel="noopener">Manufacturer site ↗</a>
        <a href="https://www.google.com/search?q=${q}+review" target="_blank" rel="noopener">Reviews ↗</a>
        <a href="https://www.google.com/search?q=${q}+interior&tbm=isch" target="_blank" rel="noopener">More interior photos ↗</a>
        <a href="https://www.google.com/search?q=${q}+exterior&tbm=isch" target="_blank" rel="noopener">More exterior photos ↗</a>
        <a href="https://www.iihs.org/ratings" target="_blank" rel="noopener">IIHS ↗</a>
        <a href="https://www.nhtsa.gov/ratings" target="_blank" rel="noopener">NHTSA ↗</a>
      </div>
      <dl class="stats wide">
        <div><dt>3rd-row legroom</dt><dd>${num(v.dims.legroom3, 1)}"${mk(vEst(v, "legroom3"))}</dd></div>
        <div><dt>Cargo behind 3rd / 2nd / 1st</dt><dd>${v.dims.cargo3}${mk(vEst(v, "cargo3"))} / ${v.dims.cargo2}${mk(vEst(v, "cargo2"))} / ${v.dims.cargoMax}${mk(vEst(v, "cargoMax"))} cu ft</dd></div>
        <div><dt>Length</dt><dd>${num(v.dims.length, 1)}"${mk(vEst(v, "length"))}</dd></div>
        <div><dt>Ground clearance</dt><dd>${num(v.dims.clearance, 1)}"${mk(vEst(v, "clearance"))}</dd></div>
        <div><dt>Safety</dt><dd>IIHS ${v.iihs || "—"} · NHTSA ${v.nhtsa ? v.nhtsa + "★" : "—"}${mk(true, "Safety ratings not yet checked against IIHS / NHTSA")}</dd></div>
        <div><dt>Est. reliability</dt><dd>${dots(v.reliability)}</dd></div>
        <div><dt>Warranty</dt><dd>${v.warranty[0]} yr basic / ${v.warranty[1]} yr powertrain${mk(vEst(v, "warranty"))}</dd></div>
        <div><dt>Colors</dt><dd>${v.colors.map((c) => `<i class="swatch" title="${c}" style="background:${D.colors[c]}"></i>`).join("")}${mk(vEst(v, "colors"))}</dd></div>
      </dl>
      ${v.paints ? `<p class="small muted"><b>Paint colors:</b> ${v.paints.map(esc).join(" · ")}</p>` : ""}

      <h3>Trims</h3>
      <div class="table-wrap"><table class="data trims">
        <thead><tr><th></th>${evals.map((e) => `<th class="${e.fails.length ? "" : "ok"}">${esc(e.t.name)}${e.fails.length ? "" : '<div class="okbadge">Meets must-haves</div>'}</th>`).join("")}</tr></thead>
        <tbody>
          <tr><th>MSRP <span class="muted small">incl. dest.</span></th>${evals.map((e) => `<td><b>${money(e.t.price)}</b>${priceMk(e.t)}</td>`).join("")}</tr>
          <tr><th>Powertrain</th>${evals.map((e) => `<td>${esc(e.t.engine)}<br><span class="muted small">${PT[e.t.powertrain]}</span></td>`).join("")}</tr>
          <tr><th>Horsepower</th>${evals.map((e) => `<td>${e.t.hp}${mk(tEst(e.t, "hp"))}</td>`).join("")}</tr>
          <tr><th>Efficiency</th>${evals.map((e) => `<td>${effLabel(e.t)}${mk(tEst(e.t, "mpg") || tEst(e.t, "mpge") || tEst(e.t, "range"))}</td>`).join("")}</tr>
          <tr><th>Towing</th>${evals.map((e) => `<td>${num(e.t.tow)} lbs${mk(tEst(e.t, "tow"))}</td>`).join("")}</tr>
          <tr><th>Drivetrain</th>${evals.map((e) => `<td>${e.t.drive.join(" / ")}${mk(tEst(e.t, "drive"))}</td>`).join("")}</tr>
          <tr><th>Seating</th>${evals.map((e) => `<td>${e.t.seats.map(seatLabel).join("<br>")}${mk(tEst(e.t, "seats"))}</td>`).join("")}</tr>
          <tr><th>Wheels</th>${evals.map((e) => `<td>${e.t.wheels}"${mk(tEst(e.t, "wheels"))}</td>`).join("")}</tr>
          <tr><th>${own.years}-yr fuel / energy</th>${evals.map((e) => `<td>${money(fuelTotal(v, e.t))}</td>`).join("")}</tr>
          <tr><th>Misses</th>${evals.map((e) => `<td class="small">${e.fails.length ? e.fails.map((f) => `<span class="tag bad">${esc(f)}</span>`).join("") : '<span class="yes">None</span>'}</td>`).join("")}</tr>
          <tr><th></th>${evals.map((e) => `<td><button class="btn tiny ghost" data-add="${v.id}" data-trim="${e.t.idx}">${inCompare(v.id, e.t.idx) ? "✓ In compare" : "+ Compare"}</button></td>`).join("")}</tr>
          ${featRows}
        </tbody>
      </table></div>

      <h3>My notes</h3>
      <form class="notes" data-notes="${v.id}">
        <div class="note-row">
          <label class="check"><input type="checkbox" name="fav" ${n.fav ? "checked" : ""}> Favorite</label>
          <label class="check"><input type="checkbox" name="driven" ${n.driven ? "checked" : ""}> Test driven</label>
          <span class="stars" role="radiogroup" aria-label="My rating">${[1, 2, 3, 4, 5].map((i) => `<button type="button" data-star="${i}" class="${(n.rating || 0) >= i ? "on" : ""}">★</button>`).join("")}</span>
        </div>
        <div class="note-grid">
          <label>Best quote ($)<input type="number" name="quote" value="${esc(n.quote || "")}" placeholder="e.g. 48500"></label>
          <label>Trim quoted<input name="quoteTrim" value="${esc(n.quoteTrim || "")}"></label>
          <label>Dealer / salesperson<input name="dealer" value="${esc(n.dealer || "")}"></label>
          <label>Color / interior I want<input name="color" value="${esc(n.color || "")}"></label>
        </div>
        <div class="note-grid">
          <label>Pros<textarea name="pros" rows="3">${esc(n.pros || "")}</textarea></label>
          <label>Cons<textarea name="cons" rows="3">${esc(n.cons || "")}</textarea></label>
        </div>
        <label>Other notes (car-seat fit, 3rd-row access, road noise…)<textarea name="notes" rows="3">${esc(n.notes || "")}</textarea></label>
        <p class="muted small">Saved automatically in this browser.</p>
      </form>`;
    const dlg = $("#detail");
    if (!dlg.open) dlg.showModal();
    $("#detailBody").scrollTop = 0;
  }

  function saveNoteForm(form) {
    const id = form.dataset.notes, fd = new FormData(form);
    const n = notes[id] || {};
    for (const k of ["quote", "quoteTrim", "dealer", "color", "pros", "cons", "notes"]) n[k] = fd.get(k) || "";
    n.fav = fd.get("fav") === "on"; n.driven = fd.get("driven") === "on";
    n.updated = new Date().toISOString();
    notes[id] = n; saveNotes();
  }
  $("#detail").addEventListener("input", (e) => { const f = e.target.closest("form[data-notes]"); if (f) { saveNoteForm(f); renderAll(false); } });
  $("#detail").addEventListener("click", (e) => {
    if (e.target === $("#detail") || e.target.closest("[data-close]")) { $("#detail").close(); return; }
    const star = e.target.closest("[data-star]");
    if (star) {
      const f = star.closest("form"), id = f.dataset.notes, i = Number(star.dataset.star);
      notes[id] = { ...(notes[id] || {}), rating: notes[id]?.rating === i ? 0 : i };
      saveNotes();
      $$("[data-star]", f).forEach((b) => b.classList.toggle("on", Number(b.dataset.star) <= notes[id].rating));
      renderAll(false);
    }
  });

  // ---------- my list ----------
  function renderMyList() {
    const ids = Object.keys(notes).filter((id) => byId[id] && (notes[id].fav || notes[id].rating || notes[id].quote || notes[id].pros || notes[id].cons || notes[id].notes || notes[id].driven));
    ids.sort((a, b) => (notes[b].fav ? 1 : 0) - (notes[a].fav ? 1 : 0) || (notes[b].rating || 0) - (notes[a].rating || 0));
    $("#myList").innerHTML = ids.length ? ids.map((id) => {
      const v = byId[id], n = notes[id];
      const quoted = n.quote ? `<div class="trim-line"><span class="trim">Best quote${n.quoteTrim ? " · " + esc(n.quoteTrim) : ""}</span><span class="price">${money(Number(n.quote))}</span></div>` : "";
      return `<article class="card">
        <div class="card-head"><div><div class="eyebrow">${v.year} · ${SEG[v.segment]}</div><h3><a href="#" data-detail="${id}">${esc(v.name)}</a></h3></div>
          <button class="fav ${n.fav ? "on" : ""}" data-fav="${id}">${n.fav ? "♥" : "♡"}</button></div>
        <div class="muted small">${n.rating ? `<span class="stars-static">${"★".repeat(n.rating)}${"☆".repeat(5 - n.rating)}</span> · ` : ""}${n.driven ? "Test driven" : "Not driven yet"}${n.dealer ? " · " + esc(n.dealer) : ""}</div>
        ${quoted}
        ${n.pros ? `<p><b>Pros:</b> ${esc(n.pros)}</p>` : ""}${n.cons ? `<p><b>Cons:</b> ${esc(n.cons)}</p>` : ""}${n.notes ? `<p class="muted">${esc(n.notes)}</p>` : ""}
        <div class="card-actions"><button class="btn small" data-detail="${id}">Open</button></div>
      </article>`;
    }).join("") : `<div class="empty">Tap ♡ on any vehicle, or open one and add notes after a test drive.</div>`;
  }
  $("#exportNotes").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify({ notes, compare, build, own }, null, 2)], { type: "application/json" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: "showroom-notes.json" });
    a.click(); URL.revokeObjectURL(a.href);
  });
  $("#importNotes").addEventListener("change", async (e) => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (data.notes) { notes = { ...notes, ...data.notes }; saveNotes(); }
      if (Array.isArray(data.compare)) { compare = data.compare.filter((c) => byId[c.id]).slice(0, 4); saveCompare(); }
      if (data.build && confirm("Also load the build (requirements) from this file?")) { build = { ...DEFAULT_BUILD(), ...data.build }; saveBuild(); renderFilters(); }
      if (data.own) { own = { ...DEFAULT_OWN, ...data.own }; store.set(NS + "own", own); }
      toast("Imported"); renderAll(true);
    } catch { toast("Couldn't read that file"); }
    e.target.value = "";
  });

  // ---------- global delegated clicks ----------
  document.addEventListener("click", (e) => {
    const d = e.target.closest("[data-detail]");
    if (d) { e.preventDefault(); openDetail(d.dataset.detail); return; }
    const a = e.target.closest("[data-add]");
    if (a) { addCompare(a.dataset.add, Number(a.dataset.trim)); if ($("#detail").open) openDetail(a.dataset.add); return; }
    const f = e.target.closest("[data-fav]");
    if (f) { const id = f.dataset.fav; notes[id] = { ...(notes[id] || {}), fav: !notes[id]?.fav }; saveNotes(); renderAll(false); }
  });

  // ---------- tabs ----------
  function showView(name) {
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.view === name));
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === "view-" + name));
    store.set(NS + "view", name);
    renderAll(false);
    window.scrollTo(0, 0);
  }
  $$(".tab").forEach((t) => t.addEventListener("click", () => showView(t.dataset.view)));

  function updateCounts() {
    $("#compareCount").textContent = compare.length;
    $("#listCount").textContent = Object.values(notes).filter((n) => n.fav).length;
  }

  function renderAll(filters) {
    if (filters) renderFilters();
    updateCounts();
    const view = $(".view.active").id;
    if (view === "view-build") renderBuild();
    if (view === "view-compare") renderCompare();
    if (view === "view-browse") renderBrowse();
    if (view === "view-mylist") renderMyList();
  }

  $("#updated").textContent = D.updated;
  document.title = `Showroom · ${D.label}`;
  $("#catLabel").innerHTML = CATS.length > 1
    ? `<select id="catSel">${CATS.map((c) => `<option value="${c.id}" ${c.id === D.id ? "selected" : ""}>${esc(c.label)}</option>`).join("")}</select>`
    : esc(D.label);
  $("#catSel")?.addEventListener("change", (e) => { localStorage.setItem("showroom:cat", e.target.value); location.href = location.pathname; });
  const offCount = VEH.filter((v) => v.official).length;
  $("#dataStatus").textContent = `${offCount} of ${VEH.length} vehicles checked against manufacturer sources`;
  renderFilters();
  showView(location.hash.includes("b=") ? "build" : store.get(NS + "view", "build"));
})();
