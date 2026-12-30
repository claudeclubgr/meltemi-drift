// Meltemi Drift, the check of the Leaderboards. It drives a run again from the list of what the hands did (boardRun in game.mjs) and says which laps it holds.
// It keeps nothing, writes no files, calls nobody and is never open to the internet: the Claude Club's own server asks it, on the same machine.
//   node check.mjs --port 8331 --follow <link>        POST /check {v, track, rev, n, hands} -> {ok, v, laps, drift}, laps in steps of 1/120 of a second, drift: the drift points of each of them
//   node check.mjs --tracks                           prints the tracks (names and outlines) for the Club's page and stops
import { createServer } from 'node:http';
import { realpathSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { roadOf, TRACKS, BOARD, boardPlay, VERSION } from './game.mjs';

const args = {}; for (let i = 2; i < process.argv.length; i += 2) args[process.argv[i].replace(/^--/, '')] = process.argv[i + 1] || '';
if ('tracks' in args) {
  const DOTS = 72, tracks = TRACKS.map((t) => {
    const T = roadOf(t.id, false), dots = []; for (let i = 0; i < DOTS; i++) { const k = Math.floor((i / DOTS) * T.N); dots.push([T.x[k], T.y[k]]); }
    const xs = dots.map((p) => p[0]), ys = dots.map((p) => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), size = Math.max(Math.max(...xs) - x0, Math.max(...ys) - y0), dx = (size - Math.max(...xs) + x0) / 2, dy = (size - Math.max(...ys) + y0) / 2;
    return { id: t.id, name: t.name[0], line: dots.flatMap((p) => [Math.round(((p[0] - x0 + dx) / size) * 1000), Math.round(((p[1] - y0 + dy) / size) * 1000)]) };   // in a square of 1000
  });
  console.log(JSON.stringify({ v: BOARD.v, tracks })); process.exit(0);
}
const port = +(args.port || 8331), here = realpathSync(dirname(fileURLToPath(import.meta.url))), MOST = 200000, log = (...a) => console.log(new Date().toISOString(), ...a);
for (const t of TRACKS) for (const rev of [false, true]) roadOf(t.id, rev);

const web = createServer((req, res) => {
  const say = (code, o) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', Connection: 'close' }).end(JSON.stringify(o)); };
  if (req.method === 'GET' && req.url === '/online') { say(200, { ok: true, version: VERSION, v: BOARD.v }); return; }
  if (req.method !== 'POST' || req.url !== '/check') { say(404, { ok: false }); return; }
  const parts = []; let size = 0; req.on('error', () => {});
  req.on('data', (d) => { size += d.length; if (size > MOST) { say(413, { ok: false }); req.destroy(); return; } parts.push(d); });
  req.on('end', () => {
    if (size > MOST) return; let m = null; try { m = JSON.parse(Buffer.concat(parts).toString()); } catch (e) { /* no run */ } if (!m || typeof m !== 'object') { say(400, { ok: false }); return; } if (m.v !== BOARD.v) { say(409, { ok: false, v: BOARD.v }); return; }
    const at = performance.now(); let laps = null; try { laps = boardPlay(m.track, m.rev === true, m.n, m.hands); } catch (e) { log('fault', e && e.stack); }
    log(`${typeof m.track === 'string' ? m.track.replace(/[^a-z]/g, '').slice(0, 20) : '?'}, ${laps ? laps.length + ' laps' : 'refused'}, ${Math.round(performance.now() - at)} ms`); say(200, { ok: !!laps, v: BOARD.v, laps: laps || [], drift: (laps && laps.drift) || [] });
  });
});
web.requestTimeout = 10000; web.headersTimeout = 5000; web.maxConnections = 20;
const end = (why) => { log('stop:', why); web.close(() => process.exit(0)); setTimeout(() => process.exit(0), 3000).unref(); };
process.on('SIGTERM', () => end('asked to')); process.on('SIGINT', () => end('asked to'));
/* --follow <link>: the link points to the live version. When it moves to another one this program stops and systemd starts the new version. */
if (args.follow) { const t = setInterval(() => { let to = here; try { to = realpathSync(args.follow); } catch (e) { return; } if (to !== here) { clearInterval(t); end('a new version is installed'); } }, 2000); t.unref(); }
web.on('error', (e) => { log('cannot start:', e.message); process.exit(1); });
web.listen(port, '127.0.0.1', () => log(`Meltemi Drift check ${VERSION}, http://127.0.0.1:${port}`));
