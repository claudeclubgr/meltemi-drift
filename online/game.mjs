// Made by build.mjs from the source of the game. Do not change it here.
/* The same arithmetic on every machine. The language promises equal results only for + - * / and Math.sqrt; sin, cos, atan2, exp, pow and hypot
   may differ in the last digit from browser to browser, and a race grows that into another lap. These use the promised ones only (after fdlibm).
   Everything that drives a car or builds a road uses them, so the same hands give the same lap on every device and on the server. */
const EXACT = (() => {
  const S = [-1.66666666666666324348e-01, 8.33333333332248946124e-03, -1.98412698298579493134e-04, 2.75573137070700676789e-06, -2.50507602534068634195e-08, 1.58969099521155010221e-10];
  const C = [4.16666666666666019037e-02, -1.38888888888741095749e-03, 2.48015872894767294178e-05, -2.75573143513906633035e-07, 2.08757232129817482790e-09, -1.13596475577881948265e-11];
  const P1 = 1.57079632673412561417e+00, P2 = 6.07710050630396597660e-11, P3 = 2.02226624879595063154e-21, INV = 6.36619772367581382433e-01;
  const ks = (x) => { const z = x * x; return x + x * z * (S[0] + z * (S[1] + z * (S[2] + z * (S[3] + z * (S[4] + z * S[5]))))); };
  const kc = (x) => { const z = x * x, r = z * z * (C[0] + z * (C[1] + z * (C[2] + z * (C[3] + z * (C[4] + z * C[5]))))), h = 0.5 * z, w = 1 - h; return w + ((1 - w) - h + r); };
  const turn = (x, q) => { const n = Math.floor(x * INV + 0.5), r = x - n * P1 - n * P2 - n * P3; switch (((n + q) % 4 + 4) % 4) { case 0: return ks(r); case 1: return kc(r); case 2: return -ks(r); default: return -kc(r); } };
  const sin = (x) => turn(x, 0), cos = (x) => turn(x, 1);
  const T = [3.33333333333329318027e-01, -1.99999999998764832476e-01, 1.42857142725034663711e-01, -1.11111104054623557880e-01, 9.09088713343650656196e-02, -7.69187620504482999495e-02, 6.66107313738753120669e-02, -5.83357013379057348645e-02, 4.97687799461593236017e-02, -3.65315727442169155270e-02, 1.62858201153657823623e-02];
  const H = [4.63647609000806093515e-01, 7.85398163397448278999e-01, 9.82793723247329054082e-01, 1.57079632679489655800e+00];
  const atan = (v) => {
    const neg = v < 0; let x = neg ? -v : v, b = -1;
    if (x >= 0.4375) { if (x < 0.6875) { b = 0; x = (2 * x - 1) / (2 + x); } else if (x < 1.1875) { b = 1; x = (x - 1) / (x + 1); } else if (x < 2.4375) { b = 2; x = (x - 1.5) / (1 + 1.5 * x); } else { b = 3; x = -1 / x; } }
    const z = x * x, p = x * z * (T[0] + z * (T[1] + z * (T[2] + z * (T[3] + z * (T[4] + z * (T[5] + z * (T[6] + z * (T[7] + z * (T[8] + z * (T[9] + z * T[10])))))))))), r = b < 0 ? x - p : H[b] - (p - x); return neg ? -r : r;
  };
  const PI = Math.PI;
  const atan2 = (y, x) => { if (x === 0) return y > 0 ? PI / 2 : y < 0 ? -PI / 2 : 0; const a = atan(y / x); return x > 0 ? a : y < 0 ? a - PI : a + PI; };
  const LN2H = 6.93147180369123816490e-01, LN2L = 1.90821492927058770002e-10, LN2 = 0.6931471805599453, E = [1.66666666666666019037e-01, -2.77777777770155933842e-03, 6.61375632143793436117e-05, -1.65339022054652515390e-06, 4.13813679705723846039e-08];
  const two = (k) => { let r = 1, b = k < 0 ? 0.5 : 2; for (let n = k < 0 ? -k : k; n; n = Math.floor(n / 2)) { if (n % 2) r *= b; b *= b; } return r; };
  const exp = (x) => { if (x < -745) return 0; if (x > 709) return Infinity; const k = Math.floor(x / LN2 + 0.5), hi = x - k * LN2H, lo = k * LN2L, r = hi - lo, t = r * r, c = r - t * (E[0] + t * (E[1] + t * (E[2] + t * (E[3] + t * E[4])))); return (1 - ((lo - (r * c) / (2 - c)) - hi)) * two(k); };
  const L = [6.666666666666735130e-01, 3.999999999940941908e-01, 2.857142874366239149e-01, 2.222219843214978396e-01, 1.818357216161805012e-01, 1.531383769920937332e-01, 1.479819860511658591e-01];
  const log = (x) => { let k = 0; while (x > 1.4142135623730951) { x /= 2; k++; } while (x < 0.7071067811865476) { x *= 2; k--; } const f = x - 1, s = f / (2 + f), z = s * s, h = 0.5 * f * f, R = z * (L[0] + z * (L[1] + z * (L[2] + z * (L[3] + z * (L[4] + z * (L[5] + z * L[6])))))); return k * LN2H - ((h - (s * (h + R) + k * LN2L)) - f); };
  const pow = (a, b) => (a <= 0 ? (b === 0 ? 1 : 0) : exp(b * log(a)));
  const hypot = (a, b) => Math.sqrt(a * a + b * b);
  return { sin, cos, atan2, exp, pow, hypot, log };
})();

/* ---------- groups: Chapter 2, Athens. ----------
   Every group of the new chapter is two files of its own in src/ch2/: <id>.js holds what page and race server share (roads, events, boss, car, rules of the road; no page objects),
   <id>-look.js holds what only the page needs (light, scenery, shapes, sounds). Both register themselves here, so nobody has to touch the old files to add a group.
   The old eight regions are the Island, regions 0 to 7. The groups follow in the order in which build.mjs names them. */
const GROUPS = [], HOME_N = 8;   // HOME_N: how many regions the Island has
/* g: { id, region, boss, pace, cup, tracks: [3], cars: [1], patch: { theme: [kind, how many] }, slips: { kind: [grip, drag] }, dark: [themes], play: { trackId: (R, T) => scene } }. See src/ch2/README.md */
const group = (g) => { GROUPS.push(g); };
/* All values of one field of the groups in one object, or in one list */
const ofGroups = (key) => Object.assign({}, ...GROUPS.map((g) => g[key] || {})), listOf = (key) => GROUPS.flatMap((g) => g[key] || []);
/* Themes where it is always dark */
const darkThemes = () => ['night', 'fair', 'lava', ...listOf('dark')];

/* ---------- Piraeus: the first group of Athens. A quay with ferries, a yard of containers, a hill above a small round harbour. ---------- */
{
  /* Time since the leader began his lap, and which of the three beats of the scene it is */
  const beat = (S, t, lap) => { if (S.lap !== lap) { S.lap = lap; S.since = lap ? t : 0; S.k = lap % 3; S.told = {}; } S.u = t - S.since; };
  /* Something said or heard once in a lap, when its time has come */
  const once = (S, key, at, fn) => { if (S.u >= at && S.u < at + 3 && !S.told[key]) { S.told[key] = 1; fn(); } };
  const say = (R, el, en, strong, sec) => R.me.ev.push(['say', [el, en], strong, sec || 2.4]), cue = (R, name, x, y, k) => R.me.ev.push(['cue', name, x, y, k]);
  /* A place that far along the road, and that far to the right of its middle */
  const along = (T, s, off) => { const f = (((s / T.ds) % T.N) + T.N) % T.N, i = Math.floor(f), j = (i + 1) % T.N, k = f - i, x = lerp(T.x[i], T.x[j], k), y = lerp(T.y[i], T.y[j], k); return { x: x + T.nx[i] * off, y: y + T.ny[i] * off, a: T.ang[i] + wrapA(T.ang[j] - T.ang[i]) * k, i }; };

  group({
    id: 'piraeus', pace: 1.022, cup: ['Κύπελλο Πειραιά', 'Piraeus cup'],
    region: {
      name: ['Πειραιάς', 'Piraeus'], info: ['Γερανοί, φορτηγά στη σειρά και κάποιος που φωνάζει «έλα, έλα, έλα».', 'Cranes, lorries in a row and somebody shouting “come on, come on”.'], power: 370, skill: 0.832, band: 1.3, map: 'provlita', chest: ['paneri', 'baoulo', 'baoulo'],
      events: [['race', 'provlita', 3, '', 'clean', 2], ['drift', 'konteiner', 2, '', 1200, 2100, 3400], ['race', 'kastella', 3, '', 'chain', 3], ['elim', 'konteiner', 0, 'n', 'drift', 1100], ['deliver', 'provlita', 2, 'rw', 74], ['coins', 'kastella', 2, 'r', 34, 50, 60], ['duel', 'provlita', 3, '', 'clean', 2, 'chain', 4]],
    },
    boss: {
      car: 'katapeltis', col: '#f0a81e', trim: '#1c2f52', name: ['Καπετάν Μπουκαπόρτας', 'Captain Ramp'], job: ['χωράει 200 εκεί που χωράνε 150', 'fits 200 cars where 150 fit'], face: { skin: '#cf8f64', hair: '#e6e2dc', hat: 'captain', hatCol: '#fffaf0', stache: 1, eyes: 'squint', shirt: '#ff7a1c' },
      hi: ['Έλα, έλα, έλα... ώπα! Εκεί θα μείνεις.', 'Come on, come on, come on... stop! That is where you stay.'], lose: ['Σε χώρεσα στο γκαράζ, δεν σε χώρεσα στον δρόμο. Πάρε τον Καταπέλτη, και σπρώχνε με το μαλακό.', 'I fitted you in the garage but not on the road. Take the Ramp, and push gently.'], win: ['Κλείνει η μπουκαπόρτα! Με το επόμενο, παλικάρι μου.', 'The ramp is closing! Take the next one, my friend.'],
    },
    cars: [{ id: 'katapeltis', r: 2, st: [47, 51, 47, 39, 60], slide: 0.98, mass: 1.75, col: '#f0a81e', trim: '#1c2f52', name: ['Καταπέλτης', 'The Ramp'], info: ['Τρακτέρ του λιμανιού με μια μπουκαπόρτα μπροστά. Δεν προσπερνάει, παραμερίζει τους άλλους.', 'A harbour tractor with a ship’s ramp in front. It does not overtake, it moves the others aside.'] }],
    tracks: [
      { id: 'provlita', theme: 'port', half: 96, run: 28, grip: 1, seed: 211, pads: 2, name: ['Προβλήτα', 'The quay'], land: [[830, 1010, 260], [720, 1660, 330], [740, 1320, 230], [4300, 2050, 420], [1160, 1150, 430], [2800, 1900, 270], [2050, 2720, 1090], [3500, 2720, 1070], [1100, 2130, 620], [5300, 1900, 880], [5450, 900, 850], [2400, 3900, 1500], [600, 3700, 1200], [4600, 4200, 1900]],
        pts: [[1500, 1600], [2300, 1600], [3100, 1590], [3850, 1600], [4400, 1470], [4560, 1060], [4350, 690], [3950, 590], [3100, 590], [2640, 620], [2280, 820], [2000, 1080], [1620, 1100], [1360, 860], [1120, 560], [760, 500], [480, 780], [440, 1300], [470, 1900], [640, 2380], [1080, 2600], [1700, 2580], [2300, 2640], [2900, 2600], [3140, 2360], [2960, 2110], [2500, 2060], [1960, 2130], [1420, 2110], [1080, 1960], [1060, 1690]] },
      { id: 'konteiner', theme: 'portbox', half: 84, run: 30, grip: 1, seed: 212, pads: 1, name: ['Κοντέινερ', 'Containers'], land: [[2100, 2000, 1500], [3600, 2200, 1500], [700, 2300, 1300], [2100, 3600, 1800], [1250, 1080, 420]],
        pts: [[1100, 620], [1900, 610], [2900, 620], [3240, 650], [3390, 800], [3400, 1080], [3280, 1320], [3000, 1390], [2640, 1400], [2480, 1540], [2450, 1950], [2470, 2250], [2620, 2400], [2980, 2400], [3260, 2430], [3390, 2580], [3350, 2790], [3180, 2890], [2700, 2880], [2100, 2850], [1560, 2880], [1400, 2750], [1370, 2400], [1400, 2080], [1560, 1940], [1900, 1930], [2450, 1940], [2850, 1920], [3000, 1780], [3010, 1390], [2990, 1130], [2840, 990], [2300, 1000], [1780, 990], [1630, 1130], [1600, 1400], [1450, 1540], [1180, 1550], [930, 1490], [820, 1300], [810, 900], [900, 690]] },
      { id: 'kastella', theme: 'portkast', half: 88, run: 26, grip: 1, seed: 213, pads: 1, name: ['Καστέλλα', 'Kastella'], land: [[3050, 1150, 700], [3300, 2500, 560], [2500, 2150, 420], [5000, 1700, 1250], [4700, 3300, 1100], [1050, 2250, 330], [700, 950, 260], [2900, 2560, 340], [3400, 1880, 330], [2900, 1820, 260]],
        pts: [[890, 600, null, 12], [850, 1000, null, 14], [1180, 1330, null, 18], [1700, 1360, null, 34], [2110, 1120, null, 66], [2300, 720, null, 96], [2700, 500, null, 124], [3300, 510, null, 146], [3740, 760, null, 158], [3930, 1250, null, 160], [3720, 1650, null, 150], [3300, 1660, null, 140], [2860, 1500, null, 126], [2540, 1680, null, 108], [2680, 2030, null, 94], [3200, 2100, null, 86], [3720, 2220, null, 72], [3900, 2600, null, 54], [3560, 2930, null, 40], [2950, 2950, null, 30], [2420, 2720, null, 24], [2080, 2300, null, 20], [1740, 1890, null, 14], [1360, 1880, null, 10], [1130, 2200, null, 8], [930, 2520, null, 6], [560, 2470, null, 4], [420, 2050, null, 4], [430, 1400, null, 5], [420, 700, null, 8], [520, 440, null, 10], [760, 390, null, 12]] },
    ],
    patch: { port: ['portoil', 3], portbox: ['portoil', 2], portkast: ['portcola', 2] }, slips: { portoil: [0.36, 0], portduck: [0.44, 0.35], portcola: [0.5, 0.2] },
    play: {
      /* Lap 1: the ship turns its stern to the quay. Lap 2: what it brought rolls out, straight across the road. Lap 3: it leaves, and somebody comes too late. */
      provlita: (R, T) => {
        const X = 3300, i = nearOf(T, X, 1597), Y = T.y[i], lim = T.lim[i], KIND = [['truck', 96, 30], ['sedan', 44, 22], ['van', 48, 24], ['pickup', 46, 23], ['coach', 92, 29]], P = 5.4, V = 118, from = Y - lim - 120, to = Y + lim + 96;
        const gi = nearOf(T, 3520, 590), S = { X, Y, lim, berth: Y - lim - 339, hello: 0, shipX: T.x[gi], shipY: T.y[gi], shipA: EXACT.cos(T.ang[gi]) > 0 ? T.ang[gi] : T.ang[gi] + Math.PI, door: 1, away: 1, n: 0, solids: [{ kind: 'sedan', x: X, y: from, a: Math.PI / 2, l: 44, w: 22, vx: 0, vy: V, off: true }], step(dt, t, lap) {
          beat(S, t, lap); { const m = R.me, d = m && m.y < 780 ? Math.abs(m.x - 3520) : 1e6; if (d > 900) S.hello = 0; else if (d < 700 && m.speed > 60 && !S.hello) { S.hello = 1; cue(R, 'rail-hit', 3520, 590, 0.7); cue(R, 'horn-truck', 3520, 590, 0.7); if (!S.seen) { S.seen = 1; say(R, 'Έλα, έλα, έλα... χωράς! Μέσα απ’ το γκαράζ!', 'Come on, come on... you fit! Straight through the garage!'); } } else if (d < 150 && S.hello === 1) { S.hello = 2; cue(R, 'opa', 3520, 590, 0.9); } }
          const u = S.u, q = S.solids[0]; S.away = S.k === 0 ? 1 - smooth((u + 1.5) / 15) : S.k === 1 ? 0 : smooth((u - 3) / 20); S.door = S.k === 0 ? smooth((u - 14) / 4) : S.k === 1 ? 1 : 1 - smooth(u / 3);
          q.off = true; if (S.k === 1) { const e = u + 1.4, n = Math.floor(e / P), y = from + (e - n * P) * V; if (n < 9 && y < to) { const [kind, l, w] = KIND[(n * 2 + lap) % 5]; Object.assign(q, { off: false, kind, l, w, x: X, y, n }); if (S.n !== n + lap * 10) { S.n = n + lap * 10; if (n % 2 === 0) cue(R, 'horn-truck', X, from, 0.5); } } }
          if (S.k === 0) { once(S, 'a', 1.2, () => { say(R, 'Το «ΜΕΛΤΕΜΙ» δένει. Έλα, έλα, έλα...', 'The MELTEMI docks. Come on, come on...'); cue(R, 'horn-truck', X, from, 1); }); once(S, 'b', 14, () => cue(R, 'rail-hit', X, from, 0.8)); }
          else if (S.k === 1) once(S, 'c', 0.1, () => { say(R, 'Το πλοίο ξεφορτώνει! Μην κόψεις την ουρά.', 'The ship unloads! Mind the queue.', true); cue(R, 'horn-truck', X, from, 0.9); });
          else { once(S, 'd', 0.1, () => { say(R, 'Σαλπάρει! Κάποιος έμεινε πίσω...', 'It is leaving! Somebody was left behind...'); cue(R, 'horn-truck', X, from, 1); }); once(S, 'e', 4, () => cue(R, 'horn-truck', X, from, 0.8)); }
        } }; S.step(0, 0, 0); return (S.own = S);
      },
      /* Lap 1: the crane swings a container over the road. Lap 2: its door has opened, and it rains rubber ducks. Lap 3: ducks everywhere. And a tall carrier that one drives through between its legs. */
      konteiner: (R, T) => {
        const X = 1500, i = nearOf(T, X, 615), Y = T.y[i], leg = (o) => ({ kind: 'leg', x: 0, y: 0, a: 0, l: 84, w: 9, vx: 0, vy: 0, o, sound: 'rail' }), S = {
          X, Y, swing: 0, ducks: null, solids: [leg(-34), leg(34)], step(dt, t, lap) {
            beat(S, t, lap); const u = S.u, w = TAU / 44, x = 2330 + EXACT.sin(t * w) * 640, v = EXACT.cos(t * w) * 640 * w, j = nearOf(T, x, 2865), f = clamp((x - T.x[j]) * EXACT.cos(T.ang[j]), -8, 8), a = T.ang[j];
            S.car = { x: T.x[j] + EXACT.cos(a) * f, y: T.y[j] + EXACT.sin(a) * f, a: EXACT.cos(a) > 0 ? a : a + Math.PI, v }; for (const q of S.solids) { q.a = S.car.a; q.x = S.car.x - EXACT.sin(q.a) * q.o; q.y = S.car.y + EXACT.cos(q.a) * q.o; q.vx = EXACT.cos(q.a) * v; q.vy = EXACT.sin(q.a) * v; }
            { const m = R.me; if (!S.seen && m && m.speed > 60 && EXACT.hypot(m.x - S.car.x, m.y - S.car.y) < 800) { S.seen = 1; say(R, 'Χωράς ανάμεσα στα πόδια του. Λογικά.', 'You fit between its legs. Probably.'); cue(R, 'horn-truck', S.car.x, S.car.y, 0.5); } }
            // where the box hangs: 0 over the ship, 1 over the road, 2 on the stack of the yard
            S.box = S.k === 0 ? smooth((u - 2) / 12) : 1; S.open = S.k === 1 ? smooth((u - 9) / 1.2) : S.k === 2 ? 1 : 0;
            const lie = (S.k === 1 && u > 10.5) || S.k === 2; if (lie && !S.ducks) R.patches.push((S.ducks = { kind: 'portduck', x: X, y: Y, a: 0, rx: 104, ry: 50, k: 0.4 })); if (!lie && S.ducks) { R.patches.splice(R.patches.indexOf(S.ducks), 1); S.ducks = null; }
            if (S.k === 0) once(S, 'a', 1, () => { say(R, 'Ο γερανός κουβαλάει ένα κοντέινερ «ΕΥΘΡΑΥΣΤΟ».', 'The crane carries a container marked FRAGILE.'); }); else if (S.k === 1) { once(S, 'b', 9, () => cue(R, 'crate', X, Y, 1)); once(S, 'c', 10.4, () => { say(R, 'Άνοιξε η πόρτα! Βρέχει παπάκια!', 'The door is open! It is raining rubber ducks!', true); cue(R, 'squirt', X, Y, 1); }); } else once(S, 'd', 4, () => say(R, 'Γιατί κανείς δεν μαζεύει τα παπάκια;', 'Why is nobody picking up the ducks?'));
          } }; S.step(0, 0, 0); return (S.own = S);
      },
      /* Lap 1: a sofa goes up to the fourth floor. Lap 2: it comes down faster. Lap 3: it stays, and a gull has taken it. And the little train, always ahead of somebody. */
      kastella: (R, T) => {
        const i = nearOf(T, 2080, 2300), sd = T.nx[i] - T.ny[i] > 0 ? 1 : -1, at = beside(T, i, sd * 48), foot = beside(T, i, sd * (T.lim[i] + 44)), cars = [0, 1, 2].map((k) => ({ kind: k ? 'wagon' : 'loco', x: 0, y: 0, a: 0, l: k ? 46 : 50, w: 25, vx: 0, vy: 0, k, sound: 'car' })), sofa = { kind: 'sofa', x: at.x, y: at.y, a: T.ang[i] + 0.35, l: 40, w: 17, off: true, sound: 'bale' };
        const S = { i, sd, at, foot, a: T.ang[i], solids: [...cars, sofa], cars, sofa, step(dt, t, lap) {
          beat(S, t, lap); const u = S.u, V = 128; for (const q of cars) { const p = along(T, T.len * 0.46 + t * V - q.k * 53, 46); q.x = p.x; q.y = p.y; q.a = p.a; q.vx = EXACT.cos(p.a) * V; q.vy = EXACT.sin(p.a) * V; }
          S.up = S.k === 0 ? smooth(u / 24) : S.k === 1 ? 1 : 0; S.fall = S.k === 1 ? clamp((u - 13) / 0.8, 0, 1) : S.k === 2 ? 1 : 0; sofa.off = S.fall < 0.96; const m = R.me || { x: 1e6, y: 0, speed: 0 }, l = cars[0]; if (!S.toot && EXACT.hypot(m.x - l.x, m.y - l.y) < 760 && m.speed > 60) { S.toot = 1; cue(R, 'horn-moped', l.x, l.y, 1); if (!S.seen) { S.seen = 1; say(R, 'Το τρενάκι! Πέρνα από αριστερά.', 'The little train! Pass on the left.'); } } else if (EXACT.hypot(m.x - l.x, m.y - l.y) > 1200) S.toot = 0;
          if (S.k === 0) once(S, 'a', 5, () => say(R, 'Μετακόμιση στον τέταρτο. Ο καναπές ανεβαίνει.', 'Somebody is moving in on the fourth floor. Up goes the sofa.')); else if (S.k === 1) { once(S, 'b', 9, () => say(R, 'Ο καναπές γέρνει... γέρνει...', 'The sofa is tilting... tilting...')); once(S, 'c', 13.7, () => { say(R, 'Έπεσε! Καναπές στον δρόμο!', 'Down it goes! Sofa on the road!', true); cue(R, 'bale', at.x, at.y, 1); cue(R, 'crate', at.x, at.y, 1); }); } else once(S, 'd', 8, () => say(R, 'Ο καναπές έμεινε εκεί. Τον πήρε ένας γλάρος.', 'The sofa is still there. A gull has moved in.'));
        } }; S.step(0, 0, 0); return (S.own = S);
      },
    },
  });
}

/* ---------- coast: the Athens riviera at noon. Beach, tram, umbrellas and cars with all four windows open. ---------- */
{
  /* The line of the tram: a smooth curve through points, in steps of 8. at(s): place and direction there */
  const line = (P) => {
    const x = [], y = [], q = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t), X = [], Y = [], S = [0];
    for (let i = 0; i + 1 < P.length; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let k = 0; k < 60; k++) { X.push(q(a[0], b[0], c[0], d[0], k / 60)); Y.push(q(a[1], b[1], c[1], d[1], k / 60)); } }
    X.push(P[P.length - 1][0]); Y.push(P[P.length - 1][1]); for (let i = 1; i < X.length; i++) S.push(S[i - 1] + EXACT.hypot(X[i] - X[i - 1], Y[i] - Y[i - 1]));
    const len = S[S.length - 1], n = Math.floor(len / 8); for (let i = 0, j = 0; i <= n; i++) { const s = Math.min(len, i * 8); while (j < S.length - 2 && S[j + 1] < s) j++; const t = (s - S[j]) / (S[j + 1] - S[j]); x.push(X[j] + (X[j + 1] - X[j]) * t); y.push(Y[j] + (Y[j + 1] - Y[j]) * t); }
    const o = { x, y, n, len: n * 8, at(s) { const u = s / 8, i = Math.max(0, Math.min(n - 1, Math.floor(u))), t = u - i; return { x: x[i] + (x[i + 1] - x[i]) * t, y: y[i] + (y[i + 1] - y[i]) * t, a: EXACT.atan2(y[i + 1] - y[i], x[i + 1] - x[i]) }; } }; return o;
  };
  const RAIL = line([[-420, 1790], [120, 1800], [760, 1800], [1060, 1950], [1280, 2300], [1560, 2570], [1980, 2640], [2600, 2640], [3300, 2640], [3820, 2560], [4200, 2260], [4460, 1900], [4820, 1720], [5300, 1700], [5760, 1700], [6330, 1690]]);
  /* The land of Faliro: the town in the north, a wide beach at the start, the bank of the tram through the marina, the sheds, three bulges of sand */
  const SHORE = [[1300, -750, 1160], [4250, -750, 1190], [2600, -150, 1150], [950, 2600, 280], [4650, 2750, 330], [-430, 1790, 330], [6340, 1690, 330], [220, 960, 130], [5660, 1010, 140]];
  for (let x = 1000; x < 4350; x += 125) SHORE.push([x, x < 2200 ? 2985 - (x - 1150) * 0.08 : x < 3300 ? 2900 : 2900 + (x - 3300) * 0.118, 330]); for (let s = 0; s < RAIL.len; s += 90) { const p = RAIL.at(s); SHORE.push([Math.round(p.x), Math.round(p.y), p.y > 2500 ? 250 : 106]); }
  /* Where the line crosses the road: s along the line, i step of the road */
  const crossings = (T) => { const out = []; for (const [lo, hi] of [[0, 160], [RAIL.n - 220, RAIL.n]]) { let b = 1e9, o = null; for (let k = lo; k <= hi; k++) { const i = nearOf(T, RAIL.x[k], RAIL.y[k]), d = EXACT.hypot(T.x[i] - RAIL.x[k], T.y[i] - RAIL.y[k]); if (d < b) { b = d; o = { s: k * 8, i, x: T.x[i], y: T.y[i], a: T.ang[i], hw: T.hw[i], lim: T.lim[i] }; } } out.push(o); } return out; };
  const gapTo = (T, c, i) => { let g = i * T.ds - c.s; if (g < -40) g += T.len; return g; }, ease = (t) => { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
  const V = 300, HALF = 92, SIDE = 21;   // the tram: how fast, half its length, how far its track lies beside the middle of the line

  /* Faliro. The tram crosses the road at two places, every nine seconds one of them, now from the left, now from the right. It is shorter than the road is wide, so that before it or behind it there is always room. */
  const faliro = (R, T) => {
    const X = crossings(T), P = (X[1].s - X[0].s) / V, S = { solids: [], X, duck: null, trams: [] }, me = R.me, sea = (i) => (T.ny[i] > 0 ? 1 : -1);
    const go = [T.rev ? 7.6 : 11.4 - P, T.rev ? 7.6 + P / 2 : 11.4 - P / 2], first = [go[0] - X[0].s / V, go[1] - (RAIL.len - X[1].s) / V - (T.rev ? 0 : 0)];   // go: when the first tram from the west, from the east stands on its first crossing
    for (const d of [1, -1]) for (let k = 0; k < 2; k++) { const w = { d, k, on: false, s: 0, two: [0, 1].map(() => ({ kind: 'tram', sound: 'rail', l: HALF - 2, w: 30, x: 0, y: 0, a: 0, vx: 0, vy: 0, off: true })) }; S.trams.push(w); S.solids.push(...w.two); }
    for (const x of X) { x.down = 0; x.blink = false; x.snap = [0, 0]; x.told = -99; x.rung = 0; }
    const iD = nearOf(T, T.rev ? 1640 : 3160, 2900), D = { t1: 0, state: 'pump', s: 0, x: 0, y: 0, h: 0, a: 0, k: 0.3, tip: 0, tram: null, told: 0 }; S.duck = D;
    const home = beside(T, iD, sea(iD) * (T.lim[iD] + 92)); D.x = home.x; D.y = home.y; D.a = sea(iD) > 0 ? T.ang[iD] - 1.9 : T.ang[iD] + 1.9; D.sd = (() => { let b = 1e18, q = 0; for (let k = 0; k <= RAIL.n; k++) { const d = (RAIL.x[k] - home.x) ** 2 + (RAIL.y[k] - home.y) ** 2; if (d < b) { b = d; q = k; } } return q * 8; })();
    S.step = (dt, t, lap) => {
      const cycle = 2 * P, all = RAIL.len / V;
      for (const w of S.trams) {   // two trams from either end share the line
        const t0 = first[w.d > 0 ? 0 : 1] + w.k * P, u = (((t - t0) % cycle) + cycle) % cycle; w.n = Math.floor((t - t0) / cycle); w.s = w.d > 0 ? u * V : RAIL.len - u * V; w.on = u < all && w.s > HALF && w.s < RAIL.len - HALF;
        w.two.forEach((q, e) => { q.off = !w.on; if (!w.on) return; const p = RAIL.at(w.s + (e ? 1 : -1) * w.d * (HALF / 2 + 0.5)); q.a = w.d > 0 ? p.a : p.a + Math.PI; q.x = p.x - EXACT.sin(p.a) * SIDE * w.d; q.y = p.y + EXACT.cos(p.a) * SIDE * w.d; q.vx = EXACT.cos(q.a) * V; q.vy = EXACT.sin(q.a) * V; });
      }
      for (const x of X) {
        let eta = 99, busy = false; const reach = (HALF + x.hw) / V; for (const w of S.trams) { if (!w.on) continue; const u = ((x.s - w.s) * w.d) / V; if (u > -reach - 0.05 && u < eta) eta = u; } x.eta = eta; x.blink = eta < reach + 3.6; busy = eta < reach + 2.6; x.down = Math.max(0, Math.min(1, x.down + (busy ? dt / 0.8 : -dt / 0.8))); if (x.down < 0.02) x.snap = [0, 0];
        for (const c of R.cars) { if (c.out || x.down < 0.75) continue; const g = gapTo(T, c, x.i); for (const [e, at] of [[0, 64], [1, -64]]) if (!x.snap[e] && Math.abs(g - at) < 14 && Math.abs(c.off) > x.lim - 92 && c.speed > 90) { x.snap[e] = t; x.snapS = Math.sign(c.off); if (c === me) { me.ev.push(['cue', 'barrier-snap', c.x, c.y, 1]); if (!S.paid) { S.paid = 1; me.ev.push(['say', ['Καινούργια ήταν η μπάρα.', 'That barrier was new.']]); } } } }
        const g = gapTo(T, me, x.i), v = Math.max(240, me.speed || 0); if (x.blink && g > 90 && g < 1250) { if (t - x.told > 7 && g < v * 3) { x.told = t; me.ev.push(['say', ['Ντιν ντιν! Τραμ!', 'Ding ding! Tram!'], true, 1.2]); } if (t - x.rung > 0.5) { x.rung = t; me.ev.push(['cue', 'coin', me.x + (x.x - me.x) * 0.3, me.y + (x.y - me.y) * 0.3, 0.8]); } }
        if (g > -30 && g < 0 && x.was > 0 && x.was < 60 && eta > 0 && eta < reach + 0.5) { me.ev.push(['say', ['Παρά τρίχα!', 'By a hair!'], true]); me.ev.push(['cue', 'opa', me.x, me.y, 0.8]); } x.was = g > 0 && g < 200 ? g : x.was > 0 && g <= 0 ? -1 : x.was > 0 && g > 200 ? -1 : x.was;
      }
      // The duck: blown up on the beach, off with the wind over the road, home by tram
      if (lap >= 1 && !D.t1) D.t1 = t; const e = D.t1 ? t - D.t1 - 0.35 : -1;
      if (D.state === 'pump') { D.k = 0.34 + 0.66 * ease(t / 24) + (t < 24 ? Math.max(0, EXACT.sin(t * 5)) * 0.03 : 0); D.tip = EXACT.sin(t * 1.4) * 0.04; if (!D.told && t > 0.2 && t < 9) { D.told = 1; me.ev.push(['say', ['Φουσκώνουν μια πάπια;', 'Are they blowing up a duck?'], false, 2]); } if (e > 0) { D.state = 'fly'; D.at0 = [D.x, D.y, D.a]; me.ev.push(['say', ['Έφυγε η πάπια!', 'There goes the duck!'], true, 1.8]); me.ev.push(['cue', 'laundry', D.x, D.y, 1]); } }
      if (D.state === 'fly') { const u = Math.min(1, e / 3), p = RAIL.at(D.sd), hop = u < 0.8 ? EXACT.sin((u / 0.8) * Math.PI) * 230 : EXACT.sin(((u - 0.8) / 0.2) * Math.PI) * 36, m = Math.min(1, u / 0.8); D.k = 1; D.x = D.at0[0] + (p.x - D.at0[0]) * m; D.y = D.at0[1] + (p.y - D.at0[1]) * m; D.h = hop; D.a = D.at0[2] + m * (TAU + p.a - D.at0[2]); D.tip = EXACT.sin(e * 5) * 0.3 * (1 - u); if (u >= 1) { D.state = 'wait'; D.s = D.sd; D.a = p.a; D.h = 0; D.tip = 0; } }
      else if (D.state === 'wait') { for (const w of S.trams) if (w.on && Math.abs(w.s - D.s) < 26 && (D.s > 1200 || w.d > 0) && (D.s < RAIL.len - 1200 || w.d < 0)) { D.state = 'ride'; D.tram = w; D.n = w.n; D.t2 = t; break; } D.tip = EXACT.sin(t * 2) * 0.05; }
      else if (D.state === 'ride') { const w = D.tram, end = w.d > 0 ? w.s > RAIL.len - 330 : w.s < 330, q = w.two[0], r = w.two[1]; D.x = (q.x + r.x) / 2; D.y = (q.y + r.y) / 2; D.a = q.a; D.h = 43 + Math.max(0, EXACT.sin(Math.min(1, (t - D.t2) / 0.5) * Math.PI)) * 40; D.tip = EXACT.sin(t * 3) * 0.04; if (end || !w.on || w.n !== D.n) { D.state = 'wait'; D.s = w.d > 0 ? RAIL.len - 330 : 330; const p = RAIL.at(D.s); D.x = p.x; D.y = p.y; D.h = 0; } else if (D.told < 2) for (const x of X) if (Math.abs(x.s - w.s) < 420 && Math.abs(gapTo(T, me, x.i)) < 700) { D.told = 2; me.ev.push(['say', ['Η πάπια πήρε το τραμ.', 'The duck took the tram.'], false, 2.2]); } }
    };
    return S;
  };

  /* The coves. Two places where the waves come up over the rocks and wet the outer half of the road, and a rock from which people jump */
  const limanakia = (R, T) => {
    const me = R.me, W = T.def.surf.map(([x, y, w], k) => { const i = nearOf(T, x, y), s = Math.sign((x - T.x[i]) * T.nx[i] + (y - T.y[i]) * T.ny[i]) || 1, p = beside(T, i, s * (T.hw[i] - 26)); return { k, i, s, w, p, sea: beside(T, i, s * (T.lim[i] + 46)), t0: 2.5 + k * 4.1, at: -9, wet: null, told: 0 }; });
    const S = { solids: [], W, dive: { x: T.def.rock[0], y: T.def.rock[1], act: 0, t0: 0, u: -1, n: 0 } }, d = S.dive, iR = nearOf(T, d.x, d.y); d.i = iR; d.a = EXACT.atan2(T.y[iR] - d.y, T.x[iR] - d.x); d.pool = beside(T, iR, 0); d.side = Math.sign((d.x - T.x[iR]) * T.nx[iR] + (d.y - T.y[iR]) * T.ny[iR]); d.pool = beside(T, iR - 17 * (T.rev ? -1 : 1), d.side * (T.lim[iR] + 128)); d.wet = beside(T, iR - 17 * (T.rev ? -1 : 1), d.side * (T.hw[iR] - 34));
    S.step = (dt, t, lap) => {
      for (const w of W) {   // every eight seconds a big one, the road stays wet for four
        const u = (((t - w.t0) % 8.4) + 8.4) % 8.4; w.u = t < w.t0 ? -1 : u; if (w.u >= 0 && w.u < 0.1 && w.at < t - 1) { w.at = t; me.ev.push(['cue', 'wave', w.sea.x, w.sea.y, 1]); if (Math.abs(gapTo(T, me, w.i)) < 900 && !w.told) { w.told = 1; if (!S.told) { S.told = 1; me.ev.push(['say', ['Βγήκε το κύμα στον δρόμο!', 'The wave is on the road!'], false, 1.8]); } } }
        const on = w.u >= 0.75 && w.u < 4.6; if (on && !w.wet) R.patches.push((w.wet = { kind: 'coastwet', x: w.p.x, y: w.p.y, a: w.p.a, rx: 74, ry: 34, k: w.k * 2 })); else if (!on && w.wet) { R.patches.splice(R.patches.indexOf(w.wet), 1); w.wet = null; }
      }
      // The rock: a strong man who does not dare, then his bomb, then a grandmother who does it better
      d.act = Math.min(2, lap); const len = d.act === 1 ? 7 : 6.4; if (!d.act) { d.u = -1; if (!d.told && Math.abs(gapTo(T, me, iR)) < 620) { d.told = 1; me.ev.push(['say', ['«Πήδα! Πήδα!»', '“Jump! Jump!”'], false, 2]); me.ev.push(['cue', 'crowd-ooh', d.x, d.y, 1]); } return; }
      if (d.was !== d.act) { d.was = d.act; d.t0 = t; } d.u = (t - d.t0) % len; const n = Math.floor((t - d.t0) / len), near = Math.abs(gapTo(T, me, iR)) < 760; if (d.u > 1.9 && d.n !== d.act * 100 + n) { d.n = d.act * 100 + n; me.ev.push(['cue', d.act === 1 ? 'wave' : 'splash', d.pool.x, d.pool.y, 1]); if (near) me.ev.push(['cue', d.act === 1 ? 'crowd-ooh' : 'cheer', d.x, d.y, 0.8]); }
      if (near && d.u > 1.9 && d.said !== d.act) { d.said = d.act; me.ev.push(['say', d.act === 1 ? ['ΜΠΟΜΠΑ! Άδειασε ο κόλπος.', 'CANNONBALL! The cove is empty.'] : ['Η γιαγιά πήρε δεκάρι.', 'Grandma scored a ten.'], true, 2]); }
      const wet = d.act === 1 && d.u > 2.2 && d.u < 6.4; if (wet && !d.on) R.patches.push((d.on = { kind: 'coastwet', x: d.wet.x, y: d.wet.y, a: d.wet.a, rx: 90, ry: 30, k: 5 })); else if (!wet && d.on) { R.patches.splice(R.patches.indexOf(d.on), 1); d.on = null; }
    };
    return S;
  };

  /* Sounio. A coach that puts its nose out of the car park, and hats that the wind takes */
  const sounio = (R, T) => {
    const me = R.me, iB = nearOf(T, ...T.def.park), up = T.ny[iB] > 0 ? 1 : -1, S = { solids: [{ kind: 'coach', sound: 'car', l: 112, w: 34, x: 0, y: 0, a: 0, vx: 0, vy: 0, off: false }], iB, up, blink: false, hats: null }, q = S.solids[0], rest = T.lim[iB] + 78, out = 34 + 56; let was = rest;
    const iH = nearOf(T, ...(T.rev ? T.def.hats[1] : T.def.hats[0])), H = (S.hats = { i: iH, t1: 0, act: 0, down: 0, list: [] }), Q = rng(5); H.sd = T.ny[iH] > 0 ? 1 : -1; for (let k = 0; k < 26; k++) { const i = iH - 15 + (k % 13) * 2.4, p = beside(T, i, H.sd * (T.lim[(Math.round(i) + T.N) % T.N] + 20 + (k > 12 ? 15 : 0) + Q() * 5)), e = beside(T, i + (Q() - 0.5) * 26, (Q() - 0.5) * 1.7 * T.hw[iH]), far = k % 3 === 0 ? beside(T, i + (Q() - 0.5) * 20, -H.sd * (T.lim[iH] + 26 + Q() * 60)) : e; H.list.push({ x: p.x, y: p.y, tx: far.x, ty: far.y, road: k % 3 !== 0, d: Q() * 0.9, h: 60 + Q() * 90, spin: 2 + Q() * 5, k }); }
    S.step = (dt, t, lap) => {
      const u = (t + 9) % 15, o = u < 2.4 ? ease(u / 2.4) : u < 5.4 ? 1 : u < 7.8 ? 1 - ease((u - 5.4) / 2.4) : 0, off = rest + (out - rest) * o, p = beside(T, iB, up * off); q.x = p.x; q.y = p.y; q.a = EXACT.atan2(-up * T.ny[iB], -up * T.nx[iB]); q.vx = (up * T.nx[iB] * (off - was)) / dt; q.vy = (up * T.ny[iB] * (off - was)) / dt; was = off; S.blink = u < 7.8 || u > 12.6; S.o = o;
      const g = gapTo(T, me, iB); if (u > 13.6 && t - (S.beep || -99) > 12 && g > 0 && g < 1500) { S.beep = t; me.ev.push(['cue', 'horn-truck', me.x + (q.x - me.x) * 0.4, me.y + (q.y - me.y) * 0.4, 0.9]); if (!S.told) { S.told = 1; me.ev.push(['say', ['Βγαίνει το πούλμαν!', 'The coach is coming out!'], true, 1.8]); } }
      if (lap >= 1 && !H.t1) { H.t1 = t + 0.2; me.ev.push(['say', ['Τα καπέλα!', 'The hats!'], true, 1.8]); me.ev.push(['cue', 'laundry', T.x[iH], T.y[iH], 1]); me.ev.push(['cue', 'crowd-ooh', T.x[iH], T.y[iH], 1]); } H.act = Math.min(2, lap); H.u = H.t1 ? t - H.t1 : -1;
      if (H.u > 5 && !H.down) { H.down = 1; for (const h of H.list) if (h.road) R.props.push({ x: h.tx, y: h.ty, a: h.spin, v: h.k % 4, i: iH, vx: 0, vy: 0, w: 0, r: 9, kind: 'coasthat', moved: false }); }   // from now on they lie on the road
      if (H.act === 2 && !S.gulls) { S.gulls = 1; S.gt = t; me.ev.push(['say', ['Ένας γλάρος πήρε το μέγεθός του.', 'A gull found its size.'], false, 2.2]); }
    };
    return S;
  };

  group({
    id: 'coast', pace: 1.035, cup: ['Κύπελλο Παραλιακής', 'Riviera cup'],
    region: {
      name: ['Παραλιακή', 'The Riviera'], info: ['Θάλασσα, τραμ και αμάξια με τέσσερα παράθυρα ανοιχτά.', 'Sea, tram and cars with all four windows open.'], power: 382, skill: 0.862, band: 1, map: 'limanakia', chest: ['paneri', 'baoulo', 'baoulo'],
      events: [['race', 'faliro', 3, '', 'lead'], ['drift', 'limanakia', 2, '', 800, 1500, 2600], ['race', 'sounio', 3, 'rg', 'clean', 2], ['race', 'limanakia', 3, 'n', 'dry'], ['deliver', 'faliro', 2, 'rw', 62], ['coins', 'sounio', 2, '', 38, 50, 57], ['duel', 'faliro', 3, 'r', 'clean', 2, 'chain', 4]],
    },
    boss: {
      car: 'batis', col: '#ff6b5a', trim: '#fff1d6', name: ['Ο Ρακέτας', 'The Racket'], job: ['ρακέτες στην ίδια παραλία από το 1978', 'beach rackets on the same beach since 1978'], face: { skin: '#b8703f', hair: '#e8e4da', hat: 'band', hatCol: '#ffc83d', stache: 1, eyes: 'shades', shirt: '#1f9ab0', stripe: 1 },
      hi: ['Μη σου πέσει το μπαλάκι.', 'Do not drop the ball.'], lose: ['Μου έπεσε. Πρώτη φορά από το 1978. Πάρε τον Μπάτη, και βάλε αντηλιακό.', 'I dropped it. First time since 1978. Take the Batis, and wear sunscreen.'], win: ['Τοκ, τοκ, τοκ. Αυτός ήταν ο ήχος σου που έχανες.', 'Tock, tock, tock. That was the sound of you losing.'],
    },
    cars: [{ id: 'batis', r: 1, st: [42, 38, 38, 42, 32], slide: 1.06, mass: 0.9, col: '#ff6b5a', trim: '#fff1d6', name: ['Μπάτης', 'Batis'], info: ['Ανοιχτό, με ψάθινα καθίσματα και άμμο παντού', 'Open, with straw seats and sand everywhere'] }],
    tracks: [
      { id: 'faliro', theme: 'coastfaliro', half: 108, run: 46, grip: 1, seed: 221, pads: 2, name: ['Φάληρο', 'Faliro'], rail: RAIL, crossings, margin: 620,
        land: SHORE,
        pts: [[1150, 2980, 1.12], [2200, 2900, 1.12], [3260, 2900, 1.12], [4150, 3000, 1.05], [4700, 3260, 0.88], [5300, 3340, 0.84], [5660, 3020, 0.84], [5560, 2600, 0.9], [5340, 2160], [5300, 1560], [5300, 1000], [4980, 560], [4200, 440], [3500, 520], [3100, 960], [2620, 1300], [2130, 1080], [1820, 620], [1300, 420], [780, 520], [520, 960], [520, 1560], [580, 2150], [470, 2660], [700, 2940]] },
      { id: 'limanakia', theme: 'coastcoves', half: 88, run: 34, grip: 1, seed: 222, pads: 1, name: ['Λιμανάκια', 'The coves'], hole: [1990, 830], rock: [2950, 700], surf: [[4560, 2520], [4960, 1420]],
        land: [[1150, 1250, 420], [900, 1300, 520], [1300, 1900, 420], [300, 1900, 700], [200, 900, 700], [-400, 1400, 900], [700, 2900, 640], [1500, 2900, 560], [1350, 820, 330], [900, -200, 620], [1700, 200, 330], [3300, 830, 210], [3480, 470, 170], [3760, 330, 170]],
        pts: [[820, 2300, 1, 40], [1180, 2420], [1500, 2210, 1, 20], [1520, 1860], [1880, 1640, 1, 8], [2500, 1300, 1, 14], [3100, 930], [3480, 640, 1, 10], [3900, 480], [4300, 640, 1, 34], [4420, 1000], [4760, 1190, 1, 10], [4900, 1540], [4620, 1820, 1, 4], [4760, 2220], [4460, 2520, 1, 4], [4060, 2380], [3960, 1980, 1, 40], [3600, 1780], [3260, 2060, 1, 30], [2900, 1940], [2820, 1600, 1, 14], [2500, 1300, 1, 14], [2060, 900, 1, 24], [1720, 580], [1320, 380, 1, 70], [900, 480], [790, 860, 1, 96], [520, 1120], [455, 1450, 1.05, 88], [640, 1715, 1.05], [690, 2020, 1, 60]] },
      { id: 'sounio', theme: 'coastsounio', half: 94, run: 42, grip: 1, seed: 223, pads: 2, name: ['Σούνιο', 'Sounio'], temple: [3800, 1500], park: [4000, 1990], hats: [[3290, 2080], [4900, 1850]],
        land: [[3800, 1500, 190], [5750, 1040, 480], [5640, 580, 380], [1490, 800, 410], [920, 690, 340], [2300, 3100, 800], [3680, 3330, 1230], [5180, 3220, 1040], [6780, 2640, 920], [1150, 2640, 800]],
        pts: [[5640, 1750, 1, 16], [4770, 1870, 1, 0], [3910, 2000, 1.05, 0], [3220, 2100, 1, 0], [2740, 2000, 1, 6], [2500, 1610], [2070, 1360, 1, 26], [1490, 1360], [940, 1200, 1, 40], [600, 830], [740, 370, 1, 40], [1260, 210], [1790, 440, 1, 20], [2280, 800], [2810, 690, 1, 14], [3100, 250], [3620, 70, 1, 34], [4050, 390], [4190, 920, 1, 40], [4580, 1220], [4970, 920, 1, 74], [5130, 440], [5640, 200, 1, 110], [6190, 460, 1, 104], [6320, 1080], [6120, 1590, 1, 44]] },
    ],
    patch: { coastcoves: ['sand', 2], coastfaliro: ['sand', 2] }, slips: { coastwet: [0.52, 0.22] },
    play: { faliro, limanakia, sounio },
  });
}

/* ---------- centre: the middle of Athens at rush hour ---------- */
{
  const ring = (cx, cy, r, from, to, n) => Array.from({ length: n + 1 }, (q, i) => { const a = ((from + ((to - from) * i) / n) * Math.PI) / 180; return [Math.round(cx + EXACT.cos(a) * r), Math.round(cy + EXACT.sin(a) * r)]; });
  /* Streets from corner to corner: [x, y, radius of the corner, width]. Straight lines stay straight. open: the ends are only passed through */
  const streets = (V, open) => {
    const n = V.length, out = [], at = (i) => V[(i + n) % n], bend = (i) => {   // how a corner turns and how much of its streets it takes
      const [x, y, r] = at(i), p = at(i - 1), q = at(i + 1), a = EXACT.atan2(y - p[1], x - p[0]), b = EXACT.atan2(q[1] - y, q[0] - x), d = EXACT.atan2(EXACT.sin(b - a), EXACT.cos(b - a)); return !r || (open && (i % n === 0 || i % n === n - 1)) ? { a, b, d: 0, t: 0 } : { a, b, d, t: (r * EXACT.sin(Math.abs(d) / 2)) / EXACT.cos(Math.abs(d) / 2) };
    };
    V.forEach(([x, y, r, w], i) => {
      const add = (px, py) => out.push([Math.round(px), Math.round(py), ...(w ? [w] : [])]), { a, b, d, t } = bend(i); if (!t) { add(x, y); return; } const p = at(i - 1), q = at(i + 1), s = Math.sign(d), k = Math.max(2, Math.ceil(Math.abs(d) / 0.5)), x0 = x - EXACT.cos(a) * t, y0 = y - EXACT.sin(a) * t, cx = x0 - EXACT.sin(a) * r * s, cy = y0 + EXACT.cos(a) * r * s;
      const e = Math.min(70, (EXACT.hypot(x - p[0], y - p[1]) - t - bend(i + n - 1).t) * 0.4), f = Math.min(70, (EXACT.hypot(q[0] - x, q[1] - y) - t - bend(i + 1).t) * 0.4);   // a point on the straight before and behind the corner, where there is one
      if (e > 24) add(x0 - EXACT.cos(a) * e, y0 - EXACT.sin(a) * e); for (let j = 0; j <= k; j++) { const u = a + (d * j) / k; add(cx + EXACT.sin(u) * r * s, cy - EXACT.cos(u) * r * s); } if (f > 24) add(x + EXACT.cos(b) * (t + f), y + EXACT.sin(b) * (t + f));
    }); return out;
  };
  /* ---- what goes on along the roads ---- */
  /* A place u units after step i, off beside the middle */
  const along = (T, i, u, off) => { const f = i + u / T.ds, k = Math.floor(f), a = beside(T, k, off), b = beside(T, k + 1, off), e = f - k; return { x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), a: a.a + wrapA(b.a - a.a) * e, i: a.i }; };
  /* On which side of the road a place on the map lies: 1 to the driver's right */
  const sideOf = (T, i, x, y) => Math.sign((x - T.x[i]) * T.nx[i] + (y - T.y[i]) * T.ny[i]) || 1;
  const byMe = (R, q, d) => EXACT.hypot(R.me.x - q.x, R.me.y - q.y) < d, tell = (R, S, key, text, big, s) => { if (S.said[key]) return; S.said[key] = 1; R.me.ev.push(['say', text, big, s || 2.2]); };
  /* A slippery place that comes and goes */
  const show = (R, p, on) => { const k = R.patches.indexOf(p); if (on && k < 0) R.patches.push(p); else if (!on && k >= 0) R.patches.splice(k, 1); };
  const play = {
    /* The wind blows the fountain over the road, now here, now there. And the trolley loses its poles: it rolls, it stands, it rolls again */
    omonoia: (R, T) => {
      const c = [2350, 1740], wet = [204, 270, 336].map((g, k) => { const a = (g * Math.PI) / 180, x = c[0] + EXACT.cos(a) * 404, y = c[1] + EXACT.sin(a) * 404; return { kind: 'cenwet', x, y, a: T.ang[nearOf(T, x, y)], rx: 88, ry: 44, k, g: a }; });
      const from = T.rev ? nearOf(T, 1700, 560) : nearOf(T, 4200, 560), V = 118, stand = 1420, last = 2300, bus = { kind: 'bus', l: 122, w: 31, x: 0, y: 0, a: 0, vx: 0, vy: 0 }, S = { solids: [bus], wet, bus, said: {}, gust: -1, at: 0, u: 0, sad: 0 };
      S.step = (dt, t, lap) => {
        if (lap >= 2 && S.t2 == null) S.t2 = t; const u = lap >= 2 ? Math.min(last, Math.min(stand, V * S.t2) + V * Math.max(0, t - S.t2 - 1)) : Math.min(stand, V * t), go = u > S.u + 0.001; S.u = u; S.sad = lap < 2 && u >= stand ? 1 : 0; S.back = S.t2 != null && t > S.t2;
        const p = along(T, from, u, T.hw[from] - 24); bus.x = p.x; bus.y = p.y; bus.a = p.a; bus.vx = go ? EXACT.cos(p.a) * V : 0; bus.vy = go ? EXACT.sin(p.a) * V : 0; bus.l = S.sad ? 172 : 122; if (S.sad) { bus.x -= EXACT.cos(p.a) * 25; bus.y -= EXACT.sin(p.a) * 25; } S.p = p;
        if (S.sad && !S.told) { S.told = t; R.me.ev.push(['cue', 'backfire', p.x, p.y, 0.9]); } if (S.sad && byMe(R, p, 620)) tell(R, S, 'poles', ['Του τρόλεϊ του έφυγαν οι κεραίες. Πάλι.', 'The trolley lost its poles. Again.']); if (S.back && byMe(R, p, 520)) { if (!S.said.go) R.me.ev.push(['cue', 'horn-truck', p.x, p.y, 0.8]); tell(R, S, 'go', ['Το τρόλεϊ ξεκίνησε! Χειροκρότημα!', 'The trolley is moving! Applause!']); }
        const q = (t + 6) % 12, k = Math.floor((t + 6) / 12) % 3; S.at = q; if (S.gust !== k) { S.gust = k; R.me.ev.push(['cue', 'splash', wet[k].x, wet[k].y, 0.6]); } wet.forEach((p, i) => show(R, p, i === k && q > 1.7 && q < 8.6)); if (q < 2 && byMe(R, wet[k], 700)) tell(R, S, 'wind', ['Φυσάει! Το σιντριβάνι ποτίζει τον δρόμο.', 'Wind! The fountain is watering the road.']);
      }; return S;
    },
    /* Double-parked cars, bitter oranges that fall, and the move of a piano to the fourth floor */
    kypseli: (R, T) => {
      const cars = [[1520, 830, 'sedan', '#e9ecef'], [1900, 1150, 'van', '#8fb0c9'], [2960, 430, 'sedan', '#c93a2e'], [2420, 2470, 'pickup', null], [1480, 1720, 'sedan', '#ffc83d'], [560, 2230, 'van', '#f0e6d0']].map(([x, y, name, col]) => { const i = nearOf(T, x, y), e = sideOf(T, i, x, y), p = beside(T, i, e * (T.hw[i] - 14)); return { kind: 'car', name, col, l: name === 'pickup' ? 58 : 47, w: name === 'pickup' ? 24 : 22, x: p.x, y: p.y, a: p.a - e * 0.06, vx: 0, vy: 0 }; });
      const fruit = [[1100, 2300], [2350, 780], [3180, 420], [2800, 2080], [2120, 2540], [370, 2280]].map(([x, y], k) => { const i = nearOf(T, x, y), e = sideOf(T, i, x, y), p = beside(T, i, e * T.hw[i] * 0.42); return { kind: 'cenfruit', x: p.x, y: p.y, a: p.a, rx: 54, ry: 27, k, tx: T.x[i] + T.nx[i] * e * (T.lim[i] + 22), ty: T.y[i] + T.ny[i] * e * (T.lim[i] + 22), e: 0 }; });
      const i = nearOf(T, 330, 800), e = sideOf(T, i, 330, 800), z = beside(T, i, e * (T.hw[i] - 27)), S = { solids: [...cars, { kind: 'cone', sound: 'cone', l: 116, w: 50, x: z.x, y: z.y, a: z.a, vx: 0, vy: 0 }], cars, fruit, said: {}, z, h: 0, state: 0 };
      S.step = (dt, t, lap) => {
        for (const p of fruit) { p.u = (t + 4 + p.k * 6.5) % 21; show(R, p, p.u > 1.3 && p.u < 15); if (p.u < 1.3 && byMe(R, p, 420)) tell(R, S, 'fruit', ['Νεράντζια στον δρόμο: γλιστράνε!', 'Bitter oranges on the road: slippery!']); }
        if (lap >= 1 && S.t1 == null) S.t1 = t; const f = S.t1 == null ? -1 : t - S.t1 - 0.45; S.f = f; S.h = 14 + 78 * smooth(Math.min(t, S.t1 == null ? t : S.t1) / 14);
        if (lap === 0 && t > 1 && t < 9) tell(R, S, 'up', ['Μετακόμιση: το πιάνο ανεβαίνει στον τέταρτο.', 'Moving day: the piano goes up to the fourth floor.']); if (f > 0) { S.h = Math.max(0, S.h - 0.5 * 420 * f * f); if (!S.fell && f > 0.02) { S.fell = 1; R.me.ev.push(['cue', 'crowd-ooh', z.x, z.y, 0.9]); } if (S.fell === 1 && S.h <= 0) { S.fell = 2; S.hit = t; R.me.ev.push(['cue', 'column', z.x, z.y, 0.9], ['cue', 'plates', z.x, z.y, 1]); if (byMe(R, z, 900)) tell(R, S, 'down', ['ΤΟ ΠΙΑΝΟ!', 'THE PIANO!'], true, 1.6); } }
        if (lap >= 2 && byMe(R, z, 520)) { if (!S.said.cat) R.me.ev.push(['cue', 'cat', z.x, z.y, 0.8]); tell(R, S, 'cat', ['Έτσι κι αλλιώς ήταν ξεκούρδιστο.', 'It was out of tune anyway.']); }
      }; return S;
    },
    /* Odd and even: every lap another lane is closed. And the traffic of the whole day: a dust cart, a cab, a bus */
    daktylios: (R, T) => {
      const strip = (x0, y0, x1, y1, side, lap) => { let a = nearOf(T, x0, y0), b = nearOf(T, x1, y1), l = b - a; if (Math.abs(l) > T.N / 2) l -= Math.sign(l) * T.N; if (l < 0) { a = b; l = -l; } const n = Math.max(2, Math.round((l * T.ds) / 150)), len = (l * T.ds) / n, parts = []; for (let k = 0; k < n; k++) { const i = (a + Math.round(((k + 0.5) * l) / n)) % T.N, e = side && sideOf(T, i, ...side); parts.push({ kind: 'barrel', sound: 'barrel', l: len, w: 42, i, e, a: T.ang[i], x: 0, y: 0, vx: 0, vy: 0, off: true }); } return { lap, parts, a, l, e: parts[0].e }; };
      const works = [strip(4470, 1250, 4470, 1880, [4300, 1500], 0), strip(2500, 2790, 1750, 2850, [2100, 2600], 1), strip(385, 1950, 440, 1380, null, 2)], N = T.N, lanes = [0, 1, 2].map((L) => { const o = new Float64Array(N).fill(0.42); for (const w of works) if (w.lap <= L) for (let k = -34; k <= w.l + 34; k++) o[(w.a + k + N) % N] = w.e > 0 ? -0.78 : 0.78; return Array.from(o, (q, i) => { let s = 0; for (let k = -20; k <= 20; k++) s += o[(i + k + N) % N]; return s / 41; }); });
      const ride = [['cengarb', null, 78, 28, 0.24, 150], ['sedan', '#ffc83d', 46, 22, 0.52, 150], ['cencity', null, 104, 29, 0.79, 150]].map(([name, col, l, w, u, v]) => ({ name, col, l, w, u: u * T.len, v, x: 0, y: 0, a: 0, vx: 0, vy: 0, kind: 'car', o: 0.42, h: 0 }));
      const S = { solids: [...works.flatMap((w) => w.parts), ...ride], works, ride, said: {}, board: { x: 395, y: 1560 }, day: 0 };
      S.step = (dt, t, lap) => {
        S.day = Math.min(2, lap); for (const w of works) { if (lap >= w.lap && w.t == null) w.t = t; const g = w.t == null ? 0 : w.lap ? smooth((t - w.t) / 2.2) : 1; w.g = g; for (const q of w.parts) { q.off = g < 0.02; const o = w.e ? w.e * lerp(T.lim[q.i] + 40, T.hw[q.i] - 25, g) : lerp(T.lim[q.i] + 40, 0, g); q.x = T.x[q.i] + T.nx[q.i] * o; q.y = T.y[q.i] + T.ny[q.i] * o; } }
        for (const q of ride) { const u = (q.u + q.v * t) % T.len, i = Math.floor(u / T.ds) % N; q.o += clamp(lanes[S.day][i] - q.o, -0.5 * dt, 0.5 * dt); const p = along(T, 0, u, q.o * T.hw[i]); q.x = p.x; q.y = p.y; q.a = p.a; q.vx = EXACT.cos(p.a) * q.v; q.vy = EXACT.sin(p.a) * q.v; q.h = T.h[i]; }
        if (byMe(R, S.board, 640)) tell(R, S, 'day' + S.day, [['Δακτύλιος: σήμερα τα μονά.', 'The Ring: odd plates today.'], ['Άλλαξε: σήμερα τα ζυγά.', 'Changed: even plates today.'], ['Ούτε μονά ούτε ζυγά. Καλή τύχη.', 'Neither odd nor even. Good luck.']][S.day]);
        if (lap >= 1 && works[1].t != null && t - works[1].t < 0.1) tell(R, S, 'lane1', ['Κλείνει κι άλλη λωρίδα. Έργα.', 'Another lane closes. Road works.']);
        const g = Math.floor(t / 7); if (S.horn !== g && t > 3) { S.horn = g; const q = ride[g % 3]; R.me.ev.push(['cue', g % 3 === 1 ? 'horn-car' : 'horn-truck', q.x, q.y, 0.6]); }
      }; return S;
    },
  };
  group({
    id: 'centre', pace: 0.97, cup: ['Κύπελλο κέντρου', 'City centre cup'],
    region: { name: ['Κέντρο', 'City centre'], info: ['Τρόλεϊ, περίπτερα και διπλοπαρκαρισμένοι με αλάρμ. «Δυο λεπτάκια», λένε όλοι.', 'Trolley buses, kiosks and double parking with hazard lights on. "Just two minutes", they all say.'], power: 394, skill: 0.82, band: 1.25, map: 'omonoia', chest: ['paneri', 'baoulo', 'baoulo'],
      events: [['race', 'omonoia', 3, '', 'lead'], ['drift', 'kypseli', 2, '', 1300, 2600, 4400], ['race', 'daktylios', 2, 'w', 'clean', 2], ['elim', 'omonoia', 0, 'nr', 'props', 6], ['race', 'kypseli', 3, 'r', 'chain', 2], ['coins', 'daktylios', 2, 'r', 25, 40, 53], ['duel', 'omonoia', 3, '', 'clean', 2, 'chain', 4]] },
    boss: { car: 'periptero', col: '#ffc83d', trim: '#2f6b3f', name: ['Κυρ-Παντελής', 'Kyr-Pantelis'], job: ['περιπτεράς, ανοιχτά όλο το 24ωρο', 'kiosk man, open round the clock'], face: { skin: '#d99a6c', hair: '#8a7a70', hat: 'flat', hatCol: '#5b6b3a', stache: 1, eyes: 'squint', glasses: 1, shirt: '#8fb0c9' },
      hi: ['Ρέστα δεν έχω. Τσίχλες θέλεις;', 'I have no change. Will chewing gum do?'], lose: ['Με έκλεισες πρώτη φορά από το ’81. Πάρε το περίπτερο, εγώ πάω για ύπνο.', 'You closed me for the first time since ’81. Take the kiosk, I am going to bed.'], win: ['Δυο τσίχλες, ένα νερό κι ένα μάθημα. Το μάθημα κερασμένο.', 'Two gums, one water and one lesson. The lesson is on the house.'] },
    cars: [{ id: 'periptero', r: 1, st: [36, 40, 38, 44, 34], slide: 1.08, mass: 1.35, col: '#ffc83d', trim: '#2f6b3f', name: ['Το Περίπτερο', 'The Kiosk'], info: ['Ολόκληρο περίπτερο σε τέσσερις ρόδες. Στις στροφές φεύγουν τα περιοδικά', 'A whole kiosk on four wheels. In the bends the magazines fly off'] }],
    tracks: [
      { id: 'omonoia', theme: 'centresquare', half: 94, run: 30, grip: 1, seed: 311, pads: 2, margin: 420, name: ['Ομόνοια', 'Omonia'],
        pts: [...streets([[700, 2420, 0], [1720, 2420, 0]], true), [1835, 2418], [2034, 2303], [2034, 2073], ...ring(2350, 1740, 440, 150, 390, 8), [2666, 2073], [2666, 2303], [2865, 2418],
          ...streets([[2980, 2420, 0], [4620, 2420, 330], [4620, 1790, 260], [4290, 1420, 260], [4640, 1000, 300], [4440, 520, 300], [3500, 640, 900], [2500, 720, 1200], [1500, 520, 500], [980, 860, 200], [1420, 1300, 170], [1060, 1700, 230], [470, 1420, 220], [430, 2420, 230]], true)] },
      { id: 'kypseli', theme: 'centrekyps', half: 78, run: 26, grip: 1, seed: 322, pads: 1, margin: 420, name: ['Κυψέλη', 'Kypseli'],
        pts: streets([[460, 2800, 290, 1.25], [460, 420, 240, 1.25], [1480, 420, 170], [1480, 1200, 160], [2380, 1200, 190, 0.92], [2380, 480, 170], [3000, 360, 900, 1.1], [3720, 520, 420, 1.1], [3960, 1120, 420, 1.1], [3420, 1600, 420, 1.1], [2760, 1640, 180], [2820, 2480, 230], [1960, 2560, 200], [1960, 1800, 170], [1060, 1760, 160], [1060, 2800, 290]]) },
      { id: 'daktylios', theme: 'centreavenue', half: 118, run: 34, grip: 1.02, seed: 333, pads: 3, margin: 420, name: ['Δακτύλιος', 'The Ring'],
        pts: [...streets([[4100, 2720, 0], [3000, 2720, 900], [1900, 2860, 900], [700, 2820, 520], [380, 1900, 700], [560, 900, 700], [1500, 420, 700], [2060, 520, 380], [2240, 1360, 400], [3060, 1330, 400], [3220, 430, 420], [4480, 560, 560], [4460, 1700, 900], [4460, 2400, 0]], true), ...ring(4810, 3070, 350, 180, -90, 8)] },
    ],
    patch: {}, slips: { cenwet: [0.5, 0.2], cenfruit: [0.42, 0.25] }, play,
  });
}

/* Chapter 2, the old town under the Acropolis: Plaka, Anafiotika, Monastiraki. */
{
  const ease = (v) => (v <= 0 ? 1 - 2 * v : v >= 1 ? 0 : (1 - v) * (1 - v)), WAGON = 57;
  /* A place at a broken step number, so that slow things do not jump from step to step */
  const along = (T, f, off) => { const i = Math.floor(f), k = f - i, a = beside(T, i, off), b = beside(T, i + 1, off); return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, a: a.a + wrapA(b.a - a.a) * k, i: a.i }; };
  /* The little train of Plaka: out of one archway, along the long street in the lane on the right, into the next archway. at(u): u is how far along the street */
  const train = (T) => {
    const A = nearOf(T, 408, 2340), B = nearOf(T, 415, 1330), i0 = T.rev ? B : A, L = 1010, lane = T.hw[(i0 + 40) % T.N] * 0.56, lim = T.lim[(i0 + 8) % T.N], deep = lim + 150, e = 290;
    const off = (u) => lane + (deep - lane) * ease(Math.min(u, L - u) / e), pos = (u) => along(T, i0 + u / T.ds, off(u));
    const at = (u) => { const p = pos(u - 3), q = pos(u + 3); return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, a: EXACT.atan2(q.y - p.y, q.x - p.x), off: off(u) }; };
    let g = 0; while (off(g) > lim + 26) g += 4; let w = 0; while (off(w) > lim) w += 4;
    return { L, at, lim, gate: g, open: [i0 + w / T.ds, i0 + (L - w) / T.ds] };
  };
  /* Where the dealer's cart is: s steps after the start line, off beside the middle */
  const cart = (T, t, lap, tl) => { const run = lap < 1 ? 0 : lap === 1 ? Math.min(430, 72 * (t - tl)) : 430, s = 70 + run / T.ds, hw = T.hw[(s | 0) % T.N], edge = hw - 17, k = lap < 1 || run >= 430 ? 1 : 0, u = lap === 1 ? smooth(Math.min(run, 430 - run) / 90) : 0, off = lerp(edge, EXACT.sin(run * 0.019) * hw * 0.42, u); return { s, off, still: k }; };
  const smooth = (v) => (v <= 0 ? 0 : v >= 1 ? 1 : v * v * (3 - 2 * v));

  group({
    id: 'oldtown', pace: 1.01, cup: ['Κύπελλο Παλιάς πόλης', 'Old town cup'], train, along,
    region: {
      name: ['Παλιά πόλη', 'Old town'], info: ['Απόγευμα κάτω από την Ακρόπολη. Σκαλάκια, γάτες, γιασεμί.', 'Afternoon under the Acropolis. Steps, cats, jasmine.'], power: 406, skill: 0.823, band: 1, map: 'plaka', chest: ['paneri', 'baoulo', 'baoulo'],
      events: [['race', 'plaka', 2, '', 'lead'], ['drift', 'anafiotika', 2, '', 1700, 3200, 5600], ['deliver', 'monastiraki', 1, '', 36], ['race', 'anafiotika', 2, 'r', 'clean', 2], ['elim', 'plaka', 0, 'n', 'props', 3], ['race', 'monastiraki', 2, 'w', 'dry'], ['duel', 'monastiraki', 2, 'r', 'clean', 2, 'chain', 4]],
    },
    boss: {
      car: 'laterna', col: '#7c1730', trim: '#e6b440', name: ['Μαντάμ Ευδοκία', 'Madame Evdokia'], job: ['παλαιοπώλισσα', 'antique dealer'],
      face: { skin: '#ecc3a2', hair: '#b4552e', hat: 'curls', glasses: 1, cheeks: 1, shirt: '#e6b440' },
      hi: ['Αυτό το τιμόνι είναι του 1920. Κι εγώ λίγο νεότερη.', 'This steering wheel is from 1920. I am a little younger.'],
      lose: ['Σε έκοψα για αντίκα και βγήκες αυθεντικός θησαυρός. Πάρε τη Λατέρνα, αλλά γύρνα την απαλά.', 'I took you for an antique and you turned out a real treasure. Take the Laterna, but crank it gently.'],
      win: ['Στο Μοναστηράκι τα πάντα παζαρεύονται. Η πρώτη θέση όχι.', 'In Monastiraki you can haggle over anything. Not over first place.'],
    },
    cars: [{ id: 'laterna', r: 2, st: [44, 47, 52, 55, 46], slide: 1.06, mass: 1.05, col: '#7c1730', trim: '#dc9c2c', name: ['Λατέρνα', 'The Laterna'], info: ['Όσο πατάς γκάζι, τόσο πιο γρήγορα παίζει. Στις στροφές χορεύει μόνη της.', 'The more gas you give, the faster it plays. In the bends it dances by itself.'] }],
    tracks: [
      { id: 'plaka', theme: 'oldplaka', half: 90, run: 30, grip: 1, seed: 301, pads: 2, name: ['Πλάκα', 'Plaka'],
        pts: [[950, 1000, 1.12], [1500, 990, 1.18], [2200, 1000, 1.18], [2850, 1010, 1.1], [3250, 1040, 0.98], [3480, 1170, 0.92], [3560, 1420, 0.9], [3560, 1680, 0.9], [3700, 1900, 0.92], [3950, 1880, 0.92], [4080, 1660, 0.92], [4090, 1380, 0.92], [4220, 1120, 0.95], [4520, 1010], [4860, 1030, 1.05], [5090, 1200, 1.1], [5130, 1500, 1.05], [4980, 1760, 0.95], [4740, 1960, 0.92], [4700, 2240, 0.92], [4900, 2480, 0.95], [4980, 2760], [4830, 3040, 1.05], [4500, 3120, 1.15], [4120, 3060, 1.2], [3860, 2860, 1.1], [3700, 2560, 0.92], [3420, 2380, 0.9], [3140, 2400, 0.9], [2900, 2240, 0.9], [2860, 1940, 0.9], [2800, 1660, 0.92], [2560, 1470], [2280, 1520, 0.98], [2140, 1760, 0.92], [2130, 2080, 0.92], [2120, 2400, 0.92], [1960, 2640, 0.95], [1660, 2700, 0.95], [1380, 2620, 0.95], [1100, 2700], [820, 2760, 1.05], [540, 2600, 1.1], [420, 2300, 1.2], [400, 1900, 1.2], [410, 1480, 1.2], [480, 1160, 1.05], [680, 1020, 1.05]] },
      { id: 'anafiotika', theme: 'oldanafi', half: 72, run: 24, grip: 0.98, seed: 302, pads: 1, name: ['Αναφιώτικα', 'Anafiotika'], spots: [[855, 1212, 'oldsteps', 380, 62, 2.144]],
        pts: [[1500, 2100, 1.12, 0], [2050, 2110, 1.14], [2700, 2100, 1.14], [3250, 2095, 1.1, 0], [3560, 2130], [3700, 2330, 0.92], [3700, 2650, 0.92], [3710, 2950, 0.92, 10], [3860, 3160, 0.95], [4120, 3160], [4260, 2960, 0.95, 32], [4250, 2700, 0.9], [4380, 2480, 0.9, 62], [4640, 2440, 0.95], [4790, 2250], [4720, 2000, 0.92, 92], [4500, 1860, 0.88], [4420, 1620, 0.88], [4580, 1420, 0.9, 124], [4800, 1290, 0.95], [4860, 1040], [4700, 810, 1.05, 152], [4420, 740], [4180, 840, 0.92], [3960, 980, 0.9], [3720, 900, 0.9, 164], [3600, 680, 0.9], [3380, 520, 0.95], [3060, 470, 1.05, 168], [2560, 470, 1.12], [2080, 480, 1.1], [1700, 430, 0.95, 168], [1400, 510, 0.9, 164], [1170, 730, 0.92, 152], [970, 1030, 0.95], [770, 1340, 0.95], [560, 1670, 0.95, 22], [360, 1900, 0.98, 8], [290, 2180, 1.02], [440, 2430], [740, 2450, 0.95, 0], [960, 2250, 0.92], [1160, 2110, 0.98]] },
      { id: 'monastiraki', theme: 'oldmona', half: 94, run: 32, grip: 1.02, seed: 303, pads: 2, name: ['Μοναστηράκι', 'Monastiraki'],
        pts: [[1300, 900, 1.1], [2000, 890, 1.12], [2700, 900, 1.12], [3400, 900, 1.08], [3800, 940], [3990, 1120, 0.95], [4000, 1420, 0.95], [3880, 1640, 0.92], [3600, 1700, 0.9], [3400, 1860, 0.92], [3200, 2050, 0.95], [2880, 2180], [2500, 2330], [2120, 2480], [1780, 2600, 0.95], [1510, 2790, 0.92], [1470, 3090, 0.95], [1420, 3380, 1.1], [1600, 3620, 1.25], [1960, 3660, 1.3], [2280, 3520, 1.1], [2430, 3260, 0.92], [2700, 3170, 0.9], [2900, 3360, 0.92], [3140, 3520, 0.95], [3460, 3430], [3600, 3140], [3480, 2820, 0.95], [3240, 2660, 0.95], [2980, 2540], [2720, 2280], [2440, 2010], [2200, 1800, 0.95], [1960, 1660, 0.9], [1660, 1640, 0.9], [1460, 1800, 0.9], [1220, 1900, 0.95], [920, 1860], [680, 1660, 1.15], [600, 1380, 1.3], [680, 1100, 1.25], [960, 930, 1.15]] },
    ],
    slips: { oldrug: [0.72, 0.3], oldlime: [0.45, 0.15], oldsteps: [0.92, 0.12] },
    play: {
      /* Lap 1: it waits in its archway and hoots. Then it drives along the street when the leader is about to come, and the hats of its guests blow away */
      plaka(R, T) {
        const Q = train(T), S = { solids: [0, 1, 2, 3].map((k) => ({ kind: 'oldtrain', l: k ? 50 : 54, w: 27, x: 0, y: 0, a: 0, vx: 0, vy: 0, off: true, sound: 'car' })), Q, u: Q.gate - 12, lap: 0, tl: 0, hats: 0, step(dt, t, lap) { const S = this;
          if (lap !== S.lap) { S.lap = lap; S.tl = t; S.hoot = 0; }
          const wait = T.rev ? 0.6 : 19.5, v = 112, go = lap < 1 ? -1 : (t - S.tl) - wait; S.u = go < 0 ? Q.gate - 12 : Q.gate - 12 + go * v; const moving = go >= 0 && S.u < Q.L + 230;
          S.solids.forEach((q, k) => { const u = S.u - k * WAGON, p = Q.at(u); q.x = p.x; q.y = p.y; q.a = p.a; q.vx = moving ? EXACT.cos(p.a) * v : 0; q.vy = moving ? EXACT.sin(p.a) * v : 0; q.off = !moving || u < 0 || u > Q.L || p.off > Q.lim - 8; });
          const when = lap < 1 ? (T.rev ? 3 : 20) : wait - 0.5, tt = lap < 1 ? t : t - S.tl; if ((S.hoot || 0) < 2 && tt > when + (S.hoot || 0) * 1.1) { S.hoot = (S.hoot || 0) + 1; const p = Q.at(Q.gate); R.me.ev.push(['cue', 'horn-moped', p.x, p.y, 0.9]); if (S.hoot === 1 && lap === 1) R.me.ev.push(['say', ['Τρενάκι δεξιά!', 'Little train on the right!']]); }
          while (lap >= 1 && S.hats < 6 && S.u > 330 + S.hats * 95 && S.u < Q.L) { const p = along(T, Q.open[0] + (150 + S.hats * 95) / T.ds, T.hw[0] * (S.hats % 2 ? 0.05 : -0.34)); R.props.push({ x: p.x, y: p.y, a: S.hats * 1.7, v: 0, kind: 'oldhat', r: 7, vx: 0, vy: 0, w: 0, moved: false }); S.hats++; }
        } }; return S;
      },
      /* The bucket of the whitewasher: full, then tipped over, then the cat has walked through it */
      anafiotika(R, T) {
        const i = nearOf(T, 2330, 474), side = (T.ny[i] < 0 ? 1 : -1), S = { solids: [], i, side, lap: 0, tl: 0, pool: null, step(dt, t, lap) { const S = this;
          if (lap !== S.lap) { S.lap = lap; S.tl = t; } if (lap < 1) return; if (!S.pool) { const p = beside(T, i, side * T.hw[i] * 0.52); S.pool = { kind: 'oldlime', x: p.x, y: p.y, a: p.a, rx: 20, ry: 14, k: 1.4 }; R.patches.push(S.pool); R.me.ev.push(['cue', 'pot', p.x, p.y, 0.9]); R.me.ev.push(['cue', 'cat', p.x, p.y, 0.9]); }
          const g = smooth((t - S.t0) / 1.6) || 0; if (S.t0 == null) S.t0 = t; S.pool.rx = 20 + 42 * g + (lap > 1 ? 14 : 0); S.pool.ry = 14 + 16 * g + (lap > 1 ? 4 : 0);
        } }; return S;
      },
      /* The junk dealer's cart: loaded, then zigzagging and losing chairs, then empty. And four rugs that stick to whoever drives over them */
      monastiraki(R, T) {
        const rug = (x, y, k, c) => { const i = nearOf(T, x, y), p = beside(T, i, T.hw[i] * k); return { x: p.x, y: p.y, a: p.a + 0.2 * c - 0.3, c, who: null, t: -9, p: null }; };
        const S = { solids: [{ kind: 'oldcart', l: 58, w: 27, x: 0, y: 0, a: 0, vx: 0, vy: 0, sound: 'car' }], lap: 0, tl: 0, chairs: 0, rugs: [rug(1280, 1880, 0.3, 0), rug(2650, 2280, -0.35, 1), rug(1900, 2560, 0.3, 2), rug(2760, 3230, 0.3, 3), rug(3995, 1300, -0.3, 4), rug(660, 1560, 0.35, 5)], step(dt, t, lap) { const S = this;
          if (lap !== S.lap) { S.lap = lap; S.tl = t; S.called = 0; } const c = cart(T, t, lap, S.tl), d = cart(T, t + 0.1, lap, S.tl), p = along(T, c.s, c.off), e = along(T, d.s, d.off), q = S.solids[0], far = EXACT.hypot(e.x - p.x, e.y - p.y); q.x = p.x; q.y = p.y; q.vx = (e.x - p.x) * 10; q.vy = (e.y - p.y) * 10; q.a = far > 1 ? EXACT.atan2(e.y - p.y, e.x - p.x) : p.a; S.s = c.s;
          if (!S.called && (lap ? t - S.tl > 0.1 : t > 1.5)) { S.called = 1; if (lap < 2) { R.me.ev.push(['cue', 'horn-car', p.x, p.y, 0.7]); R.me.ev.push(['say', lap ? ['Παλιατζής! Όλα τα παίρνω!', 'Junk man! I take everything!'] : ['Ό,τι παλιό αγοράζω!', 'I buy anything old!']]); } }
          if (lap === 1 && S.chairs < 6 && t - S.tl > 0.7 + S.chairs * 0.85) { const b = S.chairs++ % 2 ? 1 : -1; R.props.push({ x: p.x - EXACT.cos(q.a) * 40, y: p.y - EXACT.sin(q.a) * 40, vx: -T.nx[p.i] * 40 * b - q.vx * 0.4, vy: -T.ny[p.i] * 40 * b - q.vy * 0.4, a: S.chairs * 1.3, w: 5 * b, v: 0, kind: 'chair', r: 9, moved: false }); }
          for (const r of S.rugs) {
            if (r.who) { const o = r.who; if (t - r.t > 2.4 || o.out || o.h > 0.05) { R.patches = R.patches.filter((z) => z !== r.p); r.p = r.who = null; r.t = t; const i = nearOf(T, r.x, r.y), m = T.hw[i] * 0.6, k = clamp((r.x - T.x[i]) * T.nx[i] + (r.y - T.y[i]) * T.ny[i], -m, m), z = beside(T, i, k); r.x = z.x; r.y = z.y; } else { r.x = o.x; r.y = o.y; r.a = o.a; r.p.x = o.x; r.p.y = o.y; r.p.a = o.a; } continue; }
            if (t - r.t < 2.5) continue; for (const o of R.cars) if (!o.out && !(o.h > 0.05) && o.speed > 90 && Math.abs(o.x - r.x) < 30 && Math.abs(o.y - r.y) < 30 && EXACT.hypot(o.x - r.x, o.y - r.y) < 28) { r.who = o; r.t = t; r.p = { kind: 'oldrug', x: o.x, y: o.y, a: o.a, rx: 30, ry: 22, k: 1 }; R.patches.push(r.p); if (o === R.me) R.me.ev.push(['say', ['Σου έμεινε το χαλί!', 'You kept the rug!']]); break; }
          }
        } }; return S;
      },
    },
  });
}

/* Chapter 2, Nights: neon in Gazi, the bends of Lycabettus above the lit city, and a road that runs between an open-air cinema and its screen. Always dark. */
{
  /* A place that lies `on` units further along the road than step i, and `off` beside its middle */
  const along = (T, i, on, off) => { const f = i + on / T.ds, k = Math.floor(f), u = f - k, a = ((k % T.N) + T.N) % T.N, b = (a + 1) % T.N, A = beside(T, a, off), B = beside(T, b, off); return { x: A.x + (B.x - A.x) * u, y: A.y + (B.y - A.y) * u, a: T.ang[a] + wrapA(T.ang[b] - T.ang[a]) * u, i: a }; };
  const say = (R, el, en, hot, len) => R.me.ev.push(['say', [el, en], hot, len || 1.8]), cue = (R, n, q, k) => R.me.ev.push(['cue', n, q.x, q.y, k || 1]);
  const once = (S, k, on) => { if (!on || S.told[k]) return false; S.told[k] = 1; return true; };
  /* When the leader had done n laps. Everything else is counted from there. */
  const laps = (S, t, lap) => { while (S.at.length <= lap) S.at.push(t); return (n) => (S.at.length > n ? t - S.at[n] : -1); };

  group({
    id: 'nights', pace: 0.988, cup: ['Κύπελλο Νύχτας', 'Night cup'],
    region: { name: ['Νύχτα', 'Nights'], info: ['Νέον, βρεγμένη άσφαλτος και κόσμος που δεν κοιμάται.', 'Neon, wet asphalt and people who never sleep.'], power: 418, skill: 0.866, band: 1, map: 'lykavittos', chest: ['paneri', 'baoulo', 'baoulo'],
      events: [['race', 'gkazi', 2, '', 'lead'], ['drift', 'lykavittos', 2, '', 500, 1400, 2700], ['race', 'sinema', 3, '', 'clean', 2], ['elim', 'gkazi', 0, 'r', 'drift', 2500], ['deliver', 'sinema', 2, 'r', 60], ['race', 'lykavittos', 2, 'rg', 'gap', 2], ['duel', 'gkazi', 3, 'w', 'clean', 2, 'chain', 5]] },
    boss: { car: 'glafka', col: '#16181f', trim: '#ff3fa4', name: ['DJ Κουκουβάγια', 'DJ Owl'], job: ['παίζει από τα μεσάνυχτα', 'on the decks since midnight'], face: { skin: '#c98f68', hair: '#2a2030', hat: 'curls', eyes: 'shades', shirt: '#ff3fa4' },
      hi: ['Στις πέντε το πρωί αρχίζει το καλό.', 'The good part starts at five in the morning.'], lose: ['Μου χάλασες τον ρυθμό. Πάρε τη Γλαύκα, βλέπει καλύτερα από μένα στο σκοτάδι.', 'You broke my rhythm. Take the Owl, she sees better in the dark than I do.'], win: ['Εσύ νύσταξες. Εγώ μόλις ξύπνησα.', 'You got sleepy. I only just woke up.'] },
    cars: [{ id: 'glafka', r: 2, st: [58, 50, 52, 50, 34], slide: 1.04, mass: 1.05, col: '#16181f', trim: '#ff3fa4', name: ['Γλαύκα', 'The Owl'], info: ['Μαύρη, αθόρυβη, με δύο τεράστια μάτια', 'Black, silent, with two enormous eyes'] }],
    tracks: [
      { id: 'gkazi', theme: 'nitegazi', half: 96, run: 32, grip: 0.98, seed: 501, pads: 2, name: ['Γκάζι', 'Gazi'], spots: [[1500, 2972, 'nitewet', 90, 44, 0.05], [3500, 480, 'nitewet', 80, 40, 0.1]],
        pts: [[900, 520, 1.15], [1700, 440, 1.25], [2600, 430, 1.25], [3400, 470, 1.15], [4050, 640], [4350, 1080], [4180, 1560], [3650, 1720, 0.85], [3180, 1480, 0.8], [2760, 1200, 0.8], [2280, 1180, 0.8], [1960, 1480, 0.85], [2080, 1900, 0.9], [2600, 2120], [3300, 2180, 1.15], [4000, 2260, 1.15], [4420, 2620], [4200, 3060], [3600, 3160], [2800, 3020, 1.05], [2000, 2960, 1.1], [1250, 2980], [720, 2760, 0.95], [560, 2200, 0.95], [800, 1740, 0.9], [760, 1300, 0.9], [420, 960, 0.95], [520, 620, 1.05]] },
      { id: 'lykavittos', theme: 'nitehill', half: 92, run: 32, grip: 0.98, seed: 502, pads: 1, name: ['Λυκαβηττός', 'Lycabettus'],
        pts: [[700, 3000, 1, 8], [1500, 3060, 1.1, 0], [2400, 3080, 1.1, 0], [3300, 3020, 1, 14], [3820, 2820, 1, 34], [3820, 2480, 0.95, 62], [3300, 2400, 0.95, 88], [2400, 2480, 1, 122], [1700, 2440, 0.95, 150], [1420, 2160, 0.95, 172], [1760, 1920, 0.95, 194], [2500, 1960, 1, 226], [3200, 1860, 0.95, 258], [3440, 1560, 0.95, 280], [3100, 1280, 1, 304], [2900, 940, 1, 326], [2500, 700, 1.1, 342], [1900, 640, 1.1, 346], [1250, 760, 1.05, 330], [760, 1160, 1.05, 282], [560, 1720, 1.1, 196], [420, 2300, 1.1, 104], [420, 2760, 1.05, 34]] },
      { id: 'sinema', theme: 'nitecine', half: 90, run: 32, grip: 1, seed: 503, pads: 1, name: ['Θερινό σινεμά', 'Open-air cinema'],
        pts: [[900, 2900], [1700, 2960, 1.1], [2500, 2940, 1.15], [3300, 2960, 1.1], [4180, 2860], [4600, 2400], [4420, 1840, 0.9], [3760, 1700, 0.85], [3160, 1520, 0.9], [2980, 980], [2760, 520], [2380, 360, 1.15], [1960, 480, 1.05], [1740, 1000], [1740, 1640, 0.95], [1400, 1980, 0.85], [980, 1740, 0.85], [900, 1160, 0.9], [520, 720, 0.9], [100, 1060], [80, 1800, 1.05], [280, 2500]] },
    ],
    patch: { nitegazi: ['nitewet', 2], nitehill: ['nitewet', 1], nitecine: ['nitewet', 1] }, slips: { nitewet: [0.62, 0.1], nitepop: [0.6, 0.45], nitecorn: [0.56, 0.4] }, dark: ['nitegazi', 'nitehill', 'nitecine'],

    play: {
      /* A mirror ball as big as a car hangs over the road. First it creaks. In the second lap the chain breaks and it rolls to and fro across the road. In the third it leans on the railings and goes on turning. */
      gkazi(R, T) {
        const i = nearOf(T, 3000, 2150), a = T.ang[i], A = T.hw[i] - 38, flip = T.rev ? -1 : 1, q = { kind: 'niteball', sound: 'barrel', l: 44, w: 44, a, x: 0, y: 0, vx: 0, vy: 0, off: true }, S = { solids: [q], at: [0], told: {}, i, h: 92, u: 0, v: 0, mode: 0 };
        const put = (u, v, vu) => { q.x = T.x[i] + T.nx[i] * u * flip + EXACT.cos(a) * v * flip; q.y = T.y[i] + T.ny[i] * u * flip + EXACT.sin(a) * v * flip; q.vx = T.nx[i] * vu * flip; q.vy = T.ny[i] * vu * flip; S.u = u; S.v = v; }; put(0, 0, 0);
        S.step = (dt, t, lap) => {
          const since = laps(S, t, lap), e = since(1) - 8.4, z = since(2) - 1, W = 0.92; if (once(S, 'a', t > 9)) { say(R, 'Η ντισκομπάλα τρίζει…', 'The mirror ball is creaking…'); cue(R, 'barrier-snap', q, 0.5); }
          if (e < 0) { S.h = 92; q.off = true; put(0, 0, 0); return; }
          if (e < 1.3) { const n = e < 0.62 ? 92 * (1 - (e / 0.62) ** 2) : 26 * EXACT.sin(((e - 0.62) / 0.68) * Math.PI); S.h = Math.max(0, n); S.mode = 1; q.off = S.h > 30; if (once(S, 'b', true)) { say(R, 'Έσπασε η αλυσίδα!', 'The chain broke!', true); cue(R, 'glass-crack', q, 1); cue(R, 'crowd-ooh', q, 1); } return; }
          S.h = 0; q.off = false; const s = e - 1.3; if (z < 0) { put(A * EXACT.sin(s * W), 120 * EXACT.sin(s * 0.31), A * W * EXACT.cos(s * W)); S.mode = 1; return; }
          if (!S.from) S.from = [S.u, S.v]; const k = smooth(z / 2.2), side = S.from[0] < 0 ? -1 : 1, to = side * (T.hw[i] + 12); put(lerp(S.from[0], to, k), S.from[1], z < 2.2 ? ((to - S.from[0]) / 2.2) : 0); S.mode = 2; if (once(S, 'c', true)) say(R, 'Η μπάλα πήγε για ύπνο. Το πάρτι όχι.', 'The ball went to bed. The party did not.');
        }; return S;
      },
      /* The city goes dark while one is at the top, and comes back quarter by quarter. A cart with grilled corn gets away from its owner and runs down the hill. */
      lykavittos(R, T) {
        const i = nearOf(T, 700, 1240), down = T.rev ? -1 : 1, END = 1330, q = { kind: 'nitecart', sound: 'crate', l: 34, w: 22, a: 0, x: 0, y: 0, vx: 0, vy: 0, off: true }, S = { solids: [q], at: [0], told: {}, out: -1, roll: 0, cobs: null };
        const at = (on, off) => along(T, i, on * down, off * down), stall = along(T, i, -60 * down, -(T.lim[i] + 30) * down); q.x = stall.x; q.y = stall.y; q.a = stall.a; S.stall = stall;
        S.step = (dt, t, lap) => {
          const since = laps(S, t, lap); S.out = since(1) - 5; if (S.out > 0 && once(S, 'a', true)) { say(R, 'Έπεσε το ρεύμα!', 'Power cut!', true); cue(R, 'lose', q, 0.5); } if (S.out > 13 && once(S, 'b', true)) { say(R, 'Ήρθε! Ζήτω!', 'It is back! Hooray!'); cue(R, 'crowd-ooh', R.me, 0.8); }
          const e = T.rev ? t - 11 : since(1) - 16; if (e < 0) return; const l = e < 5 ? 18 * e * e : 450 + 180 * (e - 5), s = Math.min(END, l), v = l < END ? Math.min(180, 36 * e) : 0; S.roll = s;
          if (once(S, 'c', true)) say(R, 'Το καρότσι με τα καλαμπόκια! Πιάστε το!', 'The corn cart! Catch it!', true);
          const w = s < END - 160 ? EXACT.sin(s / 150) * T.hw[i] * 0.42 : 0, k = smooth((s - END + 160) / 160), p = at(s, lerp(w * 1, T.hw[i] + 14, k)), last = Math.min(e, 0.2); q.off = e < 0.2; q.x = p.x; q.y = p.y; q.a = p.a + (T.rev ? Math.PI : 0) + (v ? EXACT.cos(s / 150) * 0.3 * down : 0.7); q.vx = EXACT.cos(q.a) * v; q.vy = EXACT.sin(q.a) * v;
          if (!S.cobs && s >= END) { const c = at(END - 40, T.hw[i] * 0.45); S.cobs = { kind: 'nitecorn', x: c.x, y: c.y, a: c.a, rx: 92, ry: 34, k: 1.2 }; R.patches.push(S.cobs); cue(R, 'crate', q, 1); }
        }; return S;
      },
      /* The popcorn machine of the cinema works too well. And a van brings the second half of the film, always a little late. */
      sinema(R, T) {
        const i = nearOf(T, 3480, 2935), out = T.rev ? 1 : -1, q = { kind: 'nitevan', l: 46, w: 21, a: 0, x: 0, y: 0, vx: 0, vy: 0 }, S = { solids: [q], at: [0], told: {}, i, pops: [] };
        const start = nearOf(T, 900, 1300), V = 215, heap = (on, off, rx, ry) => { const p = along(T, i, on * (T.rev ? -1 : 1), off * -out); const z = { kind: 'nitepop', x: p.x, y: p.y, a: p.a, rx, ry, k: 0.7 + S.pops.length }; S.pops.push(z); R.patches.push(z); };
        S.step = (dt, t, lap) => {
          const since = laps(S, t, lap), p = along(T, start, V * t, T.hw[start] * 0.42), v = p.a; q.x = p.x; q.y = p.y; q.a = v; q.vx = EXACT.cos(v) * V; q.vy = EXACT.sin(v) * V;
          if (once(S, 'a', t > 12)) { heap(0, -T.hw[i] * 0.46, 96, 38); say(R, 'Το ποπ κορν ξεχείλισε!', 'The popcorn is boiling over!', true); cue(R, 'plates', S.pops[0], 0.4); } if (once(S, 'b', since(1) > 6)) heap(210, T.hw[i] * 0.48, 84, 36);
          const m = R.me; if (!T.rev && m.lap >= 1 && Math.abs(m.x - 2830) < 180 && m.y > 2700 && once(S, 'c', true)) { say(R, '«Κάτω το κεφάλι, δεν βλέπουμε!»', '“Heads down, we cannot see!”'); cue(R, 'crowd-ooh', m, 0.7); }
        }; return S;
      },
    },
  });
}

/* ---------- hills: the mountains of Attica. Parnitha with its mist and its deer, a marble quarry in steps, the dam of the lake. ---------- */
{
  /* When a lap began: the time of the first car over the line. m: how many laps the leader has behind him */
  /* (R.play is a copy of what a play returns, so a step keeps its notes there and not in its own S) */
  const laps = (S) => (t, lap) => { while (S.mark.length <= lap) S.mark.push(t); };
  /* About when the first car comes to a place in lap n: a lap takes LAP seconds */
  const due = (S, T, i, n, LAP) => (S.mark[n] == null ? 1e9 : S.mark[n] + (i / T.N) * LAP);
  const out = (T, i, x, y) => ((x - T.x[i]) * T.nx[i] + (y - T.y[i]) * T.ny[i] > 0 ? 1 : -1);   // on which side of the road a place lies
  const say = (R, a, b, hot, len) => R.me.ev.push(['say', [a, b], hot, len]), cue = (R, n, x, y, v) => R.me.ev.push(['cue', n, x, y, v || 1]);

  /* Parnitha. A pine that somebody is cutting falls across half of the road in lap 2, in lap 3 it lies there as firewood and the sawdust is slippery. The deer touch nobody: they start when the player's own car is near. */
  const parnitha = (R, T) => {
    const i = nearOf(T, 1960, 618), sd = out(T, i, 1960, 300), e = T.lim[i], p = beside(T, i, sd * (e - 58)), ks = [[2900, 620], [2980, 1905], [1060, 1245]].map(([x, y]) => nearOf(T, x, y)), S = { mark: [0], solids: [{ kind: 'fallen', sound: 'crate', off: true, l: 124, w: 20, x: p.x, y: p.y, a: T.ang[i] + Math.PI / 2 + 0.12, vx: 0, vy: 0 }], tree: { i, sd, x: T.x[i], y: T.y[i], down: 1e9, gone: 1e9 }, ks, jumps: [null, null, null], leapt: [-1, -1, -1] }, on = laps(S);
    S.step = (dt, t, lap) => {
      const S = R.play; on(t, lap); const W = S.tree, q = S.solids[0], D = due(S, T, i, 1, 29) - 3.4; if (lap >= 1 && t >= D && W.down > 1e8) { W.down = t; cue(R, 'barrier-snap', W.x, W.y, 1.2); if (Math.abs(((i - R.me.idx + T.N) % T.N) * T.ds) < 2600) say(R, 'Πέφτει δέντρο! Πέρνα από την άλλη.', 'Tree falling! Take the other side.', true, 2); }
      if (W.down < 1e8 && !W.hit && t > W.down + 1.1) { W.hit = 1; cue(R, 'rocks', W.x, W.y, 1); } if (lap >= 2 && t > S.mark[2] + 1 && W.gone > 1e8) { W.gone = t; R.patches.push({ kind: 'hlneedle', x: p.x, y: p.y, a: T.ang[i], rx: 74, ry: 40, k: 2 }); } q.off = !(t > W.down + 1 && W.gone > 1e8);
      const c = R.me; ks.forEach((k, n) => { const gap = ((k - c.idx + T.N) % T.N) * T.ds; if (c.lap < 0 || S.leapt[n] === c.lap || c.speed < 70 || gap <= 0 || gap > c.speed * 1.02 + 60) return; S.leapt[n] = c.lap; S.jumps[n] = { t }; if (!S.told) { S.told = 1; say(R, 'Ελάφι! Πετάει, μη φοβάσαι.', 'Deer! It flies, do not worry.', false, 1.6); } if (!n) cue(R, c.lap > 1 ? 'crowd-ooh' : 'opa', T.x[k], T.y[k], 0.8); });
    }; return S;
  };

  /* The quarry. A sculptor carves a car out of one block, a bit more every lap. In lap 2 they blast: a siren, then marble on the outer half of the road. Two lorries creep along, on the right, but never where the fast line runs. */
  const latomeio = (R, T) => {
    const i = nearOf(T, 4100, 1700), sd = out(T, i, 4600, 1700), W = T.lim[i], rock = [[-36, 84, 46, 40, 0.3], [30, 104, 54, 44, -0.4], [-4, 44, 40, 34, 0.9], [66, 58, 30, 28, 0.2]].map(([u, v, l, w, a]) => { const q = beside(T, i + Math.round(u / T.ds), sd * (v + W - 184)); return { kind: 'fallen', sound: 'stone', off: true, l, w, a: q.a + a, x: q.x, y: q.y, vx: 0, vy: 0 }; });
    const VAN = 50, from = T.rev ? [322, 800] : [120, 612], lorry = from.map(() => ({ kind: 'digger', sound: 'digger', l: 86, w: 36, x: 0, y: 0, a: 0, vx: 0, vy: 0 })), N = T.N, lane = Array.from({ length: N }, (_, k) => { let m = 0; for (let q = -40; q <= 40; q += 8) m += T.line[(k + q + N) % N]; return m > 280 ? -78 : 78; }), S = { mark: [0], solids: lorry.concat(rock), lorry, rock, i, blast: 1e9, warn: 1e9, at: { x: T.x[i], y: T.y[i], sd } }, on = laps(S);
    S.step = (dt, t, lap) => {
      const S = R.play; on(t, lap); lorry.forEach((q, n) => { const u = from[n] + (Math.min(t, 104) * VAN) / T.ds, a = Math.floor(u) % T.N, b = (a + 1) % T.N, f = u - Math.floor(u), go = t < 104 ? VAN : 0; let o = 0; for (let k = -24; k <= 24; k += 6) o += lane[(a + k + N) % N] / 9; q.x = lerp(T.x[a], T.x[b], f) + T.nx[a] * o; q.y = lerp(T.y[a], T.y[b], f) + T.ny[a] * o; q.a = T.ang[a]; q.vx = EXACT.cos(q.a) * go; q.vy = EXACT.sin(q.a) * go; });
      const D = due(S, T, i, 1, 28) - 2.6; if (lap >= 1 && S.warn > 1e8 && t > D - 2.4) { S.warn = t; cue(R, 'horn-truck', S.at.x, S.at.y, 1.3); say(R, '«Βάρδα φουρνέλο!» Μείνε μέσα.', '“Fire in the hole!” Keep to the inside.', true, 2.2); }
      if (S.warn < 1e8 && S.blast > 1e8 && t > S.warn + 2.4) { S.blast = t; cue(R, 'volcano', S.at.x, S.at.y, 1); cue(R, 'rocks', S.at.x, S.at.y, 1.2); R.patches.push({ kind: 'hldust', x: rock[2].x, y: rock[2].y, a: T.ang[i], rx: 92, ry: 58, k: 1 }); }
      for (const q of rock) q.off = t < S.blast + 0.55;
    }; return S;
  };

  /* The dam. A seaplane fills up on the lake in lap 1, in lap 2 it washes the road on the crest, and from then on the water runs down the dam and over the ford of the lower road, under a rainbow. */
  const fragma = (R, T) => {
    const i = nearOf(T, 2790, 1484), sd = out(T, i, 2790, 900), f = nearOf(T, 1700, 2142), wet = [[-56, 34], [30, 52], [104, 20]].map(([u, v]) => { const q = beside(T, i + Math.round(u / T.ds), sd * v); return { kind: 'hlwet', x: q.x, y: q.y, a: q.a, rx: 74, ry: 40, k: u * 0.1, crest: 1 }; }), ford = [-88, 0, 88].map((v, n) => { const q = beside(T, f + n - 1, v); return { kind: 'hlwet', x: q.x, y: q.y, a: q.a + Math.PI / 2, rx: 56, ry: 44, k: n }; });
    const S = { mark: [0], solids: [], i, f, sd, drops: [], open: 1e9, wet, ford }, on = laps(S);
    S.step = (dt, t, lap) => {
      const S = R.play; on(t, lap); const n = lap, D = due(S, T, i, n, 28) - 1.7; if (n >= 1 && S.said !== n && t > D - 2.2) { S.said = n; S.fly = D; cue(R, 'plane', T.x[i], T.y[i], 1.2); if (n < 3) say(R, 'Άσκηση! Ρίχνει μόνο νερό.', 'A drill! It only drops water.', true, 2); }
      if (S.fly && !S.drops[n] && t > S.fly) { S.drops[n] = S.fly; for (const q of wet) if (!R.patches.includes(q)) R.patches.push(q); cue(R, 'splash', T.x[i], T.y[i], 1.4); }
      if (S.open > 1e8 && lap >= 1 && t > S.mark[1] + 5) { S.open = t; for (const q of ford) R.patches.push(q); cue(R, 'wave', T.x[f], T.y[f], 1); }
    }; return S;
  };

  group({
    id: 'hills', pace: 1.06, cup: ['Κύπελλο Βουνών', 'Mountain cup'],
    region: { name: ['Βουνά της Αττικής', 'Mountains of Attica'], info: ['Ομίχλη, πεύκα και άσπρη σκόνη. Μισή ώρα από το κέντρο και είσαι αλλού.', 'Mist, pines and white dust. Half an hour from the centre and you are elsewhere.'], power: 430, skill: 0.82, band: 1, map: 'parnitha', chest: ['paneri', 'baoulo', 'baoulo'],
      events: [['race', 'parnitha', 3, '', 'lead'], ['drift', 'latomeio', 2, '', 1000, 2000, 3800], ['race', 'fragma', 3, '', 'clean', 2], ['elim', 'parnitha', 0, 'rn', 'chain', 4], ['race', 'latomeio', 3, 'r', 'dry'], ['deliver', 'fragma', 2, 'rg', 66], ['duel', 'latomeio', 3, '', 'clean', 2, 'long', 2]] },
    boss: { car: 'penteli', col: '#f4f1ea', trim: '#c9a45c', name: ['Ο Μαρμαράς', 'The Marble Man'], job: ['μαρμαροτεχνίτης', 'marble carver'], face: { skin: '#d99a6c', hair: '#e8e8ea', hat: 'flat', hatCol: '#d9d4c8', stache: 1, beard: 1, eyes: 'squint', shirt: '#7a8a94' },
      hi: ['Ο παππούς του παππού μου έκοψε τον Παρθενώνα. Εσύ τι κόβεις;', 'My grandfather’s grandfather cut the Parthenon. And what do you cut?'], lose: ['Με έκανες σκόνη. Άσπρη, πεντελική. Πάρε την Πεντέλη, και στις κατηφόρες φρέναρε από χθες.', 'You turned me to dust. White, Pentelic. Take the Penteli, and downhill start braking yesterday.'], win: ['Το μάρμαρο θέλει υπομονή. Κι εσύ θέλεις λίγο σμίλεμα.', 'Marble takes patience. And you could do with a little chiselling.'] },
    cars: [{ id: 'penteli', r: 2, st: [48, 52, 46, 42, 56], slide: 0.94, mass: 1.9, col: '#f4f1ea', trim: '#c9a45c', name: ['Πεντέλη', 'Penteli'], info: ['Τέσσερις τόνοι μάρμαρο, δύο κολόνες για εξατμίσεις. Δεν στρίβει, πείθεται', 'Four tons of marble, two columns for exhausts. It does not turn, it is persuaded'] }],
    slips: { hlneedle: [0.7, 0.3], hldust: [0.62, 0.4], hlwet: [0.55, 0.3] }, patch: { hillwood: ['hlneedle', 3], hillcut: ['hldust', 5] },
    tracks: [
      { id: 'parnitha', theme: 'hillwood', margin: 680, half: 98, run: 40, grip: 0.95, seed: 611, pads: 2, name: ['Πάρνηθα', 'Parnitha'],
        pts: [[900, 2740], [1600, 2770], [2300, 2740], [2900, 2600], [3480, 2640], [3960, 2460], [4030, 2060], [3680, 1850], [3200, 1940], [2740, 1880], [2480, 1600], [2720, 1330], [3220, 1360], [3740, 1330], [4010, 1060], [3760, 770], [3200, 660], [2560, 600], [1920, 620], [1380, 530], [900, 610], [620, 920], [820, 1250], [1300, 1240], [1640, 1450], [1600, 1840], [1200, 2010], [740, 1950], [430, 2160], [480, 2540]] },
      { id: 'latomeio', theme: 'hillcut', margin: 740, half: 128, run: 56, grip: 0.84, seed: 621, pads: 2, name: ['Λατομείο', 'The quarry'],
        pts: [[1000, 2800], [1900, 2840], [2800, 2800], [3600, 2660], [4060, 2240], [4100, 1650], [3800, 1080], [3150, 800], [2300, 760], [1450, 800], [950, 1100], [820, 1650], [1180, 2120], [1900, 2240], [2700, 2200], [3260, 1950], [3240, 1520], [2700, 1330], [2000, 1400], [1300, 1430], [600, 1420], [220, 1750], [240, 2330], [520, 2700]] },
      { id: 'fragma', theme: 'hilldam', land: [[2520, 2560, 940], [1700, 2560, 900], [3350, 2560, 900], [2520, 6200, 4000], [900, 1900, 760], [4360, 1960, 760], [4600, 1020, 470], [900, 900, 620], [2525, 2080, 630], [1900, 2070, 570], [3150, 2070, 570], [2660, 560, 120], [5260, 1780, 420], [5820, 1790, 430], [180, 1780, 420], [-420, 1790, 430]], half: 92, run: 32, grip: 1, seed: 631, pads: 2, name: ['Φράγμα', 'The dam'], spots: [[1700, 2145, 'hlwet', 44, 52]],
        pts: [[1700, 1560, 0.9], [2250, 1484, 0.9], [2800, 1484, 0.9], [3350, 1560, 0.9], [3830, 1480], [4060, 1120], [4350, 760], [4790, 720], [5080, 1030], [4900, 1420], [5060, 1850], [4800, 2160], [4240, 2200, 1.15], [3550, 2170, 1.15], [2900, 2140, 1.15], [2250, 2130, 1.15], [1650, 2150, 1.15], [1060, 2260], [580, 2180], [390, 1820], [600, 1440], [360, 1040], [440, 560], [860, 250], [1340, 330], [1560, 700], [1250, 980], [1150, 1330]] },
    ],
    play: { parnitha, latomeio, fragma },
  });
}

/* Garages: the back side of the city. Kifisos with its traffic, the workshops with their oil and tyres, the ships of Elefsina */
{
  /* When the leader reaches the place s in this lap: the scenes start by that, never by who looks */
  const clock = (T, pace) => { let was = -1, t0 = 0; return (t, lap) => { if (lap !== was) { was = lap; t0 = t; } return (s) => t - t0 - s / pace; }; };
  const ahead = (T, a, b) => { let d = (b - a) % T.len; if (d < -T.len / 2) d += T.len; else if (d > T.len / 2) d -= T.len; return d; };
  /* A thing that drives along the road: s from the start, off beside its middle */
  const ride = (T, q, s, off, v) => { s = ((s % T.len) + T.len) % T.len; const f = s / T.ds, i = Math.floor(f) % T.N, j = (i + 1) % T.N, u = f - Math.floor(f), x = T.x[i] + T.nx[i] * off, y = T.y[i] + T.ny[i] * off, da = wrapA(T.ang[j] - T.ang[i]); q.x = x + (T.x[j] + T.nx[j] * off - x) * u; q.y = y + (T.y[j] + T.ny[j] * off - y) * u; q.a = T.ang[i] + da * u; q.vx = EXACT.cos(q.a) * v; q.vy = EXACT.sin(q.a) * v; q.along = s; if (q.i == null) q.i = i; };
  const cue = (R, n, q, k) => R.me.ev.push(['cue', n, q.x, q.y, k || 1]), say = (R, el, en, big, t) => R.me.ev.push(['say', [el, en], big, t]);
  /* A dog that runs along behind the fence, beside whoever watches. Only for the eye. from, to: map places of its yard, sd: which side of the road */
  const dogs = (R, T, yards) => yards.map(([x0, y0, x1, y1, side]) => { let a = nearOf(T, x0, y0) * T.ds, b = nearOf(T, x1, y1) * T.ds; if (ahead(T, a, b) < 0) { const c = a; a = b; b = c; } const i = nearOf(T, (x0 + x1) / 2, (y0 + y1) / 2), k = Math.sign((side[0] - T.x[i]) * T.nx[i] + (side[1] - T.y[i]) * T.ny[i]) || 1; return { a, b, k, s: a, v: 0, bark: 0 }; });
  const run = (R, T, list, dt, t) => { const c = R.me; for (const d of list) { const len = ahead(T, d.a, d.b), at = ahead(T, d.a, c.s), here = at > -420 && at < len + 160, want = here ? clamp(at + 34, 0, len) : 0, now = ahead(T, d.a, d.s), v = clamp((want - now) * 4, here ? -120 : -90, 640); d.v += (v - d.v) * Math.min(1, dt * 6); d.s = d.a + now + d.v * dt; d.on = here; if (here && t > d.bark) { d.bark = t + 1.1 + (Math.floor(t * 7) % 5) * 0.2; const i = Math.floor((((d.s % T.len) + T.len) % T.len) / T.ds) % T.N, p = beside(T, i, d.k * (T.lim[i] + 26)); cue(R, 'dog', p, 0.8); } } };

  const play = {
    /* Four lanes at one speed, so that the pattern never closes. [how far ahead, lane from right to left, what] */
    kifisos(R, T) {
      const V = 300, L = { ntal: [100, 27], cist: [96, 27], coach: [92, 27], truck: [88, 27], van: [47, 22], sedan: [45, 21], pickup: [46, 21], moped: [24, 9] }, C = ['#e8533f', '#2b6cb8', '#fffaf0', '#3aa564', '#ffc83d', '#c9ced6', '#8c5bd0', '#e88a2e'];
      const list = [[1500, 0, 'ntal'], [2050, 2, 'van'], [2620, 1, 'truck'], [3080, 3, 'sedan'], [3720, 0, 'coach'], [3830, 1, 'ntal'], [4600, 2, 'cist'], [5120, 0, 'pickup'], [5640, 2, 'moped'], [6250, 3, 'van'], [6700, 1, 'ntal'], [7360, 0, 'truck'], [7470, 2, 'truck'], [8300, 1, 'coach'], [8880, 3, 'moped'], [9360, 0, 'cist'], [9960, 2, 'pickup'], [10560, 1, 'van'], [11200, 0, 'coach'], [11310, 2, 'ntal'], [12200, 1, 'truck'], [12800, 3, 'sedan'], [13350, 0, 'ntal'], [14000, 2, 'van'],
        [2330, 1, 'moped'], [3380, 2, 'sedan'], [4180, 3, 'pickup'], [5880, 0, 'cist'], [7050, 3, 'sedan'], [8080, 2, 'van'], [9080, 1, 'sedan'], [10260, 3, 'ntal'], [11780, 3, 'sedan'], [12480, 2, 'cist'], [13640, 3, 'moped'], [14380, 0, 'sedan']];
      const cars = list.map(([s, lane, kind], k) => ({ kind, s0: (s * T.len) / 15859, lane: 97 - lane * 65, l: L[kind][0], w: L[kind][1], col: C[(k * 5 + 2) % C.length], k, vx: 0, vy: 0, x: 0, y: 0, a: 0, sound: kind === 'moped' ? 'keg' : 'car', near: null }));
      // The removal: a lorry with a whole household on it stands on the hard shoulder. In lap 2 the tower tips over, in lap 3 the family has made itself comfortable.
      const i0 = nearOf(T, 560, 2000), side = T.rev ? -1 : 1, s0 = i0 * T.ds, at = clock(T, 610), soft = [[-70, 104, 0.5, 40, 22], [10, 62, -0.3, 44, 24], [96, 100, 1.2, 40, 22]].map(([u, off, a, l, w], k) => { const p = beside(T, i0 + Math.round((u * side) / T.ds), off * side * 0.98); return { kind: 'mattress', x: p.x, y: p.y, a: p.a + a, l, w, vx: 0, vy: 0, off: true, spring: 0.85, sound: 'straw', k }; });
      let S = { solids: cars.concat(soft), cars, soft, i0, side, fall: 0, beat: 0, lorry: beside(T, i0, side * (T.lim[i0] + 40)), seen: new Map() };
      S.step = function (dt, t, lap) { S = this;   // makeRace works with a copy of what is returned here
        const u = at(t, lap)(s0), gone = lap === 1 && u > -2.3 ? clamp((u + 2.3) / 1.1, 0, 1) : lap > 1 ? 1 : 0; S.fall = gone; S.beat = lap === 0 ? 0 : gone < 1 ? 1 : lap === 1 ? 2 : 3; const lie = lap === 1 && gone >= 0.75 && u < 11; for (const q of soft) q.off = !lie; S.lie = lie; S.clear = lap === 1 ? clamp((u - 10.4) / 0.6, 0, 1) : 1;
        if (lap === 0 && u > -2.6 && !S.a) { S.a = 1; cue(R, 'horn-truck', S.lorry, 0.8); } if (lap === 1 && u > -2.9 && !S.b) { S.b = 1; cue(R, 'horn-truck', S.lorry); } if (gone > 0.7 && lap === 1 && !S.c) { S.c = 1; cue(R, 'chair', S.lorry, 1.2); cue(R, 'plates', S.lorry); if (Math.abs(ahead(T, R.me.s, s0)) < 2600) say(R, 'Πέφτει η μετακόμιση!', 'There goes the furniture!', 0, 1.5); }
        const merge = lap === 1 ? smooth((u + 3.4) / 1.4) * (1 - smooth((u - 11) / 1.4)) : 0;   // the traffic makes room for what lies there
        for (const q of cars) { const s = (q.s0 + V * t) % T.len, i = Math.floor(s / T.ds) % T.N, d = Math.abs(ahead(T, s, s0)), m = merge * (1 - smooth((d - 230) / 420)); let off = q.lane + EXACT.sin(t * 0.5 + q.k * 1.7) * 4; if (m) off = lerp(off, side > 0 ? -36 + q.lane * 0.68 : 36 + q.lane * 0.68, m); ride(T, q, s, (off * T.hw[i]) / 130, V); }
        // Whoever passes a hair away from somebody gets a little nitro for it
        for (const c of R.cars) { if (c.net || c.out || c.done) continue; let m = S.seen.get(c); if (!m) S.seen.set(c, (m = { d: [], n: c.n.bumps, hit: -9, say: -9 })); if (c.n.bumps !== m.n) { m.n = c.n.bumps; m.hit = t; } for (const q of cars) { const d = ahead(T, c.s, q.along), w = m.d[q.k]; m.d[q.k] = d; if (w > 0 && d <= 0 && w < 60 && t - m.hit > 0.7 && c.speed > V + 130 && Math.abs(c.off - q.side) < q.wide + 25) { c.nitro = Math.min(1, c.nitro + 0.07); if (c === R.me) { S.close = t; if (q.l > 80) cue(R, 'horn-truck', q, 0.6); else cue(R, q.kind === 'moped' ? 'horn-moped' : 'horn-car', q, 0.7); if (t - m.say > 5) { m.say = t; say(R, 'Ξυστά! Πάρε λίγο νίτρο.', 'So close! Have some nitro.', 0, 1.1); } } } } }
      };
      return S;
    },
    /* Stacks of tyres that throw you back, and in lap 2 the tyres of a car on the jack go for a walk */
    synergeia(R, T) {
      const place = [[1120, 2864], [1900, 2738], [2560, 1052], [2890, 1148], [3392, 640], [2790, 194], [2420, 304], [1760, 172], [900, 938], [1000, 1698], [760, 2286]], stacks = place.map(([x, y], k) => { const i = nearOf(T, x, y); return { kind: 'tyres', x, y, a: T.ang[i] + (T.rev ? Math.PI : 0), l: 48, w: 32, vx: 0, vy: 0, spring: 0.72, sound: 'tyres', k, i }; });
      const i0 = nearOf(T, 2090, 238), s0 = i0 * T.ds, at = clock(T, 540), dir = T.rev ? -1 : 1, lift = beside(T, i0, -dir * (T.lim[i0] + 62)), tyres = [0, 1, 2, 3].map((k) => ({ kind: 'tyre', k, x: 0, y: 0, a: 0, l: 28, w: 14, vx: 0, vy: 0, off: true, spring: 0.8, sound: 'tyres' }));
      const heap = Object.assign({ kind: 'heap', l: 52, w: 34, vx: 0, vy: 0, off: true, spring: 0.72, sound: 'tyres' }, beside(T, i0 + dir * 4, dir * (T.hw[i0] - 8)));
      let S = { solids: stacks.concat(tyres, [heap]), stacks, tyres, heap, lift, i0, beat: 0, dogs: dogs(R, T, [[2320, 1130, 3080, 1100, [2700, 1300]], [700, 2240, 1080, 2240, [900, 2400]], [1700, 2795, 2250, 2790, [2000, 2950]]]) };
      S.step = function (dt, t, lap) { S = this;   // makeRace works with a copy of what is returned here
        const u = at(t, lap)(s0), W = T.lim[i0] + 40; S.beat = lap; S.u = u; if (lap === 0 && u > -3) { const k = Math.floor((u + 3) / 0.62); if (k < 9 && k !== S.knock) { S.knock = k; cue(R, 'rail-hit', lift, 0.35); } }
        const roll = lap === 1 ? u + 2.2 : -9; for (const q of tyres) { const z = roll - q.k * 1.15, w = (z / 2.1) * 2 * W - W; q.off = !(z > 0 && z < 2.1); if (q.off) continue; const j = Math.max(0, Math.min(T.N - 1, i0 + (q.k % 2 ? 5 : -5))), p = beside(T, j, dir * w); q.x = p.x; q.y = p.y; q.a = p.a + Math.PI / 2; q.vx = (T.nx[j] * dir * 2 * W) / 2.1; q.vy = (T.ny[j] * dir * 2 * W) / 2.1; q.turn = z * 11; q.hop = Math.abs(EXACT.sin(z * 4.4 + q.k)) * 9 * EXACT.exp(-z * 0.5) + (Math.abs(w) > T.lim[i0] - 6 ? 13 * (1 - Math.min(1, Math.abs(Math.abs(w) - T.lim[i0] - 5) / 22)) : 0); }
        S.gone = clamp(Math.ceil(roll / 1.15), 0, 4); if (lap > 1) S.gone = 4; if (S.gone && lap === 1 && !S.a) { S.a = 1; cue(R, 'barrel', lift, 1.2); if (Math.abs(ahead(T, R.me.s, s0)) < 2400) say(R, 'Προσοχή! Φύγαν τα λάστιχα!', 'Look out! The tyres are off!', 0, 1.5); }
        heap.off = !(lap > 1 || (lap === 1 && roll > 6)); run(R, T, S.dogs, dt, t);
      };
      return S;
    },
    /* A tug pulls at a wreck. In lap 2 the rope snaps, and the wave comes over the road */
    navagia(R, T) {
      const i0 = nearOf(T, 2500, 4350), s0 = i0 * T.ds, at = clock(T, 590), dir = T.rev ? -1 : 1, wreck = { x: 2560, y: 4010 }, base = R.patches, wet = [[-300, 0.42, 92, 50], [-120, -0.1, 104, 58], [90, 0.4, 96, 52], [270, -0.2, 90, 46]].map(([u, o, rx, ry], k) => { const p = beside(T, i0 + Math.round(u / T.ds), o * T.hw[i0] * dir); return { kind: 'garSea', x: p.x, y: p.y, a: p.a, rx, ry, k: k * 1.7 }; });
      let S = { solids: [], wet, wreck, i0, dir, beat: 0, snap: 0, wave: -1, wash: 0, dogs: dogs(R, T, [[3560, 3080, 3130, 2830, [3400, 2850]]]) };
      S.step = function (dt, t, lap) { S = this;   // makeRace works with a copy of what is returned here
        const u = at(t, lap)(s0); S.beat = lap; S.u = u; S.snap = lap === 0 ? 0 : lap === 1 ? clamp((u + 3.6) / 1.6, 0, 1) : 1; S.wave = lap === 1 && u > -2.9 && u < 0.9 ? (u + 2.9) / 2.4 : -1; S.wash = lap === 1 && u > -0.7 ? 1 - smooth((u - 14) / 5) : 0;
        if (lap === 0 && u > -3.2 && !S.a) { S.a = 1; cue(R, 'horn-truck', wreck, 0.9); } if (lap === 0 && u > -1.6 && !S.b) { S.b = 1; cue(R, 'rocks', wreck, 0.5); } if (lap === 1 && u > -3.6 && !S.c) { S.c = 1; cue(R, 'barrier-snap', wreck, 1.2); if (Math.abs(ahead(T, R.me.s, s0)) < 3000) say(R, 'Έσπασε το σχοινί! Έρχεται κύμα!', 'The rope snapped! Here comes a wave!', 0, 1.7); } if (lap === 1 && u > -1.1 && !S.d) { S.d = 1; cue(R, 'wave', T.x ? { x: T.x[i0], y: T.y[i0] } : wreck, 1.2); }
        const on = S.wash > 0.3; if (on !== !!S.on) { S.on = on; R.patches = on ? base.concat(wet) : base; } run(R, T, S.dogs, dt, t);
      };
      return S;
    },
  };

  group({
    id: 'garages', pace: 0.91, cup: ['Κύπελλο Μηχανουργείων', 'Workshops cup'],
    region: { name: ['Μηχανουργεία', 'Workshops'], info: ['Η πίσω πλευρά της πόλης: γέφυρες, λαμαρίνες, στοίβες λάστιχα και σκυλιά που σε κυνηγάνε.', 'The back side of the city: bridges, sheet metal, stacks of tyres and dogs that run after you.'], power: 442, skill: 0.862, band: 1.35, map: 'synergeia', chest: ['paneri', 'baoulo', 'baoulo'],
      events: [['race', 'kifisos', 3, '', 'lead'], ['drift', 'synergeia', 2, '', 1500, 2800, 5500], ['race', 'navagia', 3, '', 'clean', 2], ['elim', 'kifisos', 0, 'n', 'draft', 4], ['deliver', 'synergeia', 2, 'r', 74], ['race', 'navagia', 3, 'rg', 'dry'], ['duel', 'synergeia', 3, '', 'clean', 2, 'chain', 4]] },
    boss: { car: 'kourelou', col: '#e8533f', trim: '#ffc83d', name: ['Βάσω η Βίδα', 'Vaso the Screw'], job: ['μηχανικός', 'mechanic'], face: { skin: '#d9a07a', hair: '#8a3a24', hat: 'band', hatCol: '#e8533f', cheeks: 1, eyes: 'dot', shirt: '#2f5a8c' },
      hi: ['Μου περίσσεψαν τρεις βίδες. Πάντα περισσεύουν.', 'I have three screws left over. There are always some left over.'], lose: ['Τώρα κατάλαβα από πού ήταν οι βίδες. Πάρε την Κουρελού και ένα κατσαβίδι.', 'Now I see where the screws came from. Take the Patchwork, and a screwdriver.'], win: ['Θέλεις ρεγουλάρισμα. Το αμάξι είναι μια χαρά.', 'You need a tune-up. The car is just fine.'] },
    cars: [{ id: 'kourelou', r: 1, st: [38, 40, 38, 36, 40], slide: 1.04, mass: 1.02, col: '#e8533f', trim: '#ffc83d', name: ['Κουρελού', 'The Patchwork'], info: ['Πέντε αυτοκίνητα σε ένα. Κάθε πόρτα θυμάται άλλο δρόμο.', 'Five cars in one. Every door remembers another road.'] }],
    tracks: [
      { id: 'kifisos', theme: 'garKif', half: 130, run: 34, grip: 1, seed: 641, pads: 2, name: ['Κηφισός', 'Kifisos'],
        pts: [[560, 3300], [560, 2500], [540, 1700], [600, 1000], [820, 520], [1300, 300], [2000, 330], [2500, 620], [2640, 1150], [2640, 1900], [2600, 2400], [2400, 2760, 0.9], [2020, 2800, 0.84], [1740, 2520, 0.84], [1800, 2120, 0.84], [2150, 1920, 0.9], [2640, 1890], [3200, 1880], [3800, 1840], [4260, 2080], [4400, 2700], [4140, 3300], [3500, 3600], [2600, 3620], [1700, 3640], [900, 3660]] },
      { id: 'synergeia', theme: 'garSyn', half: 92, run: 26, grip: 1, seed: 642, pads: 1, name: ['Συνεργεία', 'The workshops'], spots: [[2905, 2310, 'garOil', 52, 28], [2350, 1990, 'garOil', 50, 28], [3330, 1060, 'garOil', 56, 30], [1300, 640, 'garOil', 50, 28], [470, 1500, 'garOil', 50, 28], [1240, 2100, 'garOil', 50, 28], [345, 2470, 'garOil', 52, 28]],
        pts: [[305,2620,1.05],[357,2757,1.05],[493,2812,1.05],[1253,2802,1.14],[2049,2791,1.14],[2625,2783,1.02],[2859,2685,1.02],[2962,2453,1.02],[2970,2226,0.92],[2915,2080,0.92],[2769,2023,0.92],[2416,2031,0.94],[2260,1972,0.94],[2193,1819,0.94],[2186,1575],[2181,1403],[2258,1195],[2462,1107],[2801,1100],[3140,1092],[3348,1004],[3436,796],[3442,561,1.08],[3362,353,1.08],[3159,264,1.08],[2663,252,1.14],[2009,236,1.14],[1566,225,1.04],[1356,306,1.04],[1274,516,1.04],[1281,806,0.92],[1231,933,0.92],[1104,985,0.92],[860,982],[706,980],[511,1057],[427,1249],[423,1403,0.98],[484,1566,0.98],[642,1638,0.98],[887,1647],[1086,1655],[1276,1741],[1349,1937],[1347,2000,0.96],[1271,2173,0.96],[1095,2242,0.96],[828,2240],[498,2237,0.94],[368,2288,0.94],[311,2416,0.94]] },
      { id: 'navagia', theme: 'garNav', half: 102, run: 34, grip: 1, seed: 643, pads: 1, name: ['Ναυάγια', 'Shipwrecks'], spots: [[3930, 1130, 'garSea', 62, 34], [1120, 3990, 'garSea', 60, 34]], margin: 900, land: [[4560, 1700, 420], [4660, 2650, 470], [4560, 3600, 400], [240, 2700, 430]],
        pts: [[1000,760],[1700,640,1.08],[2500,630,1.12],[3300,720,1.08],[3860,1000],[4020,1460],[3720,1900],[3240,2230],[2730,2600],[2330,2890],[1900,3200],[1500,3490],[1160,3880],[1400,4260],[2000,4370,1.06],[2800,4330,1.1],[3500,4230,1.06],[3990,3900],[4060,3440],[3700,3130],[3130,2830],[2730,2600],[2230,2310],[1440,1870],[800,1500],[580,1110]] },
    ],
    slips: { garOil: [0.36, 0], garSea: [0.55, 0.3] }, play,
  });
}

/* ---------- arenas: the great stadiums, the last places of Chapter 2: an old airport, a stadium with steel arches, and the marble one by night ---------- */
group({
  id: 'arenas', pace: 0.905, cup: ['Κύπελλο των σταδίων', 'Arena cup'],
  region: {
    name: ['Μεγάλα στάδια', 'The great arenas'], info: ['Ο τελικός: κερκίδες, προβολείς, χαρτοπόλεμος', 'The final: stands, floodlights, confetti'], power: 454, skill: 0.87, band: 1.35, map: 'kallimarmaro', chest: ['baoulo', 'baoulo', 'amforeas'],
    events: [
      ['race', 'diadromos', 3, '', 'lead'],
      ['drift', 'tholos', 2, '', 800, 1700, 3300],
      ['race', 'kallimarmaro', 2, '', 'clean', 2],
      ['coins', 'diadromos', 2, 'rg', 32, 43, 50],
      ['race', 'tholos', 3, 'rn', 'chain', 3],
      ['elim', 'diadromos', 0, 'n', 'clean', 2],
      ['duel', 'kallimarmaro', 2, '', 'clean', 2, 'chain', 4],
    ],
  },
  boss: {
    car: 'niki', col: '#d99a1c', trim: '#fffaf0', name: ['Η Αθηνά', 'Athena'], job: ['Θεά της σοφίας, πρώτη και στην εκκίνηση', 'Goddess of wisdom, and first off the line'],
    face: { skin: '#e9b48a', hair: '#5a3a26', hat: 'helmet', hatCol: '#e2ac35', eyes: 'dot', cheeks: 1, shirt: '#fbf3df', stripe: '#d9a53f' },
    hi: ['Εγώ γεννήθηκα με το κράνος. Εσύ το έβαλες;', 'I was born with my helmet on. Have you got yours?'],
    lose: ['Ο Ήφαιστος μου είχε πει για σένα. Δεν τον πίστεψα.', 'Hephaestus told me about you. I did not believe him.'],
    win: ['Ο Ποσειδώνας έχασε από μια ελιά. Εσύ από μια στροφή.', 'Poseidon lost to an olive tree. You lost to a corner.'],
  },
  cars: [{ id: 'niki', r: 3, st: [70, 62, 60, 66, 32], slide: 1, mass: 1, col: '#d99a1c', trim: '#fffaf0', name: ['Νίκη', 'Niki'], info: ['Η νίκη έχει φτερά και ανοίγουν με το νίτρο', 'Victory has wings, and nitro opens them'] }],
  tracks: [
    { id: 'diadromos', theme: 'arenarunway', half: 150, run: 44, grip: 1, seed: 1501, pads: 2, name: ['Διάδρομος', 'The runway'],
      pts: /*diadromos*/[[460, 5635], [760, 4950], [1115, 4120], [1475, 3295], [1830, 2470], [2190, 1645], [2465, 1000], [2635, 705, 0.96], [3025, 460, 0.74], [3455, 625, 0.62], [3525, 1070, 0.62], [3185, 1355, 0.62], [2880, 1660, 0.62], [2980, 2075, 0.62], [3400, 2320, 0.62], [3495, 2755, 0.66], [3220, 3180, 0.74], [2985, 3680, 0.76], [2765, 4185, 0.76], [2540, 4610, 0.7], [2160, 4835, 0.62], [1820, 4610, 0.62], [1445, 4765, 0.62], [1460, 5185, 0.62], [1785, 5500, 0.62], [1815, 5930, 0.62], [1490, 6280, 0.62], [975, 6360, 0.62], [525, 6065, 0.74]]/**/ },
    { id: 'tholos', theme: 'arenadome', half: 98, run: 42, grip: 1, seed: 1502, pads: 1, name: ['Θόλος', 'The dome'],
      pts: /*tholos*/[[2045, 2815], [2195, 2435], [2280, 1840], [2175, 1430], [1925, 1295], [1640, 1355], [1430, 1720], [1345, 2315], [1415, 2750], [1670, 3310], [2070, 3690], [2575, 3700], [2880, 3330], [2855, 2790], [2930, 2235], [3005, 1720], [2955, 1220], [2635, 820], [2260, 840], [1955, 580], [1515, 460], [1045, 645], [875, 1135], [555, 1475], [605, 1970], [715, 2405], [460, 2795], [630, 3255], [1090, 3490], [1645, 3255]]/**/ },
    { id: 'kallimarmaro', theme: 'arenamarble', half: 96, run: 38, grip: 0.96, seed: 1503, pads: 1, name: ['Καλλιμάρμαρο', 'Kallimarmaro'],
      pts: /*kallimarmaro*/[[1450, 3385], [1380, 2685], [1310, 1990], [1260, 1505], [1330, 1195], [1520, 1075], [1725, 1155], [1855, 1445], [1905, 1930], [1975, 2625], [2045, 3325], [2220, 3660], [2590, 3730], [2905, 3480], [2865, 3070], [2620, 2745], [2610, 2325], [2815, 1960], [2690, 1550], [2485, 1210], [2510, 765], [2240, 460], [1850, 560], [1455, 470], [1050, 620], [680, 615], [460, 950], [585, 1400], [640, 1955], [695, 2515], [695, 2995], [530, 3375], [720, 3720], [1090, 3810], [1390, 3700]]/**/ },
  ],
  dark: ['arenamarble'], patch: { arenarunway: ['oil', 2] }, slips: { arenaspray: [0.56, 0.3] },
  play: {
    /* The runway: the last aeroplane coughs, leaves, and loses its luggage. A train of suitcases crosses the taxiway. */
    diadromos: (R, T) => {
      const sd = T.rev ? -1 : 1, x0 = T.x[0], y0 = T.y[0], a0 = T.ang[0], C = EXACT.cos(a0), D = EXACT.sin(a0), at = (s, p) => [x0 + C * s - D * p * sd, y0 + D * s + C * p * sd], L = [[260, 330, 0], [600, 330, 0], [1000, 330, 0], [1300, 325, 6], [1650, 270, 60], [2050, 80, 130], [2350, -350, 175], [2150, -800, 200], [1300, -1000, 210], [0, -1000, 210], [-1200, -950, 200], [-1950, -700, 180], [-2150, -300, 150], [-1900, -30, 125], [-1300, 0, 118], [-650, 0, 118], [0, 0, 122], [800, 0, 130], [1500, 0, 145], [2050, -80, 165]];
      const way = ((P, back) => { const X = [], Y = [], H = [], n = P.length, q = (k) => P[k < 0 ? 0 : k < n ? k : back + ((k - back) % (n - back))]; let d = 0, loop = 0, bx = null, by = 0; for (let k = 0; k < n; k++) { if (k === back) loop = X.length; const a = q(k - 1), b = q(k), c = q(k + 1), e = q(k + 2); for (let u = 0; u < 1; u += 0.02) { const f = (i) => 0.5 * (2 * b[i] + (c[i] - a[i]) * u + (2 * a[i] - 5 * b[i] + 4 * c[i] - e[i]) * u * u + (3 * b[i] - a[i] - 3 * c[i] + e[i]) * u * u * u), m = at(f(0), f(1)); if (bx == null) { X.push(m[0]); Y.push(m[1]); H.push(f(2)); bx = m[0]; by = m[1]; continue; } let g = EXACT.hypot(m[0] - bx, m[1] - by); while (g >= 20) { bx += ((m[0] - bx) * 20) / g; by += ((m[1] - by) * 20) / g; X.push(bx); Y.push(by); H.push(Math.max(0, f(2))); g = EXACT.hypot(m[0] - bx, m[1] - by); } } } return { n: X.length, loop, get(d) { let f = Math.max(0, d / 20); if (f >= this.n - 1) f = loop + ((f - loop) % (this.n - loop - 1)); const i = Math.floor(f), j = Math.min(this.n - 1, i + 1), e = f - i; return [lerp(X[i], X[j], e), lerp(Y[i], Y[j], e), lerp(H[i], H[j], e)]; } }; })(L, 6);
      const far = (u) => (u <= 0 ? 0 : u < 5 ? 42 * u * u : 1050 + (u < 8 ? 420 * (u - 5) + 25 * (u - 5) ** 2 : 1485 + 570 * (u - 8)));
      const fly = { at(u) { const d = far(u), p = way.get(d), q = way.get(d + 60), r = way.get(d + 180), a = EXACT.atan2(q[1] - p[1], q[0] - p[0]), b = EXACT.atan2(r[1] - q[1], r[0] - q[0]); return { x: p[0], y: p[1], h: p[2], a: u <= 0 ? a0 : a, pitch: p[2] < 1 ? 0.03 : clamp((q[2] - p[2]) / 60, -0.2, 0.3), roll: p[2] < 1 ? 0 : clamp(wrapA(b - a) * 2.2, -0.5, 0.5) }; } };
      const BAGS = [[-1480, 62], [-1240, -78], [-985, 24], [-720, -96], [-480, 84]], when = BAGS.map(([s]) => { const m = at(s, 0); for (let u = 9; u < 40; u += 0.05) { const p = fly.at(u); if (p.h < 140 && EXACT.hypot(p.x - m[0], p.y - m[1]) < 40) return u; } return 20; });
      const bags = BAGS.map(([s, p], i) => { const m = at(s, p); return { x: m[0], y: m[1], a: i * 1.3, l: 34, w: 22, kind: 'arenabag', sound: 'crate', off: true, t0: 1e9 }; });
      // The luggage train drives in a ring over the taxiway, there and back
      const m1 = [2250, 1540], P0 = T.def.pts, an = EXACT.atan2(P0[6][1] - P0[0][1], P0[6][0] - P0[0][0]), ca = EXACT.cos(an), sa = EXACT.sin(an), map = (s, p) => [P0[0][0] + (s + 150) * ca - p * sa, P0[0][1] + (s + 150) * sa + p * ca], r = 75, l = 540, all = 2 * l + 2 * Math.PI * r, ring = (d) => { d = ((d % all) + all) % all; if (d < l) return [m1[0], m1[1] - l / 2 + d, Math.PI / 2]; d -= l; if (d < Math.PI * r) { const e = d / r; return [m1[0] - r + EXACT.cos(e) * r, m1[1] + l / 2 + EXACT.sin(e) * r, Math.PI / 2 + e]; } d -= Math.PI * r; if (d < l) return [m1[0] - 2 * r, m1[1] + l / 2 - d, -Math.PI / 2]; d -= l; const e = d / r; return [m1[0] - r - EXACT.cos(e) * r, m1[1] - l / 2 - EXACT.sin(e) * r, -Math.PI / 2 + e]; };
      const V = 82, train = [0, 1, 2, 3].map((i) => ({ l: i ? 40 : 38, w: 21, kind: i ? 'arenacart' : 'arenatug', sound: 'car', x: 0, y: 0, a: 0, vx: 0, vy: 0 })), rad = map(2120, -560);
      const S = { solids: [...train, ...bags], train, bags, fly, t1: null, radar: rad, cough: (t) => (t % 9 < 1.1 || (t % 9 > 1.7 && t % 9 < 2.5) || t % 9 > 5.4 ? 1 : 0), step(dt, t, lap) { const S = R.play;
        train.forEach((q, i) => { const p = ring(t * V + 240 - i * 43), m = map(p[0], p[1]); q.a = p[2] + an; q.x = m[0]; q.y = m[1]; q.vx = EXACT.cos(q.a) * V; q.vy = EXACT.sin(q.a) * V; }); const ev = R.me.ev, P = fly.at(0);
        if (!S.hello && t > 2.2) { S.hello = 1; ev.push(['say', ['Η πτήση ΑΥΡΙΟ 001 ζεσταίνει κινητήρες. Από το 2001.', 'Flight TOMORROW 001 is warming its engines. Since 2001.'], 0, 3.2]); }
        if (S.t1 == null) { const c = S.cough(t); if (c && !S.was) ev.push(['cue', 'backfire', P.x, P.y, 1]); S.was = c; if (lap >= 1) { S.t1 = t; bags.forEach((q, i) => { q.t0 = t + when[i]; }); ev.push(['cue', 'plane', P.x, P.y, 1]); ev.push(['say', ['Το πιστεύεις; Φεύγει!', 'Can you believe it? It is leaving!'], 1, 2.4]); } }
        else { const u = t - S.t1; for (const q of bags) q.off = t < q.t0 + 1.25; if (!S.lost && t > bags[0].t0 - 0.6) { S.lost = 1; ev.push(['say', ['Άνοιξε η μπαγκαζιέρα! Βαλίτσες στον διάδρομο!', 'Its hold came open! Suitcases on the runway!'], 1, 2.8]); } bags.forEach((q) => { if (!q.told && t > q.t0 + 1.2) { q.told = 1; ev.push(['cue', 'crate', q.x, q.y, 1]); } }); if (u > 10 && !S.pass && EXACT.hypot(fly.at(u).x - R.me.x, fly.at(u).y - R.me.y) < 500) { S.pass = 1; const p = fly.at(u); ev.push(['cue', 'plane', p.x, p.y, 0.7]); } }
        const q = train[0], d = EXACT.hypot(q.x - R.me.x, q.y - R.me.y); if (d < 620 && !(S.beep > t)) { S.beep = t + 7; ev.push(['cue', 'horn-moped', q.x, q.y, 1]); }
      } }; return S;
    },
    /* The dome: the ball of the ceremony is blown up, gets loose, and ends on the arch. Sprinklers that nobody turned off. */
    tholos: (R, T) => {
      const c = EXACT.cos(0.14), s = EXACT.sin(0.14), at = (u, v) => [1816 + u * c - v * s, 2076 + u * s + v * c], mid = at(0, 0), A = nearOf(T, ...at(430, 330)), B = nearOf(T, ...at(-430, 330)), M = nearOf(T, ...at(0, -790)), f = (p, q) => (((q - p) % T.N) + T.N) % T.N, one = f(A, M) <= f(A, B), from = one ? A : B, n = one ? f(A, B) : f(B, A), ball = { x: mid[0], y: mid[1], h: 0, k: 0.2, mode: 0 }, box = { x: 0, y: 0, a: 0, l: 46, w: 46, vx: 0, vy: 0, off: true, kind: 'arenaball', sound: 'ball' }, top = at(640, -130);
      const jets = [[-1290, -640, 1], [-1010, 440, 1], [1130, -330, -1]].map(([u, v, q], i) => { const m = at(u, v), k = nearOf(T, m[0], m[1]), o = (T.x[k] - mid[0]) * T.nx[k] + (T.y[k] - mid[1]) * T.ny[k] > 0 ? 1 : -1, w = -o, p = beside(T, k, w * (T.lim[k] + 16)), e = beside(T, k, w * T.hw[k] * 0.45); return { x: p.x, y: p.y, a: EXACT.atan2(e.y - p.y, e.x - p.x), on: false, wet: { kind: 'arenaspray', x: e.x, y: e.y, a: T.ang[k], rx: 74, ry: 34, k: i * 1.7 }, ph: i * 2.9 }; });
      const S = { solids: [box], ball, mid, jets, wet: jets.map((q) => q.wet), step(dt, t, lap) { const S = R.play;
        const ev = R.me.ev; for (const q of jets) { const on = (t + q.ph) % 9 < 5; if (on !== q.on) { q.on = on; const i = R.patches.indexOf(q.wet); if (on && i < 0) R.patches.push(q.wet); if (!on && i >= 0) R.patches.splice(i, 1); if (on) ev.push(['cue', 'squirt', q.x, q.y, 1]); } }
        if (lap < 1) { ball.mode = 0; ball.k = 0.2 + 0.8 * Math.min(1, t / 24) + Math.abs(EXACT.sin(t * 3)) * 0.03; ball.h = 0; if (!S.a && t > 2.4) { S.a = 1; ev.push(['say', ['Φουσκώνουν την μπάλα της τελετής. Μη φτερνιστείς.', 'They are blowing up the ceremony ball. Do not sneeze.'], 0, 3]); } return; }
        if (S.t1 == null) { S.t1 = t; ev.push(['cue', 'ball', mid[0], mid[1], 1]); ev.push(['cue', 'crowd-ooh', mid[0], mid[1], 1]); ev.push(['say', ['Έφυγε η μπάλα! Παίζεται κανονικά!', 'The ball got loose! Play on!'], 1, 2.6]); }
        const roll = (e) => { const w = ((e / 34) % 2 + 2) % 2, g = (w < 1 ? w : 2 - w) * n, i = Math.floor(g), j = (from + i) % T.N, k = (j + 1) % T.N, u = g - i, off = EXACT.sin(e * 0.62) * (T.hw[j] - 40), x = lerp(T.x[j] + T.nx[j] * off, T.x[k] + T.nx[k] * off, u), y = lerp(T.y[j] + T.ny[j] * off, T.y[k] + T.ny[k] * off, u); return [x, y, T.ang[j]]; };
        const e = t - S.t1, p = roll(e), hop = Math.abs(EXACT.sin(e * 2.5)) * 40; ball.k = 1; if (lap >= 2 && S.t2 == null && e > 12) { S.t2 = t; S.p2 = [ball.x, ball.y, ball.h]; ev.push(['say', ['Η μπάλα σκάλωσε στο τόξο. Γκολ μετράει;', 'The ball is stuck on the arch. Does that count as a goal?'], 0, 3]); ev.push(['cue', 'cheer', mid[0], mid[1], 1]); }
        if (S.t2 != null) { const u = Math.min(1, (t - S.t2) / 1.8); ball.mode = u < 1 ? 1 : 2; ball.x = lerp(S.p2[0], top[0], u); ball.y = lerp(S.p2[1], top[1], u); ball.h = lerp(S.p2[2], 300, u) + 240 * u * (1 - u); box.off = true; return; }
        ball.mode = 1; const back = Math.min(1, e / 1.6); ball.x = lerp(mid[0], p[0], back); ball.y = lerp(mid[1], p[1], back); ball.h = back < 1 ? 160 * back * (1 - back) * 2 : hop; const q = roll(e + 0.05); box.x = p[0]; box.y = p[1]; box.a = p[2]; box.vx = (q[0] - p[0]) / 0.05; box.vy = (q[1] - p[1]) / 0.05; box.off = back < 1 || ball.h > 17; const low = ball.h < 6; if (low && !S.low && EXACT.hypot(ball.x - R.me.x, ball.y - R.me.y) < 700) ev.push(['cue', 'ball', ball.x, ball.y, 0.9]); S.low = low;
      } }; return S;
    },
    /* The marble stadium: a runner brings the fire, the bowl is lit, and then there are fireworks. Three hurdles on wheels in the west. */
    kallimarmaro: (R, T) => {
      const c = EXACT.cos(-0.1), s = EXACT.sin(-0.1), at = (u, v) => [1599 + u * c - v * s, 1863 + u * s + v * c], altar = at(0, -430), hurdles = [[-360, 0], [40, 2.1], [430, 4.2]].map(([v, ph]) => { const m = at(-960, v), i = nearOf(T, m[0], m[1]); return { i, ph, x: 0, y: 0, a: T.ang[i], l: 16, w: 86, vx: 0, vy: 0, kind: 'arenahurdle', sound: 'barrel' }; });
      const S = { solids: hurdles, mid: at(0, 200), altar, sky: {}, fire: null, runner(t) { const v = 1380 - t * 66, u = Math.min(1, Math.max(0, (v + 336) / 20)), m = at(-70, Math.max(v, -336)), q = at(-6, -366); return { x: lerp(q[0], m[0], u), y: lerp(q[1], m[1], u), h: v < -310 ? 20 : 0, a: -Math.PI / 2 - 0.1, up: R.play.fire != null }; }, step(dt, t, lap) { const S = R.play;
        const ev = R.me.ev; for (const q of hurdles) { const T1 = R.T, w = T1.hw[q.i] - 48, off = EXACT.sin(t * 0.55 + q.ph) * w, v = EXACT.cos(t * 0.55 + q.ph) * w * 0.55; q.x = T1.x[q.i] + T1.nx[q.i] * off; q.y = T1.y[q.i] + T1.ny[q.i] * off; q.vx = T1.nx[q.i] * v; q.vy = T1.ny[q.i] * v; if (q.off && t > q.up) q.off = false; if (!q.off) for (const o of R.cars) { const dx = o.x - q.x, dy = o.y - q.y, ca = EXACT.cos(q.a), sa = EXACT.sin(q.a); if (Math.abs(dx * ca + dy * sa) < 34 && Math.abs(dy * ca - dx * sa) < 58) { q.hit = q.hit || t; if (t > q.hit + 0.05) { q.hit = 0; q.off = true; q.down = t; q.up = t + 4.5; } } } }
        if (!S.a && t > 2.2) { S.a = 1; ev.push(['say', ['Έρχεται η φλόγα. Από τον Μαραθώνα, με τα πόδια.', 'Here comes the flame. All the way from Marathon, on foot.'], 0, 3.2]); }
        if (S.fire == null && (lap >= 1 || t > 27)) { S.fire = t; ev.push(['cue', 'volcano', altar[0], altar[1], 0.7]); ev.push(['cue', 'cheer', altar[0], altar[1], 1]); ev.push(['say', ['Άναψε! Τώρα σε βλέπει όλη η Αθήνα.', 'It is lit! Now all of Athens can see you.'], 1, 2.8]); } if (S.fire != null) { const m = Math.floor(t / 0.9); if (m !== S.bang && t > S.fire + 1) { S.bang = m; if (m % 2) ev.push(['cue', 'pothole', R.me.x + 200, R.me.y - 200, 0.35]); } }
        if (!S.b && t > 5 && hurdles.some((h) => (h.i - R.me.idx + T.N) % T.N < 45)) { S.b = 1; ev.push(['say', ['Τα εμπόδια έχουν ροδάκια και δική τους γνώμη.', 'The hurdles have wheels and a mind of their own.'], 0, 2.8]); }
      } }; return S;
    },
  },
});

/* ---------- tracks: 8 regions with 3 tracks each. A point is [x, y] or [x, y, width factor]. ----------
   Every layout is drawn by hand for this game. Crossing lines become a bridge on their own. */
const TRACKS = [
  // 1. Harbour
  { id: 'limanaki', theme: 'harbour', half: 92, run: 46, grip: 1, seed: 11, pads: 1, name: ['Λιμανάκι', 'Little harbour'],
    pts: [[560, 1500], [520, 1050], [640, 620], [1050, 420], [1500, 560], [1880, 860], [2330, 800], [2720, 470], [3180, 560], [3330, 1000], [3080, 1400], [2700, 1620], [2480, 2020], [1980, 2140], [1640, 1800], [1330, 1500], [1080, 1720], [960, 2080], [660, 2020]] },
  { id: 'ammoudia', theme: 'harbour', half: 104, run: 60, grip: 1, seed: 12, pads: 2, name: ['Αμμουδιά', 'Sandy beach'],
    pts: [[700, 1900], [420, 1500], [480, 900], [900, 520], [1500, 420], [2100, 560], [2500, 900], [3000, 820], [3400, 1120], [3350, 1650], [2900, 1980], [2300, 1900], [1800, 1640], [1350, 1720], [1050, 1980]] },
  { id: 'molos', theme: 'harbour', half: 84, run: 34, grip: 1, seed: 13, pads: 1, name: ['Μώλος', 'The pier'],
    pts: [[500, 1950], [420, 1500], [700, 1180], [1180, 1120], [1500, 800], [1480, 420], [1850, 300], [2180, 480], [2200, 900], [2500, 1150], [2950, 900], [3250, 560], [3560, 800], [3500, 1300], [3200, 1650], [2700, 1760], [2350, 2100], [1900, 2160], [1600, 1820], [1250, 1700], [950, 2100]] },
  // 2. Olive grove
  { id: 'elaionas', theme: 'grove', half: 96, run: 44, grip: 0.8, seed: 23, pads: 1, name: ['Ελαιώνας', 'Olive grove'],
    pts: [[1500, 2150], [1000, 2160], [560, 1960], [470, 1500], [820, 1230], [1180, 1000], [1000, 640], [1240, 330], [1720, 400], [1880, 800], [2060, 1180], [2500, 1130], [2700, 740], [3120, 560], [3420, 900], [3300, 1380], [2900, 1640], [2620, 2010], [2100, 2140]] },
  { id: 'liotrivi', theme: 'grove', half: 94, run: 46, grip: 0.8, seed: 24, pads: 1, name: ['Λιοτρίβι', 'Oil press'],
    pts: [[700, 1950], [420, 1620], [560, 1220], [420, 820], [760, 500], [1250, 560], [1650, 850], [1950, 1200], [2250, 1550], [2700, 1860], [3200, 1800], [3480, 1440], [3270, 1090], [3430, 700], [3060, 420], [2620, 500], [2300, 780], [1950, 1200], [1600, 1620], [1200, 1950]] },
  { id: 'xerolithia', theme: 'grove', half: 90, run: 38, grip: 0.8, seed: 25, name: ['Ξερολιθιά', 'Dry stone'],
    pts: [[480, 1900], [380, 1350], [620, 880], [1060, 820], [1340, 1120], [1240, 1500], [1480, 1820], [1900, 1760], [2020, 1360], [1820, 960], [1960, 520], [2420, 380], [2860, 560], [2900, 980], [2620, 1300], [2760, 1700], [3180, 1720], [3440, 1980], [3200, 2260], [2500, 2290], [1700, 2270], [900, 2230]] },
  // 3. Village
  { id: 'chora', theme: 'village', half: 84, run: 30, grip: 1, seed: 37, name: ['Χώρα', 'The village'],
    pts: [[620, 1300], [600, 800], [700, 460], [1080, 400], [1400, 560], [1440, 900], [1700, 1120], [2020, 940], [2060, 560], [2400, 380], [2820, 440], [2960, 800], [2700, 1080], [2500, 1360], [2780, 1620], [2760, 1960], [2380, 2100], [1960, 1960], [1700, 1640], [1330, 1560], [1160, 1880], [820, 1940], [630, 1700]] },
  { id: 'kamara', theme: 'village', half: 86, run: 30, grip: 1, seed: 38, pads: 1, name: ['Καμάρα', 'The arch'],
    pts: [[1200, 2130], [860, 1960], [540, 1980], [400, 1620], [760, 1290], [1300, 1250], [1900, 1260], [2500, 1270], [2960, 1360], [3360, 1160], [3420, 760], [3120, 460], [2760, 600], [2420, 340], [2030, 620], [1890, 1260], [1850, 1760], [1580, 2080]] },
  { id: 'myloi', theme: 'village', half: 88, run: 34, grip: 1, seed: 39, pads: 1, name: ['Ανεμόμυλοι', 'Windmills'],
    pts: [[500, 700], [900, 380], [1500, 420], [1820, 760], [2200, 900], [2600, 640], [3100, 500], [3480, 800], [3420, 1300], [3000, 1520], [2500, 1400], [2060, 1500], [1900, 1900], [1500, 2160], [1060, 2000], [1000, 1560], [700, 1250], [480, 1000]] },
  // 4. Night on the cape
  { id: 'faros', theme: 'night', half: 88, run: 36, grip: 0.94, seed: 53, pads: 1, name: ['Φάρος', 'Lighthouse'],
    pts: [[2000, 2080], [1480, 2100], [1080, 1900], [1100, 1500], [760, 1300], [460, 1000], [620, 560], [1060, 420], [1420, 660], [1560, 1040], [1900, 1240], [2220, 1000], [2180, 600], [2500, 340], [2960, 460], [3080, 860], [2820, 1180], [3040, 1500], [2960, 1920], [2520, 2090]] },
  { id: 'akrotiri', theme: 'night', half: 86, run: 34, grip: 0.94, seed: 54, pads: 1, name: ['Ακρωτήρι', 'The cape'],
    pts: [[500, 1500], [600, 1050], [1050, 850], [1600, 900], [2100, 700], [2700, 640], [3250, 700, 0.85], [3560, 1000, 0.85], [3300, 1300, 0.85], [2800, 1180], [2300, 1250], [2000, 1560], [2200, 1960], [1950, 2250], [1500, 2150], [1280, 1780], [900, 1880], [600, 1800]] },
  { id: 'panigyri', theme: 'fair', half: 88, run: 34, grip: 0.96, seed: 55, name: ['Πανηγύρι', 'Summer fair'],
    pts: [[900, 500], [1500, 420, 1.25], [2000, 600, 1.25], [2150, 1000], [2600, 1120], [3000, 860], [3400, 1050], [3380, 1550], [2950, 1760], [2500, 1640, 0.88], [2100, 1800, 0.88], [1950, 2150], [1500, 2200], [1200, 1880], [1400, 1450], [1200, 1080], [760, 1100], [560, 800]] },
  // 5. City
  { id: 'plateia', theme: 'city', half: 92, run: 30, grip: 1.04, seed: 61, pads: 2, name: ['Πλατεία', 'City square'],
    pts: [[600, 500], [1500, 480], [2300, 500], [2600, 760], [2620, 1150], [3050, 1300], [3380, 1560], [3300, 2000], [2700, 2080], [1900, 2060], [1650, 1800], [1640, 1400], [1350, 1180], [900, 1200], [480, 1100], [400, 750]] },
  { id: 'laiki', theme: 'city', half: 80, run: 28, grip: 1.04, seed: 62, name: ['Λαϊκή', 'Street market'],
    pts: [[500, 420], [1150, 400], [1350, 650], [1350, 1000], [1620, 1200, 0.82], [2050, 1180, 0.82], [2250, 900, 0.82], [2250, 560], [2520, 360, 1.25], [3050, 400, 1.25], [3300, 650, 1.25], [3300, 1150], [3050, 1400], [2700, 1560], [2680, 1900], [2400, 2120], [1700, 2100], [1460, 1860], [1200, 1640], [800, 1640], [480, 1450], [400, 950]] },
  { id: 'periferiakos', theme: 'city', half: 108, run: 34, grip: 1.04, seed: 63, pads: 3, name: ['Περιφερειακός', 'Ring road'],
    pts: [[1000, 2200], [460, 1900], [380, 1300], [760, 850], [1400, 900], [2080, 1330], [2650, 1740], [3200, 1900], [3650, 1550], [3600, 950], [3150, 560], [2600, 700], [2080, 1330], [1760, 1850], [1480, 2160]] },
  // 6. Mountain
  { id: 'xionodromiko', theme: 'snow', half: 92, run: 44, grip: 0.72, seed: 71, name: ['Χιονοδρομικό', 'Ski slopes'],
    pts: [[600, 2150], [420, 1750], [760, 1500], [1300, 1560], [1800, 1500], [1980, 1180], [1700, 940], [1150, 1000], [640, 920], [480, 600], [820, 360], [1400, 420], [2000, 400], [2450, 620], [2480, 1050], [2800, 1300], [3250, 1150], [3520, 1450], [3380, 1900], [2900, 2080], [2200, 2120], [1400, 2200]] },
  { id: 'elatodasos', theme: 'snow', half: 92, run: 40, grip: 0.74, seed: 72, pads: 1, name: ['Ελατοδάσος', 'Fir forest'],
    pts: [[500, 1200], [560, 700], [1000, 420], [1400, 700], [1750, 1050], [2200, 900], [2400, 480], [2900, 360], [3350, 620], [3300, 1080], [2900, 1320], [2750, 1720], [3000, 2080], [2600, 2300], [2150, 2050], [1800, 1700], [1350, 1600], [1150, 1960], [750, 2050], [480, 1700]] },
  { id: 'limni', theme: 'snow', half: 132, run: 60, grip: 0.64, seed: 73, pads: 1, name: ['Παγωμένη λίμνη', 'Frozen lake'],
    pts: [[700, 1700], [450, 1200], [760, 700], [1400, 480], [2000, 680], [2600, 480], [3200, 640], [3480, 1150], [3200, 1700], [2600, 1900], [2000, 1650], [1350, 1900]] },
  // 7. Ruins
  { id: 'stadio', theme: 'ruins', half: 94, run: 40, grip: 0.9, seed: 81, pads: 2, name: ['Αρχαίο στάδιο', 'Ancient stadium'],
    pts: [[700, 520], [1500, 460], [2500, 480], [3200, 520], [3520, 820], [3280, 1120], [2500, 1130], [1700, 1120], [1380, 1400], [1650, 1700], [2400, 1720], [3000, 1760], [3180, 2060], [2900, 2300], [2000, 2310], [1000, 2280], [520, 1950], [420, 1300], [420, 820]] },
  { id: 'agora', theme: 'ruins', half: 88, run: 34, grip: 0.9, seed: 82, pads: 1, name: ['Αγορά', 'The agora'],
    pts: [[500, 1800], [480, 1200], [800, 800], [1250, 900], [1500, 1250], [1900, 1300], [2100, 950], [2000, 560], [2350, 350], [2800, 500], [2850, 900], [3150, 1150], [3500, 1400], [3400, 1850], [2950, 2000], [2500, 1800], [2100, 1950], [1650, 2180], [1000, 2180]] },
  { id: 'naos', theme: 'ruins', half: 90, run: 36, grip: 0.9, seed: 83, pads: 1, name: ['Ναός', 'The temple'],
    pts: [[700, 1650], [1300, 1640], [1850, 1650], [2500, 1630], [3050, 1500], [3400, 1140], [3190, 780], [3380, 420], [2920, 260], [2350, 360], [2020, 640], [1840, 1040], [1840, 1650], [1800, 1980], [1500, 2230], [1000, 2280], [520, 2150], [380, 1850]] },
  // 8. Volcano
  { id: 'kaldera', theme: 'caldera', half: 88, run: 34, grip: 0.92, seed: 91, pads: 1, name: ['Καλντέρα', 'The caldera'],
    pts: [[900, 500], [500, 900], [420, 1400, 1.2], [700, 1900, 1.2], [1250, 2150, 1.2], [1900, 2200, 1.2], [2550, 2100, 1.2], [3050, 1800], [3350, 1350], [3250, 850], [2900, 620], [2700, 950], [2750, 1350, 0.88], [2450, 1700, 0.88], [1900, 1800, 0.88], [1350, 1700, 0.88], [1050, 1350, 0.88], [1100, 950], [1250, 620]] },
  { id: 'lava', theme: 'lava', half: 82, run: 32, grip: 0.92, seed: 92, name: ['Λάβα', 'Lava field'],
    pts: [[600, 600], [1100, 420], [1500, 600], [1560, 1000], [1300, 1300], [1400, 1700], [1850, 1750], [2050, 1400], [2000, 950], [2250, 550], [2750, 420], [3150, 650], [3100, 1100], [2750, 1300], [2650, 1700], [2950, 2000], [2700, 2300], [2100, 2250], [1400, 2250], [800, 2150], [500, 1750], [600, 1300], [420, 950]] },
  { id: 'krateras', theme: 'lava', half: 90, run: 32, grip: 0.92, seed: 93, pads: 1, name: ['Κρατήρας', 'The crater'],
    pts: [[400, 1300], [500, 700], [1000, 380], [1800, 300], [2600, 380], [3200, 750], [3400, 1300], [3150, 1850], [2600, 2120], [2000, 2150], [1350, 1950], [1080, 1500], [1250, 980], [1800, 780], [2400, 850], [2700, 1250], [2420, 1680], [2150, 2140], [1950, 2500], [1300, 2560], [700, 2250], [420, 1800]] },
];
TRACKS.push(...listOf('tracks'));
const trackBy = (id) => TRACKS.find((t) => t.id === id);

/* ---------- core: track geometry, car physics, computer drivers, race rules. No DOM in this file. ---------- */

const TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const wrapA = (a) => { a %= TAU; return a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a; };
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STEP = 1 / 120;
const SPACING = 12;       // distance between centreline samples
const DECK_H = 46;        // height of a bridge

/* Builds everything the race needs to know about a road. rev: the same road driven the other way. */
function buildTrack(def, rev) {
  // Closed centripetal Catmull-Rom, resampled at an even spacing
  const P = def.pts, n = P.length, raw = [];
  for (let i = 0; i < n; i++) {
    const p0 = P[(i + n - 1) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    const d = (a, b) => Math.sqrt(EXACT.hypot(a[0] - b[0], a[1] - b[1]));
    const t0 = 0, t1 = t0 + d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3);
    for (let k = 0; k < 60; k++) {
      const t = lerp(t1, t2, k / 60), q = [0, 0, lerp(p1[2] || 1, p2[2] || 1, smooth(k / 60))];
      for (let c = 0; c < 2; c++) {
        const a1 = ((t1 - t) * p0[c] + (t - t0) * p1[c]) / (t1 - t0);
        const a2 = ((t2 - t) * p1[c] + (t - t1) * p2[c]) / (t2 - t1);
        const a3 = ((t3 - t) * p2[c] + (t - t2) * p3[c]) / (t3 - t2);
        const b1 = ((t2 - t) * a1 + (t - t0) * a2) / (t2 - t0);
        const b2 = ((t3 - t) * a2 + (t - t1) * a3) / (t3 - t1);
        q[c] = ((t2 - t) * b1 + (t - t1) * b2) / (t2 - t1);
      }
      raw.push(q);
    }
  }
  const cum = [0];
  for (let i = 0; i < raw.length; i++) {
    const a = raw[i], b = raw[(i + 1) % raw.length];
    cum.push(cum[i] + EXACT.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const len = cum[raw.length], N = Math.round(len / SPACING), ds = len / N, arr = () => new Float64Array(N);
  let x = arr(), y = arr(), wf = arr();
  for (let i = 0, j = 0; i < N; i++) {
    const s = i * ds;
    while (cum[j + 1] < s) j++;
    const t = (s - cum[j]) / (cum[j + 1] - cum[j]), a = raw[j], b = raw[(j + 1) % raw.length];
    x[i] = lerp(a[0], b[0], t); y[i] = lerp(a[1], b[1], t); wf[i] = lerp(a[2], b[2], t);
  }
  const at = (i) => ((i % N) + N) % N;
  const heading = (i) => EXACT.atan2(y[at(i + 1)] - y[at(i - 1)], x[at(i + 1)] - x[at(i - 1)]);

  // Where the road crosses itself the flatter branch goes over the other one on a bridge
  const cross = [];
  for (let i = 0; i < N; i++) for (let j = i + 40; j < N; j++) {
    if (N - (j - i) < 40 || Math.abs(x[i] - x[j]) > 26 || Math.abs(y[i] - y[j]) > 26) continue;
    const a = [x[i], y[i]], b = [x[at(i + 1)], y[at(i + 1)]], c = [x[j], y[j]], d = [x[at(j + 1)], y[at(j + 1)]];
    const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
    if (o(a, b, c) * o(a, b, d) <= 0 && o(c, d, a) * o(c, d, b) <= 0) cross.push([i, j]);
  }
  const half = def.half, limBase = half + def.run;
  let h = arr(), deck = arr();
  for (const [i, j] of cross) {
    const up = Math.abs(EXACT.cos(heading(i))) >= Math.abs(EXACT.cos(heading(j))) ? i : j, flat = limBase + 26, ramp = 210, lead = 190;
    for (let k = -80; k <= 80; k++) {
      const d = Math.abs(k * ds), m = at(up + k);
      h[m] = Math.max(h[m], 1 - smooth((d - flat) / ramp));
      deck[m] = Math.max(deck[m], 1 - smooth((d - flat - ramp) / lead));
    }
  }
  // The start goes on the straightest part of the road, never on a bridge
  let start = 0, best = 1e9; const under = arr(); for (const pair of cross) for (const q of pair) for (let k = -46; k <= 46; k++) under[at(q + k)] = 1;
  for (let i = 0; i < N; i += 2) {
    let c = 0;
    for (let k = -30; k <= 30; k++) c += Math.abs(wrapA(heading(i + k + 1) - heading(i + k))) + deck[at(i + k)] + under[at(i + k)];
    if (c < best) { best = c; start = i; }
  }
  const pick = (src) => { const o = arr(); for (let i = 0; i < N; i++) o[i] = src[at(rev ? start - i : start + i)]; return o; };
  x = pick(x); y = pick(y); wf = pick(wf); h = pick(h); deck = pick(deck);

  const nx = arr(), ny = arr(), ang = arr(), hw = arr(), lim = arr();
  for (let i = 0; i < N; i++) {
    ang[i] = heading(i);
    nx[i] = -EXACT.sin(ang[i]); ny[i] = EXACT.cos(ang[i]);   // points to the driver's right (y down)
    hw[i] = half * wf[i]; lim[i] = lerp(hw[i] + def.run, hw[i] + 8, deck[i]);
  }
  const T = { def, rev: !!rev, N, ds, len, x, y, nx, ny, ang, hw, lim, h, half, limit: limBase, cross: cross.length, bridge: cross.length > 0, even: !cross.length && !P.some((p) => p[2]) };

  // Racing line: pull a string tight inside the road, on a coarser ring
  const K = 4, M = Math.floor(N / K), o = new Float64Array(M);
  for (let it = 0; it < 700; it++) {
    for (let i = 0; i < M; i++) {
      const c = i * K, a = (i + M - 1) % M, b = (i + 1) % M, ca = a * K, cb = b * K, room = hw[c] - 26;
      const mx = (x[ca] + nx[ca] * o[a] + x[cb] + nx[cb] * o[b]) / 2;
      const my = (y[ca] + ny[ca] * o[a] + y[cb] + ny[cb] * o[b]) / 2;
      const want = (mx - x[c]) * nx[c] + (my - y[c]) * ny[c];
      o[i] = clamp(o[i] + (want - o[i]) * 0.9, -room, room);
    }
  }
  const line = T.line = arr();
  for (let i = 0; i < N; i++) {
    const f = i / K, a = Math.floor(f) % M, b = (a + 1) % M;
    line[i] = lerp(o[a], o[b], f - Math.floor(f));
  }
  // Curvature of the racing line, then a speed limit that leaves room to brake
  const kap = T.kap = arr(), px = (i) => x[i] + nx[i] * line[i], py = (i) => y[i] + ny[i] * line[i], hh = 9;
  for (let i = 0; i < N; i++) {
    const a = at(i - hh), b = at(i + hh);
    const a1 = EXACT.atan2(py(i) - py(a), px(i) - px(a)), a2 = EXACT.atan2(py(b) - py(i), px(b) - px(i));
    kap[i] = wrapA(a2 - a1) / Math.max(1, EXACT.hypot(px(b) - px(a), py(b) - py(a)) / 2);
  }
  const g = (0.55 + 0.45 * def.grip) * (def.grip < 0.78 ? 0.9 : 1), vmax = T.vmax = arr();
  for (let i = 0; i < N; i++) vmax[i] = Math.min(950, 1.45 * g / Math.max(1e-4, Math.abs(kap[i])));
  for (let r = 0; r < 2; r++) for (let i = N - 1; i >= 0; i--) {
    const nxt = vmax[(i + 1) % N];
    vmax[i] = Math.min(vmax[i], Math.sqrt(nxt * nxt + 2 * 520 * ds));
  }
  furnish(T);
  return T;
}

const roads = new Map();
function roadOf(id, rev) { const k = id + (rev ? '-' : ''); if (!roads.has(k)) roads.set(k, buildTrack(trackBy(id), rev)); return roads.get(k); }

/* The step of the road nearest to a place on the map, wherever the start is and whichever way it is driven */
function nearOf(T, x, y) { let b = 1e18, k = 0; for (let i = 0; i < T.N; i++) { const d = (T.x[i] - x) ** 2 + (T.y[i] - y) ** 2; if (d < b) { b = d; k = i; } } return k; }
/* A place off beside the middle of the road at step i: { x, y, a, i } */
const beside = (T, i, off) => { i = ((Math.round(i) % T.N) + T.N) % T.N; return { x: T.x[i] + T.nx[i] * off, y: T.y[i] + T.ny[i] * off, a: T.ang[i], i }; };

/* Things on and beside the road: slippery patches, boost pads, loose objects */
const PATCH = {   // grip, drag
  ice: [0.3, 0], puddle: [0.55, 0.35], mud: [0.75, 1.1], sand: [0.8, 1.3], ash: [0.7, 0.8], oil: [0.3, 0],
};
Object.assign(PATCH, ofGroups('slips'));
const THEME_PATCH = Object.assign({ snow: ['ice', 7], grove: ['mud', 4], harbour: ['sand', 3], ruins: ['sand', 4], lava: ['ash', 5], caldera: ['ash', 4] }, ofGroups('patch')), PLAY = ofGroups('play');
function furnish(T) {
  const d = T.def, R = rng(d.seed * 7 + 1), th = THEME_PATCH[d.theme], N = T.N, free = (i, m) => { for (let k = -m; k <= m; k++) if (T.h[(i + k + N) % N] > 0) return false; return i > 40 && i < N - 50; };
  const spot = (i, off, kind) => ({ kind, x: T.x[i] + T.nx[i] * off, y: T.y[i] + T.ny[i] * off, a: T.ang[i], rx: 46 + R() * 40, ry: 24 + R() * 16, k: R() * 9 });
  T.patches = []; T.puddles = []; T.pads = []; T.props = [];
  for (let n = 0, t = 0; th && n < th[1] && t < 300; t++) {
    const i = Math.floor(R() * N); if (!free(i, 14)) continue;
    const p = spot(i, (R() < 0.5 ? -1 : 1) * T.hw[i] * (0.35 + R() * 0.55), th[0]);
    if (T.patches.every((q) => EXACT.hypot(q.x - p.x, q.y - p.y) > 420)) { T.patches.push(p); n++; }
  }
  for (const q of d.spots || []) { const i = nearOf(T, q[0], q[1]); T.patches.push({ kind: q[2], x: q[0], y: q[1], a: q[5] == null ? T.ang[i] : q[5], rx: q[3] || 60, ry: q[4] || 30, k: T.patches.length * 1.7 }); }   // slippery places with a place of their own
  for (let n = 0, t = 0; n < 7 && t < 200; t++) {
    const i = Math.floor(R() * N); if (!free(i, 14)) continue;
    const p = spot(i, (R() - 0.5) * T.hw[i] * 1.6, 'puddle');
    if (T.puddles.concat(T.patches).every((q) => EXACT.hypot(q.x - p.x, q.y - p.y) > 330)) { T.puddles.push(p); n++; }
  }
  // Pads: at the beginning of the longest straight parts
  const run = []; for (let i = 0; i < N; i++) { let k = 0; while (k < 90 && Math.abs(T.kap[(i + k) % N]) < 0.0012) k++; run.push([k, i]); }
  run.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (const [, i] of run) {
    if (T.pads.length >= (d.pads || 0)) break;
    if (free(i, 22) && T.pads.every((p) => Math.min(Math.abs(p.i - i), N - Math.abs(p.i - i)) > 140)) T.pads.push({ i, off: clamp(T.line[i], -T.hw[i] + 34, T.hw[i] - 34), x: T.x[i] + T.nx[i] * T.line[i], y: T.y[i] + T.ny[i] * T.line[i], a: T.ang[i] });
  }
  for (const p of T.pads) { p.x = T.x[p.i] + T.nx[p.i] * p.off; p.y = T.y[p.i] + T.ny[p.i] * p.off; }
  // Loose objects: small groups on the outside of corners
  for (let i = 30, last = -99; i < N; i += 4) {
    const bend = wrapA(T.ang[(i + 8) % N] - T.ang[(i + N - 8) % N]);
    if (Math.abs(bend) < 0.42 || i - last < 34 || !free(i, 30) || T.props.length > 32) continue;
    last = i; const s = -Math.sign(bend), c = 2 + Math.floor(R() * 3);
    for (let k = 0; k < c; k++) { const m = (i + k * 3) % N, off = s * (T.hw[m] + d.run * 0.55 + (R() - 0.5) * 8); T.props.push({ x: T.x[m] + T.nx[m] * off, y: T.y[m] + T.ny[m] * off, a: R() * TAU, v: Math.floor(R() * 4) }); }
  }
}

/* Nearest point of the centreline, searched only around the car's last position */
function locate(T, c, span) {
  let best = 1e18, bi = c.idx;
  for (let k = -span; k <= span; k++) {
    const i = (c.idx + k + T.N) % T.N, dx = c.x - T.x[i], dy = c.y - T.y[i], d = dx * dx + dy * dy;
    if (d < best) { best = d; bi = i; }
  }
  const dx = c.x - T.x[bi], dy = c.y - T.y[bi], ca = EXACT.cos(T.ang[bi]), sa = EXACT.sin(T.ang[bi]);
  const s = (bi * T.ds + clamp(dx * ca + dy * sa, -T.ds, T.ds) + T.len) % T.len;
  let step = s - c.s;
  if (step > T.len / 2) step -= T.len; else if (step < -T.len / 2) step += T.len;
  c.prog += step; c.s = s; c.idx = bi;
  c.off = dx * T.nx[bi] + dy * T.ny[bi]; c.h = T.h[bi];
}

function makeCar(spec, opt) {
  return Object.assign({
    spec, x: 0, y: 0, vx: 0, vy: 0, a: 0, w: 0, idx: 0, s: 0, prog: 0, off: 0, h: 0,
    nitro: 0.35, boosting: false, burst: 0, drifting: false, driftT: 0, driftPts: 0, driftSide: 0, side: 0, score: 0, slip: 0, speed: 0,
    chain: 1, chainT: 0, draft: 0, patch: null, padT: 0,
    lap: 0, lapStart: 0, bestLap: 0, done: 0, out: 0, offroad: false, stuck: 0, spawnSafe: 0, wrong: 0,
    inp: { steer: 0, gas: 0, brake: 0, hand: false, nitro: false }, skill: 1, lane: 0, laneT: 0, bot: false, ev: [],
    net: false, seat: 0, seen: false, heardT: 0, faint: 0, fixT: 0, fx: 0, fy: 0, fa: 0,
    n: { walls: 0, bumps: 0, nitro: 0, drift: 0, longest: 0, chain: 1, props: 0, coins: 0, air: 0, dist: 0, lead: 0, draft: 0 },
    cargo: 0, cargoT: 0,
  }, opt);
}

function placeOnGrid(T, c, slot) {
  const back = 60 + slot * 46, s = T.len - back, i = Math.floor(s / T.ds) % T.N, side = slot % 2 ? 36 : -36;
  c.x = T.x[i] + T.nx[i] * side; c.y = T.y[i] + T.ny[i] * side; c.a = T.ang[i];
  c.vx = c.vy = c.w = 0; c.idx = i; c.s = s; c.prog = -back; c.lap = 0; c.off = side;
}

function resetCar(T, c) {
  const i = c.idx;
  c.x = T.x[i]; c.y = T.y[i]; c.a = T.ang[i]; c.vx = EXACT.cos(c.a) * 80; c.vy = EXACT.sin(c.a) * 80;
  c.w = 0; c.stuck = 0; c.spawnSafe = 1.5; c.drifting = false; c.driftT = 0; c.driftPts = 0; c.chain = 1; c.chainT = 0;
}

const TOP = 560, ACC = 430;
/* The throttle released: how much more the wheels turn the car and hold it (times lift of the car) */
const FREE = { turn: 0.29, hold: 0.34 };
/* A slide. hand, free, gas: how fast the tyres stop it with the handbrake, without and with throttle, cut: with the handbrake and no throttle: the tail comes out, but the weight is in front and the nose pulls the car round the corner. wide: the angle it goes to with straight steering in these cases, in radians, most: never wider. pull: how eagerly it goes there, lazy: how much of that is left while the throttle is held and the hands are straight. */
const SLIDE = { hand: 2.3, free: 5.5, gas: 3.2, cut: 4.8, wide: [0.42, 0.02, 0.1, 0.34], most: 0.95, pull: 9, lazy: 0.35 };

function stepCar(R, c, dt) {
  const T = R.T, I = c.inp, sp = c.spec, ca = EXACT.cos(c.a), sa = EXACT.sin(c.a), hw = T.hw[c.idx];
  let vf = c.vx * ca + c.vy * sa, vl = -c.vx * sa + c.vy * ca;
  const speed = EXACT.hypot(vf, vl), rough = sp.off || 0;
  c.offroad = Math.abs(c.off) > hw + 6 && c.h < 0.05;

  // What is under the wheels
  let grip0 = T.def.grip * R.wet, drag = 0; c.patch = null;
  if (c.h < 0.05) for (const p of R.patches) {
    const dx = c.x - p.x, dy = c.y - p.y; if (dx > 95 || dx < -95 || dy > 95 || dy < -95) continue;
    const pc = EXACT.cos(p.a), ps = EXACT.sin(p.a), u = (dx * pc + dy * ps) / p.rx, v = (-dx * ps + dy * pc) / p.ry;
    if (u * u + v * v < 1) { const q = PATCH[p.kind], ease = (c.bot ? 0.55 : 0) + (1 - (c.bot ? 0.55 : 0)) * rough * 0.7; c.patch = p.kind; grip0 *= lerp(q[0], 1, ease); drag = q[1] * (1 - ease); }
  }
  if (c.padT > 0) c.padT -= dt; else for (const p of T.pads) {
    const di = Math.abs(c.idx - p.i); if (di < 4 && Math.abs(c.off - p.off) < 34 && vf > 60) { c.burst = Math.max(c.burst, 0.85); c.padT = 0.6; c.ev.push(['pad']); }
  }

  c.boosting = I.nitro && c.nitro > 0 && I.gas > 0 && vf > 60;
  if (c.boosting) { c.nitro = Math.max(0, c.nitro - dt * 0.42 / (sp.tank || 1)); c.n.nitro += dt; }
  if (c.burst > 0) c.burst -= dt;
  const push = c.boosting || c.burst > 0;
  let top = TOP * sp.top * (c.bot ? c.skill : 1) * (1 + 0.07 * c.draft), acc = ACC * sp.acc;
  if (push) { top *= 1.25; acc *= 1.9; }
  if (c.offroad) top *= 0.52 + 0.4 * rough;

  // Throttle, brake, reverse
  if (I.gas > 0) vf += vf < top ? acc * I.gas * (1.12 - clamp(vf / top, 0, 1)) * dt * 1.5 : 0;
  if (I.brake > 0) vf -= (vf > 5 ? 820 * (sp.brake || 1) : vf > -170 ? 300 : 0) * I.brake * dt * (0.4 + 0.6 * R.wet);
  if (vf > top) vf -= (vf - top) * (c.offroad ? 3.2 : 1.1) * dt;
  const free = I.gas > 0 ? 0 : 1;   // the foot is off the throttle: the engine holds the car back, its weight goes to the front wheels and they bite
  // In a slide the car loses speed along its way and not along its nose. Taken from the nose alone, the rest pushes the car sideways out of the corner: this is what sent it straight on into the wall until 4.4.0.
  const cut = I.hand && free, slow = ((free ? (c.drifting ? 0.34 : 0.62) : 0.04) + drag) * dt, pull = I.hand && vf > 60 ? (cut && c.drifting ? 60 : 150) * dt : 0;
  if (c.drifting && I.hand) { const k = Math.max(0, 1 - slow - pull / Math.max(speed, 60)); vf *= k; vl *= k; } else { vf -= vf * slow; if (pull) vf -= pull; }

  // Slip angle: how far the car points away from where it is going
  const slip = speed > 40 ? EXACT.atan2(-vl, Math.abs(vf)) : 0;   // >0: nose turned right of travel
  c.slip = slip;
  const as = Math.abs(slip);
  if (!c.drifting) { if (speed > 190 && ((I.hand && Math.abs(I.steer) > 0.25) || as > 0.36)) c.drifting = true; }
  else if (speed < 130 || (as < 0.13 && !I.hand)) { c.drifting = false; c.side = 0; }

  // Tyres: how fast they stop the car from going sideways. Without throttle they hold better; in a slide the throttle decides how much they let go.
  const surf = grip0 * (c.offroad ? 0.7 + 0.25 * rough : 1), lift = sp.lift || 1, tail = sp.tail || 1;
  const grip = (c.drifting ? (cut ? SLIDE.cut : I.hand ? SLIDE.hand : free ? SLIDE.free : SLIDE.gas / (0.6 + 0.4 * tail)) / sp.slide : 8.5 * (sp.hold || 1) * (1 + FREE.hold * free * lift)) * surf;

  // Steering
  const g = clamp(Math.abs(vf) / 150, 0, 1) * (1 - 0.3 * clamp(speed / 700, 0, 1));
  let turn;
  if (c.drifting && vf > 0) {
    // In a slide the hands and the foot choose how far the tail hangs out, and the car goes there and stays there: throttle and steering into the bend open the angle, lifting off and steering against it close it.
    if (Math.abs(slip) > 0.1) c.side = Math.sign(slip); else if (I.hand && Math.abs(I.steer) > 0.25) c.side = Math.sign(I.steer); else if (!c.side) c.side = Math.sign(slip) || 1;
    const into = I.steer * c.side, wide = (cut ? SLIDE.wide[3] : I.hand ? SLIDE.wide[0] : free ? SLIDE.wide[1] : SLIDE.wide[2]) + into * (into < 0 ? 0.5 : I.hand ? 0.4 : free ? 0.2 : 0.56 * (0.5 + 0.5 * tail));
    const round = grip * 0.5 * EXACT.sin(2 * slip);   // how fast the way of the car itself bends
    const lazy = !free && !I.hand && into >= 0 && wide < as ? SLIDE.lazy / tail : 1;   // with throttle and straight hands it closes by itself, but slowly
    turn = clamp(round + (clamp(wide, -0.1, SLIDE.most) * c.side - slip) * SLIDE.pull * lazy * (0.5 + 0.5 * sp.turn), -3.4, 3.4) * clamp(speed / 170, 0, 1);
  } else turn = 2.75 * sp.turn * g * I.steer * (1 + FREE.turn * free * lift) * (vf < -5 ? -1 : 1);
  // Light help for people: with the steering released, the nose settles along the road
  if (!c.bot && !c.done && !I.hand && Math.abs(I.steer) < 0.2 && vf > 80) {
    const e = wrapA(T.ang[(c.idx + 8) % T.N] - c.a); if (Math.abs(e) < 1) turn += clamp(e * 2.6 * R.assist, -1.1, 1.1) * (c.drifting ? 0.6 : 1);
  }
  c.w += (turn - c.w) * (1 - EXACT.exp(-11 * (sp.bite || 1) * dt));
  c.a = wrapA(c.a + c.w * dt);

  // Sideways speed fades, most of it comes back as forward speed
  const n = vl * EXACT.exp(-grip * dt), s0 = EXACT.hypot(vf, vl), s1 = EXACT.hypot(vf, n);
  if (s1 > 1) { const k = (s1 + (s0 - s1) * 0.86) / s1; vf *= k; vl = n * k; } else vl = n;

  c.vx = vf * ca - vl * sa; c.vy = vf * sa + vl * ca;
  if (R.wind) { const q = R.gust * 95 * clamp(speed / 260, 0, 1) / (sp.mass || 1); c.vx += EXACT.cos(R.wind.a) * q * dt; c.vy += EXACT.sin(R.wind.a) * q * dt; }
  c.x += c.vx * dt; c.y += c.vy * dt; c.speed = speed; c.n.dist += speed * dt;

  // Drift reward: nitro fills while sliding, a clean long drift ends with a short push. Drifts close together multiply.
  if (c.drifting && as > 0.17 && !c.offroad) {
    c.driftT += dt; c.driftSide = Math.sign(slip); c.chainT = 2.4;
    c.driftPts += as * speed * dt * 0.9;
    c.nitro = Math.min(1, c.nitro + dt * (0.1 + as * 0.3) * (sp.tank || 1));
  } else if (c.driftT > 0 && !c.drifting) {
    if (c.driftT > 0.55) {
      const pts = Math.round(c.driftPts * c.chain / 5) * 5;
      c.score += pts; c.burst = Math.max(c.burst, clamp(c.driftT * 0.45, 0.3, 1.1)); c.ev.push(['drift', pts, c.chain]);
      c.n.drift += c.driftT; c.n.longest = Math.max(c.n.longest, c.driftT); c.n.chain = Math.max(c.n.chain, c.chain); c.chain = Math.min(5, c.chain + 1); c.chainT = 2.4;
    }
    c.driftT = 0; c.driftPts = 0;
  } else if (c.chainT > 0 && (c.chainT -= dt) <= 0) c.chain = 1;

  locate(T, c, 10);

  // Walls
  const lim = T.lim[c.idx] - 13, over = Math.abs(c.off) - lim;
  if (over > 0) {
    const sg = Math.sign(c.off), i = c.idx, wx = T.nx[i] * sg, wy = T.ny[i] * sg;
    c.x -= wx * over; c.y -= wy * over; c.off = lim * sg;
    const vn = c.vx * wx + c.vy * wy;
    if (vn > 0) {
      c.vx -= wx * vn * 1.32; c.vy -= wy * vn * 1.32;
      const rub = clamp(vn / 900, 0, 0.35); c.vx *= 1 - rub; c.vy *= 1 - rub;
      // Swing the nose along the wall, so a mistake costs time and not the race
      const along = Math.abs(wrapA(c.a - T.ang[i])) < Math.PI / 2 ? T.ang[i] : T.ang[i] + Math.PI;
      c.a = wrapA(c.a + wrapA(along - c.a) * clamp(vn / 800, 0.01, 0.3));
      if (vn > 70) c.ev.push(['wall', vn, c.x + wx * 14, c.y + wy * 14]);
      if (vn > 120) { c.n.walls++; c.chain = 1; c.chainT = 0; if (vn > R.hard) drop(c, R); }
      if (vn > 200) { c.driftT = 0; c.driftPts = 0; }
    }
  }
  if (c.spawnSafe > 0) c.spawnSafe -= dt;
  if (c.cargoT > 0) c.cargoT -= dt;
}

/* A delivery: every hard knock costs one piece of the load */
function drop(c, R) {
  if (!R.cargo || c !== R.me || c.cargoT > 0 || c.cargo <= 0) return;
  c.cargo--; c.cargoT = R.rest; c.ev.push(['drop', c.cargo]);
  const a = Math.random() * TAU; R.props.push({ x: c.x - EXACT.cos(c.a) * 24, y: c.y - EXACT.sin(c.a) * 24, vx: c.vx * 0.4 + EXACT.cos(a) * 70, vy: c.vy * 0.4 + EXACT.sin(a) * 70, a, w: 6, v: 0, kind: 'orange', r: 6, moved: true });
}

function collide(R) {
  const cars = R.cars;
  for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) {
    const A = cars[i], B = cars[j];
    if (Math.abs(A.x - B.x) > 54 || Math.abs(A.y - B.y) > 54 || A.spawnSafe > 0 || B.spawnSafe > 0 || A.out || B.out || Math.abs(A.h - B.h) > 0.45 || (A.net && B.net) || A.faint > 0.5 || B.faint > 0.5) continue;
    const ma = A.spec.mass || 1, mb = B.spec.mass || 1, fa = 2 * mb / (ma + mb), fb = 2 * ma / (ma + mb);
    for (const p of [-11, 11]) for (const q of [-11, 11]) {
      const dx = B.x + EXACT.cos(B.a) * q - A.x - EXACT.cos(A.a) * p, dy = B.y + EXACT.sin(B.a) * q - A.y - EXACT.sin(A.a) * p;
      const d = EXACT.hypot(dx, dy);
      if (d >= 25 || d < 0.01) continue;
      const ux = dx / d, uy = dy / d, m = (25 - d) / 2;
      A.x -= ux * m * fa; A.y -= uy * m * fa; B.x += ux * m * fb; B.y += uy * m * fb;
      const rel = (A.vx - B.vx) * ux + (A.vy - B.vy) * uy;
      if (rel > 0) {
        const J = rel * 0.62;
        A.vx -= ux * J * fa; A.vy -= uy * J * fa; B.vx += ux * J * fb; B.vy += uy * J * fb;
        if (rel > 60) { const e = ['bump', rel, (A.x + B.x) / 2, (A.y + B.y) / 2]; A.ev.push(e); B.ev.push(e); A.n.bumps++; B.n.bumps++; }
        if (rel > 100) { drop(A, R); drop(B, R); }
      }
    }
  }
}

/* ---- what stands or moves on a road of Chapter 2 (R.play.solids) ----
   A solid: { x, y, a, l, w, kind, vx, vy, off: true when it is not there, h: how far up a bridge it is, 0 to 1 }: a box of length l and width w around x, y, turned by a. It gives way to nobody. spring: how much of the speed of a hit it gives back (0.32 when left out).
   Everything comes from the time of the race and the laps of whoever leads, so that all pages of a common race see the same. */
function solidAt(T, q) {   // where along the road and how far beside its middle it is, for the computer drivers
  if (q.i == null) q.i = nearOf(T, q.x, q.y); else for (let go = true; go;) { go = false; for (const s of [1, -1]) { const j = (q.i + s + T.N) % T.N; if ((T.x[j] - q.x) ** 2 + (T.y[j] - q.y) ** 2 < (T.x[q.i] - q.x) ** 2 + (T.y[q.i] - q.y) ** 2) { q.i = j; go = true; break; } } }
  const i = q.i, dx = q.x - T.x[i], dy = q.y - T.y[i], e = q.a - T.ang[i], c = Math.abs(EXACT.cos(e)), s = Math.abs(EXACT.sin(e)); q.s = i * T.ds; q.side = dx * T.nx[i] + dy * T.ny[i]; q.drift = (q.vx || 0) * T.nx[i] + (q.vy || 0) * T.ny[i]; q.wide = (c * q.w + s * q.l) / 2; q.long = (c * q.l + s * q.w) / 2; q.near = dx * dx + dy * dy < (T.lim[i] + q.wide + 40) ** 2;
}
function stepSolids(R) {
  for (const q of R.play.solids) {
    if (q.off) continue; const reach = EXACT.hypot(q.l, q.w) / 2 + 30, ca = EXACT.cos(q.a), sa = EXACT.sin(q.a); solidAt(R.T, q); const deck = q.h || (q.i >= 0 && R.T.h[q.i]) || 0;
    for (const c of R.cars) {
      if (c.out || c.net || (deck ? Math.abs(c.h - deck) > 0.45 : c.h > 0.05) || c.spawnSafe > 0 || Math.abs(c.x - q.x) > reach || Math.abs(c.y - q.y) > reach) continue;   // the last one: one of them is on a bridge, the other below it
      for (const p of [-11, 11]) {
        const X = c.x + EXACT.cos(c.a) * p - q.x, Y = c.y + EXACT.sin(c.a) * p - q.y, u = X * ca + Y * sa, v = -X * sa + Y * ca, cu = clamp(u, -q.l / 2, q.l / 2), cv = clamp(v, -q.w / 2, q.w / 2); let du = u - cu, dv = v - cv, d = EXACT.hypot(du, dv), out;
        if (d >= 12.5) continue; if (d < 0.01) { const eu = q.l / 2 - Math.abs(u), ev = q.w / 2 - Math.abs(v); if (eu < ev) { du = Math.sign(u) || 1; dv = 0; out = eu + 12.5; } else { du = 0; dv = Math.sign(v) || 1; out = ev + 12.5; } } else { du /= d; dv /= d; out = 12.5 - d; }
        const nx = du * ca - dv * sa, ny = du * sa + dv * ca; c.x += nx * out; c.y += ny * out; const vn = (c.vx - (q.vx || 0)) * nx + (c.vy - (q.vy || 0)) * ny;
        if (vn < 0) { const back = 1 + (q.spring || 0.32); c.vx -= nx * vn * back; c.vy -= ny * vn * back; const hit = -vn; if (hit > 60) { c.ev.push(['bump', hit, c.x - nx * 12, c.y - ny * 12, q.sound || 'car']); c.n.bumps++; } if (hit > 120) { c.n.walls++; c.chain = 1; c.chainT = 0; } if (hit > 160) drop(c, R); }
      }
    }
  }
}

function stepProps(R, dt) {
  for (const p of R.props) {
    for (const c of R.cars) {
      const dx = p.x - c.x, dy = p.y - c.y; if (dx > 32 || dx < -32 || dy > 32 || dy < -32 || c.out || c.h > 0.05) continue;
      const ca = EXACT.cos(c.a), sa = EXACT.sin(c.a), u = clamp(dx * ca + dy * sa, -14, 14), ex = dx - ca * u, ey = dy - sa * u, d = EXACT.hypot(ex, ey) || 1, r = 11 + p.r;
      if (d > r || c.speed < 20) continue;
      const ux = ex / d, uy = ey / d; p.x += ux * (r - d); p.y += uy * (r - d);
      const push = Math.max(40, c.vx * ux + c.vy * uy);
      p.vx = c.vx * 0.75 + ux * push * 0.6 + (R.rnd() - 0.5) * 60; p.vy = c.vy * 0.75 + uy * push * 0.6 + (R.rnd() - 0.5) * 60; p.w = (R.rnd() - 0.5) * 16;
      if (!p.moved) { p.moved = true; c.vx *= 0.975; c.vy *= 0.975; c.n.props++; c.ev.push(['prop', c.speed, p.x, p.y, p.kind]); }
    }
    if (!p.vx && !p.vy) continue;
    const f = EXACT.exp(-2.1 * dt); p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.w * dt; p.vx *= f; p.vy *= f; p.w *= f;
    if (Math.abs(p.vx) + Math.abs(p.vy) < 5) p.vx = p.vy = p.w = 0;
  }
}

/* A computer driver passes solids on the side where there is more room, behind them when they cross the road, and brakes when nothing is free */
function around(R, c, sp, o, room) {
  const T = R.T; for (const q of R.play.solids) {
    if (q.off || q.s == null || !q.near) continue; let gap = q.s - c.s; if (gap < -T.len / 2) gap += T.len; else if (gap > T.len / 2) gap -= T.len; if (gap < -q.long - 20 || gap - q.long > 120 + sp * 0.75) continue;
    const at = q.side + q.drift * clamp(gap / sp, 0, 2), reach = q.wide + 27; if (Math.abs(o - at) > reach) continue; const L = at - reach, H = at + reach, l = L >= -room, r = H <= room;
    if (l && r) o = q.drift > 30 ? L : q.drift < -30 ? H : Math.abs(c.off - L) + Math.abs(o - L) < Math.abs(c.off - H) + Math.abs(o - H) ? L : H; else if (l) o = L; else if (r) o = H; else { o = at > 0 ? -room : room; if (gap > 0) c.brakeFor = Math.max(40, (gap - q.long - 40) * 1.3); }
  } return o;
}

function drive(R, c, dt) {
  const T = R.T, cars = R.cars, rnd = R.rnd, I = c.inp, sp = Math.max(60, c.speed);
  c.laneT -= dt;
  if (c.laneT <= 0) { c.laneT = 1.5 + rnd() * 3; c.lane = c.tidy ? 0 : (rnd() - 0.5) * 34; }
  // Go around a slower car ahead
  let dodge = 0;
  for (const o of cars) {
    if (o === c || o.out) continue;
    let gap = o.s - c.s; if (gap < -T.len / 2) gap += T.len;
    if (gap > 0 && gap < 130 && Math.abs(o.off - c.off) < 40 && o.speed < c.speed + 40) dodge += (c.off >= o.off ? 1 : -1) * (1 - gap / 130) * 60;
  }
  const look = 50 + sp * (0.21 + 0.05 * (1 / (c.spec.bite || 1) - 1)), i = Math.floor(((c.s + look) % T.len) / T.ds) % T.N, room = T.hw[i] - 22;
  let o = clamp(T.line[i] + c.lane + dodge, -room, room); c.brakeFor = 0;
  if (R.play) o = around(R, c, sp, o, room);
  let tx = T.x[i] + T.nx[i] * o, ty = T.y[i] + T.ny[i] * o;
  if (R.wind) { tx -= EXACT.cos(R.wind.a) * R.gust * 16; ty -= EXACT.sin(R.wind.a) * R.gust * 16; }
  const face = c.speed > 90 ? c.a - c.slip * 0.45 : c.a;
  const e = wrapA(EXACT.atan2(ty - c.y, tx - c.x) - face);
  I.steer = clamp(e * 3.4, -1, 1);
  let lim = T.vmax[Math.floor(((c.s + sp * 0.12) % T.len) / T.ds) % T.N] * R.pace * (0.4 + 0.62 * c.skill) * c.spec.turn;
  if (c.brakeFor) lim = Math.min(lim, c.brakeFor); I.gas = c.speed < lim ? 1 : 0; I.brake = c.speed > lim * 1.1 ? 1 : 0;
  I.hand = Math.abs(e) > 0.6 && c.speed > 260 && Math.abs(c.slip) < 0.55;
  const straight = Math.abs(T.kap[i]) < 0.0009 && Math.abs(e) < 0.12;
  if (!I.nitro) I.nitro = straight && c.nitro > 0.5 && (c.tidy || rnd() < dt * 1.2); else I.nitro = c.nitro > 0.04 && Math.abs(e) < 0.3;
  // Free itself if it got stuck
  c.stuck = c.speed < 45 ? c.stuck + dt : 0;
  if (c.stuck > 1.6) resetCar(T, c);
}

/* ---- a car that somebody drives on another device (net) ----
   Its driver sends now and then where it is and what the pedals do. Until the next news it drives on by itself with the same pedals,
   so everybody sees and bumps into the others where they are now, and not where they were when the message left. */
const CLOSE_GAP = 0.1, RUN_ON = 0.5;   // seconds: to close a small gap, and to drive on without news
function heard(R, c, p) {   // p: see readCar in wire.js, true at the race time p.t
  if (c.seen && p.t <= c.heardT) return; const T = R.T, g = c.twin || (c.twin = makeCar(c.spec, {}));
  g.x = p.x; g.y = p.y; g.vx = p.vx; g.vy = p.vy; g.a = p.a; g.w = p.w; g.prog = p.prog; g.s = ((p.prog % T.len) + T.len) % T.len; g.idx = Math.floor(g.s / T.ds) % T.N; g.nitro = p.nitro; g.burst = p.burst; g.drifting = p.drifting; g.score = p.score;
  g.bot = c.bot; g.skill = c.skill; g.draft = c.draft; g.driftT = g.driftPts = 0; Object.assign(g.inp, p.inp); locate(T, g, 4);
  for (let left = clamp(R.t - p.t, 0, RUN_ON); left > 1e-4; left -= STEP) stepCar(R, g, Math.min(STEP, left)); g.ev.length = 0;
  const dx = g.x - c.x, dy = g.y - c.y;
  if (!c.seen || Math.abs(dx) + Math.abs(dy) > 170) { c.x = g.x; c.y = g.y; c.a = g.a; c.fixT = 0; } else { c.fx = dx; c.fy = dy; c.fa = wrapA(g.a - c.a); c.fixT = CLOSE_GAP; }
  c.vx = g.vx; c.vy = g.vy; c.w = g.w; c.prog = g.prog; c.s = g.s; c.idx = g.idx; c.nitro = g.nitro; c.burst = g.burst; c.drifting = g.drifting; c.score = p.score; Object.assign(c.inp, p.inp); c.seen = true; c.heardT = p.t;
}
function runOn(R, c, dt) {
  const quiet = R.t - c.heardT, I = c.inp; if (quiet > RUN_ON) { I.gas = I.steer = 0; I.hand = I.nitro = false; I.brake = c.speed > 30 ? 0.5 : 0; }
  c.faint = clamp(c.faint + (quiet > 1.2 ? 3 : -3) * dt, 0, 1);   // nobody answers: the car fades and no longer stands in the way
  if (c.fixT > 0) { const k = Math.min(dt, c.fixT) / CLOSE_GAP; c.x += c.fx * k; c.y += c.fy * k; c.a = wrapA(c.a + c.fa * k); c.fixT -= dt; }
  stepCar(R, c, dt); c.lap = Math.max(0, Math.floor(c.prog / R.T.len));
}

/* A race: state plus step(). The page and the tests run the same code.
   mode: race, elim (last one drops out), drift (points), time (against the clock), deliver (load), coins, duel, trial (free laps) */
function makeRace(T, opt) {
  const rnd = rng(opt.seed || 1), cars = [], me = opt.me ? makeCar(opt.me, { bot: !!opt.demo, name: '' }) : null, bots = (opt.bots || []).map((b) => makeCar(b.spec, { bot: !b.human, net: !!b.net, seat: b.seat || 0, name: b.name || '', skill: b.skill || 1, tidy: !!b.tidy, boss: !!b.boss, who: b.who }));
  const rain = !!opt.rain, solo = !bots.length;
  bots.forEach((b) => cars.push(b)); if (me) cars.push(me);
  const slot = opt.slot == null ? Math.min(3, bots.length) : opt.slot, order = bots.slice(); if (me) order.splice(slot, 0, me);
  order.forEach((c, k) => placeOnGrid(T, c, solo ? 1 : k));
  const R = {
    T, cars, me: me || cars[0], bots, t: 0, mode: opt.mode || 'race', laps: opt.demo ? 1e9 : opt.laps || 3, going: !!opt.demo, over: false, rnd, demo: !!opt.demo, solo, online: !!opt.online,
    wet: rain ? 0.74 : 1, rain, night: !!opt.night, wind: opt.wind ? { a: rnd() * TAU } : null, gust: 0, assist: opt.assist == null ? 1 : opt.assist, band: opt.band == null ? 1 : opt.band,
    patches: rain ? T.patches.concat(T.puddles) : T.patches, coins: [], cargo: opt.cargo || 0, hard: opt.hard || 185, rest: opt.rest || 0.8, limit: opt.limit || 0, elimAt: 0, ghosts: opt.ghosts || [],
    props: T.props.map((p) => Object.assign({ vx: 0, vy: 0, w: 0, r: 9, kind: '', moved: false }, p)),
  };
  R.pace = EXACT.pow((0.55 + 0.45 * T.def.grip * R.wet) / (0.55 + 0.45 * T.def.grip), 1.6);
  if (R.cargo) R.me.cargo = R.cargo;
  if (PLAY[T.def.id]) { R.patches = R.patches.slice(); const S = PLAY[T.def.id](R, T); R.play = S; S.solids = S.solids || []; S.step = S.step || (() => {}); R.lapNow = 0; }   // Chapter 2: what goes on along this road
  if (opt.coins) {   // short rows of coins along the road, a little off the best line
    const rows = Math.round(opt.coins / 5), q = rng(opt.seed + 77);
    for (let r = 0; r < rows; r++) {
      const i0 = Math.floor(((r + 0.6) / rows) * T.N) % T.N, side = q() < 0.5 ? -1 : 1, amp = 0.25 + q() * 0.4;
      for (let k = 0; k < 5; k++) { const i = (i0 + k * 5) % T.N; if (T.h[i] > 0) continue; const off = clamp(T.line[i] * 0.4 + side * amp * T.hw[i] + k * 4, -T.hw[i] + 20, T.hw[i] - 20); R.coins.push({ x: T.x[i] + T.nx[i] * off, y: T.y[i] + T.ny[i] * off, got: 0 }); }
    }
  }
  if (R.mode === 'elim') R.elimAt = 22;

  R.standing = () => cars.slice().sort((a, b) => (a.out !== b.out ? (!a.out ? -1 : !b.out ? 1 : b.out - a.out) : a.done && b.done ? a.done - b.done : a.done ? -1 : b.done ? 1 : b.prog - a.prog));
  R.place = () => R.standing().indexOf(R.me) + 1;
  R.end = () => { if (!R.me.done && !R.me.out) R.me.done = R.t; R.over = true; R.me.ev.push(['finish', R.t]); };

  R.step = (dt) => {
    if (!R.going) return;
    R.t += dt;
    if (R.wind) R.gust = 0.45 + 0.55 * EXACT.sin(R.t * 0.9) * EXACT.sin(R.t * 0.37 + 1) + 0.25 * EXACT.sin(R.t * 2.3);
    for (const c of cars) {
      if (c.out) continue;
      // Slipstream: close behind another car the air pulls you along
      let tow = 0;
      if (c.speed > 260) for (const o of cars) {
        if (o === c || o.out) continue; const dx = o.x - c.x, dy = o.y - c.y, ca = EXACT.cos(c.a), sa = EXACT.sin(c.a), u = dx * ca + dy * sa, v = -dx * sa + dy * ca;
        if (u > 40 && u < 210 && Math.abs(v) < 26 && Math.abs(wrapA(o.a - c.a)) < 0.4) tow = 1;
      }
      c.draft = clamp(c.draft + (tow ? 1.4 : -2.2) * dt, 0, 1);
      if (c.draft > 0.5) { c.nitro = Math.min(1, c.nitro + 0.07 * dt); c.n.draft += dt; }

      if (c.net) { runOn(R, c, dt); continue; }
      if (c.bot || c.done) {
        const keep = c.skill;
        if (!R.demo && !R.me.done && !c.done && R.band && c !== R.me) {   // stay in reach of the player, both ways
          const gap = clamp((R.me.prog - c.prog) / 1400, -1, 1);
          c.skill = keep * (1 + gap * (gap > 0 ? 0.05 : 0.09) * R.band);
        }
        drive(R, c, dt); stepCar(R, c, dt); c.skill = keep;
      } else {
        stepCar(R, c, dt);
        const dir = c.vx * EXACT.cos(T.ang[c.idx]) + c.vy * EXACT.sin(T.ang[c.idx]);
        c.wrong = dir < -60 ? c.wrong + dt : 0;
      }
      while (c.prog >= (c.lap + 1) * T.len) {
        c.lap++;
        const lt = R.t - c.lapStart; c.lapStart = R.t;
        if (!c.done) {
          if (!c.bestLap || lt < c.bestLap) c.bestLap = lt;
          if (c.lap === 1 && !solo && c === R.me && R.place() === 1) c.n.lead = 1;
          c.ev.push(['lap', lt, c.lap]);
          if (c.lap >= R.laps && R.mode !== 'elim') { c.done = R.t; c.ev.push(['finish', R.t]); }
        }
      }
    }
    if (R.play) { R.lapNow = Math.max(0, ...cars.map((c) => (c.out ? 0 : c.lap))); R.play.step(dt, R.t, R.lapNow); stepSolids(R); }
    collide(R); stepProps(R, dt);
    const m = R.me;
    if (!m.done && !m.out && R.coins.length) for (const k of R.coins) if (!k.got && Math.abs(k.x - m.x) < 30 && Math.abs(k.y - m.y) < 30) { k.got = R.t; m.n.coins++; m.ev.push(['coin', m.n.coins]); }
    if (R.mode === 'elim' && !R.over && !R.online && R.t >= R.elimAt) {   // online the server decides
      const left = R.standing().filter((c) => !c.out), last = left[left.length - 1]; R.elimAt = R.t + 10;
      last.out = R.t; last.place = left.length; last.ev.push(['out', left.length]); R.me.ev.push(['gone', last]);
      if (last === m || left.length === 2) { if (last !== m) { m.done = R.t; m.place = 1; } R.over = true; m.ev.push(['finish', R.t]); }
    }
    if (R.limit && !m.done && R.t >= R.limit) { R.late = true; R.end(); }
  };
  return R;
}

/* One tidy computer lap alone on the road: the "master" times and their ghosts come from here */
function masterRun(T, spec, skill, laps) {
  const R = makeRace(T, { bots: [{ spec, skill, tidy: true }], laps: laps + 1, seed: 5, band: 0 }), c = R.cars[0], path = []; R.going = true;
  let next = 0; while (c.lap < laps + 1 && R.t < 240) { if (c.lap >= 1 && c.lap < laps + 1 && R.t >= next) { path.push([c.x, c.y, c.a]); next = Math.max(next + 0.1, R.t); } else if (c.lap < 1) next = R.t; R.step(STEP); }
  return { time: laps === 1 ? c.bestLap : c.done, path, lap: c.bestLap };
}

/* ---- a lap for the board: one time everybody can be compared by ----
   The same car for everybody, alone on a dry road. The game writes down what the hands do, sixty times a second, and the server drives the same run again from that list
   and reads the times itself: a time that nobody drove never gets in. Every change that can give another lap (roads, cars, driving) needs the next number in v. */
const BOARD = { v: 3, car: 'maistros', power: 230, steps: 120 * 900, pace: 200 };   // steps: a run is written down for fifteen minutes. pace: a lap slower than this on average, in points a second, brings no drift points: circles on one spot are not a lap
const BOARD_ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function boardRun(T) {
  const R = makeRace(T, { me: specAt(carBy(BOARD.car), BOARD.power), mode: 'trial', laps: 1e9, seed: 1 }), I = R.me.inp, plain = R.step;
  const run = { R, n: 0, laps: [], drift: [], scored: 0, from: 0, text: '', was: -1, at: 0, reset: false };   // n: steps driven, laps: in steps, drift: the points of each lap (a slide counts for the lap in which it ends), text: the list so far, at: where its last change is
  // The hands as one number: steering in 127 positions, then gas, brake, handbrake, nitro and «put me back on the road»
  run.hands = () => (Math.round(clamp(I.steer, -1, 1) * 63) + 63) * 32 + (I.gas ? 1 : 0) + (I.brake ? 2 : 0) + (I.hand ? 4 : 0) + (I.nitro ? 8 : 0) + (run.reset ? 16 : 0);
  run.step = (hands) => {
    const fresh = run.n % 2 === 0; if (fresh && hands !== run.was) {
      if (run.n < BOARD.steps) { let d = run.n / 2 - run.at; for (; d > 62; d -= 63) run.text += '_'; run.text += BOARD_ABC[d] + BOARD_ABC[hands >> 6] + BOARD_ABC[hands & 63]; run.at = run.n / 2; } run.was = hands;
    }
    const k = run.was; if (fresh && k & 16) { resetCar(T, R.me); run.reset = false; } I.steer = ((k >> 5) - 63) / 63; I.gas = k & 1; I.brake = k & 2 ? 1 : 0; I.hand = !!(k & 4); I.nitro = !!(k & 8);
    const lap = R.me.lap; plain(STEP); run.n++; if (R.me.lap > lap) { run.laps.push(run.n - run.from); run.from = run.n; run.drift.push(T.len * 120 < run.laps[run.laps.length - 1] * BOARD.pace ? 0 : R.me.score - run.scored); run.scored = R.me.score; }
  };
  R.run = run; R.step = () => { if (!R.going) return; const steer = I.steer, gas = I.gas, brake = I.brake, hand = I.hand, nitro = I.nitro; run.step(run.hands()); I.steer = steer; I.gas = gas; I.brake = brake; I.hand = hand; I.nitro = nitro; };
  return run;
}
/* The server's side: the laps, in steps, of a run of n steps. Null for a list that no game wrote. see(run): looks on after every step, for the page that wants the way of a lap; true ends it there. */
function boardPlay(track, rev, n, text, see) {
  if (!TRACKS.some((t) => t.id === track) || !Number.isInteger(n) || n < 1 || n > BOARD.steps || typeof text !== 'string') return null;
  const run = boardRun(roadOf(track, !!rev)), at = (i) => BOARD_ABC.indexOf(text[i]); run.R.going = true; let i = 0, next = 0;
  const wait = () => { while (text[i] === '_') { next += 63; i++; } if (i >= text.length) { next = Infinity; return true; } const d = at(i), a = at(i + 1), b = at(i + 2); if (d < 0 || i + 2 >= text.length || a < 0 || b < 0 || a * 64 + b > 4063) return false; next += d; i++; return true; };
  if (!wait() || next !== 0) return null;
  while (run.n < n) { let k = run.was; if (run.n % 2 === 0 && run.n / 2 === next) { k = at(i) * 64 + at(i + 1); i += 2; if (!wait()) return null; } run.step(k); run.R.me.ev.length = 0; if (see && see(run)) return run.laps; }
  if (!(next === Infinity || next * 2 >= n)) return null; run.laps.drift = run.drift; return run.laps;
}


/* ---------- route: the road of the Marathon. One lap around the whole island, about five minutes, in nine parts. No DOM in this file. ----------
   There are two Marathons, the Island's and that of Athens (src/ch2/athens-*.js). What belongs to one of them is its course, see COURSES at the end of perils.js. The names LEGS, PLAN, EGGS, ISLE and SEASIDE always speak of the course that was taken last: takeCourse(id) comes before anything that needs them.
   The cars drive on one long closed road (G). The picture never holds all of it: every part is a piece of its own (stageOf), and one piece takes over from the other in the dark of a tunnel. */
let ISLE = { chord: 4400, size: 0.92, half: 88, seed: 2612 };   // chord: how far apart two tunnels are, size: the scale of the whole map
/* The parts in the order they are driven. pts: corners of the road, [x, y, radius], seen from the tunnel where the part begins: x towards the next tunnel, y to the inside of the island.
   half, run: width of the road and of the strip beside it. grip: of the ground. guard: what protects the corners (GUARDS). crowd: how many places with railings and people there are besides the start and the checkpoint. air: what the people there throw */
let LEGS = [
  { id: 'limani', theme: 'harbour', half: 96, run: 34, grip: 1, guard: 'tyres', crowd: 5, air: ['soda', 'cream', 'fish'], name: ['Λιμάνι', 'The port'], pts: [[1550, -564, 500], [1750, -1750, 420], [2700, -2150, 500], [3900, -1850, 380], [4150, -1100, 300], [3100, -1250, 260], [2450, -700, 320], [2300, 300, 400], [1250, 700, 300], [1300, 1650, 330], [2500, 1900, 360], [3150, 1250, 300], [2950, 250, 280], [3250, -418, 240]] },
  { id: 'elies', theme: 'grove', half: 90, run: 36, grip: 0.84, guard: 'straw', crowd: 4, air: ['soda', 'tomato'], name: ['Ελαιώνας', 'Olive grove'], pts: [[1050, -382, 260], [1300, -1250, 300], [850, -1800, 240], [1500, -2150, 260], [2300, -1750, 320], [2900, -2150, 300], [3700, -1950, 330], [3950, -1150, 300], [3200, -1000, 240], [2650, -1250, 260], [2050, -850, 280], [2350, -150, 300], [1700, 350, 300], [950, 650, 260], [1150, 1350, 280], [1900, 1450, 300], [2600, 1850, 320], [3350, 1500, 280], [3000, 800, 260], [3350, 300, 240], [3200, -437, 230]] },
  { id: 'chorio', theme: 'village', half: 80, run: 24, grip: 1, guard: 'plastic', crowd: 7, air: ['slipper', 'yogurt', 'soda', 'cream'], name: ['Χωριό', 'The village'], pts: [[950, -346, 200], [950, -1100, 170], [1700, -1100, 170], [1700, -1900, 180], [2500, -1900, 180], [2500, -1250, 160], [3200, -1250, 170], [3200, -2000, 180], [3950, -2000, 190], [3950, -900, 180], [2100, -800, 170], [2100, 50, 180], [1300, 50, 170], [1300, 1000, 180], [2250, 1000, 170], [2250, 1650, 170], [3250, 1650, 190], [3100, 750, 260], [3500, 200, 240], [3450, -346, 180]] },
  { id: 'ethniki', theme: 'city', half: 106, run: 30, grip: 1.04, guard: 'plastic', crowd: 3, air: ['soda', 'coffee'], name: ['Εθνική οδός', 'National road'], pts: [[1300, -473, 420], [1900, -1500, 500], [2900, -2150, 520], [4100, -1900, 420], [4350, -1100, 340], [3300, -1050, 300], [2500, -1250, 320], [2050, -500, 300], [2050, 500, 220], [1000, 500, 220], [1000, 1500, 220], [3400, 1500, 230], [3400, 800, 200], [2700, 800, 200], [2700, 0, 260], [3300, -400, 300]] },
  { id: 'vouno', theme: 'snow', half: 92, run: 34, grip: 0.76, guard: 'straw', crowd: 4, air: ['snow'], name: ['Βουνό', 'The mountain'], pts: [[1100, -400, 300], [1350, -1350, 320], [2100, -2050, 340], [3700, -2150, 260], [3850, -1600, 230], [2600, -1500, 240], [2350, -950, 220], [2500, -200, 260], [1500, 200, 220], [1350, 750, 220], [2900, 700, 220], [3000, 1270, 220], [2050, 1330, 220], [2000, 1930, 230], [3000, 2000, 260], [3680, 1500, 260], [3500, 700, 320], [3300, -400, 240]] },
  { id: 'archaia', theme: 'ruins', half: 92, run: 34, grip: 0.92, guard: 'straw', crowd: 4, air: ['soda', 'cream', 'tomato'], name: ['Αρχαία', 'Ancient ruins'], pts: [[1150, -418, 320], [950, -1350, 340], [1550, -2100, 380], [2350, -1700, 320], [3050, -2150, 340], [3950, -1800, 380], [3950, -950, 320], [3000, -1100, 300], [2100, -850, 340], [1900, 50, 380], [950, 450, 300], [900, 1200, 300], [1700, 1750, 360], [2250, 1100, 320], [2950, 1800, 340], [3600, 1350, 300], [3150, 550, 320], [3250, -418, 260]] },
  { id: 'kaldera', theme: 'caldera', half: 88, run: 30, grip: 0.96, guard: 'plastic', crowd: 5, air: ['cream', 'soda', 'coffee'], name: ['Καλντέρα', 'The caldera'], pts: [[1000, -364, 340], [1100, -1500, 420], [1900, -2100, 460], [3100, -2200, 480], [4150, -1700, 420], [4050, -950, 300], [3250, -1250, 280], [2500, -1400, 300], [1900, -900, 320], [2400, -250, 280], [1900, 400, 300], [1000, 350, 260], [1000, 1150, 280], [1750, 1250, 260], [2100, 1750, 280], [2950, 1750, 300], [3450, 1250, 280], [2800, 850, 240], [3300, 200, 260], [3300, -400, 230]] },
  { id: 'panigyri', theme: 'fair', half: 84, run: 26, grip: 0.98, guard: 'straw', crowd: 8, air: ['flower', 'candy', 'soda', 'plate'], name: ['Πανηγύρι', 'Summer fair'], pts: [[950, -346, 240], [700, -1100, 260], [1250, -1700, 260], [1950, -1450, 240], [2050, -2100, 230], [2800, -2200, 240], [2900, -1500, 230], [3600, -1700, 240], [4150, -1350, 240], [3800, -800, 230], [2950, -850, 260], [2250, -750, 260], [1650, -350, 260], [2050, 300, 260], [1300, 650, 240], [1250, 1450, 240], [2050, 1250, 240], [2650, 1850, 250], [3450, 1750, 240], [3250, 1000, 260], [2650, 700, 230], [2850, 50, 250], [3350, -382, 230]] },
  { id: 'paraliaki', theme: 'night', half: 96, run: 32, grip: 1, guard: 'tyres', crowd: 5, air: ['cream', 'coffee', 'soda'], name: ['Παραλιακή', 'Coast road'], pts: [[1100, -400, 380], [1000, -1500, 460], [1800, -2150, 480], [2700, -1750, 440], [3700, -2100, 460], [4350, -1550, 380], [3850, -950, 340], [2700, -1200, 320], [1850, -900, 360], [1700, 100, 420], [800, 500, 340], [900, 1250, 340], [1900, 1550, 460], [2950, 1650, 400], [3350, 1050, 320], [2600, 700, 380], [2350, -150, 340], [2802, -581, 360]] },
];
const TUBE = 560, TUBE_HALF = 84, TUBE_RUN = 8;   // a tunnel: how far it reaches on either side of the place where two parts meet, and how wide it is

const COURSES = {}; let COURSE = null;
function takeCourse(id) { const C = COURSES[id] || COURSES.island; if (C !== COURSE) { COURSE = C; ISLE = C.isle; LEGS = C.legs; PLAN = C.plan; EGGS = C.eggs; SEASIDE = C.sea; } return C; }
/* The whole road of the course. Made once, when somebody opens the Marathon. */
function marathonRoad() { const C = COURSE; return C.road || (C.road = C.build ? C.build() : buildRoute()); }
function buildRoute() {
  // The corners of all parts on one map, then the road through them: straight lines with round corners
  const K = LEGS.length, turn = TAU / K, z = ISLE.size, P = []; let vx = 0, vy = 0;
  LEGS.forEach((p, k) => { const a = k * turn, c = Math.cos(a), s = Math.sin(a); for (const q of p.pts) P.push([(vx + q[0] * c - q[1] * s) * z, (vy + q[0] * s + q[1] * c) * z, q[2], k]); vx += ISLE.chord * c; vy += ISLE.chord * s; });
  const n = P.length, raw = [], seam = [];   // seam: how far along the raw road each part begins
  const E = P.map((q, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n], h0 = Math.atan2(q[1] - a[1], q[0] - a[0]), h1 = Math.atan2(b[1] - q[1], b[0] - q[0]), t = wrapA(h1 - h0); return { h0, h1, t, cut: q[2] * Math.tan(Math.abs(t) / 2) }; });
  for (let i = 0; i < n; i++) {   // from the middle of the line before a corner to the middle of the line after it
    const q = P[i], e = E[i], x0 = q[0] - Math.cos(e.h0) * e.cut, y0 = q[1] - Math.sin(e.h0) * e.cut, m = Math.max(2, Math.ceil((Math.abs(e.t) * q[2]) / 12)), sg = Math.sign(e.t), cx = x0 - Math.sin(e.h0) * q[2] * sg, cy = y0 + Math.cos(e.h0) * q[2] * sg;
    for (let k = 0; k <= m; k++) { const a = e.h0 + (e.t * k) / m; raw.push([cx + Math.sin(a) * q[2] * sg, cy - Math.cos(a) * q[2] * sg]); }
    const w = P[(i + 1) % n], f = E[(i + 1) % n], x1 = q[0] + Math.cos(e.h1) * e.cut, y1 = q[1] + Math.sin(e.h1) * e.cut, x2 = w[0] - Math.cos(f.h0) * f.cut, y2 = w[1] - Math.sin(f.h0) * f.cut, l = Math.hypot(x2 - x1, y2 - y1), u = Math.max(1, Math.floor(l / 12)); if (w[3] !== q[3]) seam.push(raw.length + Math.round(u * 0.5)); for (let k = 1; k < u; k++) raw.push([lerp(x1, x2, k / u), lerp(y1, y2, k / u)]);
  }
  // A driver turns the wheel gradually: the corners get soft ends
  let R = raw; const M = raw.length; for (let pass = 0; pass < 3; pass++) { const o = new Array(M), w = 6; let sx = 0, sy = 0; for (let k = -w; k <= w; k++) { const q = R[(k + M) % M]; sx += q[0]; sy += q[1]; } for (let i = 0; i < M; i++) { o[i] = [sx / (2 * w + 1), sy / (2 * w + 1)]; const a = R[(i - w + M) % M], b = R[(i + w + 1) % M]; sx += b[0] - a[0]; sy += b[1] - a[1]; } R = o; }
  // The first part begins at the origin: that is the start line
  let s0 = 0, best = 1e9; for (let i = 0; i < M; i++) { const d = Math.hypot(R[i][0], R[i][1]); if (d < best) { best = d; s0 = i; } } R = R.slice(s0).concat(R.slice(0, s0));
  const cum = [0]; for (let i = 0; i < M; i++) { const a = R[i], b = R[(i + 1) % M]; cum.push(cum[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const len = cum[M], N = Math.round(len / SPACING), ds = len / N, arr = () => new Float64Array(N), x = arr(), y = arr(), nx = arr(), ny = arr(), ang = arr(), hw = arr(), lim = arr(), at = (i) => ((i % N) + N) % N;
  for (let i = 0, j = 0; i < N; i++) { const s = i * ds; while (cum[j + 1] < s) j++; const t = (s - cum[j]) / (cum[j + 1] - cum[j]), a = R[j], b = R[(j + 1) % M]; x[i] = lerp(a[0], b[0], t); y[i] = lerp(a[1], b[1], t); }
  for (let i = 0; i < N; i++) { ang[i] = Math.atan2(y[at(i + 1)] - y[at(i - 1)], x[at(i + 1)] - x[at(i - 1)]); nx[i] = -Math.sin(ang[i]); ny[i] = Math.cos(ang[i]); }
  // Where each part begins, as a number of a sample
  const from = [0]; vx = vy = 0; for (let k = 0; k < K - 1; k++) { const a = k * turn; vx += ISLE.chord * Math.cos(a); vy += ISLE.chord * Math.sin(a); let b = 1e18, bi = 0; for (let i = 0; i < N; i++) { const d = (x[i] - vx * z) ** 2 + (y[i] - vy * z) ** 2; if (d < b) { b = d; bi = i; } } from.push(bi); } from.push(N);
  const G = { def: { id: 'marathon', theme: 'harbour', half: ISLE.half, run: 30, grip: 1, seed: ISLE.seed, name: ['Marathon', 'Marathon'] }, rev: false, N, ds, len, goal: N, end: len, x, y, nx, ny, ang, hw, lim, h: arr(), half: ISLE.half, limit: ISLE.half + 30, cross: 0, bridge: false, even: false, from, part: new Uint8Array(N), long: true };
  const tube = Math.round(TUBE / ds), soft = 22;   // samples over which the road gets as narrow as a tunnel
  for (let k = 0; k < K; k++) for (let i = from[k]; i < from[k + 1]; i++) {
    const p = LEGS[k], a = k ? i - from[k] : 1e9, b = k < K - 1 ? from[k + 1] - i : 1e9, q = 1 - smooth((Math.min(a, b) - tube) / soft), w = wideAt(k, i - from[k]); G.part[i] = k; hw[i] = lerp(p.half * w, TUBE_HALF, q); lim[i] = hw[i] + lerp(p.run, TUBE_RUN, q);
  }
  drivenLine(G);
  G.patches = []; G.puddles = []; G.pads = []; G.props = []; G.tube = tube; people(G); layActs(G); return G;
}
/* cut: the step behind which a road that is not a ring breaks off, -1 for a ring */
function drivenLine(G, cut) {
  const { N, ds, x, y, nx, ny, hw } = G, arr = () => new Float64Array(N), at = (i) => ((i % N) + N) % N;
  // Racing line, how much it bends, and how fast one can go there: as in buildTrack
  const Q = 4, L = Math.floor(N / Q), o = new Float64Array(L); for (let it = 0; it < 260; it++) for (let i = 0; i < L; i++) { const c = i * Q; if (cut > 0 && Math.abs(c - cut) < 24) continue; const a = (i + L - 1) % L, b = (i + 1) % L, ca = a * Q, cb = b * Q, room = hw[c] - 26, mx = (x[ca] + nx[ca] * o[a] + x[cb] + nx[cb] * o[b]) / 2, my = (y[ca] + ny[ca] * o[a] + y[cb] + ny[cb] * o[b]) / 2, want = (mx - x[c]) * nx[c] + (my - y[c]) * ny[c]; o[i] = clamp(o[i] + (want - o[i]) * 1.6, -room, room); }
  const line = (G.line = arr()), kap = (G.kap = arr()), vmax = (G.vmax = arr()), hh = 9; for (let i = 0; i < N; i++) { const f = i / Q, a = Math.floor(f) % L; line[i] = lerp(o[a], o[(a + 1) % L], f - Math.floor(f)); }
  const px = (i) => x[i] + nx[i] * line[i], py = (i) => y[i] + ny[i] * line[i];
  for (let i = 0; i < N; i++) { if (cut > 0 && Math.abs(i - cut) < 12) continue; const a = at(i - hh), b = at(i + hh), a1 = Math.atan2(py(i) - py(a), px(i) - px(a)), a2 = Math.atan2(py(b) - py(i), px(b) - px(i)); kap[i] = wrapA(a2 - a1) / Math.max(1, Math.hypot(px(b) - px(a), py(b) - py(a)) / 2); }
  for (let i = 0; i < N; i++) { const g0 = LEGS[G.part[i]].grip, g = (0.55 + 0.45 * g0) * (g0 < 0.78 ? 0.9 : 1); vmax[i] = Math.min(950, (1.45 * g) / Math.max(1e-4, Math.abs(kap[i]))); }
  for (let r = 0; r < 2; r++) for (let i = N - 1; i >= 0; i--) { const v = vmax[(i + 1) % N]; vmax[i] = Math.min(vmax[i], Math.sqrt(v * v + 2 * 520 * ds)); }
}
/* What stands along the road, for either side (0 left, 1 right) and every step. G.side: 0 what the region has, or a number of GUARDS; G.folk: how many rows of people behind it. G.arch: the steps of the checkpoints, the last one is the finish. G.zone: the places with people, [from, to, side or 2 for both, part]. */
const GUARDS = ['', 'rail', 'straw', 'tyres', 'plastic'], SEAM = 50, FRONT = 110;   // SEAM: steps of road that a stage has beyond the place where it meets the next one. FRONT: before the start and behind the finish
function people(G) {
  const N = G.N, K = LEGS.length, at = (i) => ((i % N) + N) % N, R = rng(ISLE.seed + 9), pair = () => [new Uint8Array(N), new Uint8Array(N)]; G.side = pair(); G.folk = pair(); G.zone = []; G.arch = LEGS.map((p, k) => (k < K - 1 ? G.from[k + 1] - G.tube - 66 : G.goal));
  const crowd = (a, b, side, rows, k) => { G.zone.push([a, b, side, k]); for (let i = a; i <= b; i++) for (const s of side === 2 ? [0, 1] : [side]) { G.side[s][at(i)] = 1; const e = Math.min(i - a, b - i); G.folk[s][at(i)] = Math.max(G.folk[s][at(i)], e < 3 ? 0 : e < 8 ? 1 : rows); } };
  const bend = (i) => wrapA(G.ang[at(i + 9)] - G.ang[at(i - 9)]);
  for (let k = 0; k < K; k++) {   // corners: something soft on the outside
    const kind = GUARDS.indexOf(LEGS[k].guard), a = G.from[k] + (k ? G.tube + 24 : 70), b = G.from[k + 1] - G.tube - 24; for (let i = a; i < b; i++) { const q = bend(i); if (Math.abs(q) > 0.44) G.side[q > 0 ? 0 : 1][i] = kind; }
    crowd(G.arch[k] - 46, G.arch[k] + 30, 2, 3, k); let last = [a - 40]; const L = b - a - 90;
    for (let n = 0; n < LEGS[k].crowd; n++) { const u = a + 30 + Math.round(((n + 0.25 + R() * 0.5) / LEGS[k].crowd) * (L - 60)), len = 26 + Math.floor(R() * 30), q = bend(u); if (last.some((v) => Math.abs(v - u) < 70)) continue; last.push(u); crowd(u - (len >> 1), u + (len >> 1), Math.abs(q) > 0.3 ? (q > 0 ? 0 : 1) : R() < 0.45 ? 2 : R() < 0.5 ? 0 : 1, 2, k); }
  }
  crowd(-46, 40, 2, 3, 0);
}
/* One part of the road by itself, for the picture: an open road with the names a normal track has. It reaches through the tunnels at both ends, so in the middle of a tunnel two of them look the same. */
function stageOf(G, k) {
  const K = LEGS.length, P = LEGS[k], i0 = k ? G.from[k] - SEAM : -FRONT, i1 = k < K - 1 ? G.from[k + 1] + SEAM : G.goal + FRONT, N = i1 - i0 + 1, at = (i) => ((i % G.N) + G.N) % G.N, cut = (a) => { const o = new a.constructor(N); for (let i = 0; i < N; i++) o[i] = a[at(i0 + i)]; return o; };
  const T = { def: { id: 'm_' + P.id, theme: P.theme, half: P.half, run: P.run, grip: P.grip, seed: ISLE.seed + 131 * k, name: P.name, look: null, land: P.land, margin: P.margin }, rev: false, open: true, k, i0, N, ds: G.ds, len: (N - 1) * G.ds, half: P.half, limit: P.half + P.run, cross: 0, bridge: false, even: false, h: new Float64Array(N), puddles: [], pads: [], props: [] };
  for (const n of ['x', 'y', 'nx', 'ny', 'ang', 'hw', 'lim', 'line', 'kap', 'vmax']) T[n] = cut(G[n]); T.side = G.side.map(cut); T.folk = G.folk.map(cut);
  T.gate = k === 0 ? FRONT : k === K - 1 ? G.goal - i0 : -1; T.seams = []; if (k) T.seams.push(SEAM); if (k < K - 1) T.seams.push(G.from[k + 1] - i0); T.tubes = T.seams.map((m) => [m - G.tube, m + G.tube]); T.tube = (u) => T.tubes.some((q) => u >= q[0] && u <= q[1]);
  const here = (i) => { let q = i - i0; if (q >= G.N) q -= G.N; if (q < 0) q += G.N; return q < N ? q : -1; };   // the slippery spots and the acts of this piece
  T.patches = G.patches.filter((p) => here(p.i) >= 0); T.acts = G.acts.filter((A) => here(A.i) >= 0);
  T.mouths = T.seams.map((m) => [T.x[m], T.y[m]]); T.arch = G.arch.map((i, n) => [i - i0, n + 1]).filter((q) => q[0] > 0 && q[0] < N && q[1] < K); T.lows = [];
  /* A way along the long road as a step of this piece. Before it: below 0. Behind it: N and more. */
  T.at = (s) => { let f = (((s / G.ds - i0) % G.N) + G.N) % G.N; if (f > N + (G.N - N) / 2) f -= G.N; return f; };
  return T;
}
/* Places where the road is wider or narrower than usual: [part, from, to (steps from the beginning of the part), factor] */
const WIDTHS = [[0, -200, 110, 1.18]];
function wideAt(k, i) { for (const w of WIDTHS) if (w[0] === k) { const q = Math.min(i - w[1], w[2] - i); if (q > -16) return lerp(1, w[3], smooth((q + 16) / 16)); } return 1; }

/* ---------- perils: what happens on the road of the Marathon. Olives, sheep, waves, cups thrown by the crowd, and the clock with its checkpoints. No DOM in this file. ----------
   Every danger is an act: a place on the long road with a kind. Kinds are in PERILS, where they are is in PLAN. An act wakes when the player comes near and sleeps again behind them.
   Nobody gets hurt here: people stay behind the railings, animals hop aside and complain. */
Object.assign(PATCH, { olives: [0.3, 0.1], water: [0.52, 0.5], fishy: [0.34, 0.1], gravel: [0.68, 0.6], plates: [0.6, 0.3], soda: [0.42, 0.1], cream: [0.36, 0.25], tomato: [0.4, 0.2], yogurt: [0.36, 0.3], coffee: [0.45, 0.1], slush: [0.42, 0.4], melon: [0.42, 0.4], wine: [0.42, 0.2], pumice: [0.66, 0.7] });

/* What the crowd throws. r: size of the spot it leaves, slow: what is left of the speed when it hits a car, glass: what it leaves on the windscreen, lies: kind of the spot on the road, good: this one helps */
const THROWN = {
  soda: { r: 32, slow: 0.93, glass: 'soda', lies: 'soda' }, cream: { r: 25, slow: 0.92, glass: 'cream', lies: 'cream' }, fish: { r: 0, slow: 0.86, glass: 'fish' }, tomato: { r: 24, slow: 0.92, glass: 'tomato', lies: 'tomato' }, slipper: { r: 0, slow: 0.78, glass: 'sole' }, yogurt: { r: 28, slow: 0.9, glass: 'yogurt', lies: 'yogurt' }, coffee: { r: 30, slow: 0.94, glass: 'coffee', lies: 'coffee' },
  snow: { r: 26, slow: 0.9, glass: 'snow', lies: 'slush' }, flower: { r: 0, slow: 1, glass: 'petals', good: 0.08 }, candy: { r: 0, slow: 0.95, glass: 'candy' }, plate: { r: 30, slow: 0.88, glass: 'crack', lies: 'plates' }, bottle: { r: 0, slow: 1, glass: 'clean', good: 0.4 }, drop: { r: 0, slow: 1, glass: 'gull' }, pumice: { r: 0, slow: 0.84, glass: 'ash' }, melon: { r: 30, slow: 0.9, glass: 'melon', lies: 'melon' },
};

/* A place on the long road: s the way along it, off the way across it. Fills o. */
function roadAt(G, s, off, o) { const f = (((s / G.ds) % G.N) + G.N) % G.N, i = Math.floor(f) % G.N, j = (i + 1) % G.N, e = f - Math.floor(f); o.i = i; o.x = lerp(G.x[i], G.x[j], e) + lerp(G.nx[i], G.nx[j], e) * off; o.y = lerp(G.y[i], G.y[j], e) + lerp(G.ny[i], G.ny[j], e) * off; o.a = G.ang[i] + wrapA(G.ang[j] - G.ang[i]) * e; return o; }
/* From one way along the road to another, the short way round */
const ahead = (G, a, b) => { let d = (b - a) % G.len; if (d > G.len / 2) d -= G.len; else if (d < -G.len / 2) d += G.len; return d; };

/* Where things happen: kind, place in its part (0 to 1), and what is special about it */
let PLAN = [
  [['fish', 0.12], ['toilet', 0.2], ['forklift', 0.3], ['water', 0.44], ['cats', 0.56], ['fish', 0.68], ['forklift', 0.86]],
  [['mud', 0.05], ['olives', 0.17], ['herd', 0.33], ['ufo', 0.42], ['tractor', 0.5], ['olives', 0.64], ['mud', 0.76], ['mule', 0.88]],
  [['parked', 0.05], ['moped', 0.18], ['laundry', 0.3], ['taverna', 0.42], ['burst', 0.54], ['melons', 0.62], ['coach', 0.76], ['moped', 0.86], ['cats', 0.95]],
  [['truck', 0.05], ['toll', 0.2], ['works', 0.34], ['holes', 0.46], ['plane', 0.54], ['shower', 0.62], ['camera', 0.8], ['holes', 0.88], ['granny', 0.96]],
  [['ice', 0.05], ['rocks', 0.18], ['plough', 0.28], ['yeti', 0.42], ['ice', 0.5], ['herd', 0.62, { goats: true }], ['rocks', 0.78], ['ice', 0.92]],
  [['gravel', 0.05], ['tourists', 0.17], ['column', 0.31], ['trojan', 0.4], ['amphorae', 0.5], ['discus', 0.62], ['tortoise', 0.76], ['gravel', 0.86], ['column', 0.95]],
  [['steam', 0.05], ['mules', 0.17], ['ash', 0.32], ['icarus', 0.42], ['steam', 0.5], ['quads', 0.6], ['volcano', 0.74], ['mules', 0.86], ['ash', 0.95]],
  [['grill', 0.06], ['plates', 0.17], ['kegs', 0.3], ['dancers', 0.43], ['plates', 0.55], ['grill', 0.66], ['kegs', 0.78], ['parked', 0.9]],
  [['wave', 0.06], ['sand', 0.19], ['mopeds', 0.29], ['kraken', 0.41], ['wave', 0.5], ['pirate', 0.62], ['sand', 0.72], ['wave', 0.83], ['gorgona', 0.94]],
];
/* Scenes that are hidden along the road. Some of them show up in every race. */
let EGGS = {
  toilet: ['Ο γλάρος με την εφημερίδα', 'The gull with the newspaper'], ufo: ['Ούφο στον ελαιώνα', 'A UFO in the olive grove'], granny: ['Η γιαγιά με το παπάκι', 'Grandma on her moped'], plane: ['Το πυροσβεστικό', 'The water bomber'], yeti: ['Ο χιονάνθρωπος του βουνού', 'The snowman of the mountain'],
  trojan: ['Ο Δούρειος Ίππος', 'The Trojan Horse'], icarus: ['Ο Ίκαρος', 'Icarus'], volcano: ['Το ηφαίστειο ξύπνησε', 'The volcano woke up'], kraken: ['Το μεγάλο χταπόδι', 'The giant octopus'], gorgona: ['Η γοργόνα', 'The mermaid'],
};

/* ---- how an act is laid out: once for all races, so that the road can be learned ---- */
const lay = {
  spot(G, A, u, off, o) { return roadAt(G, (A.i + u) * G.ds, off, o || {}); },
  /* Something slippery that is always there */
  patch(G, A, u, off, kind, rx, ry, R) { const p = lay.spot(G, A, u, off); G.patches.push({ kind, x: p.x, y: p.y, a: p.a + (R() - 0.5) * 0.4, rx, ry, k: R() * 9, i: p.i }); },
  /* Loose things that fly away when a car hits them */
  prop(G, A, kind, u, off, r, o) { const p = lay.spot(G, A, u, off); A.props.push(Object.assign({ kind, x: p.x, y: p.y, a: p.a, r, v: A.props.length, i: p.i }, o)); },
  /* Something that stands in the way. a: turned against the road, hl: half length, r: half width, wide: how much of the road it takes to either side */
  still(G, A, kind, u, off, a, hl, r, o) { const p = lay.spot(G, A, u, off); A.still.push(Object.assign({ kind, x: p.x, y: p.y, a: p.a + a, s: (A.i + u) * G.ds, off, i: p.i, hl, r, wide: Math.abs(Math.sin(a)) * hl + r, v: 0, w: 0, vx: 0, vy: 0, solid: true }, o)); },
  /* Only to look at */
  set(G, A, name, u, off, a, o) { const p = lay.spot(G, A, u, off); A.set.push(Object.assign({ name, x: p.x, y: p.y, a: p.a + a, i: p.i, h: 0, k: 1 }, o)); },
};
/* n: length in steps, bend: how much a bend there is disliked, sign: warning shown before it, lay: what is always there, near: seconds before the player arrives when go is called, go: it begins, run: every step while it is awake */
const PERILS = {
  fish: { n: 13, bend: 0.2, sign: 'slip', lay(G, A, R) { const h = G.hw[A.i]; lay.patch(G, A, 2, h * 0.36 * A.sd, 'fishy', 62, 34, R); lay.patch(G, A, 9, -h * 0.34 * A.sd, 'fishy', 66, 36, R); for (let k = 0; k < 7; k++) lay.prop(G, A, 'fishbox', k * 1.9, (k % 3 ? A.sd : -A.sd) * (h - 6 - R() * 16), 11, { a: R() * TAU }); } },
  water: { n: 9, bend: 0.3, sign: 'slip', lay(G, A, R) { const h = G.hw[A.i]; lay.patch(G, A, 1, h * 0.2 * A.sd, 'water', 88, 56, R); lay.patch(G, A, 6, -h * 0.42 * A.sd, 'water', 74, 40, R); lay.set(G, A, 'hose', 1, A.sd * (G.lim[A.i] + 14), 0); } },
  mud: { n: 11, bend: 0.3, sign: 'slip', lay(G, A, R) { const h = G.hw[A.i]; lay.patch(G, A, 1, -h * 0.3 * A.sd, 'mud', 86, 50, R); lay.patch(G, A, 6, h * 0.4 * A.sd, 'mud', 78, 44, R); lay.patch(G, A, 10, -h * 0.1 * A.sd, 'mud', 60, 34, R); } },
  ice: { n: 13, bend: 0.1, sign: 'slip', lay(G, A, R) { const h = G.hw[A.i]; for (let k = 0; k < 3; k++) lay.patch(G, A, k * 5.4, h * (k % 2 ? -0.42 : 0.3) * A.sd, 'ice', 78, 44, R); } },
  sand: { n: 12, bend: 0.2, sign: 'slip', lay(G, A, R) { const h = G.hw[A.i]; for (let k = 0; k < 3; k++) lay.patch(G, A, k * 5, h * (k % 2 ? -0.4 : 0.45) * A.sd, 'sand', 84, 42, R); } },
  gravel: { n: 12, bend: 0.2, sign: 'slip', lay(G, A, R) { const h = G.hw[A.i]; for (let k = 0; k < 3; k++) lay.patch(G, A, k * 5, h * (k % 2 ? 0.36 : -0.36) * A.sd, 'gravel', 84, 46, R); } },
  plates: { n: 12, bend: 0.2, sign: 'slip', lay(G, A, R) { const h = G.hw[A.i]; for (let k = 0; k < 3; k++) lay.patch(G, A, k * 5.2, h * (k % 2 ? 0.4 : -0.3) * A.sd, 'plates', 66, 38, R); } },
  /* The harvest: nets under the trees, people with sticks, and what rolled onto the road */
  olives: { n: 24, bend: 0.25, sign: 'olives', lay(G, A, R) {
    const h = G.hw[A.i], l = G.lim[A.i]; for (let k = 0; k < 4; k++) lay.patch(G, A, 2 + k * 6, h * [0.42, -0.36, 0.3, -0.3][k] * A.sd, 'olives', 84, 44, R);
    for (let k = 0; k < 3; k++) { const u = 3 + k * 9; lay.set(G, A, 'net', u, A.sd * (l + 66), 0.2 - R() * 0.4, { k: 0.95 + R() * 0.2 }); lay.set(G, A, 'olive', u, A.sd * (l + 66), R() * 6, { k: 1 }); lay.set(G, A, 'picker', u - 2.6, A.sd * (l + 44), A.sd * 1.4 + 0.3, { v: k }); lay.set(G, A, 'picker', u + 2.6, A.sd * (l + 84), -A.sd * 1.9, { v: k + 3 }); lay.set(G, A, 'olivebox', u + 3.6, A.sd * (l + 26), R(), {}); lay.set(G, A, 'olivebox', u + 4.8, A.sd * (l + 27), R(), {}); }
    lay.prop(G, A, 'olivebox', 10, A.sd * (h - 4), 11); lay.prop(G, A, 'olivebox', 11.6, A.sd * (h + 6), 11); } },
  /* A flock crosses the road, and it is in no hurry */
  herd: { n: 9, bend: 0.8, clear: true, sign: 'sheep', near: 4.4, lay(G, A, R) { const l = G.lim[A.i]; lay.set(G, A, 'shepherd', 5, A.sd * (l + 20), -A.sd * Math.PI / 2); lay.set(G, A, 'shepherd', 2, -A.sd * (l + 24), A.sd * Math.PI / 2, { v: 1 }); },
    wake(M, A) { const G = M.G, l = G.lim[A.i], n = 17; for (let k = 0; k < n; k++) { const goat = A.o.goats ? k % 5 > 0 : k % 4 === 3; M.body({ kind: goat ? 'goat' : k % 6 === 5 ? 'lamb' : 'sheep', act: A, s: (A.i + 1.4 + M.rnd() * 6) * G.ds, off: A.sd * (l + 26 + k * 13 + M.rnd() * 10), hl: 4, r: goat ? 6 : 7, light: true, beast: true, solid: false, turn: (-A.sd * Math.PI) / 2, v: 0, w: 0, pace: -A.sd * (40 + M.rnd() * 16), ph: M.rnd() * 9, col: goat ? k % 3 : 0 }); } M.body({ kind: 'dog', act: A, s: (A.i - 1) * G.ds, off: A.sd * (l + 60), hl: 4, r: 5, light: true, beast: true, solid: false, turn: 0, v: 0, w: 0, dog: true, ph: 0 }); },
    go(M, A) { M.say('whistle', A); for (const b of M.bodies) if (b.act === A) b.walk = true; },
    run(M, A) { const G = M.G, l = G.lim[A.i]; for (const b of M.bodies) if (b.act === A && b.walk && !b.fly) { if (b.dog) { const u = M.t * 1.3 + b.ph; b.v = Math.cos(u) * 70; b.w = -Math.sin(u * 0.5) * 64 * A.sd; b.turn = Math.atan2(b.w, b.v); } else { const out = -A.sd * b.off > l + 60; b.w = out ? 0 : b.pace * (Math.sin(M.t * 0.9 + b.ph * 3) > -0.72 ? 1 : 0.12); b.v = Math.sin(M.t * 0.7 + b.ph) * 7; } } } },
  /* Slow vehicles that drive ahead */
  tractor: { n: 4, bend: 0.4, sign: 'slow', near: 3.4, go(M, A) { M.traffic(A, 'tractor', { v: 120, off: 0.42 * A.sd, hl: 22, r: 13 }); } },
  truck: { n: 4, bend: 0.3, sign: 'slow', near: 3.2, go(M, A) { M.traffic(A, 'truck', { v: 190, off: 0.5 * A.sd, hl: 32, r: 14, col: '#c94a35' }); M.traffic(A, 'truck', { v: 170, off: -0.46 * A.sd, hl: 32, r: 14, later: 34, col: '#2b6cb8' }); } },
  plough: { n: 4, bend: 0.3, sign: 'slow', near: 3.2, go(M, A) { M.traffic(A, 'plough', { v: 165, off: 0.36 * A.sd, hl: 24, r: 16 }); } },
  melons: { n: 4, bend: 0.4, sign: 'slow', near: 3, go(M, A) { M.traffic(A, 'pickup', { v: 215, off: 0.34 * A.sd, hl: 20, r: 12, melons: 6, next: 0.5 }); } },
  quads: { n: 4, bend: 0.3, sign: 'slow', near: 3, go(M, A) { for (let k = 0; k < 3; k++) M.traffic(A, 'quad', { v: 175, off: 0.1, sway: 0.5, ph: k * 1.5, later: k * 13, hl: 9, r: 10, col: ['#e8533f', '#ffc83d', '#2b6cb8'][k] }); } },
  mopeds: { n: 4, bend: 0.3, sign: 'slow', near: 3, go(M, A) { for (let k = 0; k < 3; k++) M.traffic(A, 'moped', { v: 200, off: [0.5, -0.4, 0.15][k], sway: 0.12, ph: k * 2, later: k * 16, hl: 9, r: 8, col: ['#1f8a8c', '#e8533f', '#ffc83d'][k], dim: true }); } },
  mules: { n: 6, bend: 0.3, sign: 'slow', near: 4, wake(M, A) { for (let k = 0; k < 5; k++) M.traffic(A, 'mule', { v: 42, off: 0.56 * A.sd, later: k * 3.6, hl: 9, r: 9, soft: true, ph: k * 1.7, load: k % 3 }); } },
  /* Somebody comes the other way, and gets out of yours */
  moped: { n: 6, bend: 0.5, sign: 'oncoming', near: 3, go(M, A) { M.traffic(A, 'moped', { v: -170, off: -0.3 * A.sd, later: 30, hl: 9, r: 8, turn: Math.PI, shy: true, col: '#e8533f', pizza: true }); } },
  mule: { n: 3, bend: 0.5, clear: true, sign: 'animal', lay(G, A, R) { lay.still(G, A, 'mule', 1, G.hw[A.i] * 0.12 * A.sd, 1.2, 9, 9, { soft: true, ph: 1, load: 1 }); lay.set(G, A, 'farmer', 1.6, A.sd * (G.lim[A.i] + 14), -A.sd * Math.PI / 2); } },
  cats: { n: 5, bend: 0.2, lay(G, A, R) { A.cats = []; for (let k = 0; k < 5; k++) { const p = lay.spot(G, A, k * 1.5, (R() - 0.5) * 1.5 * G.hw[A.i]); A.cats.push({ x: p.x, y: p.y, a: R() * TAU, i: p.i, v: k % 4, out: R() < 0.5 ? -1 : 1 }); } },
    wake(M, A) { for (const q of A.cats) M.body({ kind: 'cat', act: A, x: q.x, y: q.y, a: q.a, i: q.i, s: q.i * M.G.ds, off: (q.x - M.G.x[q.i]) * M.G.nx[q.i] + (q.y - M.G.y[q.i]) * M.G.ny[q.i], hl: 0, r: 0, solid: false, free: true, v: 0, w: 0, turn: q.a, col: q.v, out: q.out }); },
    run(M, A) { for (const b of M.bodies) if (b.act === A && !b.off2) for (const c of M.R.cars) if (Math.abs(c.x - b.x) < 190 && Math.abs(c.y - b.y) < 190 && c.speed > 90) { b.off2 = true; b.free = false; b.w = b.out * 260; b.v = 60; b.turn = b.out * 1.3; if (c === M.R.me) M.say('meow', b); } } },
  /* Somebody left the car "for two minutes" */
  parked: { n: 18, bend: 0.3, sign: 'slow', lay(G, A, R) { const h = G.hw[A.i], c = ['#f4f1ea', '#4a90d9', '#c94a35', '#8a8f98', '#1f8a8c']; for (let k = 0; k < 4; k++) lay.still(G, A, k === 2 ? 'van' : 'sedan', k * 5.4, (k % 2 ? -1 : 1) * A.sd * (h - 17), (R() - 0.5) * 0.24, 11, 12, { col: c[Math.floor(R() * 5)], blink: true, ph: R() }); } },
  coach: { n: 8, bend: 0.5, sign: 'slow', lay(G, A) { lay.still(G, A, 'coach', 2, A.sd * (G.hw[A.i] * 0.5), 0.16 * A.sd, 27, 15, { blink: true, ph: 0 }); lay.set(G, A, 'driver', 5, A.sd * (G.lim[A.i] + 12), -A.sd * 1.6); } },
  taverna: { n: 15, bend: 0.4, sign: 'works', lay(G, A, R) { const h = G.hw[A.i], l = G.lim[A.i]; lay.set(G, A, 'taverna', 7, A.sd * (l + 52), A.sd > 0 ? Math.PI : 0); for (let k = 0; k < 4; k++) { const u = 1 + k * 4, o = A.sd * (h - 20 + (k % 2) * 16); lay.prop(G, A, 'table', u, o, 12); for (const q of [-1, 1]) lay.prop(G, A, 'chair', u + q * 1.5, o + R() * 6, 9, { a: R() * 0.6 + (q > 0 ? Math.PI : 0) + G.ang[A.i] }); } } },
  laundry: { n: 10, bend: 0.2, lay(G, A) { for (let k = 0; k < 3; k++) lay.set(G, A, 'line', k * 4, 0, Math.PI / 2, { h: 74, w: 2 * G.lim[A.i] + 34, v: k }); }, at(M, A) { M.glass('sheet', 1); M.say('flap'); }, on: 6 },
  /* A water main has burst */
  burst: { n: 7, bend: 0.3, sign: 'slip', lay(G, A, R) { const h = G.hw[A.i]; lay.patch(G, A, 2, A.sd * h * 0.25, 'water', 90, 62, R); A.jet = lay.spot(G, A, 2, A.sd * h * 0.25); }, run(M, A) { const c = M.R.me; if (Math.hypot(c.x - A.jet.x, c.y - A.jet.y) < 52) M.wet(0.05); } },
  /* A crossing load: back and forth between two stacks */
  forklift: { n: 5, bend: 0.5, sign: 'works', near: 5, lay(G, A, R) { const l = G.lim[A.i]; for (const q of [-1, 1]) for (let k = 0; k < 3; k++) lay.set(G, A, 'stack', 1 + k * 1.9, q * (l + 24), R() * 0.2, { v: k + (q > 0 ? 3 : 0) }); }, wake(M, A) { const G = M.G; M.body({ kind: 'forklift', act: A, s: (A.i + 2.9) * G.ds, off: -A.sd * (G.lim[A.i] - 18), hl: 8, r: 13, solid: true, v: 0, w: 0, turn: 0, dir: A.sd }); }, go(M, A) { A.on = true; }, run(M, A, dt) { for (const b of M.bodies) if (b.act === A && b.kind === 'forklift' && A.on) { const l = M.G.lim[A.i] - 20; if (b.wait > 0) { b.wait -= dt; b.w = 0; } else { b.w = lerp(b.w, b.dir * 104, 1 - Math.exp(-3 * dt)); if (b.off * b.dir > l) { b.dir = -b.dir; b.wait = 0.7; } } b.turn = b.dir > 0 ? Math.PI / 2 : -Math.PI / 2; b.load = b.dir === A.sd; } } },
  /* Three booths, four lanes, one of them open */
  toll: { n: 12, bend: 1.2, clear: true, sign: 'toll', lay(G, A, R) { const l = G.lim[A.i], w = (2 * l) / 4, open = Math.floor(R() * 4); A.open = open; for (let k = 0; k < 3; k++) lay.still(G, A, 'booth', 5, -l + (k + 1) * w, 0, 20, 8, { v: k }); for (let k = 0; k < 4; k++) if (k !== open) lay.still(G, A, 'arm', 6.4, -l + (k + 0.5) * w, Math.PI / 2, w / 2 - 9, 2.5, { snap: true, wide: w / 2 - 8, lane: k }); lay.set(G, A, 'tollgate', 5, 0, 0, { w: l, open }); } },
  /* Half of the road is dug up */
  works: { n: 34, bend: 0.5, sign: 'works', lay(G, A, R) { const h = G.hw[A.i], l = G.lim[A.i], q = A.sd; for (let k = 0; k < 9; k++) lay.prop(G, A, 'cone', 1 + k * 3.6, k === 0 ? q * h * 0.7 : k === 1 ? q * h * 0.42 : k > 7 ? q * h * 0.5 : q * h * 0.2, 9); lay.still(G, A, 'digger', 15, q * (h * 0.66), 0.5, 13, 18, {}); for (const u of [5, 24]) lay.still(G, A, 'board', u, q * h * 0.64, Math.PI / 2, 24, 3, { snap: true, v: 1 }); lay.patch(G, A, 28, -q * h * 0.1, 'gravel', 86, 50, R); lay.patch(G, A, 20, -q * h * 0.45, 'gravel', 60, 30, R); lay.set(G, A, 'worker', 10, q * (l + 14), -q * 1.6, { v: 0 }); lay.set(G, A, 'worker', 18, q * (l + 16), -q * 1.6, { v: 1 }); } },
  /* Potholes. One of them has a chair in it, so that somebody notices. */
  holes: { n: 26, bend: 0.2, sign: 'hole', lay(G, A, R) { const h = G.hw[A.i]; A.holes = []; for (let k = 0; k < 11; k++) { const p = lay.spot(G, A, k * 2.5, h * ([-0.7, 0.1, 0.62, -0.32, 0.4, -0.66, 0, 0.72, -0.44, 0.24, -0.12][k] + (R() - 0.5) * 0.16)); p.r = 13 + R() * 9; p.a = R() * TAU; p.deep = k === 4; A.holes.push(p); } lay.prop(G, A, 'chair', 10, h * 0.4, 9, { a: R() * TAU, hang: true }); },
    run(M, A) { for (const c of M.R.cars) if (!(c.jolt > M.t)) for (const p of A.holes) { const d = Math.hypot(c.x - p.x, c.y - p.y); if (d < p.r + 7 && c.speed > 110) { c.jolt = M.t + 0.4; c.w += (M.rnd() < 0.5 ? -1 : 1) * 2.4; c.vx *= 0.9; c.vy *= 0.9; c.ev.push(['hole', c.speed, p.x, p.y]); break; } } } },
  /* A cloud with a grudge: rain over one piece of the road */
  shower: { n: 150, bend: 0, thin: true, sign: 'rain', shower: true },
  camera: { n: 4, bend: 0.6, clear: true, lay(G, A) { lay.set(G, A, 'radar', 1, A.sd * (G.lim[A.i] + 10), Math.PI); }, on: 1, at(M, A) { const v = M.R.me.speed; if (v > 300) { M.glass('flash', 1); M.ev.push(['radar', Math.round(v * 0.36)]); M.say('click'); } } },
  rocks: { n: 12, bend: 0.3, sign: 'rocks', near: 2.7, go(M, A) { for (let k = 0; k < 7; k++) M.roll(A, 'rock', k * 0.26, k * 1.7 + M.rnd() * 1.5, 120 + M.rnd() * 60, 9 + M.rnd() * 5); M.say('rumble', A); } },
  kegs: { n: 12, bend: 0.3, sign: 'rocks', near: 2.6, lay(G, A) { lay.set(G, A, 'cellar', 5, A.sd * (G.lim[A.i] + 34), -A.sd * Math.PI / 2); }, go(M, A) { for (let k = 0; k < 6; k++) M.roll(A, 'keg', k * 0.34, k * 1.8 + M.rnd() * 2, 130 + M.rnd() * 50, 9); M.say('rumble', A); } },
  /* An old column has had enough */
  column: { n: 5, bend: 0.5, sign: 'rocks', near: 1.9, lay(G, A) { A.foot = lay.spot(G, A, 2, A.sd * (G.lim[A.i] + 4)); }, go(M, A) { A.t0 = M.t; M.say('rumble', A); }, run(M, A) { if (A.t0 == null || A.down) return; A.fall = clamp((M.t - A.t0 - 0.35) / 0.75, 0, 1); if (A.fall >= 1) { A.down = true; const G = M.G, o = A.sd * (G.lim[A.i] - 46), p = lay.spot(G, A, 2, o); M.body({ kind: 'fallen', act: A, x: p.x, y: p.y, a: p.a + Math.PI / 2, s: (A.i + 2) * G.ds, off: o, i: p.i, hl: 44, r: 8, wide: 52, solid: true, free: true, v: 0, w: 0, turn: Math.PI / 2 }); M.ev.push(['thud', p.x, p.y]); M.say('crash', p); } } },
  amphorae: { n: 14, bend: 0.2, lay(G, A, R) { const h = G.hw[A.i]; for (let k = 0; k < 12; k++) lay.prop(G, A, 'amphora', (k >> 2) * 6 + (k % 2) * 1.6, ((k >> 2) % 2 ? -1 : 1) * A.sd * (h * 0.5 + ((k & 3) >> 1) * 20), 9, { a: R() * TAU }); } },
  tourists: { n: 12, bend: 0.5, sign: 'slow', lay(G, A, R) { const l = G.lim[A.i]; lay.still(G, A, 'coach', 3, A.sd * (G.hw[A.i] - 12), 0.05, 27, 15, { blink: true, ph: 0.4 }); for (let k = 0; k < 9; k++) lay.set(G, A, 'tourist', 7 + k * 0.9, A.sd * (l + 16 + (k % 2) * 11), -A.sd * Math.PI / 2, { v: k }); } },
  /* The statue has been holding that discus for a very long time */
  discus: { n: 6, bend: 0.9, sign: 'discus', near: 1.9, lay(G, A) { A.stand = lay.spot(G, A, 3, A.sd * (G.lim[A.i] + 24)); }, go(M, A) { A.t0 = M.t; const G = M.G, c = M.R.me, o = clamp(c.off, -G.hw[A.i] + 16, G.hw[A.i] - 16); M.body({ kind: 'disc', act: A, s: (A.i + 3) * G.ds, off: A.sd * (G.lim[A.i] + 10), to: o, hl: 0, r: 10, solid: true, hurl: true, v: -400, w: 0, turn: 0, h: 9, die: M.t + 2.6 }); M.say('whoosh', A); }, run(M, A, dt) { for (const b of M.bodies) if (b.act === A && b.hurl) b.w = (b.to - b.off) * 3.4; } },
  tortoise: { n: 8, bend: 0.4, sign: 'animal', wake(M, A) { const G = M.G; for (let k = 0; k < 4; k++) M.body({ kind: 'tortoise', act: A, s: (A.i + k * 2.1) * G.ds, off: (0.7 - k * 0.42) * G.hw[A.i] * A.sd, hl: 0, r: 8, light: true, slide: true, solid: false, turn: (-A.sd * Math.PI) / 2, v: 0, w: -A.sd * 5, beast: true, ph: k }); } },
  steam: { n: 26, bend: 0.1, sign: 'smoke', lay(G, A, R) { A.jets = []; for (let k = 0; k < 6; k++) { const q = k % 2 ? 1 : -1, p = lay.spot(G, A, k * 4.6, q * (G.hw[A.i] + 8)); p.q = q; p.ph = R() * 3; p.s = (A.i + k * 4.6) * G.ds; A.jets.push(p); } }, run(M, A, dt) { const c = M.R.me; for (const p of A.jets) { p.on = (M.t + p.ph) % 3 < 1.7; if (p.on && Math.abs(ahead(M.G, c.s, p.s)) < 44 && !c.done) M.fog(dt * 1.5, 'steam'); } } },
  grill: { n: 18, bend: 0.1, sign: 'smoke', lay(G, A, R) { A.jets = []; for (let k = 0; k < 3; k++) { const u = 2 + k * 6; lay.set(G, A, 'grill', u, A.sd * (G.lim[A.i] + 20), 0, { v: k }); lay.set(G, A, 'cook', u - 1.4, A.sd * (G.lim[A.i] + 34), -A.sd * Math.PI / 2, { v: k }); const p = lay.spot(G, A, u, A.sd * (G.lim[A.i] + 18)); p.q = A.sd; p.on = true; p.s = (A.i + u) * G.ds; p.grey = true; A.jets.push(p); } }, run(M, A, dt) { const c = M.R.me; for (const p of A.jets) if (Math.abs(ahead(M.G, c.s, p.s)) < 50 && !c.done) M.fog(dt * 1.1, 'smoke'); } },
  ash: { n: 22, bend: 0.2, sign: 'rocks', near: 2.6, lay(G, A, R) { const h = G.hw[A.i]; for (let k = 0; k < 3; k++) lay.patch(G, A, k * 9, h * (k % 2 ? 0.4 : -0.35) * A.sd, 'ash', 80, 44, R); }, go(M, A) { A.left = 7; A.next = 0; }, run(M, A, dt) { if (!A.left || (A.next -= dt) > 0) return; A.next = 0.24; A.left--; const c = M.R.me, G = M.G, s = c.s + Math.max(160, c.speed) * (1.2 + M.rnd() * 0.5), o = c.off * 0.5 + (M.rnd() - 0.5) * 1.7 * G.hw[A.i]; M.fall('pumice', s, clamp(o, -G.hw[A.i], G.hw[A.i]), 1.25, 260); } },
  dancers: { n: 12, bend: 0.4, lay(G, A) { const l = G.lim[A.i], p = lay.spot(G, A, 6, A.sd * (l + 84)); A.ring = p; for (let k = 0; k < 2; k++) lay.set(G, A, 'music', 5 + k * 2, A.sd * (l + 150), -A.sd * Math.PI / 2, { v: k }); } },
  /* The sea comes over the wall, again and again. At first only its foam shows. */
  wave: { n: 34, bend: 0.1, sign: 'wave', sea: true, lay(G, A, R) { A.spots = []; for (let k = 0; k < 4; k++) { const p = lay.spot(G, A, 2 + k * 10, A.sd * (G.lim[A.i] - 6)); p.s = (A.i + 2 + k * 10) * G.ds; p.ph = k * 1.15 + R() * 0.3; p.n = -1; A.spots.push(p); } },
    run(M, A) { const G = M.G; for (const p of A.spots) { const f = (M.t + p.ph) / 3.3, n = Math.floor(f), e = (f - n) * 3.3; p.e = e; if (e > 1 && p.n !== n) { p.n = n; M.spill('water', p.s, A.sd * G.hw[A.i] * 0.42, 74, 50, 2.4); M.ev.push(['wave', p.x, p.y, p.a, A.sd]); M.say('wave', p); } if (e > 1 && e < 1.35) for (const c of M.R.cars) if (!(c.soak > M.t) && Math.abs(ahead(G, c.s, p.s)) < 74 && c.off * A.sd > -G.hw[A.i] * 0.1) { c.soak = M.t + 1; const q = -A.sd * 150; c.vx = c.vx * 0.86 + G.nx[p.i] * q; c.vy = c.vy * 0.86 + G.ny[p.i] * q; if (c === M.R.me) M.wet(1); } } } },
  pirate: { n: 6, bend: 0, near: 1, go(M, A) { M.board(); } },
  /* ---- the hidden scenes: see EGGS ---- */
  toilet: { n: 4, egg: true, side: 40, lay(G, A) { A.at = lay.spot(G, A, 2, A.sd * (G.lim[A.i] + 26)); } },
  ufo: { n: 8, egg: true, side: 130, lay(G, A) { A.at = lay.spot(G, A, 4, A.sd * (G.lim[A.i] + 84)); } },
  granny: { n: 4, egg: true, near: 0.4, go(M, A) { const c = M.R.me; M.body({ kind: 'moped', act: A, s: c.s - 330, off: -c.off * 0.4 + 40, hl: 0, r: 0, solid: false, v: Math.max(520, c.speed + 210), w: 0, turn: 0, granny: true, col: '#d8407f', wheelie: true, die: M.t + 5 }); M.say('granny'); } },
  plane: { n: 30, egg: true, near: 2.6, go(M, A) { A.t0 = M.t; M.say('plane'); }, run(M, A) { if (A.t0 == null || A.done) return; if (M.t - A.t0 > 2.2) { A.done = true; const G = M.G, s = M.R.me.s; for (let k = 0; k < 4; k++) M.spill('water', s + 90 + k * 110, (k % 2 ? 20 : -20), 84, 60, 9); M.wet(1); M.ev.push(['dump', M.R.me.x, M.R.me.y]); M.say('splash'); } } },
  yeti: { n: 4, egg: true, side: 60, lay(G, A) { A.at = lay.spot(G, A, 2, A.sd * (G.lim[A.i] + 44)); } },
  trojan: { n: 8, egg: true, side: 90, lay(G, A) { A.at = lay.spot(G, A, 4, A.sd * (G.lim[A.i] + 62)); } },
  icarus: { n: 10, egg: true, near: 2.2, go(M, A) { A.t0 = M.t; M.say('icarus'); } },
  volcano: { n: 10, egg: true, near: 3, side: 180, lay(G, A) { A.at = lay.spot(G, A, 20, A.sd * (G.lim[A.i] + 190)); }, go(M, A) { A.t0 = M.t; M.say('boom'); }, run(M, A, dt) { if (A.t0 == null) return; const e = M.t - A.t0; if (e < 6) M.R.cars.forEach((c) => { c.w += (M.rnd() - 0.5) * 0.3; }); if (e < 5 && (A.next = (A.next || 0) - dt) <= 0) { A.next = 0.5; const c = M.R.me, h = M.G.hw[c.idx]; M.fall('pumice', c.s + c.speed * 1.4 + (M.rnd() - 0.4) * 200, (M.rnd() - 0.5) * 1.8 * h, 1.4, 300); } } },
  kraken: { n: 8, egg: true, near: 1.7, side: 60, lay(G, A) { A.at = lay.spot(G, A, 4, A.sd * (G.lim[A.i] + 40)); }, go(M, A) { A.t0 = M.t; M.say('rumble', A); }, run(M, A) { if (A.t0 != null && !A.hit && M.t - A.t0 > 1.15) { A.hit = true; const G = M.G; M.spill('water', (A.i + 4) * G.ds, A.sd * G.hw[A.i] * 0.3, 90, 70, 9); M.ev.push(['thud', A.at.x - G.nx[A.i] * A.sd * 90, A.at.y - G.ny[A.i] * A.sd * 90]); if (Math.abs(ahead(G, M.R.me.s, (A.i + 4) * G.ds)) < 260) M.wet(0.8); M.say('splash', A); } } },
  gorgona: { n: 6, egg: true, side: 60, sea: true, lay(G, A) { A.at = lay.spot(G, A, 3, A.sd * (G.lim[A.i] + 60)); } },
};
/* Finds a place for every act: near where PLAN wants it, on a road that suits it, and not on top of another */
function layActs(G) {
  const R = rng(ISLE.seed + 77), taken = new Uint8Array(G.N), all = (G.acts = []); G.patches = [];
  LEGS.forEach((p, k) => {
    const lo = G.from[k] + (k ? G.tube + 34 : 92), hi = G.arch[k] - 56;
    for (const [kind, where, o] of PLAN[k]) {
      const P = PERILS[kind], want = lo + where * (hi - lo - P.n); let best = 1e9, i0 = Math.round(want);
      for (let i = Math.max(lo, Math.round(want) - 80); i <= Math.min(hi - P.n, want + 80); i += 2) { let c = Math.abs(i - want) / 30; for (let u = -(P.view || 6); u < P.n + 8; u++) { const q = i + u; if (taken[q]) c += 6; if (Math.abs(G.kap[q]) > 0.0013) c += (P.bend || 0) * 0.6; if (G.folk[0][q] || G.folk[1][q]) c += P.clear ? 0.8 : 0.2; } if (c < best) { best = c; i0 = i; } }
      if (!P.thin) for (let u = 0; u < P.n; u++) taken[i0 + u] = 1;
      // What stands beside the road stands on the side that is further up in the picture, where the car does not hide it
      const dice = R() < 0.5 ? -1 : 1, m = i0 + (P.n >> 1), sd = SEASIDE[k] && P.sea ? SEASIDE[k] : (P.side || STAGED[kind]) && Math.abs(G.ny[m]) > 0.3 ? (G.ny[m] > 0 ? -1 : 1) : dice, A = { id: all.length, kind, i: i0, n: P.n, k, sd, o: o || {}, still: [], props: [], set: [], egg: !!P.egg }; if (P.lay) P.lay(G, A, R); all.push(A);
      if (P.side || STAGED[kind]) for (const q of STAGED[kind] === 2 ? [0, 1] : [A.sd > 0 ? 1 : 0]) for (let u = -2; u < P.n + 3; u++) G.folk[q][(i0 + u) % G.N] = 0;   // nobody watches from there
    }
  });
  all.sort((a, b) => a.i - b.i); all.forEach((A, n) => { A.id = n; }); return all;
}
const STAGED = { olives: 1, herd: 2, taverna: 1, forklift: 2, column: 1, discus: 1, tourists: 1, dancers: 1, grill: 1, kegs: 1, rocks: 1, steam: 2 };   // acts that need the ground behind the wall: on their own side (1) or on both (2)
let SEASIDE = [0, 0, 0, 0, 0, 0, 0, 0, -1];   // on which side the sea is, where it matters
/* A course: one of the two Marathons. id: also in the job of a race; save: its field in the save; isle: size and seed of the road, build: how the road is made when it is no ring; legs, plan, eggs, sea: see above;
   gulls: seconds between two flocks of gulls in every part, 0: none; clock: [seconds at the start, air on top of the time that a good driver needs, how much more of it after every lost race, seconds more at every checkpoint] */
COURSES.island = { id: 'island', save: 'mar', isle: ISLE, legs: LEGS, plan: PLAN, eggs: EGGS, sea: SEASIDE, gulls: [13, 26, 17, 30, 0, 26, 13, 34, 15], clock: [8, 1.08, 0.07, 2], help: 0.16 }; takeCourse('island');

/* ---- a Marathon ---- */
/* How long a good driver of this car needs from one checkpoint to the next */
function legTimes(G, spec) {
  const top = TOP * spec.top * 1.03, out = []; let v = 0, t = 0, n = 0; for (let i = -6; i < G.goal; i++) { const j = (i + G.N) % G.N, lim = Math.min(top, G.vmax[j] * 0.96 * spec.turn); v = Math.max(40, Math.min(lim, Math.sqrt(v * v + 2 * Math.max(0, ACC * spec.acc * 1.5 * (1.12 - v / top)) * G.ds))); t += G.ds / v; if (i + 1 >= G.arch[n]) { out.push(t); t = 0; n++; } } return out;
}
function makeMarathon(opt) {
  if (opt.course) takeCourse(opt.course); const G = marathonRoad(), R = makeRace(G, Object.assign({}, opt, { laps: 1, mode: 'marathon' })), M = (R.mar = new Marathon(R, opt)); R.patches = G.patches.slice(); R.props = [];
  const rest = R.step, id = COURSE.id; R.step = (dt) => { if (COURSE.id !== id) takeCourse(id); if (!R.demo) M.step(dt); else rest(dt); }; return R;   // the server has races on both courses at once
}
class Marathon {
  constructor(R, opt) {
    this.net = !!opt.online; this.seed = opt.seed || 1; this.first = 0; this.R = R; this.G = R.T; this.t = 0; this.rnd = rng((opt.seed || 1) * 31 + 7); this.bodies = []; this.shots = []; this.gulls = []; this.ev = []; this.tick = 0; this.rain = 0; this.pirate = null; this.quiet = !!opt.quiet;   // quiet: no surprises, for films
    this.acts = this.G.acts.map((A) => Object.create(A, { state: { value: 0, writable: true }, gone: { value: false, writable: true } })); this.zones = this.G.zone.map(([a, b, side, k]) => ({ a, b, side, k, left: opt.quiet ? 0 : 2 + Math.floor(this.rnd() * 2) + (b - a > 60 ? 1 : 0), next: 0 }));
    // Some of the hidden scenes, first those that were not seen yet
    const ids = Object.keys(EGGS), fresh = ids.filter((e) => !(opt.eggs || []).includes(e)), mix = (l) => l.map((e) => [this.rnd(), e]).sort((a, b) => a[0] - b[0]).map((q) => q[1]); this.eggs = opt.only ? opt.only : [...mix(fresh).slice(0, 2), ...mix(ids)].filter((e, i, l) => l.indexOf(e) === i).slice(0, 5); this.seen = [];
    // The clock: time for each part, a bit more for who comes to the checkpoint in the last seconds and a bit less for who has plenty. Who ran out of time before gets more (ease)
    this.course = COURSE; const [first, air, kind, more] = COURSE.clock; this.need = legTimes(this.G, R.me.spec); this.rate = air + kind * Math.min(6, opt.ease || 0); this.more = more; this.left = Math.round(this.need[0] * this.rate + first); this.bonus = [this.left]; this.next = 0; this.splits = []; this.gullT = 6 + this.rnd() * 5; this.score = 0;
  }
  body(b) { b.t0 = this.t; if (b.x == null) { const p = roadAt(this.G, b.s, b.off, {}); b.x = p.x; b.y = p.y; b.i = p.i; b.a = p.a + (b.turn || 0); } b.vx = b.vy = 0; if (b.wide == null) b.wide = Math.abs(Math.sin(b.turn || 0)) * b.hl + b.r; this.bodies.push(b); return b; }
  traffic(A, kind, o) { const G = this.G, h = G.hw[A.i]; return this.body(Object.assign({ kind, act: A, solid: true, w: 0, turn: 0, ride: true }, o, { off: o.off * h, lane: o.off, s: (A.i + (o.later || 0)) * G.ds, end: (A.k < LEGS.length - 1 ? G.from[A.k + 1] - G.tube - 30 : G.goal - 40) * G.ds })); }
  roll(A, kind, wait, u, w, r) { const G = this.G; this.body({ kind, act: A, s: (A.i + u) * G.ds, off: A.sd * (G.lim[A.i] + 46), hl: 0, r, solid: false, turn: 0, v: 0, w: 0, wait, push: -A.sd * w, h: 26, vh: 0, rolls: true, break: kind === 'keg', ph: this.rnd() * 6 }); }
  /* Something flies through the air and lands */
  toss(kind, x0, y0, h0, s, off, T) { const p = roadAt(this.G, s, off, {}); this.shots.push({ kind, x0, y0, h0, x1: p.x, y1: p.y, i: p.i, t: 0, T, top: 26 + T * 30, ph: this.rnd() * 6 }); }
  fall(kind, s, off, T, h) { const p = roadAt(this.G, s, off, {}); this.shots.push({ kind, x0: p.x + 40, y0: p.y - 30, h0: h, x1: p.x, y1: p.y, i: p.i, t: 0, T, top: 0, ph: this.rnd() * 6 }); }
  /* A slippery spot that goes away again */
  spill(kind, s, off, rx, ry, life) { const p = roadAt(this.G, s, off, {}); this.lie(kind, p.x, p.y, p.a, rx, ry, life); }
  lie(kind, x, y, a, rx, ry, life) { const P = this.R.patches, dyn = P.filter((p) => p.dyn); if (dyn.length > 26) P.splice(P.indexOf(dyn[0]), 1); P.push({ kind, x, y, a, rx, ry, k: this.rnd() * 9, dyn: true, t0: this.t, t1: this.t + life }); }
  say(what, at) { this.ev.push(['noise', what, at ? at.x == null && at.i != null ? this.G.x[at.i] : at.x : null, at ? at.y == null && at.i != null ? this.G.y[at.i] : at.y : null, at ? at.kind : null]); }
  glass(what, much) { if (!this.R.me.done) this.ev.push(['glass', what, much == null ? 1 : much]); }
  wet(much) { this.glass('wet', much); }
  fog(much, what) { this.glass(what, much); }
  /* The gull with the hat lands on the roof and drinks nitro until a slide shakes it off */
  board() { if (this.pirate || this.R.me.done) return; this.pirate = { t: 0, sat: 0, off: 0, a: this.rnd() * TAU }; }

  step(dt) {
    const R = this.R, G = this.G, me = R.me; if (!R.going) return; R.t += dt; this.t = R.t; this.tick++;
    this.wakeUp(dt); this.move(dt); if (this.tick % 6 === 0) for (const c of R.cars) if ((c.bot || c.done) && !c.net) this.wary(c);
    for (const c of R.cars) {
      let tow = 0; if (c.speed > 260) for (const o of R.cars) { if (o === c) continue; const dx = o.x - c.x, dy = o.y - c.y, ca = Math.cos(c.a), sa = Math.sin(c.a), u = dx * ca + dy * sa, v = -dx * sa + dy * ca; if (u > 40 && u < 210 && Math.abs(v) < 26 && Math.abs(wrapA(o.a - c.a)) < 0.4) tow = 1; }
      c.draft = clamp(c.draft + (tow ? 1.4 : -2.2) * dt, 0, 1); if (c.draft > 0.5) { c.nitro = Math.min(1, c.nitro + 0.07 * dt); c.n.draft += dt; }
      if (c.net) { runOn(R, c, dt); continue; }   // a race with others: this car is driven elsewhere
      const k = G.part[c.idx], wet = this.inRain(c.idx) ? 0.76 : 1, was = c.idx; G.def.grip = LEGS[k].grip; R.wet = wet; R.pace = wet < 1 ? 0.86 : 1;
      if (c.bot || c.done) {
        const keep = c.skill; if (!me.done && !c.done && c !== me) { const gap = clamp((me.prog - c.prog) / 1700, -1, 1); c.skill = keep * (1 + gap * (gap > 0 ? 0.09 : 0.13) * R.band); }
        drive(R, c, dt); if (c.done) { c.inp.nitro = false; c.inp.gas = 0; c.inp.brake = c.speed > 40 && R.t - c.done > 0.5 ? 0.6 : 0; if (c.speed < 60) c.inp.steer = 0; c.stuck = 0; } stepCar(R, c, dt); c.skill = keep;
      } else { stepCar(R, c, dt); const dir = c.vx * Math.cos(G.ang[c.idx]) + c.vy * Math.sin(G.ang[c.idx]); c.wrong = dir < -60 ? c.wrong + dt : 0; }
      while (c.prog >= (c.lap + 1) * G.end) { c.lap++; if (!c.done) { c.bestLap = R.t - c.lapStart; c.done = R.t; c.ev.push(['finish', R.t]); } }
    }
    collide(R); for (const c of R.cars) if (!c.net) this.bang(c, dt); stepProps(R, dt); this.fly(dt); this.birds(dt); this.crowd();
    if (this.tick % 30 === 0) { const P = R.patches; for (let i = P.length - 1; i >= 0; i--) if (P[i].dyn && P[i].t1 < this.t) P.splice(i, 1); }
    if (me.patch !== this.was) { if (me.patch && me.speed > 90) this.ev.push(['into', me.patch, me.speed]); this.was = me.patch; }
    this.clock(dt);
  }
  /* Is this step of the road in the rain? */
  inRain(i) { for (const A of this.acts) if (PERILS[A.kind].shower && i >= A.i && i <= A.i + A.n) return true; return false; }
  /* Checkpoints and the time that is left */
  clock(dt) {
    const R = this.R, me = R.me, G = this.G; if (me.done) return; this.rain = clamp(this.rain + (this.inRain(me.idx) ? 0.9 : -0.8) * dt, 0, 1);
    if (this.net) { while (this.next < G.arch.length - 1 && me.prog >= G.arch[this.next] * G.ds) { this.splits.push(R.t); this.next++; this.ev.push(['check', this.next, 0]); } if (!this.first) { const t = R.cars.filter((c) => c.done).map((c) => c.done); if (t.length) this.first = Math.min(...t); } this.left = this.first ? Math.max(0, this.first + LATE_LONG - R.t) : 1e6; return; }   // the server ends the race
    while (this.next < G.arch.length - 1 && me.prog >= G.arch[this.next] * G.ds) { this.splits.push(R.t); this.next++; const more = Math.round(this.need[this.next] * this.rate + this.more + clamp((12 - this.left) * 0.5, -10, 8)); this.bonus.push(more); this.left += more; this.ev.push(['check', this.next, more]); }
    if (R.over) return; this.left -= dt; if (this.left <= 0) { this.left = 0; R.late = true; R.end(); }
  }
  /* What an act decides by chance comes from its own dice in a race with others, so that whoever gets there meets much the same */
  own(A, f) { if (!this.net) return f(this, A); const was = this.rnd; this.rnd = A.dice = A.dice || rng(this.seed * 31 + 7 + A.i); try { return f(this, A); } finally { this.rnd = was; } }
  /* How far ahead of the player an act is. On the server the drivers of the computer need it too, so there it is the car that is nearest */
  far(A) { const G = this.G, s = A.i * G.ds, d = ahead(G, this.R.me.s, s) / G.ds; if (!this.R.server) return d; let to = 1e9, back = -1e9; for (const c of this.R.cars) { if (c.done || c.out) continue; const q = ahead(G, c.s, s) / G.ds; if (q > -A.n - 60) to = Math.min(to, q); else back = Math.max(back, q); } return to < 1e9 ? to : Math.max(back, d < 0 ? d : -1e9); }
  /* Acts wake up some way ahead of the player */
  wakeUp(dt) {
    const G = this.G, me = this.R.me, v = Math.max(230, me.speed); for (const A of this.acts) {
      if (A.gone || (A.egg && !this.eggs.includes(A.kind)) || (this.R.server && !A.state && this.tick % 12)) continue; const P = PERILS[A.kind], d = this.far(A); if (me.prog < 0 && d < 0) continue;
      if (A.state === 0) { if (d > 230 || d < -A.n - 60) continue; A.state = 1; for (const q of A.still) this.body(Object.assign({}, q, { act: A, free: true })); for (const q of A.props) this.R.props.push(Object.assign({ vx: 0, vy: 0, w: 0, moved: false, act: A }, q)); if (P.wake) this.own(A, P.wake); }
      if (A.state === 1 && P.sign && !A.told && (d * G.ds) / v < 2.7 && d > 0) { A.told = true; this.ev.push(['sign', P.sign, A.kind]); }
      if (P.go && !A.went && (d * G.ds) / v < P.near && d > -2) { A.went = true; this.own(A, P.go); }
      if (P.on != null && !A.rang && d < -P.on) { A.rang = true; P.at(this, A); }
      if (A.egg && !A.found && d < 26 && d > -A.n - 4) { A.found = true; if (!this.seen.includes(A.kind)) { this.seen.push(A.kind); this.ev.push(['egg', A.kind, A.at ? A.at.x : null, A.at ? A.at.y : null]); } }
      if (P.run) P.run(this, A, dt);
      if (d < -A.n - 90) { A.gone = true; this.bodies = this.bodies.filter((b) => b.act !== A || b.ride); this.R.props = this.R.props.filter((p) => p.act !== A); }
    }
  }
  move(dt) {
    const G = this.G, me = this.R.me, q = {}; let dead = false; for (const b of this.bodies) {
      if (b.wait > 0 && b.rolls) { b.wait -= dt; continue; }
      if (b.rolls) { b.w = b.push; b.v = Math.sin(b.ph + this.t * 3) * 22; b.solid = true; b.vh -= 640 * dt; b.h += b.vh * dt; const floor = Math.abs(b.off) > G.lim[b.i] ? 8 : 0; if (b.h < floor) { b.h = floor; b.vh = b.vh < -60 ? -b.vh * 0.42 : 0; } if (b.off * Math.sign(b.push) > G.lim[b.i] + 40) b.dead = dead = true; }
      if (b.fly) { b.x += b.vx * dt; b.y += b.vy * dt; b.h = Math.max(0, b.h + b.vh * dt); b.vh -= 620 * dt; const f = Math.exp((b.h > 0 ? -0.8 : -4) * dt); b.vx *= f; b.vy *= f; b.a += (b.spin || 0) * dt; if (b.h <= 0) b.spin = 0; if (this.t > b.fly && !b.slide) { b.fly = 0; let i = b.i, m = 1e18; for (let k = -14; k <= 14; k++) { const j = (b.i + k + G.N) % G.N, d = (b.x - G.x[j]) ** 2 + (b.y - G.y[j]) ** 2; if (d < m) { m = d; i = j; } } b.i = i; b.s = i * G.ds; b.off = (b.x - G.x[i]) * G.nx[i] + (b.y - G.y[i]) * G.ny[i]; if (b.pace) b.pace = Math.sign(b.off || 1) * 70; b.turn = (Math.sign(b.off || 1) * Math.PI) / 2; b.w = b.pace || 0; } continue; }
      if (b.free) continue;
      if (b.ride) {   // it keeps to its lane, sways a little, and goes aside before the tunnel
        const h = G.hw[b.i], shy = b.shy && Math.abs(ahead(G, me.s, b.s)) < 420 && ahead(G, me.s, b.s) > -20, want = b.shy ? (shy ? (me.off > 0 ? -1 : 1) * (h - 8) : b.lane * h) : b.s > b.end ? Math.sign(b.lane || 1) * (G.lim[b.i] - 12) : (b.lane + (b.sway ? Math.sin(this.t * 1.1 + b.ph) * b.sway : 0)) * h; b.w = clamp((want - b.off) * (shy ? 4 : 1.6), -190, 190); if (b.s > b.end) b.v = Math.max(0, b.v - 90 * dt); b.lean = clamp(b.w / 160, -1, 1);
        if (b.melons && ahead(G, me.s, b.s) < 900 && (b.next -= dt) <= 0) { b.next = 0.75; b.melons--; const p = roadAt(G, b.s - 30, b.off + (this.rnd() - 0.5) * 16, {}); this.R.props.push({ kind: 'melon', x: p.x, y: p.y, a: 0, vx: G.nx[p.i] * (this.rnd() - 0.5) * 90, vy: G.ny[p.i] * (this.rnd() - 0.5) * 90, w: 3, r: 8, v: 0, moved: false, act: b.act, i: p.i, burst: 'melon' }); }
        if (b.spills && b.s < b.end && ahead(G, me.s, b.s) < 900 && (b.next -= dt) <= 0) { b.next = 0.85; this.spill(b.spills, b.s - 52, b.off + (this.rnd() - 0.5) * 30, 40, 30, 14); }
        if (ahead(G, me.s, b.s) < -900 || (b.v < 0 && ahead(G, me.s, b.s) < -300)) b.dead = dead = true;
      }
      if (b.die && this.t > b.die) b.dead = dead = true;
      if (b.v || b.w || b.ride) { b.s += b.v * dt; b.off += b.w * dt; roadAt(G, b.s, b.off, q); b.vx = (q.x - b.x) / dt; b.vy = (q.y - b.y) / dt; b.x = q.x; b.y = q.y; b.i = q.i; b.a = q.a + (b.turn || 0) + (b.ride ? Math.atan2(b.w, Math.max(120, Math.abs(b.v))) * (b.v < 0 ? -1 : 1) * 0.6 : 0); }
    } if (dead) this.bodies = this.bodies.filter((b) => !b.dead);
  }
  /* Computer drivers look at what stands in the way and take the lane that is free */
  wary(c) {
    const G = this.G, v = Math.max(140, c.speed), list = []; for (const b of this.bodies) { if (b.fly || b.dog || (!b.solid && !b.light && !b.shun) || (b.rolls && b.wait > 0)) continue; const d = ahead(G, c.s, b.s) - b.hl; if (d < -30 || d > v * 1.25) continue; const close = v - b.v; if (close < 20 && d > 40) continue; const t = Math.max(0, d) / Math.max(40, close); if (t < 1.5) list.push([b.off + b.w * t, b.wide + 19, t]); } if (!list.length) return;
    const i = Math.floor((c.s + v * 0.5) / G.ds) % G.N, room = G.lim[i] - 22; let best = 1e9, to = 0; for (let k = -5; k <= 5; k++) { const o = (room * k) / 5; let q = Math.abs(o - G.line[i]) * 0.3 + Math.abs(o - c.off) * 0.5 + (Math.abs(o) > G.hw[i] - 10 ? 40 : 0); for (const [x, w, t] of list) { const e = w - Math.abs(o - x); if (e > 0) q += (120 + e * 4) * (1.6 - t); } if (q < best) { best = q; to = o; } } c.lane = to - G.line[i]; c.laneT = 0.12;
  }
  /* A car against everything that is not a car */
  bang(c, dt) {
    if (c.spawnSafe > 0) return; const G = this.G, R = this.R, ca = Math.cos(c.a), sa = Math.sin(c.a); for (const b of this.bodies) {
      if ((!b.solid && !b.light) || b.fly || (b.h > 16) || (b.rolls && b.wait > 0)) continue; const far = b.hl + b.r + 28; if (Math.abs(b.x - c.x) > far || Math.abs(b.y - c.y) > far) continue; if (b.not && b.not.get(c) > this.t) continue;
      const bc = Math.cos(b.a), bs = Math.sin(b.a); let hit = 0, hx = 0, hy = 0; for (const p of [-11, 11]) {
        const x = c.x + ca * p, y = c.y + sa * p, u = clamp((x - b.x) * bc + (y - b.y) * bs, -b.hl, b.hl), ex = x - b.x - bc * u, ey = y - b.y - bs * u, d = Math.hypot(ex, ey) || 0.01, r = 11.5 + b.r; if (d >= r) continue; const ux = ex / d, uy = ey / d, vn = -((c.vx - b.vx) * ux + (c.vy - b.vy) * uy);
        if (b.light || b.snap || b.break || b.hurl) { hit = Math.max(hit, Math.hypot(c.vx - b.vx, c.vy - b.vy)); hx = ux; hy = uy; continue; }
        c.x += ux * (r - d); c.y += uy * (r - d); if (vn > 0) { c.vx += ux * vn * 1.18; c.vy += uy * vn * 1.18; if (vn > hit) { hit = vn; hx = ux; hy = uy; } }
      }
      if (!hit) continue; const px = b.x + (c.x - b.x) * 0.5, py = b.y + (c.y - b.y) * 0.5;
      if (b.light) { this.shoo(c, b, hit); continue; }
      if (b.snap) { b.solid = false; b.dead = true; c.vx *= 0.93; c.vy *= 0.93; for (let k = 0; k < 2; k++) R.props.push({ kind: b.kind === 'arm' ? 'stick' : 'plank', x: b.x + bc * (k ? 9 : -9), y: b.y + bs * (k ? 9 : -9), a: b.a, vx: c.vx * 0.8 + (this.rnd() - 0.5) * 120, vy: c.vy * 0.8 + (this.rnd() - 0.5) * 120, w: (this.rnd() - 0.5) * 18, r: 7, v: 0, moved: true, act: b.act, i: b.i }); c.n.props++; c.ev.push(['snap', hit, px, py, b.kind]); this.bodies = this.bodies.filter((q) => q !== b); continue; }
      if (b.break) { this.bodies = this.bodies.filter((q) => q !== b); this.lie('wine', b.x, b.y, b.a, 40, 28, 12); c.vx *= 0.82; c.vy *= 0.82; c.ev.push(['smash', hit, b.x, b.y, 'wine']); if (c === R.me) this.glass('wine'); continue; }
      if (b.hurl) { b.dead = true; this.bodies = this.bodies.filter((q) => q !== b); c.vx *= 0.55; c.vy *= 0.55; c.w += (this.rnd() < 0.5 ? -1 : 1) * 6; c.ev.push(['bump', 260, px, py, b.kind]); if (c === R.me) this.glass('crack'); continue; }
      if (hit > 60) {   // a knock costs speed, and a push to the side with more room gets the car past it
        const i = c.idx, dl = c.off - b.off, room = (q) => G.lim[i] - q * b.off - b.wide, sd = Math.abs(dl) > 4 && room(Math.sign(dl)) > 34 ? Math.sign(dl) : room(1) > room(-1) ? 1 : -1, q = clamp(hit * 0.4, 40, 170); c.vx += G.nx[i] * sd * q; c.vy += G.ny[i] * sd * q; c.chain = 1; c.chainT = 0; c.driftT = 0; c.driftPts = 0;
        if (!b.free && !b.soft && !b.steady) b.v += clamp(hit * 0.1, 0, 40) * (b.v < 0 ? -1 : 1); c.ev.push(['bump', hit, px, py, b.kind]); if (hit > 120) c.n.walls++; if (!(b.cry > this.t)) { b.cry = this.t + 1.2; b.jump = this.t; if (c === R.me) this.say(b.soft ? 'bray' : b.rolls ? 'thud' : 'horn', b); }
      }
    }
  }
  /* An animal in the way hops aside. The car loses speed. */
  shoo(c, b, hit) {
    if (c.speed < 25) return; const G = this.G, side = Math.sign((b.x - c.x) * -Math.sin(c.a) + (b.y - c.y) * Math.cos(c.a)) || 1, v = c.speed; b.fly = this.t + (b.slide ? 1e9 : 1.1); b.h = 0.1; b.vh = b.slide ? 0 : 120 + v * 0.16; const q = b.slide ? 1.05 : 0.5; b.vx = c.vx * q - Math.sin(c.a) * side * (90 + v * 0.16); b.vy = c.vy * q + Math.cos(c.a) * side * (90 + v * 0.16); b.spin = (b.slide ? 14 : 5) * side; b.t1 = this.t;
    if (!(c.baa > this.t)) { c.baa = this.t + 0.1; const k = b.easy || (b.slide ? 0.86 : 0.66); if (v > 110) { c.vx *= k; c.vy *= k; } c.w += side * -0.9; } c.n.beasts = (c.n.beasts || 0) + 1; c.ev.push(['beast', v, b.x, b.y, b.kind, b.tone]); if (c === this.R.me) this.say(b.tone || (b.kind === 'dog' ? 'bark' : b.slide ? 'clack' : 'baa'), b);
  }
  /* What is in the air */
  fly(dt) {
    const R = this.R; let some = false; for (const q of this.shots) {
      q.t += dt; if (q.t < q.T || q.dead) continue; q.dead = some = true; const K = THROWN[q.kind]; let who = null; for (const c of R.cars) if (Math.hypot(c.x - q.x1, c.y - q.y1) < (K.good ? 46 : 31) && !c.done) { who = c; if (c === R.me) break; }
      if (who && who.net) { /* what hits it is decided where it is driven */ } else if (who) { who.vx *= K.slow; who.vy *= K.slow; if (K.good) who.nitro = Math.min(1, who.nitro + K.good); if (q.kind === 'slipper') who.w += (this.rnd() - 0.5) * 6; if (who === R.me) { if (K.glass) this.glass(K.glass); this.ev.push(['hit', q.kind]); if (!K.good) who.n.hits = (who.n.hits || 0) + 1; } }
      else if (K.lies) this.lie(K.lies, q.x1, q.y1, this.rnd() * TAU, K.r, K.r * 0.86, 13); if (who !== R.me) this.ev.push(['land', q.kind, q.x1, q.y1]);
    } if (some) this.shots = this.shots.filter((q) => !q.dead);
    for (const p of R.props) if (p.burst && p.moved) { this.lie(p.burst, p.x, p.y, p.a, 34, 28, 14); const m = R.me, near = Math.hypot(m.x - p.x, m.y - p.y) < 46; this.ev.push(['land', p.burst, p.x, p.y]); if (near) this.glass(p.burst); p.gone = true; } if (R.props.some((p) => p.gone)) R.props = R.props.filter((p) => !p.gone);
  }
  /* The crowd aims at where the car will be */
  crowd() {
    if (this.tick % 4) return; const G = this.G, R = this.R, T = 1.15; for (const z of this.zones) {
      if (z.left <= 0 || z.next > this.t) continue; const mark = this.rnd() < 0.8 || !R.bots.length ? R.me : R.cars[Math.floor(this.rnd() * R.cars.length)]; if (mark.done || mark.prog < 0 || mark.speed < 120) continue; const s = mark.s + mark.speed * T, i = (s / G.ds) % G.N; if (i < z.a - 2 || i > z.b + 2) continue;
      const j = Math.floor(i), sd = z.side === 2 ? (this.rnd() < 0.5 ? -1 : 1) : z.side ? 1 : -1, air = LEGS[z.k].air, help = this.rnd() < (LEGS[z.k].help || COURSE.help), kind = help ? 'bottle' : air[Math.floor(this.rnd() * air.length)], off = clamp(lerp(mark.off, G.line[j], 0.45) + (this.rnd() - 0.5) * (help ? 110 : 64), -G.hw[j] + 8, G.hw[j] - 8), p = roadAt(G, s + (this.rnd() - 0.5) * 60, sd * (G.lim[j] + 20), {});
      this.toss(kind, p.x, p.y, 18, s, off, T); z.left--; z.next = this.t + 0.22 + this.rnd() * 0.4; if (mark === R.me && !this.toldCrowd) { this.toldCrowd = true; this.ev.push(['sign', 'crowd']); }
    }
  }
  /* Gulls come over the road. One of them has something to drop. */
  birds(dt) {
    const G = this.G, R = this.R, me = R.me, rnd = this.rnd; for (const b of this.gulls) { b.x += b.vx * dt; b.y += b.vy * dt; b.t += dt; if (b.bomb && b.t > b.bomb) { b.bomb = 0; this.shots.push({ kind: 'drop', x0: b.x, y0: b.y, h0: b.h, x1: b.tx, y1: b.ty, i: b.i, t: 0, T: 1.05, top: 0, ph: 0 }); } } if (this.gulls.length && this.gulls[0].t > 7) this.gulls = this.gulls.filter((b) => b.t <= 7);
    if (this.pirate) {
      const P = this.pirate; P.t += dt; if (!P.sat) { if (P.t > 1.2) { P.sat = this.t; P.t = 0; this.say('pirate', me); this.ev.push(['pirate', 1]); } } else if (!P.off) { me.nitro = Math.max(0, me.nitro - 0.16 * dt); if ((me.drifting && me.driftT > 0.45) || P.t > 9 || me.done) { P.off = this.t; P.t = 0; P.x = me.x; P.y = me.y; this.ev.push(['pirate', 0]); this.say('gull', me); } } else if (P.t > 3) this.pirate = null;
    }
    if (this.quiet || me.done || me.prog < 0) return; const k = G.part[me.idx], every = this.course.gulls[k]; if (!every) return; this.gullT -= dt; if (this.gullT > 0) return; this.gullT = every * (0.7 + rnd() * 0.6);
    const T = 1.5 + 1.05, v = Math.max(200, me.speed), s = me.s + v * T, i = Math.floor(s / G.ds) % G.N; if (G.part[i] !== k || Math.min(i - G.from[k], G.from[k + 1] - i) < G.tube + 20) { this.gullT = 3; return; }
    const off = clamp(lerp(me.off, G.line[i], 0.5) + (rnd() - 0.5) * 36, -G.hw[i], G.hw[i]), p = roadAt(G, s, off, {}), a = p.a + (rnd() < 0.5 ? 1 : -1) * (0.7 + rnd() * 1.5), n = 3 + Math.floor(rnd() * 3), V = 210; for (let q = 0; q < n; q++) { const dx = -Math.cos(a) * V * 1.5 + (q ? (rnd() - 0.5) * 170 : 0), dy = -Math.sin(a) * V * 1.5 + (q ? (rnd() - 0.5) * 170 : 0); this.gulls.push({ x: p.x + dx, y: p.y + dy, h: 92 + rnd() * 40, vx: Math.cos(a) * V, vy: Math.sin(a) * V, a, t: 0, ph: rnd() * 6, bomb: q ? 0 : 1.5, tx: p.x, ty: p.y, i }); } this.say('gull', p);
  }
}

/* ---------- athens-route: the road of the second Marathon, from Piraeus into the marble stadium. No DOM in this file. ----------
   No ring this time: it starts in one place and ends in another. The nine parts lie on the map like a snail, each in a field of its own (cell: column and row), so that no two of them come near each other. pts: corners [x, y, radius] in the field, y towards the south; out: where the road leaves the field, in the middle of a tunnel, straight across its edge.
   The steps are counted from the start line. Behind the finish (G.goal) the road goes on for OUT steps, then it breaks off; the last PRE steps of the count are the ones before the start. The rest of the fields is as in route.js. */
{
  const BIG = 1.08, CELL_W = 5200 * BIG, CELL_H = 4600 * BIG, PRE = 150, OUT = 150;   // BIG: the numbers below times this: how long the whole thing gets
  const legs = [
    { id: 'a_port', theme: 'm_port', cell: [0, 2], half: 100, run: 34, grip: 1, guard: 'tyres', crowd: 6, air: ['koulouri', 'frappe', 'koulouri'], name: ['Πειραιάς', 'Piraeus'], land: [[1250, 3480, 640], [3500, 2720, 760], [5300, 3700, 640], [-560, 1500, 900], [3700, 900, 560], [3700, -420, 760], [4950, 2300, 700], [1900, -500, 560]], start: [2000, 4150], out: [5200, 2300],
      pts: [[4500, 4150, 420], [4500, 3250, 330], [2500, 3400, 330], [2350, 2650, 280], [600, 2800, 360], [650, 520, 480], [1750, 420, 300], [1800, 1850, 330], [2800, 1750, 300], [2800, 480, 380], [4600, 450, 420], [4600, 1350, 300], [3650, 1400, 260], [3700, 2300, 330]] },
    { id: 'a_coast', theme: 'm_coast', cell: [1, 2], half: 98, run: 34, grip: 1, guard: 'plastic', crowd: 6, air: ['cream', 'lotion', 'cream'], name: ['Παραλιακή', 'The Riviera'], land: [[2600, -500, 2700], [-300, 1700, 1100], [5500, 1700, 1300], [2700, 2500, 560]], out: [5200, 2300],
      pts: [[1200, 2300, 340], [850, 3500, 420], [1700, 4200, 460], [3000, 3800, 520], [4300, 4180, 420], [4780, 3350, 340], [3800, 2950, 330], [2750, 3050, 330], [2200, 2300, 380], [1400, 1500, 360], [520, 1250, 330], [650, 420, 380], [2000, 560, 480], [2650, 1350, 380], [3450, 1000, 340], [4000, 380, 340], [4720, 800, 340], [4300, 1500, 300], [3650, 1750, 260], [3900, 2300, 240]] },
    { id: 'a_mesogeia', theme: 'm_vine', cell: [2, 2], half: 90, run: 36, grip: 0.86, guard: 'straw', crowd: 5, air: ['grapes', 'tomato', 'grapes'], name: ['Μεσόγεια', 'Mesogeia'], out: [2600, 0],
      pts: [[1200, 2300, 300], [1250, 3350, 300], [500, 3650, 260], [800, 4300, 280], [2200, 4150, 360], [2450, 3200, 320], [3250, 3050, 300], [3500, 4100, 330], [4500, 4200, 340], [4750, 3100, 360], [3900, 2450, 280], [4600, 1650, 330], [4700, 480, 360], [3700, 450, 320], [3550, 1500, 320], [2800, 2250, 300], [2050, 2450, 260], [1650, 1500, 320], [600, 1350, 300], [600, 420, 320], [1500, 380, 300], [1750, 1150, 240], [2600, 1200, 250]] },
    { id: 'a_marathon', theme: 'm_plain', cell: [2, 1], half: 100, run: 34, grip: 0.96, guard: 'straw', crowd: 6, help: 0.6, air: ['orange', 'sponge', 'sponge'], name: ['Μαραθώνας', 'Marathon'], land: [[3700, 2600, 2150], [3400, 900, 1950], [3400, 4200, 1900], [-1500, 2300, 1780], [-600, -200, 900], [-600, 4900, 900], [1500, -600, 1000], [1400, 5150, 900], [1950, 1100, 480], [2050, 3700, 560]], out: [2600, 0],
      pts: [[2600, 3500, 300], [3700, 3400, 320], [3900, 4150, 300], [4750, 4050, 320], [4750, 480, 400], [3750, 450, 330], [3650, 1550, 320], [3450, 2450, 330], [2350, 2550, 340], [1700, 3300, 320], [1550, 4150, 330], [480, 4150, 330], [450, 500, 460], [1450, 450, 330], [1550, 1800, 330], [2600, 1750, 300]] },
    { id: 'a_parnitha', theme: 'm_fir', cell: [2, 0], half: 88, run: 32, grip: 0.84, guard: 'straw', crowd: 4, air: ['pinecone', 'pinecone', 'koulouri'], name: ['Πάρνηθα', 'Mount Parnitha'], out: [0, 2300],
      pts: [[2600, 3500, 250], [4550, 3800, 250], [4650, 3100, 230], [3300, 2950, 230], [3250, 2350, 220], [4650, 2300, 230], [4700, 1650, 230], [3350, 1550, 230], [3250, 950, 220], [4350, 1000, 240], [4550, 380, 260], [2550, 420, 300], [2250, 1300, 260], [1350, 1200, 230], [1300, 400, 260], [500, 420, 280], [450, 1500, 260], [2000, 1700, 240], [1950, 2300, 240]] },
    { id: 'a_kifisos', theme: 'm_motor', cell: [1, 0], half: 114, run: 30, grip: 1.03, guard: 'plastic', crowd: 4, air: ['coffee', 'koulouri', 'frappe'], name: ['Κηφισός', 'Kifisos highway'], out: [0, 2300],
      pts: [[3950, 2300, 340], [4000, 3150, 300], [4760, 3350, 300], [4600, 4200, 360], [3300, 4180, 340], [3150, 3420, 320], [2200, 3420, 320], [2000, 4230, 360], [600, 4100, 400], [600, 3000, 380], [2550, 2850, 360], [2750, 1400, 420], [4550, 1350, 360], [4600, 480, 380], [3000, 420, 480], [2000, 620, 480], [650, 400, 420], [600, 1350, 330], [1600, 1450, 300], [1650, 2300, 330]] },
    { id: 'a_kentro', theme: 'm_centre', cell: [0, 0], half: 94, run: 28, grip: 1, guard: 'plastic', crowd: 7, air: ['orange', 'gyros', 'orange', 'frappe'], name: ['Κέντρο', 'The centre'], out: [2600, 4600],
      pts: [[4100, 2300, 200], [4100, 1350, 190], [4750, 1300, 190], [4700, 480, 230], [3350, 480, 220], [3350, 1350, 200], [2450, 1450, 230], [2150, 650, 260], [1400, 420, 320], [600, 750, 300], [600, 1450, 210], [1500, 1550, 200], [1500, 2300, 200], [550, 2300, 200], [550, 4150, 260], [1600, 4150, 230], [1600, 3200, 200], [2250, 3150, 200], [2250, 2400, 200], [3300, 2400, 210], [3350, 3150, 200], [4600, 3150, 210], [4600, 4150, 240], [3550, 4150, 220], [3550, 3500, 190], [2600, 3450, 200]] },
    { id: 'a_plaka', theme: 'm_plaka', cell: [0, 1], half: 84, run: 24, grip: 1, guard: 'plastic', crowd: 7, air: ['slipper', 'yogurt', 'flower', 'slipper'], name: ['Πλάκα', 'Plaka'], out: [5200, 2300],
      pts: [[2600, 1150, 200], [1700, 1250, 180], [1650, 480, 200], [550, 500, 210], [600, 1550, 180], [1450, 1750, 180], [1450, 2550, 180], [550, 2650, 190], [500, 3500, 200], [1250, 3400, 180], [1350, 4200, 200], [2250, 3950, 300], [3150, 4200, 300], [4650, 4150, 210], [4600, 3150, 200], [3700, 3150, 180], [3650, 2650, 170], [2250, 2550, 180], [2300, 1850, 180], [3250, 1800, 190], [3200, 480, 220], [4650, 450, 230], [4650, 1350, 210], [3900, 1450, 190], [3950, 2300, 200]] },
    { id: 'a_stadio', theme: 'm_marble', cell: [1, 1], half: 98, run: 30, grip: 1, guard: 'plastic', crowd: 8, air: ['flower', 'laurel', 'flower'], name: ['Καλλιμάρμαρο', 'The marble stadium'], end: [3780, 3500], goal: 900,
      pts: [[1150, 2300, 300], [1200, 1350, 300], [480, 1100, 300], [550, 420, 330], [1400, 420, 320], [1600, 1420, 300], [2250, 1400, 280], [2300, 450, 300], [3000, 480, 300], [3020, 1900, 330], [2250, 2050, 300], [2150, 2750, 280], [2950, 2900, 270], [2900, 3560, 280], [650, 3420, 300], [700, 4200, 330], [4450, 4180, 400], [4450, 700, 320], [3780, 700, 320]] },
  ];
  for (const p of legs) { const big = (q) => q.map((v) => v * BIG); p.pts = p.pts.map(big); for (const k of ['start', 'out', 'end']) if (p[k]) p[k] = big(p[k]); if (p.land) p.land = p.land.map(big); }
  for (const p of legs) if (p.land) p.land = p.land.map(([x, y, r]) => [x + p.cell[0] * CELL_W, y + p.cell[1] * CELL_H, r]);   // more land than the strip along the road
  /* A straight line, round corners and soft ends, as in buildRoute, but open at both ends */
  const build = () => {
    const K = legs.length, P = [], seam = [], place = (p, q) => [p.cell[0] * CELL_W + q[0], p.cell[1] * CELL_H + q[1]]; legs.forEach((p) => { for (const q of p.pts) P.push([...place(p, q), q[2]]); if (p.out) seam.push(place(p, p.out)); });
    const first = legs[0], last = legs[K - 1], S = place(first, first.start), Z = place(last, last.end), h = Math.atan2(P[0][1] - S[1], P[0][0] - S[0]), A = [S[0] - Math.cos(h) * (PRE + 12) * SPACING, S[1] - Math.sin(h) * (PRE + 12) * SPACING]; P.unshift([...A, 0]); P.push([...Z, 0]);
    const raw = [], n = P.length, line = (x1, y1, x2, y2) => { const u = Math.max(1, Math.floor(Math.hypot(x2 - x1, y2 - y1) / 12)); for (let k = 0; k < u; k++) raw.push([lerp(x1, x2, k / u), lerp(y1, y2, k / u)]); }; let ex = P[0][0], ey = P[0][1];
    for (let i = 1; i < n - 1; i++) { const a = P[i - 1], q = P[i], b = P[i + 1], h0 = Math.atan2(q[1] - a[1], q[0] - a[0]), h1 = Math.atan2(b[1] - q[1], b[0] - q[0]), t = wrapA(h1 - h0), cut = q[2] * Math.tan(Math.abs(t) / 2), x0 = q[0] - Math.cos(h0) * cut, y0 = q[1] - Math.sin(h0) * cut, m = Math.max(2, Math.ceil((Math.abs(t) * q[2]) / 12)), sg = Math.sign(t) || 1, cx = x0 - Math.sin(h0) * q[2] * sg, cy = y0 + Math.cos(h0) * q[2] * sg; line(ex, ey, x0, y0); for (let k = 0; k < m; k++) { const a = h0 + (t * k) / m; raw.push([cx + Math.sin(a) * q[2] * sg, cy - Math.cos(a) * q[2] * sg]); } ex = q[0] + Math.cos(h1) * cut; ey = q[1] + Math.sin(h1) * cut; } line(ex, ey, P[n - 1][0], P[n - 1][1]); raw.push([P[n - 1][0], P[n - 1][1]]);
    let R = raw; const M = raw.length; for (let pass = 0; pass < 3; pass++) R = R.map((q, i) => { const w = Math.min(6, i, M - 1 - i); let sx = 0, sy = 0; for (let k = -w; k <= w; k++) { sx += R[i + k][0]; sy += R[i + k][1]; } return [sx / (2 * w + 1), sy / (2 * w + 1)]; });
    const cum = [0]; for (let i = 1; i < M; i++) cum.push(cum[i - 1] + Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1])); const near = (q) => { let b = 1e18, k = 0; for (let i = 0; i < M; i++) { const d = (R[i][0] - q[0]) ** 2 + (R[i][1] - q[1]) ** 2; if (d < b) { b = d; k = i; } } return cum[k]; };
    const ds = SPACING, s0 = near(S) - PRE * ds, goal = Math.round((near(place(last, [P[n - 2][0] - last.cell[0] * CELL_W, P[n - 2][1] - last.cell[1] * CELL_H])) - near(S) + last.goal) / ds), N = PRE + goal + OUT, arr = () => new Float64Array(N), x = arr(), y = arr(), nx = arr(), ny = arr(), ang = arr(), hw = arr(), lim = arr(), at = (i) => ((i % N) + N) % N;
    for (let u = 0, j = 0; u < N; u++) { const s = s0 + u * ds, i = at(u - PRE); while (j < M - 2 && cum[j + 1] < s) j++; const t = (s - cum[j]) / (cum[j + 1] - cum[j]); x[i] = lerp(R[j][0], R[j + 1][0], t); y[i] = lerp(R[j][1], R[j + 1][1], t); }
    const cut = goal + OUT; for (let i = 0; i < N; i++) { const a = i === cut ? i : at(i - 1), b = i === cut - 1 ? i : at(i + 1); ang[i] = Math.atan2(y[b] - y[a], x[b] - x[a]); nx[i] = -Math.sin(ang[i]); ny[i] = Math.cos(ang[i]); }
    const from = [0]; for (const q of seam) { let b = 1e18, k = 0; for (let i = 0; i < goal; i++) { const d = (x[i] - q[0]) ** 2 + (y[i] - q[1]) ** 2; if (d < b) { b = d; k = i; } } from.push(k); } from.push(goal);
    const G = { def: { id: 'marathon', theme: 'm_port', half: 96, run: 32, grip: 1, seed: COURSES.athens.isle.seed, name: ['Marathon', 'Marathon'] }, rev: false, N, ds, len: N * ds, goal, end: goal * ds, broken: cut, x, y, nx, ny, ang, hw, lim, h: arr(), half: 96, limit: 128, cross: 0, bridge: false, even: false, from, part: new Uint8Array(N), long: true }, tube = Math.round(TUBE / ds), soft = 22;
    for (let i = 0; i < N; i++) { let k = 0; if (i < cut) while (k < K - 1 && i >= from[k + 1]) k++; const p = legs[k], a = k && i < cut ? i - from[k] : 1e9, b = k < K - 1 && i < cut ? from[k + 1] - i : 1e9, q = 1 - smooth((Math.min(a, b) - tube) / soft), w = i >= cut || (!k && i < 120) ? 1.14 : 1; G.part[i] = k; hw[i] = lerp(p.half * w, TUBE_HALF, q); lim[i] = hw[i] + lerp(p.run, TUBE_RUN, q); }
    drivenLine(G, cut); G.patches = []; G.puddles = []; G.pads = []; G.props = []; G.tube = tube; people(G); layActs(G); return G;
  };
  COURSES.athens = { id: 'athens', save: 'mar2', isle: { chord: 0, size: 1, half: 96, seed: 2004 }, legs, build, big: BIG, cells: [3 * CELL_W, 3 * CELL_H] };
}

/* ---------- athens-perils: what happens on the road of the Marathon of Athens. The rules of perils.js, with dangers of its own: see there. No DOM in this file. ----------
   Rarer than on the Island: between two of them there is time to look around. Every one is announced and leaves a way past. Hidden scenes have three beats: a hint from afar, what happens when the car is there, and what stays on the road. */
{
  const PI = Math.PI;
  Object.assign(PATCH, { must: [0.34, 0.2], lotion: [0.3, 0.1], juice: [0.42, 0.15], suds: [0.3, 0.1], needles: [0.62, 0.35] });
  Object.assign(THROWN, {
    koulouri: { r: 0, slow: 0.95, glass: 'sesame' }, frappe: { r: 30, slow: 0.94, glass: 'coffee', lies: 'coffee' }, lotion: { r: 28, slow: 0.93, glass: 'lotion', lies: 'lotion' }, grapes: { r: 26, slow: 0.93, glass: 'must', lies: 'must' }, orange: { r: 22, slow: 0.92, glass: 'orange', lies: 'juice' }, sponge: { r: 0, slow: 1, glass: 'clean', good: 0.14 },
    pinecone: { r: 0, slow: 0.88, glass: 'resin' }, gyros: { r: 26, slow: 0.9, glass: 'yogurt', lies: 'yogurt' }, laurel: { r: 0, slow: 1, glass: 'leaves', good: 0.12 }, foam: { r: 62, slow: 1, glass: 'suds', lies: 'suds' },
  });
  /* ---- help for the acts ---- */
  const secs = (M, A, u) => (ahead(M.G, M.R.me.s, (A.i + (u || 0)) * M.G.ds)) / Math.max(230, M.R.me.speed);   // seconds until the player is there
  /* A car goes over something: it hops, loses a bit, and may swerve a little */
  const trip = (M, c, keep, swerve, x, y, noise) => { c.trip = M.t + 0.35; c.vx *= keep; c.vy *= keep; c.w += (M.rnd() < 0.5 ? -1 : 1) * swerve; c.ev.push(['hole', c.speed, x, y, noise]); };
  const over = (M, s, a, b, fn) => { for (const c of M.R.cars) if (!(c.trip > M.t) && c.speed > 90 && Math.abs(ahead(M.G, c.s, s)) < 9 && c.off > Math.min(a, b) && c.off < Math.max(a, b)) fn(c); };
  /* Who stands with the nose against a car of the jam slides past it: there is always room between two rows of cars */
  const room = (M, A, dt) => { const G = M.G; for (const c of M.R.cars) { if (c.speed > 90 || c.done) continue; for (const b of M.bodies) { if (b.act !== A || !b.stop || Math.abs(b.x - c.x) > 46 || Math.abs(b.y - c.y) > 46) continue; const l = G.lim[c.idx], q = Math.abs(b.off) > l / 2 ? -Math.sign(b.off) : c.off < b.off ? -1 : 1; c.x += G.nx[c.idx] * q * 62 * dt; c.y += G.ny[c.idx] * q * 62 * dt; break; } } };
  const row = (n, fn) => { for (let k = 0; k < n; k++) fn(k); };
  Object.assign(PERILS, {
    /* ---- the port ---- */
    /* A lorry with a container comes out of its gate backwards. It stops in the middle: the other half is free */
    lorry: { n: 8, bend: 1, clear: true, sign: 'reverse', near: 3, room: [[4, 1, 230, 34]], lay(G, A) { A.gate = lay.spot(G, A, 4, A.sd * (G.lim[A.i] + 8)); }, wake(M, A) { const G = M.G; M.body({ kind: 'boxlorry', act: A, s: (A.i + 4) * G.ds, off: A.sd * (G.lim[A.i] + 96), hl: 34, r: 15, solid: true, steady: true, v: 0, w: 0, turn: (A.sd * PI) / 2, blink: true, col: A.o.col || '#2b6cb8' }); },
      go(M, A) { A.t0 = M.t; M.say('beeps', A); }, run(M, A) { if (A.t0 == null) return; const G = M.G; for (const b of M.bodies) if (b.act === A) { const to = G.hw[A.i] * 0.44 + 4, left = b.off * A.sd - to; b.w = left > 1 ? -A.sd * Math.min(96, 26 + left * 2.2) : 0; b.rev = left > 1; if (left > 30 && !(A.beep > M.t)) { A.beep = M.t + 1.1; M.say('beeps', A); } } } },
    /* Ropes of the ships, tight across one half of the road */
    ropes: { n: 14, bend: 0.8, sign: 'rope', lay(G, A) { A.ropes = [[1, A.sd], [12, -A.sd]].map(([u, q]) => { const a = lay.spot(G, A, u, q * (G.lim[A.i] + 12)), b = lay.spot(G, A, u, q * 4); return { a, b, u, q, s: (A.i + u) * G.ds, hit: -9 }; }); },
      wake(M, A) { const G = M.G; for (const r of A.ropes) { const m = G.lim[A.i] / 2, p = roadAt(G, r.s, r.q * m, {}); M.body({ kind: 'rope', act: A, x: p.x, y: p.y, a: p.a + PI / 2, i: p.i, s: r.s, off: r.q * m, hl: m, r: 3, wide: m + 4, shun: true, solid: false, free: true, v: 0, w: 0, turn: PI / 2, rope: r }); } },
      run(M, A) { for (const r of A.ropes) over(M, r.s, r.q * 2, r.q * M.G.lim[A.i], (c) => { r.hit = M.t; trip(M, c, 0.8, 1.2, c.x, c.y, 'twang'); }); } },
    /* The crane sets a container down on one lane */
    container: { n: 6, bend: 1, clear: true, sign: 'load', near: 3.1, lay(G, A) { lay.set(G, A, 'gantry', 3, 0, 0, { k: (G.lim[A.i] + 22) / 146 }); A.down = lay.spot(G, A, 3, A.sd * G.hw[A.i] * 0.5); }, wake(M, A) { const G = M.G, p = A.down; A.box = M.body({ kind: 'cargo', act: A, x: p.x, y: p.y, a: p.a, i: p.i, s: (A.i + 3) * G.ds, off: A.sd * G.hw[A.i] * 0.5, hl: 24, r: 17, solid: true, free: true, v: 0, w: 0, turn: 0, h: 118 }); },
      go(M, A) { A.t0 = M.t; M.say('winch', A); }, run(M, A) { if (A.t0 == null || !A.box || A.landed) return; const u = clamp((M.t - A.t0) / 2.3, 0, 1); A.box.h = 118 * (1 - u * u * (1.6 - 0.6 * u)); if (u >= 1) { A.box.h = 0; A.landed = true; M.ev.push(['thud', A.box.x, A.box.y]); M.say('crash', A.box); } } },
    /* ---- the coast ---- */
    /* The tram has the right of way. Behind it the road is free first */
    tram: { n: 10, bend: 1.6, clear: true, sign: 'tram', near: 2.75, room: [[5, 1, 330, 34], [5, -1, 330, 34]], lay(G, A) { A.x0 = lay.spot(G, A, 5, 0); A.arms = [[0, -1], [10, 1]].map(([u, q]) => lay.spot(G, A, u, q * (G.lim[A.i] + 6))); A.arms.forEach((p, k) => { p.q = k ? 1 : -1; }); A.lim = G.lim[A.i]; },
      go(M, A) { const G = M.G; A.t0 = M.t; M.say('bell', A); row(2, (k) => M.body({ kind: 'coasttram', act: A, s: (A.i + 5) * G.ds, off: A.sd * (G.lim[A.i] + 285 + k * 98), hl: 32, r: 14, solid: true, steady: true, v: 0, w: -A.sd * 235, turn: (-A.sd * PI) / 2, tram: k, die: M.t + 5 })); }, run(M, A) { if (A.t0 != null && !A.ding && M.t - A.t0 > 1.1) { A.ding = true; M.say('bell', A); } } },
    /* Rackets on the beach: their balls come over the wall */
    rackets: { n: 12, bend: 0.4, sign: 'ball', near: 2.5, room: [[2, 1, 80, 24], [6, 1, 80, 24], [10, 1, 80, 24]], lay(G, A) { row(4, (k) => lay.set(G, A, 'racketeer', k * 3.4, A.sd * (G.lim[A.i] + (k % 2 ? 54 : 24)), k % 2 ? 0.4 : PI + 0.4, { v: k, k: 1.3 })); }, go(M, A) { row(5, (k) => { M.roll(A, 'beachball', k * 0.36, k * 2.2 + M.rnd() * 1.5, 128 + M.rnd() * 50, 12); Object.assign(M.bodies[M.bodies.length - 1], { light: true, easy: 0.93, tone: 'boing', col: ['#e8533f', '#ffc83d', '#1f9ab0', '#fffaf0', '#f07fa4'][k], v0: k }); }); M.say('boing', A); } },
    scooters: { n: 4, bend: 0.3, sign: 'scooter', near: 3, go(M, A) { row(3, (k) => M.traffic(A, 'scooter', { v: 178, off: [0.45, -0.35, 0.1][k], sway: 0.22, ph: k * 2.1, later: k * 13, hl: 7, r: 7, col: ['#ffc83d', '#3aa564', '#e8533f'][k], dim: true })); } },
    /* ---- the vineyards ---- */
    must: { n: 14, bend: 0.3, sign: 'slip', room: [[7, 1, 110, 30]], lay(G, A, R) { const h = G.hw[A.i]; row(3, (k) => lay.patch(G, A, 1 + k * 5.4, h * (k % 2 ? -0.36 : 0.34) * A.sd, 'must', 78, 44, R)); lay.set(G, A, 'winevat', 7, A.sd * (G.lim[A.i] + 52), 0); row(3, (k) => lay.prop(G, A, 'barrel', 2 + k * 5, A.sd * (h - 4), 11)); } },
    vintage: { n: 4, bend: 0.4, sign: 'tractor', near: 3.3, go(M, A) { M.traffic(A, 'grapetractor', { v: 128, off: 0.4 * A.sd, hl: 34, r: 14, spills: 'must', next: 0.6 }); } },
    /* A plane comes in to land, just over the road. Its wind pushes everybody the same way */
    lowplane: { n: 10, bend: 0.5, sign: 'plane', near: 2.7, go(M, A) { A.t0 = M.t; A.path = roadAt(M.G, (A.i + 5) * M.G.ds, 0, {}); A.path.a += A.sd * 1.25; M.say('jet', A); }, run(M, A, dt) { if (A.t0 == null) return; const e = M.t - A.t0 - 2.3; if (e < -0.1 || e > 0.8) return; const cx = Math.cos(A.path.a), cy = Math.sin(A.path.a); for (const c of M.R.cars) if (c.speed > 60 && Math.hypot(c.x - A.path.x, c.y - A.path.y) < 420) { c.vx += cx * 170 * dt; c.vy += cy * 170 * dt; } if (!A.dust) { A.dust = true; M.fog(0.35, 'steam'); } } },
    /* ---- Marathon ---- */
    /* The runners have their own lane behind the wall; the water station has made the road wet and narrower */
    runners: { n: 34, bend: 0.3, sign: 'runner', near: 2.4, room: [[2, 1, 80, 28], [8, 1, 60, 24], [14, 1, 60, 24], [20, 1, 60, 24], [26, 1, 60, 24], [32, 1, 80, 28]], lay(G, A, R) { const h = G.hw[A.i], q = A.sd; row(8, (k) => lay.prop(G, A, 'cone', 2 + k * 4.2, q * (k === 0 || k === 7 ? h * 0.92 : h * 0.62), 9)); lay.patch(G, A, 13, q * h * 0.1, 'water', 74, 40, R); lay.patch(G, A, 26, -q * h * 0.4, 'water', 64, 34, R); for (const u of [1, 33]) lay.set(G, A, 'feedtent', u, q * (G.lim[A.i] + 34), 0, { v: u > 9 ? 1 : 0 }); lay.set(G, A, 'feedtable', 17, q * (G.lim[A.i] + 44), 0); A.lane = q; },
      go(M, A) { const G = M.G; row(3, (k) => { const s = (A.i + 12 + k * 7) * G.ds, p = roadAt(G, s, A.sd * (G.lim[A.i] + 24), {}); M.toss(k === 1 ? 'bottle' : 'sponge', p.x, p.y, 16, s + 60, (k - 1) * 0.42 * G.hw[A.i], 1.9 + k * 0.3); }); } },
    /* On the dam the wind comes in gusts from the lake. The wind bags show when */
    gust: { n: 44, bend: 0.4, sign: 'wind', lay(G, A) { A.bags = [2, 14, 26, 38].map((u) => lay.spot(G, A, u, A.sd * (G.lim[A.i] + 10))); }, run(M, A, dt) { const G = M.G, f = (M.t / 2.5) % 1; A.blow = f < 0.55 ? Math.sin((f / 0.55) * PI) : 0; if (A.blow > 0.6 && !(A.said > M.t)) { A.said = M.t + 1.6; if (Math.abs(secs(M, A, 20)) < 1.6) M.say('gust', A); } if (A.blow) for (const c of M.R.cars) { const d = ahead(G, A.i * G.ds, c.s) / G.ds; if (d > 0 && d < 44 && c.speed > 60) { const i = c.idx, q = -A.sd * A.blow * (c.bot ? 60 : 150) * dt; c.vx += G.nx[i] * q; c.vy += G.ny[i] * q; } } } },
    /* ---- the mountain ---- */
    mistbank: { n: 44, bend: 0, thin: true, sign: 'smoke', run(M, A, dt) { const d = ahead(M.G, A.i * M.G.ds, M.R.me.s) / M.G.ds; if (d > 0 && d < 44 && !M.R.me.done) M.fog(dt * 0.9, 'steam'); } },
    /* They wait at the edge, and then all of them jump across at once */
    deer: { n: 9, bend: 0.9, clear: true, sign: 'deer', near: 1.6, room: [[1, 1, 150, 30], [4, 1, 150, 30], [8, 1, 150, 30], [4, -1, 90, 30]], wake(M, A) { const G = M.G; row(4, (k) => M.body({ kind: 'deer', act: A, s: (A.i + 1 + k * 2.2) * G.ds, off: A.sd * (G.lim[A.i] + 24 + (k % 2) * 26), hl: 8, r: 9, light: true, beast: true, tone: 'hoof', easy: 0.74, solid: false, turn: (-A.sd * PI) / 2, v: 0, w: 0, hind: k % 2, wait2: [0, 0.22, 0.5, 0.95][k], h: 0 })); },
      go(M, A) { A.t0 = M.t; M.say('hoof', A); }, run(M, A) { if (A.t0 == null) return; const G = M.G, l = G.lim[A.i]; for (const b of M.bodies) if (b.act === A && !b.fly) { const e = M.t - A.t0 - b.wait2; if (e < 0) continue; if (-A.sd * b.off > l + 90) { b.w = b.h = 0; b.home = true; continue; } if (b.home) continue; b.w = -A.sd * 225; b.leap = (e % 0.62) / 0.62; b.h = Math.sin(b.leap * PI) * 26; } } },
    /* Pine cones: some lie there with their needles, some fall just now */
    pines: { n: 20, bend: 0.2, sign: 'cone', near: 2.4, lay(G, A, R) { const h = G.hw[A.i]; row(3, (k) => lay.patch(G, A, 2 + k * 8, h * (k % 2 ? 0.4 : -0.36) * A.sd, 'needles', 84, 46, R)); }, go(M, A) { A.left = 6; A.next = 0; }, run(M, A, dt) { if (!A.left || (A.next -= dt) > 0) return; A.next = 0.32; A.left--; const c = M.R.me, G = M.G, s = c.s + Math.max(160, c.speed) * (1.25 + M.rnd() * 0.5), o = c.off * 0.4 + (M.rnd() - 0.5) * 1.7 * G.hw[A.i]; M.fall('pinecone', s, clamp(o, -G.hw[A.i], G.hw[A.i]), 1.3, 190); } },
    /* ---- the Kifisos highway ---- */
    /* Red lights as far as you see. The gap moves slowly from one side to the other */
    jam: { n: 44, bend: 0.8, sign: 'jam', near: 2.4, lay(G, A, R) { const h = G.hw[A.i], l = G.lim[A.i], C = ['#f4f1ea', '#4a90d9', '#c94a35', '#8a8f98', '#ffc83d', '#3a3a42']; row(5, (j) => { const gap = A.sd * h * [0.62, 0.34, -0.1, -0.42, -0.62][j]; for (const o of [-l + 26, -l / 3 + 4, l / 3 - 4, l - 26]) if (Math.abs(o - gap) > 62 || (Math.abs(o - gap) > 50 && Math.abs(o) > l - 30)) { const v = R(); lay.still(G, A, v < 0.24 ? 'van' : 'sedan', j * 10 + (R() - 0.5) * 2, o + (R() - 0.5) * 5, (R() - 0.5) * 0.08, 12, 12, { col: C[Math.floor(R() * 6)], stop: true, ph: R() }); } }); lay.set(G, A, 'trafficlight', 43, A.sd * (l + 12), 0); lay.set(G, A, 'breadseller', 40, A.sd * (l + 26), -A.sd * PI / 2); }, go(M, A) { M.say('horn', A); A.next = 0.6; }, run(M, A, dt) { room(M, A, dt); if (A.next != null && (A.next -= dt) <= 0 && secs(M, A, 44) > 0) { A.next = 0.7 + M.rnd() * 0.9; M.say('horn', { x: M.G.x[A.i + 20], y: M.G.y[A.i + 20], kind: M.rnd() < 0.7 ? 'sedan' : 'moped' }); } } },
    /* A downpour, and one lane has become a river */
    flood: { n: 130, bend: 0, thin: true, sign: 'rain', shower: true, lay(G, A, R) { row(7, (k) => { const i = (A.i + 26 + k * 13) % G.N; lay.patch(G, A, 26 + k * 13, A.sd * G.hw[i] * 0.52, 'water', 100, 38, R); }); } },
    /* ---- the centre ---- */
    /* The poles of the trolley came off their wires, as they do. They swing over half of the road and spark */
    trolley: { n: 10, bend: 1, clear: true, sign: 'slow', near: 2.2, lay(G, A) { const h = G.hw[A.i]; lay.still(G, A, 'centrolley', 5, A.sd * h * 0.62, -0.1 * A.sd, 42, 15, { blink: true, ph: 0.2 }); lay.set(G, A, 'ropeman', 0.4, A.sd * (G.lim[A.i] + 13), -A.sd * PI / 2, { k: 1.2 }); A.bus = lay.spot(G, A, 5, A.sd * h * 0.62); }, go(M, A) { A.t0 = M.t; M.say('zap', A); }, run(M, A) { if (A.t0 != null && !(A.zap > M.t)) { A.zap = M.t + 0.9 + M.rnd() * 0.8; M.say('zap', A); } } },
    pigeons: { n: 12, bend: 0.3, sign: 'bird', near: 0.75, lay(G, A, R) { A.flock = Array.from({ length: 30 }, (q, k) => { const p = lay.spot(G, A, R() * 12, (R() - 0.5) * 1.7 * G.hw[A.i]); p.a = R() * TAU; p.ph = R(); return p; }); lay.set(G, A, 'crumblady', 6, A.sd * (G.lim[A.i] + 16), -A.sd * PI / 2, { k: 1.2 }); }, go(M, A) { A.t0 = M.t; M.say('flutter', A); const c = M.R.me; row(3, (k) => { const s = c.s + Math.max(230, c.speed) * (0.8 + k * 0.34); M.fall('drop', s, clamp(c.off + (M.rnd() - 0.5) * 70, -80, 80), 1, 90); }); M.glass('plumes', 1); } },
    /* Two more years, and the metro is ready */
    metro: { n: 38, bend: 0.5, sign: 'works', lay(G, A, R) { const h = G.hw[A.i], l = G.lim[A.i], q = A.sd; row(9, (k) => lay.prop(G, A, 'cone', 1 + k * 4, q * h * (k === 0 ? 0.8 : k === 1 ? 0.5 : k > 7 ? 0.6 : 0.26), 9)); lay.still(G, A, 'digger', 20, q * h * 0.7, 0.5, 13, 18, {}); for (const u of [6, 30]) lay.still(G, A, 'metroboard', u, q * h * 0.7, PI / 2, 24, 3, { snap: true, v: 1 }); lay.set(G, A, 'metroshaft', 13, q * (l + 40), 0); lay.set(G, A, 'worker', 24, q * (l + 14), -q * 1.6, { v: 1 }); A.plates = [10, 17, 26].map((u) => { const p = lay.spot(G, A, u, -q * h * 0.3); p.s = (A.i + u) * G.ds; p.o = -q * h * 0.3; return p; }); }, run(M, A) { for (const p of A.plates) over(M, p.s, p.o - 40, p.o + 40, (c) => { trip(M, c, 0.98, 0, p.x, p.y, 'clank'); }); } },
    /* Nobody eats them, and now they are on the road */
    oranges: { n: 18, bend: 0.3, sign: 'orange', near: 2.4, lay(G, A, R) { const h = G.hw[A.i]; lay.patch(G, A, 4, h * 0.36 * A.sd, 'juice', 66, 38, R); lay.patch(G, A, 13, -h * 0.34 * A.sd, 'juice', 66, 38, R); row(9, (k) => lay.prop(G, A, 'bitter', k * 2.1, (R() - 0.5) * 1.7 * h, 7, { burst: 'juice' })); }, go(M, A) { const c = M.R.me, G = M.G; row(3, (k) => M.fall('orange', c.s + Math.max(200, c.speed) * (1.4 + k * 0.4), clamp((k - 1) * 58 + (M.rnd() - 0.5) * 40, -88, 88), 1.2 + k * 0.1, 130)); } },
    /* ---- Plaka ---- */
    /* Three steps, and beside them a ramp for the prams */
    steps: { n: 14, bend: 0.8, sign: 'steps', lay(G, A) { A.steps = [1, 6, 11].map((u) => { const p = lay.spot(G, A, u, A.sd * G.lim[A.i] * 0.42); p.s = (A.i + u) * G.ds; return p; }); A.lim = G.lim[A.i]; }, run(M, A) { for (const p of A.steps) over(M, p.s, -A.sd * A.lim * 0.16, A.sd * A.lim, (c) => trip(M, c, 0.9, 0.8, c.x, c.y, 'clank')); } },
    /* Somebody washes the balcony, bucket after bucket */
    suds: { n: 12, bend: 0.4, sign: 'bucket', near: 2, room: [[4, 1, 90, 30], [8, 1, 90, 30]], lay(G, A, R) { const h = G.hw[A.i]; A.home = lay.spot(G, A, 6, A.sd * (G.lim[A.i] + 40)); lay.patch(G, A, 5, A.sd * h * 0.5, 'suds', 74, 40, R); }, go(M, A) { A.t0 = M.t; const G = M.G, h = G.hw[A.i]; row(2, (k) => M.toss('foam', A.home.x, A.home.y, 70, (A.i + 6 + k * 4) * G.ds, A.sd * h * (k ? -0.02 : 0.34), 1.1 + k * 0.7)); M.say('splash', A); } },
    /* The waiter runs with a full tray, slips, and the tray goes on alone */
    waiter: { n: 12, bend: 0.4, sign: 'tray', near: 2.2, room: [[2, 1, 60, 26], [7, 1, 60, 26]], lay(G, A, R) { A.stand = lay.spot(G, A, 5, A.sd * (G.lim[A.i] + 22)); lay.patch(G, A, 8, A.sd * G.hw[A.i] * 0.46, 'plates', 60, 34, R); }, go(M, A) { A.t0 = M.t; const G = M.G, h = G.hw[A.i]; row(4, (k) => M.toss(['plate', 'frappe', 'plate', 'gyros'][k], A.stand.x, A.stand.y, 26, (A.i + 5 + k * 1.7) * G.ds, A.sd * h * [0.6, 0.3, 0.02, 0.44][k], 1.15 + k * 0.16)); M.say('oops', A); } },
    /* ---- the stadium ---- */
    confetti: { n: 14, bend: 0.2, lay(G, A) { A.guns = [[1, -1], [1, 1], [10, -1], [10, 1]].map(([u, q]) => { const p = lay.spot(G, A, u, q * (G.lim[A.i] + 10)); p.q = q; p.s = (A.i + u) * G.ds; return p; }); }, run(M, A) { for (const p of A.guns) if (p.at == null || M.t - p.at > 60) { if (Math.abs(ahead(M.G, M.R.me.s, p.s)) < 150) { p.at = M.t; M.say('pop', p); if (p.q > 0) M.glass('confetti', 1); } } } },
    hurdles: { n: 22, bend: 0.8, sign: 'hurdle', lay(G, A) { const l = G.lim[A.i], gap = [0.55, -0.1, -0.6]; row(3, (k) => { for (let j = -2; j <= 2; j++) { const o = (j * l * 2) / 5; if (Math.abs(o - A.sd * gap[k] * l) > l * 0.24) lay.still(G, A, 'hurdle', k * 10, o, PI / 2, l / 5 - 6, 3, { snap: true, wide: l / 5 }); } }); } },
  });

  /* ---- the ten hidden scenes ---- */
  Object.assign(PERILS, {
    /* The gull of the Island has found a taxi, a koulouri and sunglasses */
    glaros: { n: 16, egg: true, bend: 3, view: 40, near: 2.4, go(M, A) { const c = M.R.me, G = M.G; A.t0 = M.t; A.taxi = M.body({ kind: 'taxi', act: A, s: c.s + Math.max(260, c.speed) * 1.15, off: -Math.sign(c.off || 1) * G.hw[A.i] * 0.42, hl: 12, r: 12, solid: true, steady: true, v: Math.max(230, c.speed * 0.9), w: 0, turn: 0, die: M.t + 13 }); M.say('horn', A.taxi); },
      run(M, A) { const b = A.taxi; if (!b) return; const e = M.t - A.t0, d = ahead(M.G, M.R.me.s, b.s); b.v = e < 6 ? clamp(M.R.me.speed + (175 - d) * 1.1, 170, 640) : Math.max(b.v, M.R.me.speed + 130); const h = M.G.hw[b.i]; b.w = clamp((-A.sd * h * 0.45 - b.off) * 0.8, -60, 60); if (e > 1.2 && !A.laugh) { A.laugh = true; M.say('laugh', b); } if (e > 2.6 && A.crumbs == null) A.crumbs = 0; if (A.crumbs != null && A.crumbs < 3 && e > 2.6 + A.crumbs * 1.1) { A.crumbs++; M.toss('koulouri', b.x, b.y, 34, b.s + 120, b.off * 0.3, 1); } } },
    /* The green parrots of Athens. They have learned the horn */
    papagaloi: { n: 18, egg: true, bend: 3, view: 40, near: 2.6, side: 60, lay(G, A) { A.at = lay.spot(G, A, 8, A.sd * (G.lim[A.i] + 46)); }, go(M, A) { A.t0 = M.t; M.say('horn', A); }, run(M, A) { if (A.t0 == null) return; const e = M.t - A.t0, n = Math.floor(e / 1.15); if (e > 1 && e < 8 && n !== A.n_) { A.n_ = n; M.say(n % 2 ? 'parrothorn' : 'parrot', M.R.me); } if (e > 1.5 && !A.off_) { A.off_ = true; M.glass('plumes2', 1); } } },
    /* Two and a half thousand years on her feet. Now she goes on holiday */
    karyatida: { n: 14, egg: true, bend: 3, view: 40, side: 104, near: 1.9, lay(G, A) { A.at = lay.spot(G, A, 7, A.sd * (G.lim[A.i] + 54)); }, go(M, A) { A.t0 = M.t; M.say('whistle', A); const G = M.G, p = lay.spot(G, A, 8, A.sd * (G.hw[A.i] - 6)); M.R.props.push({ kind: 'suitcase', x: A.at.x, y: A.at.y, a: 0.4, r: 10, v: 0, vx: (p.x - A.at.x) * 1.1, vy: (p.y - A.at.y) * 1.1, w: 1.5, moved: true, act: A, i: A.i }); M.ev.push(['shout', A.at.x, A.at.y - 130, 'Ταξί!', 'Taxi!']); } },
    /* From Marathon to Athens, as every year. He is still in time */
    fidippidis: { n: 20, egg: true, bend: 3, view: 40, near: 1.1, go(M, A) { const c = M.R.me; A.t0 = M.t; A.q = c.off > 0 ? -1 : 1; A.man = M.body({ kind: 'fidip', act: A, s: c.s - 230, off: c.off + A.q * 46, hl: 0, r: 0, solid: false, v: c.speed + 160, w: 0, turn: 0, die: M.t + 11 }); M.say('steps', c); },
      run(M, A) { const b = A.man; if (!b) return; const c = M.R.me, e = M.t - A.t0, d = ahead(M.G, c.s, b.s), h = M.G.hw[b.i] - 6, to = e < 1.4 ? -40 : e < 4.4 ? 26 : 26 + (e - 4.4) * 230; b.v = clamp(c.speed + (to - d) * 2.6, 60, 900); b.w = clamp((clamp(c.off + A.q * 46 * (e > 5.4 ? 0.2 : 1), -h, h) - b.off) * 4, -200, 200); if (e > 2.1 && !A.cry) { A.cry = true; M.say('nenikikamen', b); M.ev.push(['shout', b.x, b.y, 'Νενικήκαμεν!', 'We have won!']); } if (e > 5.2 && !A.gift) { A.gift = true; M.toss('laurel', b.x, b.y, 40, c.s + c.speed * 1.2, c.off * 0.5, 1.1); } } },
    /* Grandma lives in Athens now, near the children */
    giagia: { n: 12, egg: true, bend: 3, view: 40, near: 0.9, go(M, A) { const c = M.R.me; A.t0 = M.t; A.q = c.off > 0 ? -1 : 1; A.moped = M.body({ kind: 'moped', act: A, s: c.s - 330, off: c.off + A.q * 50, hl: 0, r: 0, solid: false, v: c.speed + 220, w: 0, turn: 0, granny: true, shopping: true, col: '#d8407f', die: M.t + 10 }); M.say('granny'); },
      run(M, A) { const b = A.moped; if (!b) return; const c = M.R.me, e = M.t - A.t0, d = ahead(M.G, c.s, b.s), h = M.G.hw[b.i] - 8, to = e < 3.6 ? 34 : 34 + (e - 3.6) * 260; b.v = clamp(c.speed + (to - d) * 2.2, 80, 950); b.w = clamp((clamp(c.off + A.q * (e > 4.4 ? 10 : 50), -h, h) - b.off) * 3, -180, 180); b.wheelie = e > 1.5 && e < 5.6; if (e > 1.7 && !A.hi) { A.hi = true; M.ev.push(['shout', b.x, b.y, 'Φάε κάτι!', 'Eat something!']); M.toss('koulouri', b.x, b.y, 24, c.s + c.speed * 1.1, c.off * 0.6, 1.1); } if (e > 4.6 && !A.kiss) { A.kiss = true; M.toss('flower', b.x, b.y, 24, c.s + c.speed * 1.2, c.off * 0.6, 1.2); } } },
    /* Solon waves his laws, Aristotle counts his arguments. Both think that you drive too fast */
    filosofoi: { n: 16, egg: true, bend: 3, view: 40, side: 116, near: 1.35, lay(G, A) { A.at = lay.spot(G, A, 8, A.sd * (G.lim[A.i] + 56)); }, wake(M, A) { A.next = 0; }, go(M, A) { A.t0 = M.t; M.say('grumble', A); M.ev.push(['shout', A.at.x, A.at.y - 130, 'Πιο σιγά, νεαρέ!', 'Slow down, young one!']); const G = M.G; row(3, (k) => M.toss('law', A.at.x, A.at.y, 46, (A.i + 9 + k * 3) * G.ds, A.sd * G.hw[A.i] * (0.5 - k * 0.4), 1.2 + k * 0.25)); }, run(M, A) { if (A.t0 == null && secs(M, A, 8) < 3.4 && !(A.next > M.t)) { A.next = M.t + 0.8; M.say('chatter', A); } } },
    /* Whatever passes: only the tassel moves */
    evzonas: { n: 14, egg: true, bend: 3, view: 40, side: 92, near: 2.4, lay(G, A) { A.at = lay.spot(G, A, 7, A.sd * (G.lim[A.i] + 46)); }, go(M, A) { A.t0 = M.t; M.say('tsarouchi', A); }, run(M, A) { if (A.t0 == null) return; if (!A.wind && secs(M, A, 7) < 0.05) { A.wind = M.t; M.say('whoosh', A); const G = M.G; row(4, (k) => M.toss('law', A.at.x + k * 9, A.at.y, 14, (A.i + 9 + k * 2.4) * G.ds, A.sd * G.hw[A.i] * (0.6 - k * 0.35), 1.3 + k * 0.2)); } } },
    /* Dionysus on his ledge. The jug was never his strength */
    dionysos: { n: 18, egg: true, bend: 3, view: 40, side: 100, near: 1.75, lay(G, A) { A.at = lay.spot(G, A, 5, A.sd * (G.lim[A.i] + 54)); }, go(M, A) { A.t0 = M.t; M.say('hiccup', A); const G = M.G; A.jug = M.body({ kind: 'jug', act: A, s: (A.i + 6) * G.ds, off: A.sd * (G.lim[A.i] + 16), hl: 0, r: 9, solid: false, v: 70, w: -A.sd * 92, turn: 0, h: 46, vh: 0 }); }, run(M, A, dt) { const b = A.jug; if (!b || b.dead) return; b.vh -= 420 * dt; b.h += b.vh * dt; if (b.h < 0) { b.h = 0; b.vh = Math.abs(b.vh) * 0.4; if (b.vh > 26) M.say('thud', b); } if (M.t - A.t0 > 1.35 && !A.broke) { A.broke = true; b.dead = true; M.bodies = M.bodies.filter((q) => q !== b); M.say('glass', b); M.ev.push(['land', 'wine', b.x, b.y]); M.lie('wine', b.x, b.y, M.G.ang[b.i], 78, 48, 30); A.spot = { x: b.x, y: b.y }; M.ev.push(['shout', A.at.x, A.at.y - 130, 'Αμάν, το κρασί!', 'Oh no, my wine!']); } } },
    /* Diogenes lives in his jar. The street lamp is broken again, so he uses his own */
    diogenis: { n: 14, egg: true, bend: 3, view: 40, side: 100, near: 1.9, lay(G, A) { A.at = lay.spot(G, A, 7, A.sd * (G.lim[A.i] + 54)); }, go(M, A) { A.t0 = M.t; M.say('zap', A); M.ev.push(['shout', A.at.x, A.at.y - 130, 'Ψάχνω άνθρωπο!', 'I seek a human!']); } },
    /* The owl of the coins looks after you, all the way around */
    koukouvagia: { n: 14, egg: true, bend: 3, view: 40, side: 84, near: 2.2, lay(G, A) { A.at = lay.spot(G, A, 7, A.sd * (G.lim[A.i] + 46)); }, go(M, A) { A.t0 = M.t; M.say('hoot', A); }, run(M, A) { if (A.t0 != null && !A.coin && secs(M, A, 7) < 0.35) { A.coin = true; M.say('hoot', A); const G = M.G, p = lay.spot(G, A, 11, A.sd * G.hw[A.i] * 0.4); M.R.props.push({ kind: 'owlcoin', x: p.x, y: p.y, a: 0, r: 12, v: 0, vx: 0, vy: 0, w: 2, moved: false, act: A, i: p.i }); } } },
  });
  THROWN.law = { r: 0, slow: 1, glass: null };
  Object.assign(STAGED, { lorry: 2, container: 2, tram: 2, rackets: 1, must: 1, runners: 1, gust: 1, deer: 2, trolley: 1, metro: 1, jam: 1, suds: 1, waiter: 1, pigeons: 1, confetti: 2, ropes: 2 });
  Object.assign(COURSES.athens, {
    plan: [
      [['lorry', 0.07], ['glaros', 0.2], ['ropes', 0.35], ['forklift', 0.49], ['container', 0.69], ['lorry', 0.86, { col: '#c94a35' }]],
      [['tram', 0.1], ['papagaloi', 0.25], ['rackets', 0.42], ['sand', 0.57], ['scooters', 0.71], ['tram', 0.87]],
      [['must', 0.05], ['karyatida', 0.165], ['vintage', 0.31], ['lowplane', 0.52], ['kegs', 0.68], ['must', 0.86]],
      [['runners', 0.05], ['fidippidis', 0.19], ['burst', 0.42], ['gust', 0.59], ['runners', 0.79]],
      [['mistbank', 0.06], ['deer', 0.19], ['rocks', 0.4], ['pines', 0.6], ['mistbank', 0.76], ['deer', 0.93]],
      [['jam', 0.06], ['mopeds', 0.2], ['holes', 0.33], ['flood', 0.46], ['giagia', 0.74], ['jam', 0.87]],
      [['trolley', 0.03], ['filosofoi', 0.146], ['pigeons', 0.31], ['metro', 0.55], ['oranges', 0.72], ['evzonas', 0.868]],
      [['steps', 0.1], ['taverna', 0.27], ['dionysos', 0.46], ['suds', 0.63], ['cats', 0.77], ['waiter', 0.9]],
      [['burst', 0.06], ['discus', 0.2], ['hurdles', 0.35], ['diogenis', 0.54], ['koukouvagia', 0.71], ['confetti', 0.9]],
    ],
    eggs: {
      glaros: ['Ο γλάρος πήρε ταξί', 'The gull took a taxi'], papagaloi: ['Οι παπαγάλοι της Αθήνας', 'The parrots of Athens'], karyatida: ['Η Καρυάτιδα πάει διακοπές', 'The Caryatid goes on holiday'], fidippidis: ['Ο Φειδιππίδης', 'Pheidippides'], giagia: ['Η γιαγιά ήρθε στην Αθήνα', 'Grandma came to Athens'],
      filosofoi: ['Ο Σόλωνας και ο Αριστοτέλης', 'Solon and Aristotle'], evzonas: ['Ο εύζωνας', 'The evzone'], dionysos: ['Ο Διόνυσος και η κανάτα', 'Dionysus and the jug'], diogenis: ['Ο Διογένης με το φανάρι', 'Diogenes and his lantern'], koukouvagia: ['Η κουκουβάγια', 'The owl'],
    },
    sea: [], gulls: [16, 22, 0, 0, 0, 0, 0, 0, 0], clock: [11, 1.04, 0.07, 0.5], help: 0.16, prizes: ['paneri', 'baoulo', 'amforeas', 2], pay: 4.6,
    into: { must: ['must', 0.5], juice: ['orange', 0.4], suds: ['suds', 0.8] },
    /* The words beside the signs, and the signs that only stand here (see SIGNS in marathon.js) */
    told: {
      lorry: ['Νταλίκα με την όπισθεν', 'Lorry reversing'], ropes: ['Τεντωμένα σχοινιά', 'Tight ropes'], container: ['Γερανός με κοντέινερ', 'Crane at work'], tram: ['Περνάει το τραμ', 'Tram crossing'], rackets: ['Ρακέτες στην παραλία', 'Beach rackets'], scooters: ['Πατίνια', 'Scooters'], must: ['Μούστος στον δρόμο', 'Grape must on the road'], vintage: ['Τρακτέρ με σταφύλια', 'Tractor with grapes'], lowplane: ['Χαμηλή πτήση', 'Low plane'],
      runners: ['Δρομείς του Μαραθωνίου', 'Marathon runners'], gust: ['Ριπές ανέμου', 'Gusts of wind'], mistbank: ['Ομίχλη', 'Mist'], deer: ['Ελάφια', 'Deer'], pines: ['Πέφτουν κουκουνάρια', 'Falling pine cones'], jam: ['Μποτιλιάρισμα', 'Traffic jam'], flood: ['Μπόρα, πλημμύρισε', 'Downpour, flooded lane'], trolley: ['Τρόλεϊ χωρίς κεραίες', 'Trolley off its wires'], pigeons: ['Περιστέρια', 'Pigeons'], metro: ['Έργα για το μετρό', 'Metro works'], oranges: ['Νεράντζια', 'Bitter oranges'],
      steps: ['Σκαλοπάτια, δίπλα ράμπα', 'Steps, ramp beside them'], suds: ['Σαπουνάδες από μπαλκόνι', 'Suds from a balcony'], waiter: ['Σερβιτόρος με δίσκο', 'Waiter with a tray'], hurdles: ['Εμπόδια', 'Hurdles'],
    },
  });
}

/* ---------- cars: 20 original cars, their numbers and their drawings ----------
   st: top speed, acceleration, grip, nitro, rough ground (0-100). mass: who pushes whom.
   An id stays as it is for ever, also when the name changes: saves and races with others know a car by it. */
const RARITY = ['common', 'rare', 'epic', 'legendary'];
const CARS = [
  { id: 'maistros', r: 0, st: [30, 30, 32, 30, 28], slide: 1.0, mass: 1, col: '#e8533f', trim: '#fff4df', name: ['Μαΐστρος', 'Maistros'], info: ['Ισορροπημένος, για όλες τις πίστες', 'Balanced, at home on every track'] },
  { id: 'sirokos', r: 0, st: [42, 24, 28, 32, 22], slide: 1.0, mass: 0.9, col: '#1f8a8c', trim: '#ffd15c', name: ['Σιρόκος', 'Sirokos'], info: ['Μεγάλη τελική, αργός στην εκκίνηση', 'High top speed, slow off the line'] },
  { id: 'graigos', r: 0, st: [24, 38, 36, 26, 30], slide: 0.92, mass: 1.05, col: '#f2b632', trim: '#2b3a55', name: ['Μπουρίνι', 'Squall'], info: ['Επιτάχυνση και κράτημα', 'Acceleration and grip'] },
  { id: 'trikyklo', r: 0, st: [22, 32, 34, 28, 34], slide: 1.18, mass: 0.8, col: '#4f7fd6', trim: '#f7efe0', name: ['Τρίκυκλο', 'Three-wheeler'], info: ['Στρίβει απότομα, γλιστράει πολύ', 'Turns sharply, slides a lot'] },
  { id: 'karveli', r: 0, st: [26, 34, 30, 36, 24], slide: 1.05, mass: 1.25, col: '#f7e3bd', trim: '#a8512f', name: ['Καρβέλι', 'The Loaf'], info: ['Φουρνιάρικο με μεγάλο ντεπόζιτο νίτρο', 'Bakery van with a big nitro tank'] },
  { id: 'moulari', r: 0, st: [28, 28, 30, 24, 46], slide: 1.0, mass: 1.3, col: '#6f8f4e', trim: '#e9dcc0', name: ['Μουλάρι', 'The Mule'], info: ['Αγροτικό, δεν φοβάται το χώμα', 'Farm pickup, not afraid of dirt'] },
  { id: 'tarifas', r: 1, st: [42, 38, 40, 36, 34], slide: 1.0, mass: 1.1, col: '#ffc83d', trim: '#22252e', name: ['Ταρίφας', 'The Cabbie'], info: ['Ξέρει κάθε στενό της πόλης', 'Knows every back street'] },
  { id: 'achinos', r: 1, st: [34, 42, 36, 30, 56], slide: 1.12, mass: 0.85, col: '#7a4bb0', trim: '#ffb545', name: ['Αχινός', 'Sea Urchin'], info: ['Μπάγκι για άμμο και λάσπη', 'Beach buggy for sand and mud'] },
  { id: 'pagotini', r: 1, st: [32, 34, 36, 60, 30], slide: 1.06, mass: 1.3, col: '#f7a8c4', trim: '#fffaf0', name: ['Παγωτίνι', 'Gelato'], info: ['Παγωτατζίδικο με τρελό νίτρο', 'Ice-cream van with wild nitro'] },
  { id: 'levantes', r: 1, st: [50, 38, 36, 38, 26], slide: 1.08, mass: 1, col: '#e0702c', trim: '#2a2028', name: ['Λεβάντες', 'Levantes'], info: ['Κουπέ του ’70, για μεγάλες ευθείες', 'Seventies coupe for long straights'] },
  { id: 'tzitziki', r: 1, st: [34, 50, 50, 32, 26], slide: 0.98, mass: 0.7, col: '#8fbf3f', trim: '#e8f5c8', name: ['Τζιτζίκι', 'Cicada'], info: ['Μικροσκοπικό, κολλάει στον δρόμο', 'Tiny, glued to the road'] },
  { id: 'pounentes', r: 2, st: [62, 46, 48, 48, 34], slide: 1.0, mass: 1.1, col: '#1c3f78', trim: '#f1f4f8', name: ['Πουνέντες', 'Pounentes'], info: ['Γκραν τουρισμό με ατέλειωτη τελική', 'Grand tourer with endless top speed'] },
  { id: 'tramountana', r: 2, st: [44, 52, 50, 38, 64], slide: 1.02, mass: 1.2, col: '#e9f1f7', trim: '#d6402f', name: ['Τραμουντάνα', 'Tramountana'], info: ['Θηρίο του χιονιού, περνάει από παντού', 'Snow beast, goes anywhere'] },
  { id: 'giagia', r: 2, st: [46, 58, 56, 46, 36], slide: 1.15, mass: 0.95, col: '#9fc6b8', trim: '#e8533f', name: ['Γιαγιά Τούρμπο', 'Turbo Granny'], info: ['Πλεκτό σεμεδάκι, κρυφό τούρμπο', 'Crochet on top, turbo underneath'] },
  { id: 'agoni', r: 2, st: [52, 42, 44, 60, 46], slide: 1.08, mass: 1.6, col: '#f1e6d2', trim: '#2b6cb8', name: ['Άγονη Γραμμή', 'Island Bus'], info: ['Λεωφορείο που δεν σταματάει σε στάση', 'The bus that skips every stop'] },
  { id: 'keravnos', r: 2, st: [60, 60, 38, 52, 32], slide: 1.15, mass: 1.25, col: '#2a2a34', trim: '#ffd23f', name: ['Κεραυνός', 'Thunderbolt'], info: ['Μυώδης και βαρύς, όλο παντιλίκια', 'Muscle, weight, always sideways'] },
  { id: 'argo', r: 3, st: [66, 56, 60, 58, 50], slide: 1.04, mass: 1.05, col: '#157f8f', trim: '#f3dfb6', name: ['Αργώ', 'Argo'], info: ['Αγωνιστικό με πλώρη καραβιού', 'A racer with the bow of a ship'] },
  { id: 'pigasos', r: 3, st: [72, 62, 58, 56, 42], slide: 1.0, mass: 0.95, col: '#fbfcff', trim: '#d9a53f', name: ['Πήγασος', 'Pegasus'], info: ['Φτερωτός, σχεδόν δεν πατάει κάτω', 'Winged, hardly touches the ground'] },
  { id: 'faethon', r: 3, st: [78, 58, 54, 64, 36], slide: 1.02, mass: 1, col: '#ffb01f', trim: '#c23d1e', name: ['Φαέθων', 'Phaethon'], info: ['Το άρμα του ήλιου, δύσκολο να το κρατήσεις', 'The chariot of the sun, hard to hold'] },
  { id: 'talos', r: 3, st: [58, 62, 60, 50, 62], slide: 1.0, mass: 1.45, col: '#b0713a', trim: '#59e0c8', name: ['Τάλως', 'Talos'], info: ['Χάλκινος γίγαντας, σπρώχνει τους πάντες', 'Bronze giant, shoves everyone aside'] },
];
CARS.push(...listOf('cars').map((c) => Object.assign({ ch: 2 }, c)));   // ch 2: a car of Athens. It is not in boxes, shops and races of the Island
const carBy = (id) => CARS.find((c) => c.id === id) || CARS[0];
const PARTS = ['engine', 'turbo', 'tyres', 'nitro', 'springs'];   // one part for each number in st
const PART_STEP = 4, PART_MAX = 10, TIER_MAX = 5;

/* The character of a car, beside its five numbers. 1 is what a middling car does.
   hold: how well its tyres hold sideways before they let go (1 when left out).
   turn: how much it turns for the same steering, bite: how quickly it answers, lift: how much more it turns in when the throttle is released, tail: how much the throttle opens a slide, slide: how freely it slides, brake: how hard it brakes.
   even: makes up for all that in top speed and acceleration, so that two cars with the same power are equally fast over a lap (test/ways.js). feel: what the garage says about it. */
const WAYS = {
  maistros: { turn: 1, bite: 1, lift: 1, tail: 1, slide: 1, brake: 1, feel: ['Ήρεμο και προβλέψιμο. Κάνει ό,τι του πεις.', 'Calm and predictable. It does as it is told.'] },
  sirokos: { hold: 0.94, turn: 0.965, bite: 0.858, lift: 1.251, tail: 1.315, slide: 1.14, brake: 0.928, feel: ['Πετάει στην ευθεία. Με γκάζι η ουρά ανοίγει εύκολα.', 'Flies on the straight. Throttle opens the tail easily.'] },
  graigos: { hold: 1.1, turn: 1.089, bite: 1.303, lift: 1.165, tail: 0.784, slide: 0.916, brake: 1.148, feel: ['Φεύγει σαν σφεντόνα και κρατιέται στη στροφή.', 'Leaves like a slingshot and holds on in the corner.'] },
  trikyklo: { hold: 0.88, turn: 1.258, bite: 1.545, lift: 1.616, tail: 1.233, slide: 1.363, brake: 0.724, feel: ['Στρίβει στο λεπτό, γλιστράει με το παραμικρό, φρενάρει αργά.', 'Turns at once, slides at anything, brakes late.'] },
  karveli: { hold: 0.93, turn: 0.931, bite: 0.672, lift: 0.771, tail: 0.926, slide: 1.212, brake: 0.75, feel: ['Βαρύ μπροστά. Στρίψε νωρίς και μην το πιέζεις στο φρένο.', 'Heavy in front. Turn early and do not ask much of the brakes.'] },
  moulari: { hold: 0.96, turn: 0.931, bite: 0.724, lift: 0.921, tail: 1.076, slide: 1, brake: 0.831, feel: ['Αργεί να στρίψει, αλλά στο χώμα δεν χάνει βήμα.', 'Slow to turn, but on dirt it never misses a step.'] },
  tarifas: { hold: 1.05, turn: 1.089, bite: 1.148, lift: 1.165, tail: 0.926, slide: 0.916, brake: 1.382, feel: ['Τα πιο δυνατά φρένα της γειτονιάς. Φρενάρει τελευταίος.', 'The strongest brakes in the neighbourhood. Brakes last.'] },
  achinos: { hold: 0.87, turn: 1.126, bite: 1.382, lift: 1.429, tail: 1.315, slide: 1.363, brake: 0.858, feel: ['Νευρικό και παιχνιδιάρικο, κάνει κύκλους γύρω από τη στροφή.', 'Nervous and playful, dances around the corner.'] },
  pagotini: { hold: 0.9, turn: 0.923, bite: 0.621, lift: 0.7, tail: 0.854, slide: 1.325, brake: 0.724, feel: ['Ταλαντεύεται σαν παγωτό. Το νίτρο του όμως δεν τελειώνει.', 'Sways like a scoop. But its nitro never ends.'] },
  levantes: { hold: 0.88, turn: 0.948, bite: 0.928, lift: 1.339, tail: 1.482, slide: 1.268, brake: 0.886, feel: ['Πισωκίνητο της παλιάς σχολής: το γκάζι στρίβει κι αυτό.', 'Old-school rear drive: the throttle steers too.'] },
  tzitziki: { hold: 1.24, turn: 1.238, bite: 1.8, lift: 1.165, tail: 0.524, slide: 0.759, brake: 1.225, feel: ['Αλλάζει κατεύθυνση αμέσως και σχεδόν δεν γλιστράει.', 'Changes direction at once and hardly slides.'] },
  pounentes: { hold: 1.04, turn: 0.931, bite: 0.79, lift: 0.921, tail: 1, slide: 1, brake: 1.148, feel: ['Σταθερό στις μεγάλες ταχύτητες, θέλει χώρο για να στρίψει.', 'Steady at high speed, needs room to turn.'] },
  tramountana: { hold: 1.22, turn: 1, bite: 0.928, lift: 1, tail: 0.65, slide: 0.916, brake: 1, feel: ['Τετρακίνηση: όσο γκάζι κι αν δώσεις, δεν φεύγει.', 'Four-wheel drive: give it all the throttle, it stays put.'] },
  giagia: { hold: 0.95, turn: 1.144, bite: 1.382, lift: 1.522, tail: 1.233, slide: 1.212, brake: 0.928, feel: ['Μόλις αφήσεις το γκάζι βουτάει στη στροφή.', 'Lift off and it dives into the corner.'] },
  agoni: { hold: 0.93, turn: 0.905, bite: 0.53, lift: 0.565, tail: 0.926, slide: 1.36, brake: 0.659, feel: ['Λεωφορείο. Σκέψου τη στροφή δύο φορές πριν έρθει.', 'A bus. Think of the corner twice before it comes.'] },
  keravnos: { hold: 0.88, turn: 0.914, bite: 0.79, lift: 1.165, tail: 1.837, slide: 1.461, brake: 0.831, feel: ['Όσο πατάς γκάζι, τόσο πάει με το πλάι.', 'The more throttle, the more sideways.'] },
  argo: { hold: 1.1, turn: 1.089, bite: 1.225, lift: 1, tail: 1, slide: 1, brake: 1.225, feel: ['Ακριβές σαν πυξίδα, με δυνατά φρένα.', 'Precise as a compass, with strong brakes.'] },
  pigasos: { hold: 1.1, turn: 1.144, bite: 1.545, lift: 1.251, tail: 0.716, slide: 0.916, brake: 1.382, feel: ['Ανάλαφρο, στρίβει με τη σκέψη και σταματάει αμέσως.', 'Light, turns at a thought and stops at once.'] },
  faethon: { hold: 0.92, turn: 1.035, bite: 1.148, lift: 1.522, tail: 1.657, slide: 1.325, brake: 1.148, feel: ['Γρήγορο και άγριο. Με πολύ γκάζι σε γυρίζει.', 'Fast and wild. Too much throttle and it comes around.'] },
  talos: { hold: 1.18, turn: 0.906, bite: 0.621, lift: 0.7, tail: 0.784, slide: 0.805, brake: 0.928, feel: ['Βαρύς και κολλημένος στον δρόμο. Δεν τον κουνάει κανείς.', 'Heavy and glued to the road. Nobody moves him.'] },
  niki: { hold: 1.06, turn: 1.089, bite: 1.303, lift: 1.165, tail: 0.926, slide: 1, brake: 1.225, feel: ['Κοφτερή παντού, με μεγάλη τελική.', 'Sharp everywhere, with a high top speed.'] },
  periptero: { hold: 0.9, turn: 0.923, bite: 0.621, lift: 0.771, tail: 1.076, slide: 1.325, brake: 0.75, feel: ['Ψηλό και βαρύ, γέρνει και γλιστράει στις στροφές.', 'Tall and heavy, leans and slides in the corners.'] },
  batis: { hold: 0.9, turn: 1.035, bite: 1, lift: 1.339, tail: 1.315, slide: 1.176, brake: 0.928, feel: ['Χαλαρό και γλιστερό, για μεγάλες ανοιχτές στροφές.', 'Loose and slippery, for long open corners.'] },
  kourelou: { hold: 0.9, turn: 1, bite: 0.858, lift: 1.339, tail: 1.154, slide: 1.212, brake: 0.79, feel: ['Κάθε κομμάτι τραβάει αλλού, αλλά το drift του είναι χαρά.', 'Every piece pulls its own way, but it drifts with joy.'] },
  penteli: { hold: 1.1, turn: 0.9, bite: 0.52, lift: 0.6, tail: 0.716, slide: 0.714, brake: 0.621, feel: ['Τέσσερις τόνοι. Φρέναρε από το προηγούμενο δημοτικό διαμέρισμα.', 'Four tons. Start braking one district earlier.'] },
  glafka: { hold: 1.12, turn: 1.071, bite: 1.148, lift: 1.081, tail: 0.854, slide: 0.868, brake: 1.179, feel: ['Κρατιέται αθόρυβα στη γραμμή της, νύχτα και μέρα.', 'Holds its line in silence, night and day.'] },
  laterna: { hold: 0.9, turn: 1.107, bite: 1.073, lift: 1.339, tail: 1.233, slide: 1.212, brake: 0.886, feel: ['Χορεύει στις στροφές, αρκεί να της αφήσεις το γκάζι.', 'Dances in the corners, if you ease the throttle.'] },
  katapeltis: { hold: 1.05, turn: 0.91, bite: 0.6, lift: 0.7, tail: 0.784, slide: 0.805, brake: 0.858, feel: ['Στρίβει αργά και γλιστράει λίγο. Σπρώχνει πολύ.', 'Turns slowly, slides little, shoves a lot.'] },
};
const EVEN = { sirokos: 0.9533, graigos: 1.0037, trikyklo: 0.9837, karveli: 1.0744, moulari: 1.0891, tarifas: 0.9413, achinos: 0.9868, pagotini: 1.1311, levantes: 0.9567, tzitziki: 0.939, pounentes: 0.9801, tramountana: 1.0227, giagia: 0.9473, agoni: 1.1586, keravnos: 0.9914, argo: 0.9363, pigasos: 0.8908, faethon: 0.9103, talos: 1.0653, katapeltis: 1.0836, batis: 0.9654, periptero: 1.0813, laterna: 0.9843, glafka: 0.9243, penteli: 1.1129, kourelou: 1, niki: 0.9129 };   // made by node test/ways.js --write
/* The same for the eyes: four bars, 0 to 1 */
const WAY_NAMES = [['Στρίψιμο', 'Turning'], ['Απόκριση', 'Response'], ['Γλίστρημα', 'Sliding'], ['Φρένα', 'Brakes']], wayBars = (id) => { const W = WAYS[id] || WAYS.maistros; return [(W.turn - 0.82) / 0.46, (W.bite - 0.4) / 1.45, (W.slide * W.tail / (W.hold || 1) - 0.35) / 2.6, (W.brake - 0.58) / 0.85].map((v) => clamp(v, 0.05, 1)); };
/* How far a number stands above or below the others of the same car: this is what makes a car a sprinter or a cruiser, at every power */
const leanOf = (st, i) => clamp(st[i] * 5 / st.reduce((a, b) => a + b, 0) - 1, -0.5, 1);

/* From the five numbers to what the physics uses */
function specFrom(car, st, look) {
  const l = look || {}, W = WAYS[car.id] || WAYS.maistros, even = EVEN[car.id] || 1;
  return {
    id: car.id, col: l.col || car.col, trim: l.trim || car.trim, decal: l.decal || '', dcol: l.dcol || '', smoke: l.smoke || '', flame: l.flame || '', slide: W.slide, mass: car.mass, st, bite: W.bite, lift: W.lift, tail: W.tail, brake: W.brake * (0.94 + st[2] * 0.0014),
    top: (0.95 + st[0] * 0.0017) * (1 + 0.2 * leanOf(st, 0)) * even, acc: (0.85 + st[1] * 0.006) * (1 + 0.55 * leanOf(st, 1)) * even, turn: (0.945 + st[2] * 0.0016) * W.turn, hold: (0.9 + st[2] * 0.004) * (1 + 0.2 * leanOf(st, 2)) * (W.hold || 1), tank: 0.85 + st[3] * 0.006, off: clamp(st[4] * 0.007, 0, 0.8),
  };
}
const statsOf = (car, own) => car.st.map((v, i) => v + (own ? own.parts[i] * PART_STEP + (own.tier - 1) * 1.5 : 0));
const powerOf = (st) => Math.round(st.reduce((a, b) => a + b, 0));
/* A computer driver's car: any body, brought to the wanted total */
function specAt(car, power, look) { const k = power / powerOf(car.st); return specFrom(car, car.st.map((v) => v * k), look); }

/* ---- drawings: seen from above, nose to the right, about 50 x 22 units ---- */
const SW = 80, SH = 52;
const SPRITES = {};   // Chapter 2: SPRITES[id](pen), the drawing of a car from above
function carSprite(s, scale) {
  const S = scale || 4, cv = newCanvas(SW * S, SH * S), g = cv.getContext('2d'), col = s.col, trim = s.trim, H = 'rgba(255,255,255,.35)', glass = '#1d2c40', tyre = '#1b1b22';
  g.scale(S, S); g.translate(SW / 2, SH / 2);
  const box = (x, y, w, h, r, f) => { g.fillStyle = f; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const sym = (x, y, w, h, r, f) => { box(x, -y - h, w, h, r, f); box(x, y, w, h, r, f); };
  const dot = (x, y, r, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
  const poly = (pts, f) => { g.fillStyle = f; g.beginPath(); for (const p of pts) g.lineTo(p[0], p[1]); g.closePath(); g.fill(); };
  const both = (pts, f) => { poly(pts, f); poly(pts.map((p) => [p[0], -p[1]]), f); };
  const line = (pts, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); for (const p of pts) g.lineTo(p[0], p[1]); g.stroke(); };
  const grad = (c, h) => { const q = g.createLinearGradient(0, -h / 2, 0, h / 2); q.addColorStop(0, shade(c, 0.24)); q.addColorStop(0.5, c); q.addColorStop(1, shade(c, -0.26)); return q; };
  /* Body from half an outline (y>0 side), mirrored. Decals are cut to its shape. */
  const shell = (half, c) => {
    const p = new Path2D(), pts = half.concat(half.slice().reverse().map((q) => [q[0], -q[1]])), n = pts.length;
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (!i) { const z = pts[n - 1]; p.moveTo((z[0] + a[0]) / 2, (z[1] + a[1]) / 2); } p.quadraticCurveTo(a[0], a[1], m[0], m[1]); }
    p.closePath(); g.lineWidth = 2; g.strokeStyle = shade(c || col, -0.52); g.stroke(p); g.fillStyle = grad(c || col, 22); g.fill(p); decal(p);
  };
  const slab = (x, w, h, r, c) => { const p = new Path2D(); p.roundRect(x, -h / 2, w, h, r); g.lineWidth = 2; g.strokeStyle = shade(c || col, -0.52); g.stroke(p); g.fillStyle = grad(c || col, h); g.fill(p); decal(p); };
  const decal = (p) => {
    if (!s.decal) return; const c = s.dcol || trim; g.save(); g.clip(p); g.fillStyle = c; g.strokeStyle = c;
    if (s.decal === 'stripe') g.fillRect(-40, -2.6, 80, 5.2);
    else if (s.decal === 'twin') { g.fillRect(-40, -4.6, 80, 3); g.fillRect(-40, 1.6, 80, 3); }
    else if (s.decal === 'sides') { g.fillRect(-40, -13, 80, 4.6); g.fillRect(-40, 8.4, 80, 4.6); }
    else if (s.decal === 'checker') { for (let x = -8; x < 8; x++) for (let y = -4; y < 4; y++) if ((x + y) & 1) g.fillRect(x * 3.6, y * 3.6, 3.6, 3.6); }
    else if (s.decal === 'flames') { for (const y of [-9, -4.5, 0, 4.5, 9]) { g.beginPath(); g.moveTo(32, y - 3.2); g.quadraticCurveTo(12, y - 4, 2 - Math.abs(y) * 0.4, y); g.quadraticCurveTo(12, y + 4, 32, y + 3.2); g.fill(); } }
    else if (s.decal === 'waves') { g.lineWidth = 2; for (let y = -12; y <= 12; y += 5) { g.beginPath(); for (let x = -34; x <= 34; x += 2) g.lineTo(x, y + Math.sin(x * 0.45) * 1.8); g.stroke(); } }
    else if (s.decal === 'meander') { g.lineWidth = 1.5; for (const q of [-1, 1]) { g.beginPath(); for (let x = -32; x < 32; x += 8) { for (const [u, v] of [[0, 11], [0, 5.4], [6, 5.4], [6, 9], [3, 9], [3, 7.4]]) g.lineTo(x + u, q * v); g.moveTo(x + 0, q * 11); g.lineTo(x + 8, q * 11); } g.stroke(); } }
    else if (s.decal === 'dots') { for (let x = -30; x <= 30; x += 7) for (let y = -10; y <= 10; y += 6.6) { g.beginPath(); g.arc(x + ((y / 6.6) & 1) * 3.5, y, 1.9, 0, TAU); g.fill(); } }
    else if (s.decal === 'half') g.fillRect(-40, 0, 80, 30);
    else if (s.decal === 'nose') g.fillRect(12, -20, 40, 40);
    else if (s.decal === 'zebra') { for (let x = -34; x < 40; x += 9) { g.beginPath(); g.moveTo(x, -14); g.lineTo(x + 4.5, -14); g.lineTo(x - 2, 14); g.lineTo(x - 6.5, 14); g.fill(); } }
    else if (s.decal === 'bolt') { g.beginPath(); for (const q of [[26, -9], [2, -2], [8, 1], [-24, 9], [-4, 3], [-9, 0]]) g.lineTo(q[0], q[1]); g.fill(); }
    g.restore();
  };
  const wheels = (x1, x2, y, w, h) => { sym(x1, y, w || 9, h || 4.2, 1.6, tyre); sym(x2, y, w || 9, h || 4.2, 1.6, tyre); };
  const lamps = (x, y, w, h, r) => { sym(x, y, w, h, r == null ? 1.6 : r, '#fff3b8'); }, tail = (x, y, w, h) => sym(x, y, w, h, 0.9, '#ff4030');
  if (SPRITES[s.id]) { SPRITES[s.id]({ g, s, col, trim, H, glass, tyre, box, sym, dot, poly, both, line, grad, shell, slab, wheels, lamps, tail }); return cv; }
  switch (s.id) {
    case 'sirokos':
      wheels(11, -20, 8.6); slab(-25, 50, 20.5, 9); box(-15, -7.4, 17, 14.8, 5, '#3a2a26'); box(-11, -6.4, 8, 5.4, 2, '#b06a40'); box(-11, 1, 8, 5.4, 2, '#b06a40');
      g.fillStyle = glass; g.beginPath(); g.moveTo(1, -8); g.quadraticCurveTo(6.5, 0, 1, 8); g.lineTo(-1, 7); g.quadraticCurveTo(3.5, 0, -1, -7); g.fill();
      if (!s.decal) { box(6, -2.2, 18, 1.5, 0.7, trim); box(6, 0.7, 18, 1.5, 0.7, trim); } lamps(20, 5, 3.4, 3.4); tail(-25, 5, 2, 3.2); dot(-6, -3.7, 2.9, '#ffdcb4'); dot(-6.8, -3.7, 2.7, trim); break;
    case 'graigos':
      wheels(11, -20, 8.6); slab(-24, 48, 21.5, 4); box(-15, -8.8, 25, 17.6, 3.5, glass); box(-10, -8.6, 13.5, 17.2, 3, shade(col, 0.12)); box(11, -6, 11, 5, 1, trim); box(11, 1, 11, 5, 1, trim); dot(-3.4, 0, 5.2, '#fffaf0'); dot(-3.4, 0, 2.4, trim);
      box(-27, -11, 4, 22, 1.4, trim); lamps(21, 6, 2.6, 3.8, 0.8); lamps(22.6, 1.5, 2, 3, 1); box(-14, -8.4, 22, 1.1, 0.5, H); break;
    case 'trikyklo':
      box(10, -3, 13, 6, 2, tyre); sym(-18, 9, 11, 5, 2, tyre); box(-25, -13, 27, 26, 3, shade(col, -0.45)); box(-23, -11, 23, 22, 2, '#a8794a');
      for (let y = -7; y <= 7; y += 4.6) line([[-23, y], [0, y]], 0.8, 'rgba(70,40,15,.5)');
      if (!s.empty) for (const [x, y, c] of [[-18, -5, '#ff9d2e'], [-13, 3, '#ff9d2e'], [-18, 4, '#ffb545'], [-9, -4, '#ffb545'], [-7, 5, '#ff9d2e'], [-13, -7, '#ff9d2e']]) dot(x, y, 3.3, c);
      shell([[1, 12], [14, 11.4], [23, 8], [27, 3]]); poly([[12, -8.5], [15.6, -4], [16.4, 0], [15.6, 4], [12, 8.5], [9, 7.5], [12, 0], [9, -7.5]], glass); box(1, -9, 8.5, 18, 2, trim); lamps(20, 3.4, 3, 2.6, 1.3); break;
    case 'karveli':
      wheels(12, -21, 9.2); slab(-26, 50, 22.5, 4); box(14, -9, 5, 18, 2, glass); box(-24, -9.6, 37, 19.2, 3, '#fffaf0'); box(-24, -9.6, 37, 19.2, 3, shade(col, 0.12)); lamps(21.5, 6, 2.6, 3.8, 1); tail(-26, 6.6, 2, 3);
      for (const x of [-17, -7, 3]) { g.save(); g.translate(x, 0); g.rotate(0.12); g.fillStyle = 'rgba(60,30,10,.3)'; g.beginPath(); g.ellipse(1, 1.4, 4.2, 7.6, 0, 0, TAU); g.fill(); g.fillStyle = '#b8702e'; g.beginPath(); g.ellipse(0, 0, 4.2, 7.6, 0, 0, TAU); g.fill(); g.fillStyle = '#e3a356'; g.beginPath(); g.ellipse(-0.6, -0.4, 3, 6, 0, 0, TAU); g.fill(); g.restore(); for (const y of [-3.4, 0, 3.4]) line([[x - 2, y - 1], [x + 1.6, y + 0.6]], 0.8, '#fbe0ac'); } break;
    case 'moulari':
      wheels(13, -20, 9.4, 10, 5); slab(-26, 52, 22, 5); box(-24.5, -8.8, 21, 17.6, 2, '#4a3a2c'); for (let x = -22; x < -4; x += 3.4) line([[x, -8], [x, 8]], 0.7, 'rgba(255,230,190,.18)'); box(-22, -7, 8, 6.4, 1, '#c9975e'); box(-13, 0.4, 8, 6.6, 1, '#c9975e'); for (const [x, y] of [[-20, -5], [-17, -3], [-16.4, -5.6], [-11, 2.4], [-8, 5], [-7.6, 2]]) dot(x, y, 1.5, '#4d5f2a');
      box(-2.5, -9, 15, 18, 3.5, glass); box(0, -8.6, 8, 17.2, 2.5, trim); lamps(22, 6, 2.8, 3.8, 1.8); box(24.4, -6, 2.4, 12, 1, '#7d8790'); tail(-26, 7, 1.8, 3); break;
    case 'tarifas':
      wheels(12, -21, 8.8); slab(-26, 51, 21.5, 6); box(-17, -8.8, 28, 17.6, 4.5, glass); box(-11, -8.4, 15, 16.8, 3, shade(col, 0.1)); for (let i = 0; i < 12; i++) for (const y of [-10.4, 8]) if ((i + (y > 0)) % 2) box(-22 + i * 3.4, y, 3.4, 2.2, 0, trim);
      box(-7, -5, 6, 10, 1.6, '#fffaf0'); box(-6, -3.8, 4, 7.6, 0.8, trim); lamps(21.4, 5.4, 3, 3.8); tail(-26, 5.6, 2, 3.6); box(-13.5, -8, 20, 1, 0.5, H); break;
    case 'achinos':
      sym(11, 9.4, 11, 6, 2.4, tyre); sym(-23, 8.8, 13, 7, 2.6, tyre); for (const x of [13, 16.5, 20]) sym(x, 10, 1, 4.8, 0.4, '#4a4a55'); for (const x of [-20.5, -16.5, -12.5]) sym(x, 9.4, 1.2, 6, 0.4, '#4a4a55'); line([[16, -11], [16, 11]], 2, '#59616d'); line([[-16, -11], [-16, 11]], 2.4, '#59616d');
      shell([[-20, 5], [-14, 8], [2, 8.4], [14, 6.4], [23, 4], [25, 1]]); box(-13, -6, 14, 12, 3, '#2a2028'); box(-9.6, -5, 6.4, 4.4, 1.6, trim); box(-9.6, 0.6, 6.4, 4.4, 1.6, trim); line([[-14, -7], [-14, 7], [2, 6], [2, -6], [-14, -7]], 1.7, '#e6eaee'); line([[-14, 0], [2, 0]], 1.4, '#e6eaee');
      box(-23, -3, 7, 6, 1.4, '#8a939c'); for (const y of [-2, 0, 2]) line([[-22, y], [-17.4, y]], 0.7, '#4a4a55'); for (let i = 0; i < 9; i++) line([[8, 0], [8 + Math.cos(i * 0.7) * 4.6, Math.sin(i * 0.7) * 4.6]], 1, trim); lamps(20.6, 2.6, 3, 2.8); break;
    case 'pagotini':
      wheels(12, -21, 9.2); slab(-26, 50, 23, 5); box(13.5, -9, 5.5, 18, 2, glass); box(-24, -9.8, 36, 19.6, 3, trim); for (let i = 0; i < 6; i++) box(-24 + i * 6, -9.8, 3, 19.6, 0, shade(col, 0.1)); lamps(21, 6, 2.8, 3.8); tail(-26, 6.6, 2, 3);
      poly([[-18, 0], [-2, -5.6], [-2, 5.6]], '#c98a45'); for (const q of [-3.4, 0, 3.4]) line([[-14 + Math.abs(q), q * 0.5], [-2, q]], 0.6, '#a06a2c'); dot(1, -3.4, 5, '#fff3d6'); dot(1, 3.4, 5, '#ff8fb0'); dot(5, 0, 5, '#8a5a3a'); dot(7, -1, 2, '#e8533f'); dot(0, -4.6, 1.4, 'rgba(255,255,255,.8)'); break;
    case 'levantes':
      wheels(12, -21, 8.6); shell([[-26, 8], [-22, 10.6], [-6, 10.4], [10, 10.6], [20, 9.4], [26, 6], [26.6, 1]]); poly([[3, -8.6], [8.6, -6], [9.6, 0], [8.6, 6], [3, 8.6], [0, 7.4], [2, 0], [0, -7.4]], glass); box(-9, -7.6, 10, 15.2, 3, shade(col, 0.1)); poly([[-9, -7.4], [-20, -6], [-20, 6], [-9, 7.4]], glass);
      for (let x = -18.4; x < -9; x += 2.6) line([[x, -6.2], [x, 6.2]], 1.2, shade(col, -0.15)); lamps(21.4, 4.6, 2.4, 3.6, 1); tail(-25.6, 2.4, 1.8, 6); box(-25, -8, 2.6, 16, 1, trim); if (!s.decal) { box(10, -1.6, 15, 1.2, 0.5, trim); box(10, 0.4, 15, 1.2, 0.5, trim); } break;
    case 'tzitziki':
      wheels(9, -16, 7.6, 8, 3.8); shell([[-19, 5], [-16, 9], [-2, 9.6], [12, 9], [19, 6], [20.6, 1]]); poly([[2, -7.6], [8.6, -5], [9.6, 0], [8.6, 5], [2, 7.6]], glass); both([[1, 1], [2, 8], [-9, 8.6], [-18, 4.6], [-14, 1]], 'rgba(232,245,200,.8)'); for (const q of [-1, 1]) { line([[1, q * 2], [-16, q * 4.4]], 0.7, shade(col, -0.35)); line([[-3, q * 2.4], [-8, q * 8]], 0.6, shade(col, -0.35)); line([[-8, q * 3.2], [-13, q * 7]], 0.6, shade(col, -0.35)); }
      dot(15.6, -6, 3.1, '#fff3b8'); dot(15.6, 6, 3.1, '#fff3b8'); dot(16.4, -6, 1.4, '#22252e'); dot(16.4, 6, 1.4, '#22252e'); line([[19, -2.4], [24.5, -5]], 0.8, '#22252e'); line([[19, 2.4], [24.5, 5]], 0.8, '#22252e'); break;
    case 'pounentes':
      wheels(12.5, -21, 8.8); shell([[-26, 6], [-23, 10.6], [-12, 11], [2, 9.8], [14, 10.6], [23, 8.4], [28, 4], [28.6, 1]]); poly([[0, -7.8], [5.4, -5.6], [6.8, 0], [5.4, 5.6], [0, 7.8], [-3, 6.8], [-1.6, 0], [-3, -6.8]], glass); g.fillStyle = shade(col, 0.1); g.beginPath(); g.ellipse(-8, 0, 7.6, 7, 0, 0, TAU); g.fill(); poly([[-13, -5.6], [-21, -3.6], [-21, 3.6], [-13, 5.6]], glass);
      if (!s.decal) { box(8, -3.4, 19, 1.8, 0.8, trim); box(8, 1.6, 19, 1.8, 0.8, trim); } both([[9, 8.8], [16, 8.6], [15, 9.8], [10, 10]], '#14202f'); lamps(22.4, 4.4, 3, 2.6, 1.3); tail(-26, 5, 2, 3.4); box(-26.4, -4, 1.6, 8, 0.8, trim); break;
    case 'tramountana':
      sym(10, 9.6, 12, 6, 2, tyre); sym(-22, 9.6, 12, 6, 2, tyre); for (const x of [12, 15, 18, -20, -17, -14]) sym(x, 9.6, 1.2, 6, 0.3, '#50535e'); shell([[-25, 8], [-22, 12], [-11, 12.2], [-7, 10], [7, 10], [10, 12.2], [20, 12], [25, 7], [26, 1]]); box(-14, -8.6, 24, 17.2, 4, glass); box(-10, -8.4, 14, 16.8, 3, shade(col, -0.04));
      sym(-22, 3, 26, 1.6, 0.8, trim); for (let i = 0; i < 6; i++) line([[-3, 0], [-3 + Math.cos(i * 1.047) * 3, Math.sin(i * 1.047) * 3]], 1, '#4a90d9'); box(5, -7.6, 3.4, 15.2, 1.4, '#22252e'); for (const y of [-5.6, -1.9, 1.9, 5.6]) dot(7.2, y, 1.6, '#fff3b8'); if (!s.decal) both([[11, 2], [24, 1.6], [23, 6], [12, 7]], trim); lamps(22.4, 6.4, 2.8, 4, 1); tail(-25, 7.4, 1.8, 3.4); box(-27, -9, 3, 18, 1, trim); break;
    case 'giagia':
      wheels(9, -17, 8.2, 8.4, 4); shell([[-20, 6], [-17, 10], [-2, 10.6], [12, 9.6], [20, 6.6], [22, 1]]); g.fillStyle = glass; g.beginPath(); g.ellipse(-3, 0, 12, 8.6, 0, 0, TAU); g.fill(); g.fillStyle = shade(col, 0.14); g.beginPath(); g.ellipse(-4, 0, 9, 8, 0, 0, TAU); g.fill();
      for (let i = 0; i < 12; i++) dot(-4 + Math.cos(i * TAU / 12) * 6.4, Math.sin(i * TAU / 12) * 6.4, 1.7, '#fffaf0'); dot(-4, 0, 6, '#fffaf0'); for (let i = 0; i < 8; i++) dot(-4 + Math.cos(i * TAU / 8) * 3.8, Math.sin(i * TAU / 8) * 3.8, 0.9, trim); dot(-4, 0, 1.7, trim); dot(15, -5.6, 2.4, '#fff3b8'); dot(15, 5.6, 2.4, '#fff3b8'); tail(-20, 4.4, 2, 3); box(-23.5, -3.4, 4, 2.4, 1, '#9aa3ad'); box(-23.5, 1, 4, 2.4, 1, '#9aa3ad'); dot(17.4, 0, 1.6, trim); break;
    case 'agoni':
      sym(14, 9.6, 9, 4.4, 1.6, tyre); sym(-23, 9.6, 9, 4.4, 1.6, tyre); slab(-30, 60, 24, 6); box(22, -9.6, 5.6, 19.2, 2.5, glass); sym(-27, 9.8, 48, 1.7, 0.6, trim); sym(-26, 8, 46, 1.4, 0.4, glass); box(-24, -7, 36, 14, 2, shade(col, -0.18)); for (const y of [-6.6, 6.6]) line([[-23, y], [11, y]], 1, '#8a6a4a');
      box(-22, -5.4, 9, 7, 1.2, '#a8512f'); box(-22, -2.6, 9, 1.2, 0, '#e3bd88'); box(-12, -5, 6, 10, 1.2, '#2b6cb8'); box(-10, -5, 1.2, 10, 0, '#cfe0f2'); box(-21, 2.2, 7, 3.4, 1, '#ffc83d'); box(-4.6, -5.4, 8, 5, 1.2, '#5f8a4a'); dot(0, 3, 3, '#e8533f'); dot(6, 2, 2.6, '#ff9d2e'); dot(7.4, -3, 2.6, '#c9975e'); lamps(27, 6.6, 2.8, 3.8, 1.4); tail(-30, 7, 2, 3.6); box(13.6, -6, 5, 12, 1.6, trim); break;
    case 'keravnos':
      sym(12, 9, 10, 5, 1.8, tyre); sym(-22, 9, 11, 5.4, 1.8, tyre); shell([[-26, 9], [-24, 11.6], [-10, 11.8], [0, 10.6], [14, 11.2], [24, 10], [27, 6], [27, 1]]); poly([[1, -9], [6.4, -7.4], [6.4, 7.4], [1, 9], [-2, 8], [-2, -8]], glass); box(-12, -8.4, 11, 16.8, 2.5, shade(col, 0.14)); poly([[-12, -7.6], [-19, -6.6], [-19, 6.6], [-12, 7.6]], glass); box(9, -3.6, 9, 7.2, 2, '#14141a'); box(10.4, -2.4, 5.6, 4.8, 1.4, '#8a939c');
      if (!s.decal) { g.fillStyle = trim; g.beginPath(); for (const q of [[24, 5.4], [14, 8.4], [15.6, 6.2], [7, 8.8], [16, 4.6], [15, 6]]) g.lineTo(q[0], q[1]); g.fill(); g.beginPath(); for (const q of [[24, -5.4], [14, -8.4], [15.6, -6.2], [7, -8.8], [16, -4.6], [15, -6]]) g.lineTo(q[0], q[1]); g.fill(); } lamps(24, 6, 2.2, 3.4, 1); tail(-26, 2.6, 1.8, 7); box(-27, -10, 2.6, 20, 1, trim); break;
    case 'argo':
      sym(11, 8.4, 9, 4.6, 1.6, tyre); sym(-22, 8.8, 11, 5.4, 1.8, tyre); shell([[-27, 7], [-24, 11.4], [-10, 11], [2, 7.4], [12, 9.6], [20, 7], [27, 3.4], [32, 0.6]]); for (const x of [-20, -15, -10, -5]) for (const q of [-1, 1]) line([[x, q * 9], [x - 5, q * 13.6]], 1.5, trim); poly([[10, -3.2], [14, 0], [10, 3.2], [-2, 4.4], [-8, 3], [-8, -3], [-2, -4.4]], glass); line([[-8, 0], [-27, 0]], 2.6, trim);
      for (const q of [-1, 1]) { dot(20, q * 4.2, 2.6, '#fffaf0'); dot(20.6, q * 4.2, 1.3, '#14304a'); line([[6, q * 5.8], [-10, q * 8.4], [-22, q * 8.6]], 1.2, trim); } box(-29, -11, 4, 22, 1.4, trim); tail(-26.6, 7, 1.6, 3); box(27, -0.8, 5, 1.6, 0.8, trim); break;
    case 'pigasos':
      sym(12, 8.8, 9, 4.6, 1.6, tyre); sym(-21, 9, 10, 5, 1.8, tyre); both([[4, 9], [-6, 12.6], [-20, 15.6], [-29, 15], [-24, 11], [-12, 8]], shade(col, -0.1)); for (const k of [0, 1, 2]) for (const q of [-1, 1]) line([[-6 - k * 5, q * (10.6 + k * 0.9)], [-20 - k * 3.4, q * (14.2 - k * 1.2)]], 1, trim); shell([[-26, 6], [-22, 9.6], [-8, 9.8], [4, 9], [15, 9.8], [24, 7], [30, 2.4], [30.6, 0.6]]);
      poly([[4, -6.6], [11, -3.6], [12.4, 0], [11, 3.6], [4, 6.6], [-4, 5.4], [-4, -5.4]], glass); box(-10, -5.4, 7, 10.8, 3, shade(col, -0.06)); poly([[-10, -4.6], [-20, -2.6], [-20, 2.6], [-10, 4.6]], glass); if (!s.decal) { line([[14, 0], [29, 0]], 1.4, trim); line([[-20, 0], [-26, 0]], 1.4, trim); } lamps(23.4, 3.8, 3.4, 1.8, 0.9); tail(-25.6, 4, 1.6, 4); break;
    case 'faethon':
      sym(12, 9, 9, 4.6, 1.6, tyre); sym(-22, 9.2, 10, 5, 1.8, tyre); shell([[-26, 8], [-25, 11.4], [-12, 11.2], [-2, 9], [12, 10.6], [22, 9.6], [29, 5], [30, 1]]); for (let i = -4; i <= 4; i++) { const a = i * 0.36; line([[8 + Math.cos(a) * 5.6, Math.sin(a) * 5.6], [8 + Math.cos(a) * (i % 2 ? 12 : 17), Math.sin(a) * (i % 2 ? 8 : 9)]], 1.5, trim); } dot(8, 0, 4.6, trim); dot(8, 0, 3.2, '#fff3b8');
      poly([[1, -7], [4, -4.6], [4.4, 0], [4, 4.6], [1, 7], [-7, 5.6], [-7, -5.6]], glass); box(-13, -5.6, 7, 11.2, 3, shade(col, 0.16)); for (const x of [-16, -18.6, -21.2]) line([[x, -5], [x, 5]], 1.2, shade(col, -0.4)); box(-29, -12, 3.6, 24, 1.4, trim); sym(-26, 6, 4, 1.4, 0.4, trim); lamps(24, 5, 3.4, 2.2, 1); tail(-26, 4, 1.6, 5); break;
    case 'talos':
      sym(10, 9.8, 12, 6, 1.6, tyre); sym(-23, 9.8, 13, 6, 1.6, tyre); slab(-26, 52, 24.5, 5); box(-24, -10.6, 14, 21.2, 2, shade(col, 0.1)); box(-9, -10.6, 14, 21.2, 2, shade(col, -0.08)); box(6, -10, 17, 20, 3, shade(col, 0.08)); for (const x of [-22, -12, -7, 3, 8, 21]) for (const y of [-8.8, 8.8]) dot(x, y, 0.95, shade(col, -0.45)); for (const x of [-9.4, 5.6]) line([[x, -10.4], [x, 10.4]], 1, shade(col, -0.5));
      poly([[7, -6.4], [12, -4.6], [12, 4.6], [7, 6.4]], '#17323a'); line([[9.6, -4], [9.6, 4]], 1.5, trim); dot(-2, 0, 5.4, shade(col, -0.45)); dot(-2, 0, 3.9, trim); dot(-2, 0, 2, '#eafffb'); line([[-6, 0], [-22, 0]], 1.4, trim); both([[23, 3], [29, 5], [29, 7], [23, 8.6]], shade(col, -0.3)); lamps(22, 4.6, 2.4, 3, 0.6); tail(-26, 6, 2, 4); break;
    default:   // maistros: small sixties hatchback
      wheels(11, -20, 8.6); slab(-23, 46, 21, 8); box(-15, -8.6, 26, 17.2, 5, glass); box(-11, -8.2, 15, 16.4, 4, trim); box(-10, -1.6, 13, 3.2, 1, col); lamps(18.5, 5, 3.6, 3.8, 1.9); tail(-23, 5.6, 2.2, 3); box(-14, -8.4, 22, 1.1, 0.5, H);
  }
  return cv;
}
const FRONT_WHEELS = { trikyklo: null, achinos: [16.5, 12.4, 5, 3], tramountana: [16, 12.6, 6, 3], agoni: [18.5, 11.8, 4.8, 2.1], tzitziki: [13, 9.6, 4, 1.9], giagia: [13, 10, 4.2, 2], talos: [16, 12.8, 6, 3], keravnos: [17, 11.6, 5, 2.4] };

/* ---------- data: career, bosses, boxes, missions, medals, league, looks. Every text is a pair [Greek, English]. ---------- */
const MODES = {
  race: { name: ['Αγώνας', 'Race'], icon: 'flag', tip: ['Όποιος τερματίσει πρώτος κερδίζει.', 'First across the line wins.'] },
  drift: { name: ['Drift', 'Drift'], icon: 'drift', tip: ['Μάζεψε πόντους με drift. Όσο δεν ακουμπάς τοίχο, η αλυσίδα ανεβαίνει ως το x5.', 'Score points by sliding. Stay off the walls and the chain climbs to x5.'] },
  elim: { name: ['Αποκλεισμός', 'Knockout'], icon: 'skull', tip: ['Κάθε 10 δευτερόλεπτα βγαίνει ο τελευταίος. Κερδίζει όποιος μείνει.', 'Every 10 seconds the last car is out. Whoever is left wins.'] },
  time: { name: ['Κόντρα στον χρόνο', 'Against the clock'], icon: 'clock', tip: ['Μόνος στην πίστα. Μετράει μόνο ο χρόνος.', 'Alone on the track. Only the time counts.'] },
  deliver: { name: ['Παράδοση', 'Delivery'], icon: 'crate', tip: ['Φτάσε στην ώρα σου. Κάθε γερό χτύπημα ρίχνει ένα κομμάτι από το φορτίο.', 'Arrive in time. Every hard knock drops a piece of the load.'] },
  coins: { name: ['Κυνήγι κερμάτων', 'Coin hunt'], icon: 'coin', tip: ['Μάζεψε όσα κέρματα προλάβεις μέχρι το τέρμα.', 'Grab as many coins as you can before the finish.'] },
  duel: { name: ['Μονομαχία', 'Duel'], icon: 'duel', tip: ['Εσύ και ο αρχηγός της περιοχής. Αν κερδίσεις, το αμάξι του γίνεται δικό σου.', 'You and the boss of the region. Win and the car is yours.'] },
  trial: { name: ['Χρονομέτρηση', 'Time trial'], icon: 'clock', tip: ['Ελεύθεροι γύροι δίπλα στο φάντασμα του καλύτερου γύρου σου.', 'Free laps next to the ghost of your best one.'] },
};

/* Goals for the third star. ok(result, value) */
const GOALS = {
  clean: { ok: (r, v) => r.n.walls <= v, text: (v) => [v ? `Μέχρι ${v} δυνατά χτυπήματα σε τοίχο` : 'Κανένα δυνατό χτύπημα σε τοίχο', v ? `At most ${v} hard wall hits` : 'No hard wall hits'] },
  drift: { ok: (r, v) => r.score >= v, text: (v) => [`Μάζεψε ${v} πόντους drift`, `Score ${v} drift points`] },
  chain: { ok: (r, v) => r.n.chain >= v, text: (v) => [`Κάνε αλυσίδα drift x${v}`, `Reach a x${v} drift chain`] },
  long: { ok: (r, v) => r.n.longest >= v, text: (v) => (v === 1 ? ['Κράτα ένα drift 1 δευτερόλεπτο', 'Hold one drift for 1 second'] : [`Κράτα ένα drift ${String(v).replace('.', ',')} δευτερόλεπτα`, `Hold one drift for ${v} seconds`]) },
  lead: { ok: (r) => !!r.n.lead, text: () => ['Τέλειωσε πρώτος τον 1ο γύρο', 'Lead at the end of lap 1'] },
  dry: { ok: (r) => r.n.nitro < 0.05, text: () => ['Τερμάτισε χωρίς νίτρο', 'Finish without using nitro'] },
  props: { ok: (r, v) => r.n.props >= v, text: (v) => [`Ρίξε ${v} αντικείμενα στην άκρη του δρόμου`, `Knock over ${v} things beside the road`] },
  draft: { ok: (r, v) => r.n.draft >= v, text: (v) => [`Μείνε ${v} δευτερόλεπτα στον αέρα κάποιου μπροστά σου`, `Stay ${v} seconds in another car's slipstream`] },
  gap: { ok: (r, v) => r.place === 1 && r.gap >= v, text: (v) => [`Κέρδισε με διαφορά ${v} δευτερολέπτων`, `Win by ${v} seconds`] },
};

/* Career: 8 regions with 7 events. [mode, track, laps, flags, third star goal, value] or, for modes with numbers, three limits.
   flags: r reverse, n night, w rain, g strong wind */
const REGIONS = [
  { id: 'harbour', name: ['Το λιμάνι', 'The harbour'], info: ['Εκεί που όλοι μαθαίνουν να στρίβουν με το πλάι.', 'Where everybody learns to turn sideways.'], power: 150, skill: 0.71, band: 1.8, map: 'limanaki', chest: ['kafasi', 'paneri', 'paneri'],
    events: [['race', 'limanaki', 3, '', 'long', 1], ['drift', 'ammoudia', 3, '', 700, 2000, 4000], ['race', 'ammoudia', 4, '', 'props', 3], ['elim', 'limanaki', 0, 'r', 'clean', 3], ['race', 'molos', 3, '', 'draft', 2], ['deliver', 'molos', 2, 'r', 58], ['duel', 'limanaki', 3, '', 'clean', 2, 'chain', 3]] },
  { id: 'grove', name: ['Ο ελαιώνας', 'The olive grove'], info: ['Χώμα, σκόνη και πρόβατα που δεν βιάζονται.', 'Dirt, dust and sheep in no hurry.'], power: 184, skill: 0.765, band: 1.6, map: 'xerolithia', chest: ['kafasi', 'paneri', 'baoulo'],
    events: [['race', 'elaionas', 3, '', 'chain', 3], ['drift', 'xerolithia', 2, '', 1100, 2700, 4800], ['race', 'liotrivi', 3, '', 'lead'], ['elim', 'xerolithia', 0, 'r', 'clean', 3], ['race', 'xerolithia', 3, 'w', 'drift', 1800], ['coins', 'elaionas', 2, 'r', 25, 38, 50], ['duel', 'liotrivi', 3, 'r', 'clean', 2, 'long', 1.4]] },
  { id: 'village', name: ['Η Χώρα', 'The village'], info: ['Άσπρα σπίτια, στενά σοκάκια, γιαγιάδες που σε κοιτάνε.', 'White houses, narrow lanes, grandmothers watching.'], power: 218, skill: 0.805, band: 1.4, map: 'chora', chest: ['kafasi', 'paneri', 'baoulo'],
    events: [['race', 'chora', 3, '', 'clean', 2], ['drift', 'kamara', 3, '', 900, 2200, 4200], ['race', 'kamara', 3, 'r', 'dry'], ['elim', 'myloi', 0, 'g', 'chain', 4], ['race', 'myloi', 4, 'g', 'draft', 3], ['deliver', 'chora', 2, 'r', 53], ['duel', 'kamara', 3, 'n', 'clean', 2, 'chain', 4]] },
  { id: 'cape', name: ['Νύχτα στο ακρωτήρι', 'Night on the cape'], info: ['Ο φάρος γυρίζει, το πανηγύρι κρατάει ως το πρωί.', 'The lighthouse turns, the fair goes on until morning.'], power: 250, skill: 0.838, band: 1.3, map: 'akrotiri', chest: ['paneri', 'paneri', 'baoulo'],
    events: [['race', 'faros', 3, '', 'long', 1.6], ['drift', 'panigyri', 3, '', 1200, 2700, 4800], ['race', 'akrotiri', 3, '', 'lead'], ['elim', 'panigyri', 0, 'r', 'clean', 3], ['race', 'panigyri', 3, '', 'props', 7], ['time', 'akrotiri', 2, 'rg', 46, 41.5, 38.5], ['duel', 'faros', 3, 'rw', 'clean', 2, 'drift', 2500]] },
  { id: 'city', name: ['Η πόλη', 'The city'], info: ['Άσφαλτος, διαβάσεις και ταξί που δεν σταματάνε.', 'Asphalt, zebra crossings and taxis that never stop.'], power: 278, skill: 0.852, band: 1.2, map: 'laiki', chest: ['paneri', 'paneri', 'baoulo'],
    events: [['race', 'plateia', 4, '', 'draft', 4], ['drift', 'laiki', 3, '', 1400, 3200, 6000], ['race', 'laiki', 3, 'r', 'clean', 2], ['elim', 'periferiakos', 0, '', 'drift', 2600], ['race', 'periferiakos', 4, 'n', 'chain', 5], ['coins', 'plateia', 3, 'r', 35, 50, 60], ['duel', 'laiki', 3, 'n', 'clean', 2, 'long', 1.8]] },
  { id: 'mountain', name: ['Το βουνό', 'The mountain'], info: ['Χιόνι, πάγος και σφυρίγματα από μακριά.', 'Snow, ice and a whistle from far away.'], power: 306, skill: 0.868, band: 1.1, map: 'xionodromiko', chest: ['paneri', 'baoulo', 'baoulo'],
    events: [['race', 'xionodromiko', 2, '', 'long', 2], ['drift', 'limni', 4, '', 2800, 5200, 7500], ['race', 'elatodasos', 3, '', 'clean', 3], ['elim', 'limni', 0, 'rg', 'props', 5], ['race', 'limni', 4, 'n', 'lead'], ['deliver', 'xionodromiko', 2, 'r', 74], ['duel', 'elatodasos', 3, 'rg', 'clean', 3, 'chain', 5]] },
  { id: 'ruins', name: ['Τα αρχαία', 'The ruins'], info: ['Κολόνες δυόμισι χιλιάδων χρόνων. Μην ακουμπήσεις τίποτα.', 'Columns two and a half thousand years old. Touch nothing.'], power: 334, skill: 0.88, band: 1.1, map: 'stadio', chest: ['paneri', 'baoulo', 'baoulo'],
    events: [['race', 'stadio', 3, '', 'draft', 4], ['drift', 'agora', 3, '', 1500, 3300, 6200], ['race', 'naos', 3, '', 'chain', 5], ['elim', 'agora', 0, 'rn', 'clean', 2], ['race', 'agora', 3, 'g', 'dry'], ['time', 'stadio', 2, 'r', 55, 51, 48.5], ['duel', 'naos', 3, 'r', 'clean', 2, 'drift', 3500]] },
  { id: 'volcano', name: ['Το ηφαίστειο', 'The volcano'], info: ['Το τέρμα του κόσμου. Από κάτω κάποιος χτυπάει ένα αμόνι.', 'The end of the world. Somebody below is hammering on an anvil.'], power: 362, skill: 0.896, band: 1, map: 'krateras', chest: ['baoulo', 'baoulo', 'amforeas'],
    events: [['race', 'kaldera', 3, '', 'lead'], ['drift', 'lava', 3, '', 1700, 3800, 7000], ['race', 'lava', 3, '', 'clean', 2], ['elim', 'kaldera', 0, 'rn', 'drift', 3000], ['race', 'krateras', 3, '', 'gap', 2], ['deliver', 'kaldera', 2, 'rg', 47], ['duel', 'krateras', 3, 'n', 'clean', 2, 'chain', 5]] },
];
for (const g of GROUPS) REGIONS.push(Object.assign({ id: g.id }, g.region));
const EVENT_POWER = 3.5, EVENT_SKILL = 0.004;   // each event of a region asks for a little more
const CARGO = 5;

/* Bosses. face: see faces in art.js */
const BOSSES = [
  { car: 'sirokos', col: '#0f5a6e', trim: '#ff8a3c', name: ['Σαργός', 'Sargos'], job: ['ψαράς', 'fisherman'], face: { skin: '#d99a6c', hair: '#5a4a44', hat: 'cap', hatCol: '#14304a', stache: 1, eyes: 'squint', shirt: '#2b6cb8', stripe: 1 },
    hi: ['Τα ψάρια ξυπνάνε στις πέντε. Εσύ;', 'Fish get up at five. Do you?'], lose: ['Μου ξέφυγες σαν χέλι. Πάρε τον Σιρόκο, τον αξίζεις.', 'You slipped away like an eel. Take the Sirokos, you earned it.'], win: ['Πρώτα μαθαίνεις τη θάλασσα, μετά το τιμόνι.', 'First you learn the sea, then the wheel.'] },
  { car: 'moulari', col: '#c9b02e', trim: '#4d5f2a', name: ['Θεία Λεμονιά', 'Aunt Lemonia'], job: ['παραγωγός λαδιού', 'olive oil maker'], face: { skin: '#e3ad84', hair: '#8a7a70', hat: 'scarf', hatCol: '#ffd23f', eyes: 'dot', cheeks: 1, shirt: '#7d8f55' },
    hi: ['Έλα να σε κεράσω. Σκόνη.', 'Come, let me treat you. To dust.'], lose: ['Μπράβο, παιδί μου! Πάρε το Μουλάρι και ένα μπουκάλι λάδι.', 'Well done, my child! Take the Mule and a bottle of oil.'], win: ['Θέλεις λίγο ψωμάκι ακόμα. Ξαναέλα.', 'You need a little more bread. Come again.'] },
  { car: 'giagia', col: '#9fc6b8', trim: '#e8533f', name: ['Κυρα-Μερόπη', 'Kyra-Meropi'], job: ['γιαγιά, 81 ετών', 'grandmother, 81'], face: { skin: '#ecc3a2', hair: '#e8e8ea', hat: 'bun', eyes: 'dot', glasses: 1, cheeks: 1, shirt: '#5c3a78' },
    hi: ['Το σεμεδάκι το έπλεξα εγώ. Το τούρμπο επίσης.', 'I crocheted the doily myself. The turbo too.'], lose: ['Θα κρυώσεις με τόση ταχύτητα. Πάρ’ το, αλλά να τρως.', 'Mind you do not catch a cold at that speed. Take it, but eat.'], win: ['Να πάρεις και μια ζακέτα την άλλη φορά.', 'Bring a cardigan next time.'] },
  { car: 'keravnos', col: '#26303f', trim: '#ffe28a', name: ['Ο Φαροφύλακας', 'The Lighthouse Keeper'], job: ['δεν κοιμάται ποτέ', 'never sleeps'], face: { skin: '#d8a27c', hair: '#dfe3e8', hat: 'captain', hatCol: '#14304a', beard: 1, eyes: 'squint', shirt: '#22252e' },
    hi: ['Σε βλέπω κάθε δώδεκα δευτερόλεπτα.', 'I see you every twelve seconds.'], lose: ['Πρώτη φορά κάποιος πέρασε πιο γρήγορα από το φως μου. Ο Κεραυνός είναι δικός σου.', 'First time anyone outran my light. The Thunderbolt is yours.'], win: ['Στο σκοτάδι κερδίζει όποιος ξέρει τον δρόμο.', 'In the dark, whoever knows the road wins.'] },
  { car: 'tarifas', col: '#ffc83d', trim: '#22252e', name: ['Μάκης ο Ταρίφας', 'Makis the Cabbie'], job: ['ταξιτζής, 32 χρόνια', 'cab driver for 32 years'], face: { skin: '#d6976a', hair: '#2a1c18', hat: 'flat', hatCol: '#6b5a48', stache: 1, eyes: 'shades', shirt: '#fffaf0' },
    hi: ['Κέντρο δεν πάω. Εκτός αν είναι για αγώνα.', 'I do not go downtown. Unless it is a race.'], lose: ['Κράτα τα ρέστα. Κράτα και το ταξί.', 'Keep the change. Keep the cab too.'], win: ['Από εδώ κόβω δρόμο, δεν το ξέρει κανείς.', 'I know a shortcut here. Nobody else does.'] },
  { car: 'tramountana', col: '#dfe8ef', trim: '#3a6a4a', name: ['Ο Τσοπάνης', 'The Shepherd'], job: ['300 πρόβατα, ένα αμάξι', '300 sheep, one car'], face: { skin: '#cf8f63', hair: '#4a3024', hat: 'hood', hatCol: '#7a5a42', beard: 1, eyes: 'dot', cheeks: 1, shirt: '#a88a68' },
    hi: ['Άμα χιονίσει, εμείς εδώ δεν βάζουμε αλυσίδες. Βάζουμε μυαλό.', 'When it snows we do not use chains up here. We use our heads.'], lose: ['Τέτοιο γλίστρημα μόνο το κριάρι μου κάνει. Χάρισμά σου η Τραμουντάνα.', 'Only my ram slides like that. The Tramountana is yours.'], win: ['Άκου τον πάγο. Μιλάει.', 'Listen to the ice. It talks.'] },
  { car: 'argo', col: '#157f8f', trim: '#f3dfb6', name: ['Η Καθηγήτρια', 'The Professor'], job: ['αρχαιολόγος', 'archaeologist'], face: { skin: '#e8b892', hair: '#6a3a24', hat: 'long', eyes: 'dot', glasses: 1, laurel: 1, shirt: '#c96a3a' },
    hi: ['Η Αργώ έκανε το πρώτο drift στην ιστορία. Έχω αποδείξεις.', 'The Argo made the first drift in history. I have proof.'], lose: ['Θα γράψω εργασία για αυτή τη στροφή. Η Αργώ σου ανήκει.', 'I will write a paper about that corner. The Argo belongs to you.'], win: ['Η ιστορία επαναλαμβάνεται. Κι εσύ θα επαναλάβεις τον αγώνα.', 'History repeats itself. So will you, this race.'] },
  { car: 'talos', col: '#a5642e', trim: '#59e0c8', name: ['Ήφαιστος', 'Hephaestus'], job: ['σιδεράς', 'blacksmith'], face: { skin: '#b8704a', hair: '#2a1410', hat: 'band', hatCol: '#e8533f', beard: 2, eyes: 'glow', shirt: '#3d3238' },
    hi: ['Τον Τάλω τον έφτιαξα με τα χέρια μου. Εσένα ποιος σε έφτιαξε;', 'I built Talos with my own hands. Who built you?'], lose: ['Χα! Τέτοια φλόγα έχω να δω από τον καιρό του Προμηθέα. Πάρ’ τον.', 'Ha! I have not seen such fire since Prometheus. Take him.'], win: ['Το σίδερο θέλει κι άλλο ζέσταμα.', 'This iron needs more heat.'] },
];

for (const g of GROUPS) BOSSES.push(g.boss);

/* Computer drivers of ordinary races */
const DRIVERS = [['Ρηνιώ', 'Rinio'], ['Μπάμπης', 'Babis'], ['Φρόσω', 'Frosso'], ['Στάθης', 'Stathis'], ['Μαριγώ', 'Marigo'], ['Κοσμάς', 'Kosmas'], ['Ζαμπέτα', 'Zabeta'], ['Λευτέρης', 'Lefteris'], ['Ανθή', 'Anthi'], ['Θρασύβουλος', 'Thrasos'], ['Πίτσα', 'Pitsa'], ['Νικηφόρος', 'Nikiforos'], ['Δέσπω', 'Despo'], ['Αντρίκος', 'Andrikos'], ['Βιολέτα', 'Violeta'], ['Μήτσος', 'Mitsos'], ['Ουρανία', 'Ourania'], ['Τζίμης', 'Jimmy'], ['Γαρυφαλλιά', 'Garyfallia'], ['Σπυράκος', 'Spyrakos'], ['Ευτέρπη', 'Efterpi'], ['Παναής', 'Panais'], ['Χαρίκλεια', 'Chariklia'], ['Μανωλιός', 'Manolios'], ['Τασούλα', 'Tasoula'], ['Περικλής', 'Periklis'], ['Λουλού', 'Loulou'], ['Σταμάτης', 'Stamatis'], ['Κατίγκω', 'Katigo'], ['Αριστείδης', 'Aristidis']];

/* ---- boxes. odds: chance of each rarity for one stack of cards, in percent. sure: the first stack is at least this rare. ---- */
const BOXES = {
  kafasi: { name: ['Καφάσι', 'Crate'], coins: [60, 120], stacks: 2, odds: [78, 19, 3, 0], size: [[2, 3], [1, 2], [1, 1], [1, 1]], look: 8, eyes: [0, 1] },
  paneri: { name: ['Πανέρι', 'Basket'], coins: [200, 350], stacks: 3, odds: [58, 33, 8, 1], size: [[5, 8], [3, 5], [2, 2], [1, 1]], sure: 1, look: 20, eyes: [2, 3], price: 25 },
  baoulo: { name: ['Μπαούλο', 'Trunk'], coins: [600, 900], stacks: 4, odds: [46, 34, 17, 3], size: [[12, 16], [7, 10], [4, 6], [2, 2]], sure: 2, look: 60, eyes: [6, 10], price: 70 },
  amforeas: { name: ['Αμφορέας', 'Amphora'], coins: [1500, 2200], stacks: 5, odds: [34, 34, 24, 8], size: [[25, 30], [14, 18], [8, 10], [4, 6]], sure: 3, look: 100, eyes: [20, 20], price: 180 },
};
const BOX_IDS = Object.keys(BOXES), FREE_HOURS = 4, WINS_FOR_BOX = 3;
const UNLOCK = [6, 10, 14, 18];                                      // cards to get a car, by rarity
const TIERS = [[10, 20, 34, 52], [7, 14, 25, 40], [5, 10, 19, 32], [4, 8, 14, 24]];   // cards for tier 2, 3, 4, 5
const TIER_COST = [[150, 400, 1000, 2200], [250, 650, 1500, 3200], [400, 1000, 2200, 4500], [600, 1500, 3200, 6500]];
const PART_COST = [90, 125, 180, 250], PART_GROW = 1.26, SPARE = [8, 18, 40, 90];     // SPARE: coins for a card that is no longer needed
const partCost = (r, n) => Math.round(PART_COST[r] * Math.pow(PART_GROW, n) / 5) * 5;
const PART_NAMES = { engine: ['Κινητήρας', 'Engine'], turbo: ['Τούρμπο', 'Turbo'], tyres: ['Λάστιχα', 'Tyres'], nitro: ['Νίτρο', 'Nitro'], springs: ['Ανάρτηση', 'Suspension'] };
const STAT_NAMES = [['Τελική', 'Top speed'], ['Επιτάχυνση', 'Acceleration'], ['Κράτημα', 'Grip'], ['Νίτρο', 'Nitro'], ['Εκτός δρόμου', 'Off-road']];
const RARITY_NAMES = [['Κοινό', 'Common'], ['Σπάνιο', 'Rare'], ['Επικό', 'Epic'], ['Θρυλικό', 'Legendary']], RARITY_COL = ['#7f95a8', '#2b8fd0', '#a24bd6', '#f0961c'];

/* ---- looks. c: price in coins, e: price in eye beads, how: earned in another way ---- */
const PAINTS = [
  { id: '', name: ['Εργοστασιακό', 'Factory'] }, { id: 'tomata', col: '#e2412f', trim: '#fff4df', c: 150, name: ['Ντομάτα', 'Tomato'] }, { id: 'aigaio', col: '#1668b8', trim: '#ffffff', c: 150, name: ['Αιγαίο', 'Aegean'] }, { id: 'lemoni', col: '#ffd53a', trim: '#3d5a2a', c: 150, name: ['Λεμόνι', 'Lemon'] },
  { id: 'elia', col: '#7d8c3a', trim: '#f0ead0', c: 250, name: ['Ελιά', 'Olive'] }, { id: 'menta', col: '#93dcc0', trim: '#1f5a4c', c: 250, name: ['Μέντα', 'Mint'] }, { id: 'keramidi', col: '#b5562f', trim: '#ffe2bf', c: 250, name: ['Κεραμίδι', 'Roof tile'] }, { id: 'syko', col: '#5c3a78', trim: '#d8f08a', c: 400, name: ['Σύκο', 'Fig'] },
  { id: 'vouka', col: '#d8347f', trim: '#ffe9f3', c: 400, name: ['Μπουκαμβίλια', 'Bougainvillea'] }, { id: 'afros', col: '#3cc0b4', trim: '#06363c', c: 400, name: ['Αφρός', 'Sea foam'] }, { id: 'nyxta', col: '#1c2746', trim: '#ffd76a', c: 700, name: ['Νύχτα', 'Night'] }, { id: 'heliovasilema', col: '#ff7d3a', trim: '#6a1f4a', c: 700, name: ['Ηλιοβασίλεμα', 'Sunset'] },
  { id: 'marmaro', col: '#f4f1ea', trim: '#8a9aa8', e: 12, name: ['Μάρμαρο', 'Marble'] }, { id: 'lava', col: '#35262c', trim: '#ff6a2c', e: 18, name: ['Λάβα', 'Lava'] }, { id: 'xalkos', col: '#a9672f', trim: '#6fe0c8', e: 18, name: ['Χαλκός', 'Bronze'] }, { id: 'xrysafi', col: '#dfa62a', trim: '#fff6d0', how: ['Επίπεδο 20', 'Level 20'], lvl: 20, name: ['Χρυσάφι', 'Gold'] },
];
const DECALS = [
  { id: '', name: ['Χωρίς σχέδιο', 'Plain'] }, { id: 'stripe', c: 120, name: ['Ρίγα', 'Stripe'] }, { id: 'twin', c: 120, name: ['Διπλή ρίγα', 'Twin stripes'] }, { id: 'sides', c: 180, name: ['Πλαϊνά', 'Sides'] }, { id: 'nose', c: 180, name: ['Μύτη', 'Nose'] }, { id: 'half', c: 250, name: ['Μισό μισό', 'Half and half'] },
  { id: 'dots', c: 350, name: ['Βούλες', 'Dots'] }, { id: 'zebra', c: 350, name: ['Διάβαση', 'Zebra'] }, { id: 'waves', c: 450, name: ['Κύματα', 'Waves'] }, { id: 'checker', c: 450, name: ['Σκακιέρα', 'Checkers'] }, { id: 'flames', e: 10, name: ['Φλόγες', 'Flames'] }, { id: 'bolt', e: 14, name: ['Αστραπή', 'Bolt'] }, { id: 'meander', how: ['Νίκησε την Καθηγήτρια', 'Beat the Professor'], boss: 6, name: ['Μαίανδρος', 'Meander'] },
];
const DECAL_COLS = ['', '#fffaf0', '#22252e', '#ffc83d', '#e8533f', '#2b8fd0', '#5fc06a', '#d8347f'];
const SMOKES = [
  { id: '', name: ['Κανονικός', 'Plain'] }, { id: '255,170,205', c: 300, name: ['Ροζ', 'Pink'] }, { id: '130,205,255', c: 300, name: ['Γαλάζιος', 'Sky'] }, { id: '255,226,120', c: 300, name: ['Λεμονής', 'Lemon'] }, { id: '160,230,150', c: 500, name: ['Πράσινος', 'Green'] }, { id: '196,160,255', c: 500, name: ['Βιολετί', 'Violet'] }, { id: '255,160,90', e: 10, name: ['Πορτοκαλής', 'Orange'] }, { id: '60,56,70', e: 10, name: ['Μαύρος', 'Black'] },
];
const FIRES = [
  { id: '', name: ['Κανονική', 'Plain'] }, { id: 'blue', c: 400, name: ['Γαλάζια', 'Blue'] }, { id: 'green', c: 400, name: ['Πράσινη', 'Green'] }, { id: 'pink', c: 600, name: ['Ροζ', 'Pink'] }, { id: 'white', e: 12, name: ['Λευκή', 'White'] }, { id: 'gold', how: ['Επίπεδο 30', 'Level 30'], lvl: 30, name: ['Χρυσή', 'Gold'] },
];
const LOOKS = { paint: PAINTS, decal: DECALS, smoke: SMOKES, flame: FIRES };
const LOOK_NAMES = { paint: ['Χρώμα', 'Paint'], decal: ['Σχέδιο', 'Pattern'], smoke: ['Καπνός', 'Smoke'], flame: ['Φλόγα νίτρο', 'Nitro flame'] };

/* ---- counters that missions and medals read. [text for n] ---- */
const TASKS = {
  races: (n) => [`Τρέξε ${n} αγώνες`, `Run ${n} races`], wins: (n) => [`Κέρδισε ${n} αγώνες`, `Win ${n} races`], podium: (n) => [`Βγες στην πρώτη τριάδα ${n} φορές`, `Finish in the top three ${n} times`], drift: (n) => [`Μάζεψε ${num(n)} πόντους drift`, `Score ${num(n)} drift points`],
  chain4: (n) => [`Φτάσε αλυσίδα x4 σε ${n} αγώνες`, `Reach a x4 chain in ${n} races`], nitro: (n) => [`Άναψε νίτρο για ${n} δευτερόλεπτα`, `Burn nitro for ${n} seconds`], props: (n) => [`Ρίξε ${n} αντικείμενα`, `Knock over ${n} things`], clean: (n) => (n === 1 ? ['Τερμάτισε έναν αγώνα χωρίς δυνατό χτύπημα', 'Finish a race without a hard hit'] : [`Τερμάτισε ${n} αγώνες χωρίς δυνατό χτύπημα`, `Finish ${n} races without a hard hit`]),
  laps: (n) => [`Κάνε ${n} γύρους`, `Drive ${n} laps`], stars: (n) => [`Κέρδισε ${n} αστέρια στην καριέρα`, `Earn ${n} career stars`], ups: (n) => [`Κάνε ${n} βελτιώσεις στο γκαράζ`, `Buy ${n} upgrades`], boxes: (n) => [`Άνοιξε ${n} κουτιά`, `Open ${n} boxes`], draft: (n) => [`Μείνε ${n} δευτερόλεπτα στον αέρα άλλων`, `Spend ${n} seconds in slipstreams`],
  perfect: (n) => [`Κάνε ${n} τέλειες εκκινήσεις`, `Make ${n} perfect starts`], league: (n) => [`Τρέξε ${n} αγώνες λίγκας`, `Run ${n} league races`], trials: (n) => [`Κάνε ${n} γύρους χρονομέτρησης`, `Drive ${n} time trial laps`], km: (n) => [`Κάνε ${n} χιλιόμετρα`, `Drive ${n} kilometres`],
};
const DAILY_POOL = [['races', 4], ['wins', 2], ['podium', 3], ['drift', 8000], ['chain4', 3], ['nitro', 40], ['props', 15], ['clean', 1], ['laps', 12], ['ups', 2], ['boxes', 2], ['draft', 12], ['perfect', 2], ['league', 2], ['trials', 4], ['km', 12]];
const WEEKLY_POOL = [['races', 25], ['wins', 12], ['drift', 60000], ['nitro', 260], ['props', 90], ['clean', 6], ['laps', 80], ['ups', 12], ['boxes', 10], ['draft', 80], ['perfect', 10], ['league', 12], ['km', 80]];

/* ---- medals: three levels each ---- */
const MEDALS = [
  ['races', [10, 100, 500], ['Μεροκάματο', 'Day job'], ['αγώνες', 'races']], ['wins', [5, 50, 250], ['Πρωτιές', 'First places'], ['νίκες', 'wins']], ['stars', [20, 80, 168], ['Αστεράτος', 'Starry'], ['αστέρια καριέρας', 'career stars']], ['bosses', [1, 4, 8], ['Αρχηγοί', 'Bosses'], ['αρχηγοί νικημένοι', 'bosses beaten']],
  ['cars', [4, 12, 20], ['Συλλέκτης', 'Collector'], ['αμάξια', 'cars']], ['drift', [25000, 250000, 1500000], ['Με το πλάι', 'Sideways'], ['πόντοι drift', 'drift points']], ['longest', [2, 3, 4], ['Δεν λέει να τελειώσει', 'Never-ending'], ['δευτερόλεπτα σε ένα drift', 'seconds in one drift']], ['chain5', [1, 25, 150], ['Αλυσίδα', 'Chain'], ['αγώνες με αλυσίδα x5', 'races with a x5 chain']],
  ['nitro', [60, 600, 3000], ['Μπουκάλα', 'Bottle'], ['δευτερόλεπτα νίτρο', 'seconds of nitro']], ['draft', [30, 300, 1500], ['Στον αέρα του άλλου', 'Slipstream'], ['δευτερόλεπτα πίσω από άλλους', 'seconds behind others']], ['perfect', [3, 40, 200], ['Φωτιά στο φανάρι', 'Lights out'], ['τέλειες εκκινήσεις', 'perfect starts']], ['clean', [3, 25, 120], ['Ούτε γρατζουνιά', 'Not a scratch'], ['καθαροί αγώνες', 'clean races']],
  ['props', [50, 500, 2500], ['Συγγνώμη!', 'Sorry!'], ['αντικείμενα κάτω', 'things knocked over']], ['km', [50, 500, 2500], ['Χιλιόμετρα', 'Mileage'], ['χιλιόμετρα', 'kilometres']], ['late', [1, 10, 50], ['Από το τέλος', 'From the back'], ['νίκες από την 5η θέση και πίσω', 'wins from fifth or lower']], ['elim', [2, 15, 60], ['Τελευταίος όρθιος', 'Last one standing'], ['νίκες σε αποκλεισμό', 'knockout wins']],
  ['rain', [3, 15, 60], ['Παπάκι', 'Duckling'], ['νίκες στη βροχή', 'wins in the rain']], ['night', [3, 20, 80], ['Ξενύχτης', 'Night owl'], ['νίκες τη νύχτα', 'wins at night']], ['wind', [3, 15, 60], ['Μελτεμάκι', 'Windy'], ['νίκες με δυνατό αέρα', 'wins in strong wind']], ['wreaths', [5, 24, 72], ['Στεφανωμένος', 'Crowned'], ['στεφάνια χρόνου', 'time wreaths']],
  ['boxes', [10, 75, 300], ['Τι έχει μέσα;', 'What is inside?'], ['κουτιά', 'boxes opened']], ['ups', [10, 75, 300], ['Μάστορας', 'Mechanic'], ['βελτιώσεις', 'upgrades']], ['full', [1, 10, 50], ['Τέρμα τα γκάζια', 'Flat out'], ['εξαρτήματα στο 10', 'parts at level 10']], ['looks', [3, 12, 30], ['Κομψός', 'Well dressed'], ['βαφές και σχέδια', 'paints and patterns']],
  ['net', [5, 50, 250], ['Παρέα', 'Good company'], ['αγώνες με άλλους παίκτες', 'races with other players'], 1], ['beat', [5, 60, 400], ['Δεν χαρίζομαι', 'No favours'], ['παίκτες που άφησες πίσω', 'players left behind'], 1],
  ['daily', [3, 20, 75], ['Κάθε μέρα', 'Every day'], ['προκλήσεις ημέρας', 'daily challenges']], ['weekly', [1, 6, 20], ['Βδομαδιάτικο', 'Weekly wage'], ['προκλήσεις εβδομάδας', 'weekly challenges']], ['cups', [1, 5, 10], ['Ραφιέρα', 'Trophy shelf'], ['διαφορετικά κύπελλα', 'different cups']], ['division', [1, 3, 5], ['Σκαλί σκαλί', 'Step by step'], ['κατηγορίες πάνω στη λίγκα', 'league divisions climbed']],
];

/* ---- league ---- */
const DIVISIONS = [
  { at: 0, name: ['Πήλινη', 'Clay'], col: '#b5673c' }, { at: 150, name: ['Χάλκινη', 'Bronze'], col: '#c08a4a' }, { at: 400, name: ['Ασημένια', 'Silver'], col: '#9fb0c0' }, { at: 750, name: ['Χρυσή', 'Gold'], col: '#e6a91e' }, { at: 1200, name: ['Μαρμάρινη', 'Marble'], col: '#8fb8c8' }, { at: 1800, name: ['Ολύμπια', 'Olympian'], col: '#a24bd6' },
];
const TROPHY = [[30, 20, 12, 4, 0, 0], [30, 20, 12, 2, -4, -8], [30, 20, 10, 0, -8, -14], [28, 18, 8, -4, -12, -18], [26, 16, 6, -8, -16, -22], [24, 14, 4, -10, -20, -26]];
const ROAD = [[30, 'coins', 150], [75, 'kafasi', 1], [150, 'paneri', 1], [225, 'eyes', 5], [300, 'coins', 500], [400, 'paneri', 1], [500, 'eyes', 8], [620, 'baoulo', 1], [750, 'coins', 1200], [900, 'baoulo', 1], [1050, 'eyes', 15], [1200, 'baoulo', 1], [1400, 'coins', 2500], [1600, 'eyes', 25], [1800, 'amforeas', 1], [2200, 'eyes', 40], [2600, 'amforeas', 1]];
const WEEK_PRIZE = [['kafasi', 1], ['paneri', 1], ['paneri', 2], ['baoulo', 1], ['baoulo', 2], ['amforeas', 1]];

const CUPS = [{ id: 'tessera', name: ['Κύπελλο των τεσσάρων', 'Cup of four'], tracks: ['limanaki', 'elaionas', 'chora', 'faros'], power: 165, skill: 0.85, need: -1 }]
  .concat(REGIONS.map((r, i) => ({ id: r.id, name: i >= HOME_N ? GROUPS[i - HOME_N].cup : [['Κύπελλο λιμανιού', 'Harbour cup'], ['Κύπελλο ελαιώνα', 'Olive cup'], ['Κύπελλο Χώρας', 'Village cup'], ['Κύπελλο φάρου', 'Lighthouse cup'], ['Κύπελλο πόλης', 'City cup'], ['Κύπελλο χιονιού', 'Snow cup'], ['Κύπελλο αρχαίων', 'Ruins cup'], ['Κύπελλο φωτιάς', 'Fire cup']][i], tracks: TRACKS.slice(i * 3, i * 3 + 3).map((t) => t.id), power: r.power + 22, skill: r.skill + 0.01, need: i })))
  .concat([{ id: 'grand', name: ['Μεγάλο κύπελλο', 'Grand cup'], tracks: ['molos', 'liotrivi', 'kamara', 'panigyri', 'periferiakos', 'limni', 'naos', 'krateras'], power: 395, skill: 0.925, need: 7 }]).concat(GROUPS.length === 8 ? [{ id: 'grand2', name: ['Κύπελλο Αττικής', 'Attica cup'], tracks: GROUPS.map((g) => g.tracks[2].id), power: 490, skill: 0.93, need: 15 }] : []);
const CUP_POINTS = [10, 7, 5, 3, 2, 1];

const PRIZE = [100, 75, 60, 45, 35, 25];                       // coins by place, before the region factor
const levelNeed = (l) => 60 + 45 * l;                          // xp from level l to l + 1
function levelOf(xp) { let l = 1; while (xp >= levelNeed(l)) { xp -= levelNeed(l); l++; } return { l, xp, need: levelNeed(l) }; }
const levelPrize = (l) => (l % 10 === 0 ? { box: 'baoulo', eyes: 10 } : l % 5 === 0 ? { box: 'paneri', eyes: 3 } : { coins: 60 + l * 15 });
const STREAK = [{ coins: 80 }, { box: 'kafasi' }, { coins: 160 }, { eyes: 4 }, { box: 'paneri' }, { coins: 400 }, { box: 'baoulo' }];
const num = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, save.lang === 'en' ? ',' : '.');

/* ---------- wire: what the page and the game server agree on. No DOM in this file. ----------
   Every message is a small object with its kind in k. A car travels as a list of whole numbers. */
const WIRE = '5e20c7d94b';   // made by build.mjs from the files that both sides run. If it differs, the page asks for a refresh.
const SEATS = 6, BEAT = 50, GRACE = 3000;   // cars in a race; ms between two news of a car; ms without a connection before the computer takes the wheel
const ONLINE_MODES = ['race', 'elim'], SKIES = ['day', 'rain', 'night', 'wind'], SHOUTS = [['Γεια!', 'Hi!'], ['Πάμε!', 'Let’s go!'], ['Μπράβο!', 'Well done!'], ['Ουπς!', 'Oops!'], ['Σε έφτασα!', 'Got you!'], ['Ρεβάνς;', 'Rematch?']];
const FAIR_POWER = 230;    // everybody has this much when the room plays with equal cars

/* A car as numbers, and back. t: race time in seconds. */
function packCar(c, t) {
  const I = c.inp, r = Math.round;
  return [r(t * 1000), r(c.x * 10), r(c.y * 10), r(c.vx), r(c.vy), r(c.a * 1000), r(c.w * 100), r(c.prog), r(I.steer * 100), (I.gas > 0 ? 1 : 0) | (I.brake > 0 ? 2 : 0) | (I.hand ? 4 : 0) | (I.nitro ? 8 : 0) | (c.drifting ? 16 : 0), r(c.nitro * 100), r(clamp(c.burst, 0, 2) * 100), r(c.score)];
}
const WIRE_TOP = [36e5, 3e5, 3e5, 3000, 3000, 7000, 3000, 1e6, 100, 31, 100, 200, 1e7];
/* null when it is not such a list: whatever comes from outside may be anything */
function readCar(l) {
  if (!Array.isArray(l) || l.length !== WIRE_TOP.length) return null;
  for (let i = 0; i < l.length; i++) if (typeof l[i] !== 'number' || !(Math.abs(l[i]) <= WIRE_TOP[i])) return null;
  const f = l[9]; return { t: l[0] / 1000, x: l[1] / 10, y: l[2] / 10, vx: l[3], vy: l[4], a: l[5] / 1000, w: l[6] / 100, prog: l[7], inp: { steer: l[8] / 100, gas: f & 1 ? 1 : 0, brake: f & 2 ? 1 : 0, hand: !!(f & 4), nitro: !!(f & 8) }, drifting: !!(f & 16), nitro: l[10] / 100, burst: l[11] / 100, score: l[12] };
}

/* Only looks that exist. Whoever has none keeps the car's own colours. */
function cleanLook(l) {
  const q = l && typeof l === 'object' ? l : {}, ok = (list, id) => (typeof id === 'string' && list.some((x) => x.id === id) ? id : '');
  return { paint: ok(PAINTS, q.paint), decal: ok(DECALS, q.decal), dcol: typeof q.dcol === 'string' && DECAL_COLS.includes(q.dcol) ? q.dcol : '', smoke: ok(SMOKES, q.smoke), flame: ok(FIRES, q.flame) };
}
const wearLook = (l) => { const p = PAINTS.find((x) => x.id === l.paint) || PAINTS[0]; return { col: p.col, trim: p.trim, decal: l.decal, dcol: l.dcol, smoke: l.smoke, flame: l.flame }; };

/* The two Marathons as roads of a room. Everybody meets the same road with the same things standing on it. What moves, what is thrown and the gulls belong to each page alone,
   and no clock runs out: who is slow comes home too, LATE_LONG seconds after the first one at the latest. */
const MARATHONS = { 'marathon-island': 'island', 'marathon-athens': 'athens' }, LATE_LONG = 90, courseOf = (id) => (Object.prototype.hasOwnProperty.call(MARATHONS, id) ? MARATHONS[id] : '');
const netRoad = (id, rev) => (courseOf(id) ? (takeCourse(courseOf(id)), marathonRoad()) : roadOf(id, rev)), goalOf = (R) => (R.mar ? R.T.end : R.laps * R.T.len);

/* The same race on every screen and on the server. d: what the server sent. seat: the car that is driven here, -1 on the server.
   On the server the computer drivers think; on a page every car but the own one follows the news. */
function netRace(d, seat, eggs) {   // eggs: the hidden scenes this player has seen, by course
  const course = courseOf(d.track), T = netRoad(d.track, d.rev), server = seat < 0, list = d.seats.map((s, i) => ({ spec: specAt(carBy(s.car), s.power, wearLook(s.look)), human: !s.bot, net: !(server && s.bot), seat: i, skill: s.skill || 1, name: '', who: s }));
  const mine = server ? null : list[seat], opt = { me: mine && mine.spec, bots: list.filter((x) => x !== mine), mode: d.mode, laps: d.mode === 'elim' ? 99 : d.laps, seed: d.seed, rain: d.rain, night: d.night, wind: d.wind, band: server ? d.band : 0, online: true }, R = course ? makeMarathon(Object.assign(opt, server ? { only: [] } : { eggs: eggs ? eggs(course) : [] })) : makeRace(T, opt);
  if (mine) { R.me.seat = seat; R.me.who = mine.who; }
  R.cars.sort((a, b) => a.seat - b.seat); for (const c of R.cars) { placeOnGrid(T, c, c.seat); if (c.net) c.inp.gas = 1; } return R;
}
/* Somebody else takes the wheel of a car: a player who came, or the computer */
function newDriver(R, d, i, s) { const c = R.cars[i]; d.seats[i] = s; c.who = s; c.bot = !!s.bot; c.skill = s.skill || 1; c.twin = null; return c; }

/* ---------- hub: the game server without its network: rooms, the common clock, the computer drivers, the finish. No DOM, no Node, not part of the page. ----------
   Every player drives on the own device and tells where the car is. The hub passes that on, checks that it is possible, drives the empty seats and decides who finished when.
   A connection is an object {send(text), close()}. The wrapper calls open, hear, gone, and tick every BEAT ms. Nothing is written anywhere: a room lives as long as somebody is in it. */
const KEEP = 60000, KEEP_ROOM = 180000, AWAY_MAX = 300000, HUB = { maxPeople: 600, maxRooms: 250, alone: 12000, pair: 8000, rest: 16000, lead: 5200, late: 30, news: 1000, fresh: 250, perAddress: 5, hand: 15000, look: 3000, ghosts: 2, brief: 15000, wait: 60000 };   // ms, late in seconds. news: between two looks at the lobby for one person, fresh: for the hub. perAddress: rooms made from one address. hand: how long a host may be missing. look: how long the results stay at least. ghosts: seats of one room kept for people of one address who are cut off
const RUDE = /μαλακ(?!ασ[ηι]|οσ(?!\p{L})|ου(?!\p{L}))|γαμ(ω|α|η|ι[εμσ])|πουτ[αοσ]|πουστ|μουν[ιαο]|καριολ|αρχιδι|σκατ[αο]|(?<!\p{L})κωλ(ο|οσ|οι|αρα)(?!\p{L})|κωλοπ|ψωλ|καυλ|(?<!\p{L})ναζι(?!\p{L})|χιτλερ|malak(?!as[iy]|os\b|ou\b)|gam(w|isou|ise|iemai|ietai|oto|a[dt])|pout(an|s[ao])|puts[ao]|pou?st(i|h|r)|moun(i(?!r)|a[rk])|kariol|ar(x|ch)id[iy]|skat(a|o)\b|\bk[wo]l(o|os)\b|ps[wo]l[ie]|kav?[uy]?l[ai]n|fuck|shit|cunt|nigg|faggot|\brap(e|ist)|\bnazi(?!ri)|hitler|porn|\bsex|\bdick\b|\bcock\b|bitch|whore|slut/u;
/* Letters of two alphabets, numbers, a few signs. Accents and look-alikes do not hide a rude word. */
function cleanName(v) {
  const s = String(typeof v === 'string' ? v : '').normalize('NFC').replace(/[^0-9A-Za-zÀ-ɏͰ-Ͽἀ-῿ ._'’()&-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40).trim();   // the length of a name in the Claude Club
  const low = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ς/g, 'σ'), digits = low.replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's').replace(/@/g, 'a');
  const joined = (t) => t.replace(/(?<![\p{L}\d])[\p{L}\d]{1,2}(?:[ ._'’()&-]+[\p{L}\d]{1,2}){2,}(?![\p{L}\d])/gu, (m) => m.replace(/[^\p{L}\d]/gu, ''));   // letters spread one by one or two by two; whole names side by side stay apart («Όλγα Μαρία»)
  const bare = (t) => t.replace(/['’()&]/g, '');   // a sign inside a word hides nothing
  for (const q of [low, digits, bare(low), bare(digits), joined(low), joined(digits)]) if (RUDE.test(q)) return ''; return s;
}

function makeHub(opt) {
  const o = Object.assign({ now: () => Date.now(), random: Math.random }, HUB, opt), people = new Map(), tokens = new Map(), rooms = new Map(), wrong = new Map(), calls = new Map();
  let ids = 1, races = 0, roomIds = 1;
  const now = o.now, rnd = o.random, whole = (n) => Math.floor(rnd() * n), oneOf = (l) => l[whole(l.length)], text = JSON.stringify;
  const secret = () => Array.from({ length: 5 }, () => Math.floor(rnd() * 4294967296).toString(36)).join('-');
  const say = (p, m) => { if (p.link) p.link.send(text(m)); }, all = (room, m) => { const t = text(m); for (const p of room.list) if (p.link) p.link.send(t); };
  const here = (p) => !!p.link && !p.away, online = () => { let n = 0; for (const p of people.values()) if (p.link) n++; return n; };

  /* ---- people ---- */
  const num = (v) => (typeof v === 'number' && isFinite(v) ? v : 0);
  function identity(p, m) {
    p.name = cleanName(m.name); p.face = clamp(Math.floor(num(m.face)), 0, 99); const c = CARS.find((x) => x.id === m.car) || CARS[0]; p.car = c.id; p.look = cleanLook(m.look); p.power = clamp(Math.round(num(m.power)) || FAIR_POWER, 120, 540);
  }
  function hello(link, m) {
    if (m.w !== WIRE) { link.send(text({ k: 'old', v: o.version || '' })); link.close(); return; }
    let p = typeof m.token === 'string' ? tokens.get(m.token) : null;
    if (p) { if (p.link && p.link !== link) { const l = p.link; l.p = null; l.send('{"k":"twice"}'); l.close(); } } else {
      if (people.size >= o.maxPeople) { link.send('{"k":"full"}'); link.close(); return; }
      p = { id: ids++, token: secret(), room: null, seat: -1, ready: false, away: false, awayAt: 0, goneAt: 0, pts: 0, wins: 0, last: 0, ms: 0, shoutAt: 0, made: [], watch: false, got: 0, next: 0 }; people.set(p.id, p); tokens.set(p.token, p);
    }
    p.link = link; link.p = p; p.from = link.from || p.id; p.goneAt = 0; p.away = false; identity(p, m); say(p, { k: 'hi', id: p.id, token: p.token, now: now(), on: online(), room: p.room ? 1 : 0 }); if (p.room) { if (p.end) say(p, p.end); p.room.dirty = true; back(p); }
  }
  /* Back after a cut or from another app: the same race goes on */
  function back(p) {
    const room = p.room, X = room.race; plan(room); if (!X || p.seat < 0) return; const c = X.R.cars[p.seat], out = c.done || c.out;
    if (X.who[p.seat] === p) say(p, raceFor(X, p.seat, 0)); else if (X.kept[p.seat] === p.id && !out) take(room, p, p.seat, 1.8); else p.seat = -1;
  }
  function drop(p) { leave(p); people.delete(p.id); tokens.delete(p.token); if (p.link) { p.link.p = null; p.link = null; } }

  /* ---- rooms ---- */
  const cleanOpts = (old, m) => { const q = m && typeof m === 'object' ? m : {}, has = (k, list) => (list.includes(q[k]) ? q[k] : old[k]); return { mode: has('mode', ONLINE_MODES), track: q.track === '' || (typeof q.track === 'string' && (trackBy(q.track) || courseOf(q.track))) ? q.track : old.track, sky: has('sky', SKIES.concat('')), rev: has('rev', [0, 1, 2]), laps: has('laps', [0, 1, 2, 3, 4, 5]), fair: has('fair', [true, false]), bots: has('bots', [-1, 0, 1, 2]) }; };
  const OPTS = { mode: 'race', track: '', sky: '', rev: 2, laps: 0, fair: true, bots: 1 };   // '' and rev 2 mean by chance, laps 0: about a minute, bots -1: no computer drivers
  const newCode = () => { let c = ''; do c = String(10000 + whole(90000)); while (rooms.has(c)); return c; }, addr = (p) => p.from;
  const noRoom = (p) => { const a = addr(p); let n = 0; for (const r of rooms.values()) if (r.from === a) n++; return n >= o.perAddress || rooms.size >= o.maxRooms; };
  /* Another code for the friends' link: whoever had the old one and is not inside stays out */
  function recode(room) { rooms.delete(room.code); room.code = newCode(); room.left = false; rooms.set(room.code, room); room.dirty = true; }
  function newRoom(open, host, opts, from) {
    const code = newCode(), room = { id: roomIds++, code, from, left: false, pass: '', open, host: host ? host.id : 0, maker: host ? host.id : 0, shut: !!host && !host.watch, o: cleanOpts(OPTS, opts), next: null, list: [], race: null, at: 0, res: 0, backAt: 0, round: 0, level: 0.8, past: [], banned: new Set(), bannedFrom: new Set(), dirty: true }; roll(room); rooms.set(code, room); return room;
  }
  /* What will be raced next. What the host left to chance is decided here, so that everybody sees it before the start. */
  function roll(room, keep) {
    const q = room.o, was = room.next; let id = q.track; if (!id) { if (keep && was) id = was.track; else { const left = TRACKS.filter((t) => !room.past.includes(t.id)); id = oneOf(left.length ? left : TRACKS).id; } }
    if (courseOf(id)) { room.next = { mode: 'marathon', track: id, rev: false, laps: 1, rain: false, night: false, wind: false }; return; }   // its weather, its light and its way are its own. By chance nobody gets five minutes
    const def = trackBy(id), dark = darkThemes().includes(def.theme), snow = def.theme === 'snow', mode = room.open && !(room.round % 3 !== 2) ? 'elim' : q.mode;
    let sky = q.sky; if (!sky) { const r = rnd(); sky = r < 0.55 ? 'day' : r < 0.7 ? 'rain' : r < 0.86 ? 'night' : 'wind'; } if ((dark && sky === 'night') || (snow && sky === 'rain')) sky = 'day';
    const rev = q.rev === 2 ? rnd() < 0.35 : !!q.rev, laps = q.laps || clamp(Math.round(27000 / roadOf(id, rev).len), 2, 4); room.next = { mode, track: id, rev, laps, rain: sky === 'rain', night: sky === 'night', wind: sky === 'wind' };
  }
  const card = (p) => ({ id: p.id, name: p.name, face: p.face, car: p.car, look: p.wear || p.look, power: p.power, ready: p.ready, away: !here(p), pts: p.pts, wins: p.wins, ms: p.ms });
  /* res: the results are up and everybody waits for the host, who takes them all back. A page of before the lobby cannot, so there everybody goes by themselves. */
  const waits = (room) => { const h = room.res && room.list.find((p) => p.id === room.host); return h && h.watch ? 1 : 0; };
  const news = (room) => { dress(room); return { k: 'room', code: room.open ? '' : room.code, lock: locked(room), open: room.open, host: room.host, maker: room.maker, res: waits(room), o: room.o, next: room.next, at: room.at, now: now(), busy: room.race ? 1 : 0, round: room.round, list: room.list.map(card) }; };
  function tell(room) { room.dirty = false; all(room, news(room)); }
  function enter(room, p) {
    if (p.room === room) return; leave(p); p.got = 0; room.list.push(p); p.room = room; p.seat = -1; p.ready = false; p.pts = p.wins = p.last = 0; if (!room.open && !room.list.some((x) => x.id === room.host)) room.host = p.id; plan(room, true); say(p, news(room)); if (room.race) dropIn(room, p);
  }
  function leave(p) {
    const room = p.room; if (!room) return; p.room = p.end = null; room.list = room.list.filter((x) => x !== p); const i = p.seat; p.seat = -1; p.ready = false;
    if (!room.list.length) { rooms.delete(room.code); return; } room.left = true;
    if (room.race && i >= 0) { room.race.kept[i] = 0; if (room.race.who[i] === p) toComputer(room, i); } if (room.host === p.id) room.host = (room.list.find(here) || room.list[0]).id; if (room.maker === p.id) room.maker = room.host; room.dirty = true; plan(room);
  }
  /* A host who is missing cannot start the race: somebody who is there does, until the one who made the room is back */
  function lead(room, t) {
    const H = room.list.find((p) => p.id === room.host), M = room.list.find((p) => p.id === room.maker); let to = null;
    if (M && M !== H && here(M)) to = M; else if (H && !here(H) && t - (H.link ? H.awayAt : H.goneAt) > o.hand) to = room.list.find(here); if (to) { room.host = to.id; room.dirty = true; }
  }
  /* Two cars that look the same would be mixed up: whoever came later gets another colour for as long as they are together */
  const COATS = PAINTS.filter((p) => p.id && !p.e).map((p) => p.id), coat = (car, look) => car + ' ' + look.paint + (look.paint ? '' : ' ' + look.decal);
  function dress(room) {
    const seen = new Set(); for (const p of room.list) {
      let w = p.look; if (seen.has(coat(p.car, w))) { const was = p.wear && p.wear.paint, free = COATS.filter((id) => !seen.has(coat(p.car, { paint: id }))); w = Object.assign({}, p.look, { paint: free.includes(was) && was !== p.look.paint ? was : free.length ? free[(p.id * 5) % free.length] : p.look.paint }); } p.wear = w; seen.add(coat(p.car, w));
    } return seen;
  }
  /* shut: made by a page of before the lobby, which cannot lock it. Only its link opens it, until its host does. */
  const locked = (room) => !!room.pass || room.shut;
  const ghosts = (room, p) => room.list.filter((x) => x !== p && !x.link && addr(x) === addr(p)).length, packed = (room, p) => room.list.length >= SEATS || ghosts(room, p) >= o.ghosts;
  const barred = (room, p) => room.banned.has(p.id) || room.bannedFrom.has(addr(p));
  /* An open room starts by itself: soon when somebody else is there, at once when everybody is ready */
  function plan(room, came) {
    room.dirty = true; if (!room.open || room.race) return; const t = now(), l = room.list.filter(here), n = l.length; if (!n) { room.at = 0; return; }
    let at = room.at || t + (n > 1 ? o.pair : o.alone); if (came && n > 1) at = clamp(at, t + 5000, t + o.pair); if (n >= SEATS) at = Math.min(at, t + 4000); if (l.every((p) => p.ready)) at = Math.min(at, t + 800); room.at = at;
  }
  function quick(p) {
    let best = null, most = -1; for (const r of rooms.values()) { if (!r.open || packed(r, p) || barred(r, p) || r === p.room) continue; const n = r.list.filter(here).length; if (!n) continue; const v = r.race ? (seatFor(r) >= 0 ? 10 : 0) + n : 20 + n; if (v > most) { most = v; best = r; } }
    if (!best) { if (noRoom(p)) { say(p, { k: 'no', why: 'busy' }); return; } best = newRoom(true, null, null, addr(p)); } enter(best, p);
  }

  /* ---- the lobby: which rooms there are and who is here. For everybody who is in no room, when something changed, once a second at most for each. The code of a room is never in it. ---- */
  let lobbyAt = 0, lobbyText = '', lobbyNo = 0;
  const free = (t) => [...people.values()].filter((p) => p.link && !p.room && !(p.away && t - p.awayAt > AWAY_MAX)), present = () => { let n = free(now()).length; for (const r of rooms.values()) n += r.list.length; return n; };
  function lobby(t) {
    const who = [...people.values()].filter((p) => p.watch && p.link && !p.room && t >= p.next); if (!who.length) return;
    if (t >= lobbyAt) {
      lobbyAt = t + o.fresh; const one = (p) => [p.id, p.name, p.face, here(p) ? 0 : 1];
      const s = text({ k: 'lobby', rooms: [...rooms.values()].sort((a, b) => a.id - b.id).map((r) => ({ id: r.id, open: r.open, lock: locked(r), busy: !!r.race, host: r.host, mode: r.next.mode, track: r.next.track, rev: r.next.rev, list: r.list.map(one) })), free: free(t).map(one) }); if (s !== lobbyText) { lobbyText = s; lobbyNo++; }
    }
    for (const p of who) if (p.got !== lobbyNo) { p.got = lobbyNo; p.next = t + o.news; p.link.send(lobbyText); }
  }
  const cleanPass = (v) => (typeof v === 'string' ? v.normalize('NFC').trim().slice(0, 24) : '');
  /* Wrong codes, and wrong passwords of one room, count for the address they come from: a new connection does not start again from zero */
  function misses(p, what) { const at = addr(p) + ' ' + what, t = now(); if (wrong.size > 200) for (const [k, l] of wrong) if (t - l[l.length - 1] > 60000) wrong.delete(k); const l = (wrong.get(at) || []).filter((x) => t - x < 60000); return { many: l.length >= 10, add() { l.push(t); wrong.set(at, l); } }; }

  /* ---- a race ---- */
  const skillOf = (v) => (v < 1 ? lerp(0.78, 0.865, v) : lerp(0.865, 0.935, v - 1)), used = (d) => new Set(d.seats.filter((s) => s.bot).map((s) => s.who));
  const human = (p, power) => ({ id: p.id, name: p.name, face: p.face, car: p.car, look: p.wear || p.look, power });
  function computer(d, level, i, body) {
    const no = used(d); let who = whole(DRIVERS.length); while (no.has(who)) who = (who + 1) % DRIVERS.length;
    const taken = new Set(d.seats.map((s) => coat(s.car, s.look))); let c, look; do { c = oneOf(CARS.filter((x) => x.r <= 2)); look = cleanLook({ paint: rnd() < 0.6 ? oneOf(PAINTS).id : '' }); } while (!body && taken.has(coat(c.id, look)));
    const b = body || { car: c.id, look, power: Math.round((d.power + lerp(-8, 8, level / 2)) * (1.03 - i * 0.025)) }; return { bot: 1, who, car: b.car, look: b.look, power: b.power, skill: Math.round(skillOf(level) * (1.012 - i * 0.017 + (rnd() - 0.5) * 0.012) * 1000) / 1000 };
  }
  function launch(room) {
    const l = room.list.filter(here).slice(0, SEATS), q = room.o; room.at = room.res = room.backAt = 0; if (!l.length) return; const level = room.open ? room.level : Math.max(0, q.bots), fair = room.open || q.fair, mean = l.reduce((a, p) => a + p.power, 0) / l.length;
    const d = Object.assign({ id: ++races, seed: 1 + whole(9999), power: fair ? FAIR_POWER : Math.round(mean), fair, band: lerp(1.6, 1, level / 2), seats: [] }, room.next), line = (dress(room), l).map((p) => ({ p, s: human(p, fair ? FAIR_POWER : p.power), at: p.last ? 7 - p.last : 1 + rnd() * 5 }));
    d.seats = line.map((x) => x.s); if (room.open || q.bots >= 0) for (let i = 0; line.length < SEATS; i++) { const s = computer(d, level, i); d.seats.push(s); line.push({ p: null, s, at: 1 + rnd() * 5 }); }
    line.sort((a, b) => a.at - b.at); d.seats = line.map((x) => x.s);   // who came home last stands in front this time
    const X = room.race = { id: d.id, d, at: now() + o.lead, R: Object.assign(netRace(d, -1), { server: true }), level, who: line.map((x) => x.p), kept: line.map((x) => (x.p ? x.p.id : 0)), raw: [], fresh: new Set(), bad: line.map(() => 0), lastProg: line.map(() => 0), cross: line.map(() => 0), fin: [], outs: [], takes: [], first: 0, elimAt: 22, endAt: 0 };
    line.forEach((x, i) => { if (x.p) { x.p.seat = i; x.p.ready = false; } }); for (const p of room.list) if (!l.includes(p)) p.seat = -1; room.round++; room.past.push(d.track); if (room.past.length > 8) room.past.shift(); for (const p of l) say(p, raceFor(X, p.seat, 0)); room.dirty = true;
  }
  const raceFor = (X, seat, takeAt) => ({ k: 'race', d: X.d, at: X.at, now: now(), seat, take: takeAt, fin: X.fin, outs: X.outs, c: packCar(X.R.cars[seat], X.R.t) });
  /* The computer goes on with a car whose driver left or does not answer. Whoever comes back takes it again. */
  function toComputer(room, i) { const X = room.race, c = X.R.cars[i], old = X.d.seats[i]; X.who[i] = null; X.raw[i] = null; if (old.bot) return; const s = computer(X.d, X.level, 1, old); newDriver(X.R, X.d, i, s); c.net = false; c.faint = 0; all(room, { k: 'seat', i, s, was: old.id }); }
  function take(room, p, i, wait) { const X = room.race, at = now() < X.at - 600 ? 0 : X.R.t + wait; p.seat = i; X.kept[i] = p.id; X.takes = X.takes.filter((q) => q.p !== p); X.takes.push({ i, p, at }); say(p, raceFor(X, i, at)); }
  /* Whoever comes in the middle of a race gets the best computer car that is still worth driving */
  function seatFor(room) {
    const X = room.race; if (!X || X.endAt || (!room.open && room.o.bots < 0)) return -1; const R = X.R, len = R.T.len, total = goalOf(R);
    const l = R.standing().filter((c) => c.bot && !c.done && !c.out && !X.kept[c.seat] && !X.takes.some((t) => t.i === c.seat)), c = l[0]; if (!c) return -1; if (R.mode === 'elim') return R.cars.filter((x) => !x.out).length > 3 && l.length > 1 ? c.seat : -1; return total - c.prog > (R.mar ? 15000 : Math.max(8000, len)) ? c.seat : -1;
  }
  function dropIn(room, p) { const i = seatFor(room); if (i >= 0) take(room, p, i, 3.4); }
  function mark(room, i, t) { const X = room.race, c = X.R.cars[i]; c.done = t; X.first = X.first || t; X.fin.push([i, t]); all(room, { k: 'fin', i, t }); }
  function knock(room, i, place) { const X = room.race, c = X.R.cars[i]; c.out = X.R.t; c.place = place; X.outs.push([i, X.R.t, place]); all(room, { k: 'gone', i, t: X.R.t, place }); }

  function run(room, t) {
    const X = room.race, R = X.R, want = (t - X.at) / 1000, total = goalOf(R); if (want < 0) return; R.going = true;
    const lead = R.cars.filter((c) => !c.bot && !c.done && !c.out).sort((a, b) => b.prog - a.prog)[0]; if (lead) R.me = lead;   // the computer drivers stay within reach of the first player
    if (want - R.t > 3) R.t = want; for (let n = 0; R.t + STEP <= want && n < 400; n++) R.step(STEP); if (R.mar) R.mar.ev.length = 0;
    for (const c of R.cars) { c.ev.length = 0; const i = c.seat; if (c.bot && c.done && !X.fin.some((f) => f[0] === i)) mark(room, i, c.done); else if (c.net && !c.done && !c.out && R.mode !== 'elim' && c.prog >= total) { X.cross[i] = X.cross[i] || R.t; if (R.t - X.cross[i] > 1.5) mark(room, i, X.cross[i]); } }
    if (X.takes.length) X.takes = X.takes.filter((q) => { if (R.t < q.at) return true; const c = R.cars[q.i]; if (q.p.room !== room || q.p.seat !== q.i || !here(q.p) || c.done || c.out) return false; const s = human(q.p, X.d.seats[q.i].power); newDriver(R, X.d, q.i, s); c.net = true; c.seen = true; c.heardT = R.t; X.lastProg[q.i] = c.prog; X.raw[q.i] = null; X.who[q.i] = q.p; all(room, { k: 'seat', i: q.i, s, was: 0 }); return false; });
    X.who.forEach((p, i) => { if (!p || R.cars[i].bot || R.cars[i].done || R.cars[i].out) return; if ((!p.link && t - p.goneAt > GRACE) || (p.away && t - p.awayAt > 1200)) toComputer(room, i); });
    if (R.mode === 'elim' && R.t >= X.elimAt) { const left = R.standing().filter((c) => !c.out), last = left[left.length - 1]; X.elimAt += 10; if (left.length > 1) knock(room, last.seat, left.length); if (left.length <= 2) { left[0].place = 1; mark(room, left[0].seat, R.t); X.endAt = X.endAt || R.t + 1.4; } }
    // News for everybody, in one message
    const c = R.cars.filter((x) => !x.out && (x.bot || X.fresh.has(x.seat))).map((x) => [x.seat].concat(x.bot ? packCar(x, R.t) : X.raw[x.seat])); X.fresh.clear(); if (c.length) all(room, { k: 'w', id: X.id, c });
    const busy = R.cars.some((q, i) => X.kept[i] && !q.done && !q.out);   // somebody still drives, or may come back
    if (!X.endAt && (!busy || (X.first && R.t > X.first + (R.mar ? LATE_LONG : o.late)) || R.t > (R.mar ? 1500 : 400))) X.endAt = R.t + 1.4; if (X.endAt && R.t >= X.endAt) finish(room);
  }
  function finish(room) {
    const X = room.race, R = X.R, st = R.standing(), rows = st.map((c) => ({ i: c.seat, t: c.done, out: c.out, prog: Math.round(c.prog), s: X.d.seats[c.seat] })), POINTS = [10, 7, 5, 3, 2, 1], end = { k: 'end', id: X.id, t: R.t, rows }; let best = 9;
    st.forEach((c, k) => { const p = X.who[c.seat]; if (!p || p.room !== room) return; p.end = end; p.pts += POINTS[k]; p.last = k + 1; if (!k) p.wins++; best = Math.min(best, k); });
    if (R.cars.some((c) => c.bot)) room.level = clamp(room.level + (best === 0 ? 0.25 : best <= 2 ? 0 : -0.35), 0, 2);   // the computer drivers get better or worse with the players
    room.race = null; for (const p of room.list) p.seat = -1; roll(room); room.at = room.open ? now() + o.rest : 0; room.res = room.open ? 0 : now(); all(room, Object.assign(end, { at: room.at, now: now(), res: waits(room) })); plan(room);
  }

  /* ---- what a page may ask for ---- */
  const mine = (p, m) => { const X = p.room && p.room.race; return X && X.id === m.id && p.seat >= 0 && X.who[p.seat] === p && !X.d.seats[p.seat].bot ? X : null; }, few = (l, n, ms) => { const t = now(); while (l.length && t - l[0] > ms) l.shift(); if (l.length >= n) return false; l.push(t); return true; };
  const ACTS = {
    s(p, m) {   // where the car is
      const X = mine(p, m), q = X && readCar(m.c), i = p.seat; if (!q) return; const R = X.R, c = R.cars[i], T = R.T; if (c.out || q.t > R.t + 1 || q.t < R.t - 3 || (c.seen && q.t <= c.heardT)) return;
      const at = T.N ? Math.floor((((q.prog % T.len) + T.len) % T.len) / T.ds) % T.N : 0, from = c.seen ? c.heardT : 0, far = Math.hypot(q.x - T.x[at], q.y - T.y[at]) > T.lim[at] + 60;
      if (far || (c.seen && q.prog - X.lastProg[i] > 1150 * (q.t - from) + 160)) { X.bad[i]++; return; } X.lastProg[i] = q.prog; X.raw[i] = m.c; X.fresh.add(i); heard(R, c, q);
    },
    fin(p, m) { const X = mine(p, m), t = num(m.t); if (!X || X.R.mode === 'elim') return; const c = X.R.cars[p.seat]; if (c.done || c.out || !(t > 5) || Math.abs(t - X.R.t) > 3 || c.prog < goalOf(X.R) - 280) return; mark(p.room, p.seat, Math.round(t * 1000) / 1000); },
    me(p, m) { identity(p, m); if (p.room) p.room.dirty = true; },
    quick(p) { quick(p); },
    make(p, m) { leave(p); if (noRoom(p) || !few(p.made, 6, 60000)) { say(p, { k: 'no', why: 'busy' }); return; } enter(newRoom(false, p, m.o, addr(p)), p); },
    lobby(p) { p.watch = true; p.got = 0; },
    /* id: a room picked in the lobby, with its password when it is locked. code: a friend's link, which opens a locked room too. */
    join(p, m) {
      const no = (why) => say(p, { k: 'no', why }), picked = typeof m.id === 'number', room = picked ? [...rooms.values()].find((r) => r.id === m.id) : typeof m.code === 'string' ? rooms.get(m.code) : null, miss = misses(p, picked ? m.id : 'code');
      if (room && p.room === room) { say(p, news(room)); return; } if (miss.many && !(picked && room && !locked(room))) { no('slow'); return; }
      if (!room || (room.open && !picked)) { if (!picked) miss.add(); no(picked ? 'gone' : 'code'); } else if (barred(room, p)) no('kick'); else if (packed(room, p)) no('full'); else if (picked && locked(room) && (!room.pass || cleanPass(m.pass) !== room.pass)) { miss.add(); no('pass'); } else enter(room, p);
    },
    lock(p, m) { const r = p.room; if (!r || r.open || r.maker !== p.id) return; const was = r.pass; r.shut = false; r.pass = cleanPass(m.pass); r.dirty = true; if (r.pass && r.pass !== was && r.left) recode(r); },
    leave(p) { leave(p); say(p, { k: 'out', why: 'left' }); },
    ready(p, m) { if (!p.room) return; p.ready = !!m.on; plan(p.room); },
    opts(p, m) { const r = p.room; if (!r || r.open || r.host !== p.id) return; const was = r.o; r.o = cleanOpts(r.o, m.o); roll(r, !m.again && r.o.track === was.track); r.dirty = true; },
    go(p) { const r = p.room; if (!r || r.open || r.race || r.host !== p.id) return; if (r.list.some((x) => x !== p && here(x) && !x.ready)) { say(p, { k: 'no', why: 'ready' }); return; } if (r.o.bots < 0 && r.list.filter(here).length < 2) { say(p, { k: 'no', why: 'alone' }); return; } launch(r); },
    home(p) { const r = p.room; if (r && r.res && r.host === p.id) r.backAt = r.backAt || Math.max(now(), r.res + o.look); },   // from the results back to the room, all together
    kick(p, m) { const r = p.room, x = r && !r.open && r.maker === p.id && r.list.find((y) => y.id === m.id && y !== p); if (!x) return; r.banned.add(x.id); r.bannedFrom.add(addr(x)); leave(x); recode(r); say(x, { k: 'out', why: 'kick' }); },
    shout(p, m) { const t = now(), a = addr(p); if (!Number.isInteger(m.n) || !SHOUTS[m.n] || t - p.shoutAt < 900) return; if (!p.room) { if (t - (calls.get(a) || -9999) < 900) return; if (calls.size > 200) calls.clear(); calls.set(a, t); } p.shoutAt = t; const s = { k: 'shout', id: p.id, seat: p.seat, n: m.n }; if (p.room) all(p.room, s); else for (const q of people.values()) if (q.watch && !q.room) say(q, s); },
    away(p, m) { p.away = !!m.on; p.awayAt = now(); if (!p.room) return; if (p.away) p.ready = false; if (p.away) plan(p.room); else back(p); },
    hi() { /* already known */ },
  };
  const pong = (link, m) => { if (link.p) link.p.ms = clamp(Math.round(num(m.r)), 0, 9999); link.send(text({ k: 'pong', c: num(m.c), s: now() })); };
  return {
    open(link) { link.p = null; },
    hear(link, m) { if (!m || typeof m !== 'object' || typeof m.k !== 'string') { link.close(); return; } if (m.k === 'ping') pong(link, m); else if (!link.p) { if (m.k === 'hi') hello(link, m); } else if (Object.prototype.hasOwnProperty.call(ACTS, m.k)) ACTS[m.k](link.p, m); },
    gone(link) { const p = link.p; link.p = null; if (!p || p.link !== link) return; const r = p.room; p.brief = !!r && r.maker !== p.id && ghosts(r, p) >= o.ghosts; p.link = null; p.goneAt = now(); p.ready = false; if (r) plan(r); else drop(p); },
    tick() {
      const t = now(); for (const room of [...rooms.values()]) try { if (room.race) run(room, t); else if (room.at && t >= room.at) launch(room); else if (room.res && (room.backAt ? t >= room.backAt : t - room.res > o.wait && waits(room))) { room.res = room.backAt = 0; room.dirty = true; } if (!room.open) lead(room, t); if (room.dirty) tell(room); } catch (e) {   // a fault in one room must not stop the others
        if (o.fault) o.fault(e); rooms.delete(room.code); for (const p of room.list) { p.room = null; p.seat = -1; say(p, { k: 'out', why: 'fault' }); }
      }
      lobby(t);
      for (const p of [...people.values()]) if (!p.link && t - p.goneAt > (p.brief ? o.brief : p.room && !p.room.open && (!p.room.race || p.room.maker === p.id) ? KEEP_ROOM : KEEP)) drop(p); else if (p.link && p.away && p.room && t - p.awayAt > AWAY_MAX) { leave(p); say(p, { k: 'out', why: 'away' }); }
    },
    status: () => ({ ok: true, online: present(), rooms: rooms.size, races: [...rooms.values()].filter((r) => r.race).length }),
    stop() { for (const p of people.values()) say(p, { k: 'stop' }); },
    rooms, people,   // for the tests
  };
}

export const VERSION = '4.6.1';
export { makeHub, roadOf, netRoad, MARATHONS, TRACKS, BEAT, WIRE, BOARD, boardPlay };
