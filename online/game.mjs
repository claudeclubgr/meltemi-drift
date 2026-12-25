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

/* Things on and beside the road: slippery patches, boost pads, loose objects */
const PATCH = {   // grip, drag
  ice: [0.3, 0], puddle: [0.55, 0.35], mud: [0.75, 1.1], sand: [0.8, 1.3], ash: [0.7, 0.8], oil: [0.3, 0],
};
const THEME_PATCH = { snow: ['ice', 7], grove: ['mud', 4], harbour: ['sand', 3], ruins: ['sand', 4], lava: ['ash', 5], caldera: ['ash', 4] };
function furnish(T) {
  const d = T.def, R = rng(d.seed * 7 + 1), th = THEME_PATCH[d.theme], N = T.N, free = (i, m) => { for (let k = -m; k <= m; k++) if (T.h[(i + k + N) % N] > 0) return false; return i > 40 && i < N - 50; };
  const spot = (i, off, kind) => ({ kind, x: T.x[i] + T.nx[i] * off, y: T.y[i] + T.ny[i] * off, a: T.ang[i], rx: 46 + R() * 40, ry: 24 + R() * 16, k: R() * 9 });
  T.patches = []; T.puddles = []; T.pads = []; T.props = [];
  for (let n = 0, t = 0; th && n < th[1] && t < 300; t++) {
    const i = Math.floor(R() * N); if (!free(i, 14)) continue;
    const p = spot(i, (R() < 0.5 ? -1 : 1) * T.hw[i] * (0.35 + R() * 0.55), th[0]);
    if (T.patches.every((q) => EXACT.hypot(q.x - p.x, q.y - p.y) > 420)) { T.patches.push(p); n++; }
  }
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
    nitro: 0.35, boosting: false, burst: 0, drifting: false, driftT: 0, driftPts: 0, driftSide: 0, score: 0, slip: 0, speed: 0,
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
  if (I.brake > 0) vf -= (vf > 5 ? 820 : vf > -170 ? 300 : 0) * I.brake * dt * (0.4 + 0.6 * R.wet);
  if (vf > top) vf -= (vf - top) * (c.offroad ? 3.2 : 1.1) * dt;
  vf -= vf * ((I.gas > 0 ? 0.04 : 0.55) + drag) * dt;
  if (I.hand && vf > 60) vf -= 150 * dt;

  // Slip angle: how far the car points away from where it is going
  const slip = speed > 40 ? EXACT.atan2(-vl, Math.abs(vf)) : 0;   // >0: nose turned right of travel
  c.slip = slip;
  const as = Math.abs(slip);
  if (!c.drifting) { if (speed > 190 && ((I.hand && Math.abs(I.steer) > 0.25) || as > 0.36)) c.drifting = true; }
  else if (speed < 130 || (as < 0.13 && !I.hand)) c.drifting = false;

  // Steering. Past a wide angle the nose resists, so a held key makes a long drift and not a spin.
  const g = clamp(Math.abs(vf) / 150, 0, 1) * (1 - 0.3 * clamp(speed / 700, 0, 1));
  let turn = (c.drifting ? 3.15 : 2.75) * sp.turn * g * I.steer * (vf < -5 ? -1 : 1);
  if (c.drifting && turn * slip > 0) turn *= clamp(1.25 - as / 0.95, 0, 1);
  // Light help for people: with the steering released, the nose settles along the road
  if (!c.bot && !c.done && Math.abs(I.steer) < 0.2 && vf > 80) {
    const e = wrapA(T.ang[(c.idx + 8) % T.N] - c.a); if (Math.abs(e) < 1) turn += clamp(e * 2.6 * R.assist, -1.1, 1.1);
  }
  c.w += (turn - c.w) * (1 - EXACT.exp(-11 * dt));
  c.a = wrapA(c.a + c.w * dt);

  // Tyres: sideways speed fades, most of it comes back as forward speed
  const surf = grip0 * (c.offroad ? 0.7 + 0.25 * rough : 1);
  const grip = (c.drifting ? (I.hand ? 1.75 : 2.7) / sp.slide : 8.5 * (sp.hold || 1)) * surf;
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
  const look = 50 + sp * 0.21, i = Math.floor(((c.s + look) % T.len) / T.ds) % T.N, room = T.hw[i] - 22;
  const o = clamp(T.line[i] + c.lane + dodge, -room, room);
  let tx = T.x[i] + T.nx[i] * o, ty = T.y[i] + T.ny[i] * o;
  if (R.wind) { tx -= EXACT.cos(R.wind.a) * R.gust * 16; ty -= EXACT.sin(R.wind.a) * R.gust * 16; }
  const face = c.speed > 90 ? c.a - c.slip * 0.45 : c.a;
  const e = wrapA(EXACT.atan2(ty - c.y, tx - c.x) - face);
  I.steer = clamp(e * 3.4, -1, 1);
  const lim = T.vmax[Math.floor(((c.s + sp * 0.12) % T.len) / T.ds) % T.N] * R.pace * (0.4 + 0.62 * c.skill) * c.spec.turn;
  I.gas = c.speed < lim ? 1 : 0; I.brake = c.speed > lim * 1.1 ? 1 : 0;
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
const BOARD = { v: 1, car: 'maistros', power: 230, steps: 120 * 900 };   // steps: a run is written down for fifteen minutes
const BOARD_ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function boardRun(T) {
  const R = makeRace(T, { me: specAt(carBy(BOARD.car), BOARD.power), mode: 'trial', laps: 1e9, seed: 1 }), I = R.me.inp, plain = R.step;
  const run = { R, n: 0, laps: [], from: 0, text: '', was: -1, at: 0, reset: false };   // n: steps driven, laps: in steps, text: the list so far, at: where its last change is
  // The hands as one number: steering in 127 positions, then gas, brake, handbrake, nitro and «put me back on the road»
  run.hands = () => (Math.round(clamp(I.steer, -1, 1) * 63) + 63) * 32 + (I.gas ? 1 : 0) + (I.brake ? 2 : 0) + (I.hand ? 4 : 0) + (I.nitro ? 8 : 0) + (run.reset ? 16 : 0);
  run.step = (hands) => {
    const fresh = run.n % 2 === 0; if (fresh && hands !== run.was) {
      if (run.n < BOARD.steps) { let d = run.n / 2 - run.at; for (; d > 62; d -= 63) run.text += '_'; run.text += BOARD_ABC[d] + BOARD_ABC[hands >> 6] + BOARD_ABC[hands & 63]; run.at = run.n / 2; } run.was = hands;
    }
    const k = run.was; if (fresh && k & 16) { resetCar(T, R.me); run.reset = false; } I.steer = ((k >> 5) - 63) / 63; I.gas = k & 1; I.brake = k & 2 ? 1 : 0; I.hand = !!(k & 4); I.nitro = !!(k & 8);
    const lap = R.me.lap; plain(STEP); run.n++; if (R.me.lap > lap) { run.laps.push(run.n - run.from); run.from = run.n; }
  };
  R.run = run; R.step = () => { if (!R.going) return; const steer = I.steer, gas = I.gas, brake = I.brake, hand = I.hand, nitro = I.nitro; run.step(run.hands()); I.steer = steer; I.gas = gas; I.brake = brake; I.hand = hand; I.nitro = nitro; };
  return run;
}
/* The server's side: the laps, in steps, of a run of n steps. Null for a list that no game wrote. */
function boardPlay(track, rev, n, text) {
  if (!TRACKS.some((t) => t.id === track) || !Number.isInteger(n) || n < 1 || n > BOARD.steps || typeof text !== 'string') return null;
  const run = boardRun(roadOf(track, !!rev)), at = (i) => BOARD_ABC.indexOf(text[i]); run.R.going = true; let i = 0, next = 0;
  const wait = () => { while (text[i] === '_') { next += 63; i++; } if (i >= text.length) { next = Infinity; return true; } const d = at(i), a = at(i + 1), b = at(i + 2); if (d < 0 || i + 2 >= text.length || a < 0 || b < 0 || a * 64 + b > 4063) return false; next += d; i++; return true; };
  if (!wait() || next !== 0) return null;
  while (run.n < n) { let k = run.was; if (run.n % 2 === 0 && run.n / 2 === next) { k = at(i) * 64 + at(i + 1); i += 2; if (!wait()) return null; } run.step(k); run.R.me.ev.length = 0; }
  return next === Infinity || next * 2 >= n ? run.laps : null;
}


/* ---------- cars: 20 original cars, their numbers and their drawings ----------
   st: top speed, acceleration, grip, nitro, rough ground (0-100). slide: how freely it drifts. mass: who pushes whom.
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
const carBy = (id) => CARS.find((c) => c.id === id) || CARS[0];
const PARTS = ['engine', 'turbo', 'tyres', 'nitro', 'springs'];   // one part for each number in st
const PART_STEP = 4, PART_MAX = 10, TIER_MAX = 5;

/* From the five numbers to what the physics uses */
function specFrom(car, st, look) {
  const l = look || {};
  return {
    id: car.id, col: l.col || car.col, trim: l.trim || car.trim, decal: l.decal || '', dcol: l.dcol || '', smoke: l.smoke || '', flame: l.flame || '', slide: car.slide, mass: car.mass, st,
    top: 0.95 + st[0] * 0.0017, acc: 0.85 + st[1] * 0.006, turn: 0.945 + st[2] * 0.0016, hold: 0.9 + st[2] * 0.004, tank: 0.85 + st[3] * 0.006, off: clamp(st[4] * 0.007, 0, 0.8),
  };
}
const statsOf = (car, own) => car.st.map((v, i) => v + (own ? own.parts[i] * PART_STEP + (own.tier - 1) * 1.5 : 0));
const powerOf = (st) => Math.round(st.reduce((a, b) => a + b, 0));
/* A computer driver's car: any body, brought to the wanted total */
function specAt(car, power, look) { const k = power / powerOf(car.st); return specFrom(car, car.st.map((v) => v * k), look); }

/* ---- drawings: seen from above, nose to the right, about 50 x 22 units ---- */
const SW = 80, SH = 52;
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
    events: [['race', 'xionodromiko', 2, '', 'long', 2], ['drift', 'limni', 4, '', 3000, 8000, 15000], ['race', 'elatodasos', 3, '', 'clean', 3], ['elim', 'limni', 0, 'rg', 'props', 5], ['race', 'limni', 4, 'n', 'lead'], ['deliver', 'xionodromiko', 2, 'r', 74], ['duel', 'elatodasos', 3, 'rg', 'clean', 3, 'chain', 5]] },
  { id: 'ruins', name: ['Τα αρχαία', 'The ruins'], info: ['Κολόνες δυόμισι χιλιάδων χρόνων. Μην ακουμπήσεις τίποτα.', 'Columns two and a half thousand years old. Touch nothing.'], power: 334, skill: 0.88, band: 1.1, map: 'stadio', chest: ['paneri', 'baoulo', 'baoulo'],
    events: [['race', 'stadio', 3, '', 'draft', 4], ['drift', 'agora', 3, '', 1500, 3300, 6200], ['race', 'naos', 3, '', 'chain', 5], ['elim', 'agora', 0, 'rn', 'clean', 2], ['race', 'agora', 3, 'g', 'dry'], ['time', 'stadio', 2, 'r', 55, 51, 48.5], ['duel', 'naos', 3, 'r', 'clean', 2, 'drift', 3500]] },
  { id: 'volcano', name: ['Το ηφαίστειο', 'The volcano'], info: ['Το τέρμα του κόσμου. Από κάτω κάποιος χτυπάει ένα αμόνι.', 'The end of the world. Somebody below is hammering on an anvil.'], power: 362, skill: 0.896, band: 1, map: 'krateras', chest: ['baoulo', 'baoulo', 'amforeas'],
    events: [['race', 'kaldera', 3, '', 'lead'], ['drift', 'lava', 3, '', 1700, 3800, 7000], ['race', 'lava', 3, '', 'clean', 2], ['elim', 'kaldera', 0, 'rn', 'drift', 3000], ['race', 'krateras', 3, '', 'gap', 2], ['deliver', 'kaldera', 2, 'rg', 47], ['duel', 'krateras', 3, 'n', 'clean', 2, 'chain', 5]] },
];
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
  .concat(REGIONS.map((r, i) => ({ id: r.id, name: [['Κύπελλο λιμανιού', 'Harbour cup'], ['Κύπελλο ελαιώνα', 'Olive cup'], ['Κύπελλο Χώρας', 'Village cup'], ['Κύπελλο φάρου', 'Lighthouse cup'], ['Κύπελλο πόλης', 'City cup'], ['Κύπελλο χιονιού', 'Snow cup'], ['Κύπελλο αρχαίων', 'Ruins cup'], ['Κύπελλο φωτιάς', 'Fire cup']][i], tracks: TRACKS.slice(i * 3, i * 3 + 3).map((t) => t.id), power: r.power + 22, skill: r.skill + 0.01, need: i })))
  .concat([{ id: 'grand', name: ['Μεγάλο κύπελλο', 'Grand cup'], tracks: ['molos', 'liotrivi', 'kamara', 'panigyri', 'periferiakos', 'limni', 'naos', 'krateras'], power: 395, skill: 0.925, need: 7 }]);
