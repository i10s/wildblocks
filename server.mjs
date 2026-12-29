// server.mjs: zero-dependency home Wi-Fi server for iPads and multiple devices.
// Serves Wildblocks on your local network AND runs /api/save so a single Family Code syncs Ander & Ion across every iPad/device.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { makeHandler } from './api/_family.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DATA = path.join(ROOT, '.data');
const PORT = +(process.env.PORT || 8000);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.glb': 'model/gltf-binary',
  '.bin': 'application/octet-stream',
  '.mp3': 'audio/mpeg',
};

let seq = Date.now();
const tags = new Map();
function fileFor(key) {
  const safe = key.replace(/[^a-zA-Z0-9._/-]/g, '');
  const full = path.resolve(DATA, safe);
  if (!full.startsWith(DATA + path.sep)) throw new Error('bad path');
  return full;
}
const box = {
  async read(key) {
    const f = fileFor(key);
    try {
      const text = await fs.promises.readFile(f, 'utf8');
      if (!tags.has(key)) tags.set(key, 't' + ++seq);
      return { text, tag: tags.get(key) };
    } catch (e) {
      if (e.code === 'ENOENT') return null;
      throw e;
    }
  },
  async write(key, text, tag) {
    const f = fileFor(key);
    const cur = fs.existsSync(f) ? (tags.get(key) || ('t' + ++seq)) : null;
    if (cur && !tags.has(key)) tags.set(key, cur);
    if ((cur || null) !== (tag || null)) return false;
    await fs.promises.mkdir(path.dirname(f), { recursive: true });
    const tmp = `${f}.${++seq}.tmp`;
    await fs.promises.writeFile(tmp, text, 'utf8');
    await fs.promises.rename(tmp, f);
    tags.set(key, 't' + ++seq);
    return true;
  },
};
const handleFamily = makeHandler(box);

const srv = http.createServer(async (req, res) => {
  try {
    const u = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    if (u.pathname === '/api/save' && req.method === 'POST') {
      const chunks = [];
      let len = 0;
      for await (const c of req) {
        len += c.length;
        if (len > 500_000) { res.writeHead(413).end('{"error":"big"}'); return; }
        chunks.push(c);
      }
      const r = await handleFamily(new Request(`http://localhost/api/save`, { method: 'POST', body: Buffer.concat(chunks) }));
      res.writeHead(r.status, Object.fromEntries(r.headers.entries()));
      res.end(await r.text());
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end(); return; }
    let rel = decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname);
    if (rel.startsWith('/.')) { res.writeHead(403).end(); return; }
    const full = path.resolve(ROOT, '.' + rel);
    if (!full.startsWith(ROOT + path.sep)) { res.writeHead(403).end(); return; }
    const st = await fs.promises.stat(full).catch(() => null);
    if (!st || !st.isFile()) { res.writeHead(404).end('Not found'); return; }
    const ext = path.extname(full).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': st.size,
      'Cache-Control': 'no-cache',
    });
    if (req.method === 'HEAD') { res.end(); return; }
    fs.createReadStream(full).pipe(res);
  } catch {
    res.writeHead(500).end('Server error');
  }
});

srv.listen(PORT, '0.0.0.0', () => {
  const ips = Object.values(os.networkInterfaces()).flat().filter((i) => i && i.family === 'IPv4' && !i.internal).map((i) => i.address);
  console.log(`Wildblocks running on:`);
  console.log(`  This computer: http://localhost:${PORT}`);
  for (const ip of ips) console.log(`  iPads on Wi-Fi: http://${ip}:${PORT}`);
  console.log(`Family multi-device sync active at /api/save (stored in .data/)`);
});
