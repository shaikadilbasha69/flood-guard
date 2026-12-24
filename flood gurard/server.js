const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0'; // required on Render so the port is reachable
const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const DB_FILE = path.join(ROOT, 'database.json');
const MAX_BODY = 1024 * 100; // 100 KB

const seed = require('./seed-data');
const clone = x => JSON.parse(JSON.stringify(x));
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

let db;

function save() {
  try {
    const tmp = DB_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(db, null, 2));
    fs.renameSync(tmp, DB_FILE);
  } catch (e) {
    // Never crash the server if the disk is read-only; data stays in memory.
    console.error('Could not save database.json:', e.message);
  }
}

try {
  db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
} catch {
  db = clone(seed);
  save();
}

function json(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(data));
}
const nf = res => json(res, 404, { error: 'Not found' });

function readBody(req) {
  return new Promise((resolve, reject) => {
    let s = '';
    req.on('data', c => {
      s += c;
      if (s.length > MAX_BODY) {
        reject(Object.assign(new Error('Body too large'), { status: 413 }));
        req.destroy();
      }
    });
    req.on('end', () => {
      try { resolve(s ? JSON.parse(s) : {}); }
      catch { reject(Object.assign(new Error('Invalid JSON'), { status: 400 })); }
    });
    req.on('error', reject);
  });
}

const risk = v => {
  const f = v.factors || {};
  const pct = Math.max(0, Math.min(100, Math.round(
    (+f.rainfall || 0) * .28 + (+f.riverLevel || 0) * .32 + (+f.elevation || 0) * .12 +
    (+f.drainage || 0) * .12 + (+f.historical || 0) * .16)));
  return { riskPct: pct, riskLevel: pct >= 80 ? 'CRITICAL' : pct >= 55 ? 'HIGH' : pct >= 30 ? 'MODERATE' : 'LOW' };
};

async function api(req, res, p) {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    return res.end();
  }
  if (p === '/api/health') return json(res, 200, { ok: true, service: 'Varada Drishti API', time: new Date().toISOString() });
  if (p === '/api/bootstrap') return json(res, 200, clone(db));
  if (p === '/api/villages') return json(res, 200, db.villages);
  if (p.startsWith('/api/villages/')) {
    const id = decodeURIComponent(p.split('/').pop());
    const v = db.villages.find(x => x.id === id);
    return v ? json(res, 200, v) : nf(res);
  }
  if (p === '/api/alerts') return json(res, 200, db.alerts);
  if (p.startsWith('/api/alerts/')) {
    const id = decodeURIComponent(p.split('/').pop());
    const a = db.alerts.find(x => x.id === id);
    if (!a) return nf(res);
    if (req.method === 'PATCH') {
      const b = await readBody(req);
      if (!['ACTIVE', 'ACKNOWLEDGED', 'RESOLVED'].includes(b.status)) return json(res, 400, { error: 'Invalid status' });
      a.status = b.status;
      a.lastUpdated = 'just now';
      save();
    }
    return json(res, 200, a);
  }
  if (p === '/api/weather') return json(res, 200, db.weather);
  if (p === '/api/river') return json(res, 200, db.riverLocations);
  if (p === '/api/forecast') return json(res, 200, { periods: db.forecastPeriods, timeline: db.forecastTimeline });
  if (p === '/api/analytics') return json(res, 200, db.analytics);
  if (p === '/api/settings' && req.method === 'GET') return json(res, 200, db.settings);
  if (p === '/api/settings' && req.method === 'PUT') {
    const b = await readBody(req);
    // hasOwnProperty blocks "__proto__" / "constructor" pollution tricks
    if (typeof b.group !== 'string' || typeof b.key !== 'string' ||
        !has(db.settings, b.group) || !has(db.settings[b.group], b.key)) {
      return json(res, 400, { error: 'Invalid setting' });
    }
    db.settings[b.group][b.key] = Boolean(b.value);
    save();
    return json(res, 200, db.settings);
  }
  if (p === '/api/risk/calculate' && req.method === 'POST') {
    const b = await readBody(req);
    const v = b.id ? db.villages.find(x => x.id === b.id) : b.village;
    if (!v || typeof v !== 'object') return json(res, 400, { error: 'Village id or village object required' });
    return json(res, 200, { villageId: v.id || null, ...risk(v) });
  }
  if (p === '/api/sensors/ingest' && req.method === 'POST') {
    const b = await readBody(req);
    const v = db.villages.find(x => x.id === b.villageId);
    if (!v) return nf(res);
    if (Number.isFinite(Number(b.rainfall))) v.rainfall = Number(b.rainfall);
    if (Number.isFinite(Number(b.riverLevel))) v.riverLevel = Number(b.riverLevel);
    const r = risk(v);
    Object.assign(v, r, { lastUpdated: 'just now' });
    save();
    return json(res, 200, { village: v, risk: r });
  }
  nf(res);
}

const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon'
};

function staticFile(res, p) {
  let rel;
  try { rel = decodeURIComponent(p === '/' ? '/index.html' : p); } catch { return nf(res); }
  const f = path.normalize(path.join(PUBLIC, rel));
  if (f !== PUBLIC && !f.startsWith(PUBLIC + path.sep)) return nf(res);
  fs.stat(f, (e, s) => {
    if (e || !s.isFile()) return nf(res);
    res.writeHead(200, {
      'Content-Type': mime[path.extname(f)] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    const stream = fs.createReadStream(f);
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  const p = new URL(req.url, 'http://localhost').pathname;
  try {
    if (p.startsWith('/api/')) await api(req, res, p);
    else staticFile(res, p);
  } catch (e) {
    if (e.status) return json(res, e.status, { error: e.message });
    console.error(e);
    json(res, 500, { error: 'Internal server error' });
  }
});

// Render's proxy keeps connections ~60s; avoid random 502s
server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;

server.listen(PORT, HOST, () => console.log(`Varada Drishti listening on http://${HOST}:${PORT}`));

process.on('SIGTERM', () => server.close(() => process.exit(0)));