const CUP_POINTS = [10, 7, 5, 3, 2, 1];

const PRIZE = [100, 75, 60, 45, 35, 25];                       // coins by place, before the region factor
const levelNeed = (l) => 60 + 45 * l;                          // xp from level l to l + 1
function levelOf(xp) { let l = 1; while (xp >= levelNeed(l)) { xp -= levelNeed(l); l++; } return { l, xp, need: levelNeed(l) }; }
const levelPrize = (l) => (l % 10 === 0 ? { box: 'baoulo', eyes: 10 } : l % 5 === 0 ? { box: 'paneri', eyes: 3 } : { coins: 60 + l * 15 });
const STREAK = [{ coins: 80 }, { box: 'kafasi' }, { coins: 160 }, { eyes: 4 }, { box: 'paneri' }, { coins: 400 }, { box: 'baoulo' }];
const num = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, save.lang === 'en' ? ',' : '.');

/* ---------- wire: what the page and the game server agree on. No DOM in this file. ----------
   Every message is a small object with its kind in k. A car travels as a list of whole numbers. */
const WIRE = 'd42b9aede8';   // made by build.mjs from the files that both sides run. If it differs, the page asks for a refresh.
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

/* The same race on every screen and on the server. d: what the server sent. seat: the car that is driven here, -1 on the server.
   On the server the computer drivers think; on a page every car but the own one follows the news. */
