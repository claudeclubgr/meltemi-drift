// Meltemi Drift, the server of the online races. Rooms live only in memory: no database, no accounts, no files written.
//   node server.mjs                                   behind nginx, on 127.0.0.1:8321
//   node online/server.mjs --static upload --host 0.0.0.0 --port 8080    the game and the server together, for a try or for a host that runs Node
// Other settings: --origins https://a.gr,https://b.gr (pages on other addresses that may connect), --follow <link> (see below)
import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { readFileSync, realpathSync } from 'node:fs';
import { join, resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from './ws/wrapper.mjs';
import { makeHub, roadOf, netRoad, MARATHONS, TRACKS, BEAT, VERSION } from './game.mjs';

const args = {}; for (let i = 2; i < process.argv.length; i += 2) args[process.argv[i].replace(/^--/, '')] = process.argv[i + 1] || '';
const port = +(args.port || process.env.PORT || 8321), host = args.host || process.env.HOST || '127.0.0.1', here = dirname(fileURLToPath(import.meta.url));
const origins = (args.origins || process.env.ORIGINS || '').split(',').map((s) => s.trim().replace(/\/$/, '')).filter(Boolean);
const PER_ADDRESS = 40, BURST = 160, PER_SECOND = 80, SILENT = 10000;   // connections from one address, messages in a row and per second, ms to say hello
const log = (...a) => console.log(new Date().toISOString(), ...a), random = () => randomBytes(4).readUInt32LE(0) / 4294967296;

/* Everybody drives on the same roads: made once, before the first player comes */
for (const t of TRACKS) for (const rev of [false, true]) roadOf(t.id, rev);
for (const id in MARATHONS) netRoad(id);
const hub = makeHub({ version: VERSION, now: () => performance.now(), random, fault: (e) => log('fault', e && e.stack) });

/* ---- pages, only with --static ---- */
const KIND = { '.html': 'text/html; charset=utf-8', '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.webp': 'image/webp', '.js': 'text/javascript; charset=utf-8', '.mp3': 'audio/mpeg' }, folder = args.static ? resolve(args.static) : '';
function page(req, res, path) {
  const name = path.endsWith('/') ? 'index.html' : path.split('/').pop(), type = KIND[extname(name)]; let body = null; if (folder && type && /^[\w-]+\.[a-z0-9]+$/.test(name)) try { body = readFileSync(join(folder, name)); } catch (e) { /* not there */ }
  if (!body) { res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found\n'); return; }
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': body.length, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' }).end(req.method === 'HEAD' ? undefined : body);
}
const web = createServer((req, res) => {
  const path = (req.url || '/').split('?')[0]; if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end(); return; }
  if (/\/online$/.test(path)) { const t = JSON.stringify(Object.assign(hub.status(), { version: VERSION })), head = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }; if (origins.includes(req.headers.origin)) head['Access-Control-Allow-Origin'] = req.headers.origin; res.writeHead(200, head).end(t); return; }
  page(req, res, path);
});
web.requestTimeout = 15000; web.headersTimeout = 10000;

/* ---- players ---- */
const wss = new WebSocketServer({ noServer: true, maxPayload: 4096, perMessageDeflate: false, clientTracking: true }), from = new Map();
const refuse = (socket, code, why) => { socket.end(`HTTP/1.1 ${code} ${why}\r\nConnection: close\r\nContent-Length: 0\r\n\r\n`, () => socket.destroy()); };
const local = (a) => /^(::1$|127\.|::ffff:127\.)/.test(a || '');
function allowed(req) {   // a browser says which page it comes from: the own address, or one from the list
  const o = req.headers.origin; if (!o) return true; if (origins.includes(o)) return true; try { return new URL(o).host === req.headers.host; } catch (e) { return false; }
}
web.on('upgrade', (req, socket, head) => {
  socket.on('error', () => {}); if (!/\/online$/.test((req.url || '').split('?')[0])) { refuse(socket, 404, 'Not Found'); return; } if (!allowed(req)) { refuse(socket, 403, 'Forbidden'); return; }
  const near = req.socket.remoteAddress, address = (local(near) && String(req.headers['x-forwarded-for'] || '').split(',').pop().trim()) || near; if ((from.get(address) || 0) >= PER_ADDRESS) { refuse(socket, 429, 'Too Many Requests'); return; }
  wss.handleUpgrade(req, socket, head, (ws) => play(ws, address));
});
function play(ws, address) {
  from.set(address, (from.get(address) || 0) + 1); let budget = BURST, at = performance.now(), over = false; ws.alive = true;
  const link = { from: address, send(t) { if (ws.readyState !== 1) return; if (ws.bufferedAmount > 1e6) { ws.terminate(); return; } if (ws.bufferedAmount > 60000 && t.startsWith('{"k":"w"')) return; ws.send(t); }, close() { ws.close(1000); } };   // a slow phone misses some news of the cars, never anything else
  const hello = setTimeout(() => { if (!link.p) ws.close(1008); }, SILENT); hub.open(link);
  const stop = (code) => { over = true; ws.close(code); };   // nothing that was already on its way is heard after this
  ws.on('message', (data, binary) => {
    if (over) return; const t = performance.now(); budget = Math.min(BURST, budget + ((t - at) / 1000) * PER_SECOND) - 1; at = t; if (budget < 0 || binary) { stop(1008); return; }
    let m; try { m = JSON.parse(data.toString()); } catch (e) { stop(1008); return; } try { hub.hear(link, m); } catch (e) { log('fault', e.stack); stop(1011); }
  });
  ws.on('pong', () => { ws.alive = true; }); ws.on('error', () => {});
  ws.on('close', () => { clearTimeout(hello); const n = from.get(address) - 1; if (n > 0) from.set(address, n); else from.delete(address); try { hub.gone(link); } catch (e) { log('fault', e.stack); } });
}
setInterval(() => { for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; ws.ping(); } }, 20000).unref();

/* The heart: every BEAT ms, on average exactly */
let next = performance.now(); (function beat() { try { hub.tick(); } catch (e) { log('fault', e.stack); } next = Math.max(next + BEAT, performance.now()); setTimeout(beat, next - performance.now()); })();

/* ---- the end ---- */
let ending = false;
function end(why) { if (ending) return; ending = true; log('stop:', why); hub.stop(); for (const ws of wss.clients) ws.close(1012); web.close(); setTimeout(() => process.exit(0), 700); }
process.on('SIGTERM', () => end('asked to')); process.on('SIGINT', () => end('asked to'));
/* --follow <link>: the link points to the live version. When it moves to another one, this server lets the running races finish (two minutes at most) and stops; systemd starts the new version. */
if (args.follow) { let since = 0; setInterval(() => { let to = here; try { to = realpathSync(args.follow); } catch (e) { return; } if (to === realpathSync(here)) { since = 0; return; } since = since || performance.now(); if (!hub.status().races || performance.now() - since > 120000) end('a new version is installed'); }, 5000).unref(); }
let last = ''; setInterval(() => { const s = hub.status(), t = `players ${s.online}, races ${s.races}`; if (t !== last) { last = t; log(t); } }, 60000).unref();
web.on('error', (e) => { log('cannot start:', e.message); process.exit(1); });
web.listen(port, host, () => log(`Meltemi Drift online ${VERSION}, http://${host.includes(':') ? `[${host}]` : host}:${port}${folder ? '/ with the game' : ''}`));