function netRace(d, seat) {
  const T = roadOf(d.track, d.rev), server = seat < 0, list = d.seats.map((s, i) => ({ spec: specAt(carBy(s.car), s.power, wearLook(s.look)), human: !s.bot, net: !(server && s.bot), seat: i, skill: s.skill || 1, name: '', who: s }));
  const mine = server ? null : list[seat], R = makeRace(T, { me: mine && mine.spec, bots: list.filter((x) => x !== mine), mode: d.mode, laps: d.mode === 'elim' ? 99 : d.laps, seed: d.seed, rain: d.rain, night: d.night, wind: d.wind, band: server ? d.band : 0, online: true });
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
  const cleanOpts = (old, m) => { const q = m && typeof m === 'object' ? m : {}, has = (k, list) => (list.includes(q[k]) ? q[k] : old[k]); return { mode: has('mode', ONLINE_MODES), track: q.track === '' || (typeof q.track === 'string' && trackBy(q.track)) ? q.track : old.track, sky: has('sky', SKIES.concat('')), rev: has('rev', [0, 1, 2]), laps: has('laps', [0, 1, 2, 3, 4, 5]), fair: has('fair', [true, false]), bots: has('bots', [-1, 0, 1, 2]) }; };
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
    const def = trackBy(id), dark = ['night', 'fair', 'lava'].includes(def.theme), snow = def.theme === 'snow', mode = room.open && !(room.round % 3 !== 2) ? 'elim' : q.mode;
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
    const X = room.race = { id: d.id, d, at: now() + o.lead, R: netRace(d, -1), level, who: line.map((x) => x.p), kept: line.map((x) => (x.p ? x.p.id : 0)), raw: [], fresh: new Set(), bad: line.map(() => 0), lastProg: line.map(() => 0), cross: line.map(() => 0), fin: [], outs: [], takes: [], first: 0, elimAt: 22, endAt: 0 };
    line.forEach((x, i) => { if (x.p) { x.p.seat = i; x.p.ready = false; } }); for (const p of room.list) if (!l.includes(p)) p.seat = -1; room.round++; room.past.push(d.track); if (room.past.length > 8) room.past.shift(); for (const p of l) say(p, raceFor(X, p.seat, 0)); room.dirty = true;
  }
  const raceFor = (X, seat, takeAt) => ({ k: 'race', d: X.d, at: X.at, now: now(), seat, take: takeAt, fin: X.fin, outs: X.outs, c: packCar(X.R.cars[seat], X.R.t) });
  /* The computer goes on with a car whose driver left or does not answer. Whoever comes back takes it again. */
  function toComputer(room, i) { const X = room.race, c = X.R.cars[i], old = X.d.seats[i]; X.who[i] = null; X.raw[i] = null; if (old.bot) return; const s = computer(X.d, X.level, 1, old); newDriver(X.R, X.d, i, s); c.net = false; c.faint = 0; all(room, { k: 'seat', i, s, was: old.id }); }
  function take(room, p, i, wait) { const X = room.race, at = now() < X.at - 600 ? 0 : X.R.t + wait; p.seat = i; X.kept[i] = p.id; X.takes = X.takes.filter((q) => q.p !== p); X.takes.push({ i, p, at }); say(p, raceFor(X, i, at)); }
  /* Whoever comes in the middle of a race gets the best computer car that is still worth driving */
  function seatFor(room) {
    const X = room.race; if (!X || X.endAt || (!room.open && room.o.bots < 0)) return -1; const R = X.R, len = R.T.len, total = R.laps * len;
    const l = R.standing().filter((c) => c.bot && !c.done && !c.out && !X.kept[c.seat] && !X.takes.some((t) => t.i === c.seat)), c = l[0]; if (!c) return -1; if (R.mode === 'elim') return R.cars.filter((x) => !x.out).length > 3 && l.length > 1 ? c.seat : -1; return total - c.prog > Math.max(8000, len) ? c.seat : -1;
  }
  function dropIn(room, p) { const i = seatFor(room); if (i >= 0) take(room, p, i, 3.4); }
  function mark(room, i, t) { const X = room.race, c = X.R.cars[i]; c.done = t; X.first = X.first || t; X.fin.push([i, t]); all(room, { k: 'fin', i, t }); }
  function knock(room, i, place) { const X = room.race, c = X.R.cars[i]; c.out = X.R.t; c.place = place; X.outs.push([i, X.R.t, place]); all(room, { k: 'gone', i, t: X.R.t, place }); }

  function run(room, t) {
    const X = room.race, R = X.R, want = (t - X.at) / 1000, total = R.laps * R.T.len; if (want < 0) return; R.going = true;
    const lead = R.cars.filter((c) => !c.bot && !c.done && !c.out).sort((a, b) => b.prog - a.prog)[0]; if (lead) R.me = lead;   // the computer drivers stay within reach of the first player
    if (want - R.t > 3) R.t = want; for (let n = 0; R.t + STEP <= want && n < 400; n++) R.step(STEP);
    for (const c of R.cars) { c.ev.length = 0; const i = c.seat; if (c.bot && c.done && !X.fin.some((f) => f[0] === i)) mark(room, i, c.done); else if (c.net && !c.done && !c.out && R.mode !== 'elim' && c.prog >= total) { X.cross[i] = X.cross[i] || R.t; if (R.t - X.cross[i] > 1.5) mark(room, i, X.cross[i]); } }
    if (X.takes.length) X.takes = X.takes.filter((q) => { if (R.t < q.at) return true; const c = R.cars[q.i]; if (q.p.room !== room || q.p.seat !== q.i || !here(q.p) || c.done || c.out) return false; const s = human(q.p, X.d.seats[q.i].power); newDriver(R, X.d, q.i, s); c.net = true; c.seen = true; c.heardT = R.t; X.lastProg[q.i] = c.prog; X.raw[q.i] = null; X.who[q.i] = q.p; all(room, { k: 'seat', i: q.i, s, was: 0 }); return false; });
    X.who.forEach((p, i) => { if (!p || R.cars[i].bot || R.cars[i].done || R.cars[i].out) return; if ((!p.link && t - p.goneAt > GRACE) || (p.away && t - p.awayAt > 1200)) toComputer(room, i); });
    if (R.mode === 'elim' && R.t >= X.elimAt) { const left = R.standing().filter((c) => !c.out), last = left[left.length - 1]; X.elimAt += 10; if (left.length > 1) knock(room, last.seat, left.length); if (left.length <= 2) { left[0].place = 1; mark(room, left[0].seat, R.t); X.endAt = X.endAt || R.t + 1.4; } }
    // News for everybody, in one message
    const c = R.cars.filter((x) => !x.out && (x.bot || X.fresh.has(x.seat))).map((x) => [x.seat].concat(x.bot ? packCar(x, R.t) : X.raw[x.seat])); X.fresh.clear(); if (c.length) all(room, { k: 'w', id: X.id, c });
    const busy = R.cars.some((q, i) => X.kept[i] && !q.done && !q.out);   // somebody still drives, or may come back
    if (!X.endAt && (!busy || (X.first && R.t > X.first + o.late) || R.t > 400)) X.endAt = R.t + 1.4; if (X.endAt && R.t >= X.endAt) finish(room);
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
    fin(p, m) { const X = mine(p, m), t = num(m.t); if (!X || X.R.mode === 'elim') return; const c = X.R.cars[p.seat]; if (c.done || c.out || !(t > 5) || Math.abs(t - X.R.t) > 3 || c.prog < X.R.laps * X.R.T.len - 280) return; mark(p.room, p.seat, Math.round(t * 1000) / 1000); },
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

export const VERSION = '3.5.0';
export { makeHub, roadOf, TRACKS, BEAT, WIRE, BOARD, boardPlay };
