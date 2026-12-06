// Headless Chrome runtime audit without external deps (uses CDP over WebSocket).
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const root = path.resolve(__dirname, '..');
const port = 10000 + (process.pid % 50000);
const userDataDir = path.join(os.tmpdir(), 'chapada-cdp-' + process.pid + '-' + Date.now());
const outDir = path.join(root, 'tools', 'screens');
fs.mkdirSync(outDir, { recursive: true });
const VIEW = +(process.argv[2] || 360);
const HEIGHT = +(process.argv[3] || 800);

const pages = [
  ...fs.readdirSync(root).filter(f => f.endsWith('.html')),
  ...fs.readdirSync(path.join(root, 'roteiros')).filter(f => f.endsWith('.html')).map(f => 'roteiros/' + f),
].sort();

const chrome = spawn(CHROME, [
  '--headless=new',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${userDataDir}`,
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-gpu',
  '--hide-scrollbars',
  '--allow-file-access-from-files',
  'about:blank',
], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function getJSON(url, opts) {
  const res = await fetch(url, opts);
  return res.json();
}

async function main() {
  let target;
  for (let i = 0; i < 60; i++) {
    try {
      target = (await getJSON(`http://127.0.0.1:${port}/json/list`)).find(t => t.type === 'page');
      if (target) break;
    } catch {}
    await sleep(250);
  }
  if (!target) throw new Error('Chrome did not start');

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  const events = [];
  ws.onmessage = ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
    } else if (msg.method) events.push(msg);
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const mid = ++id;
    pending.set(mid, { resolve, reject });
    ws.send(JSON.stringify({ id: mid, method, params }));
  });

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: VIEW, height: HEIGHT, deviceScaleFactor: 2, mobile: VIEW < 800 });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });

  const report = [];
  for (const rel of pages) {
    events.length = 0;
    const url = 'file:///' + path.join(root, rel).replace(/\\/g, '/');
    await send('Page.navigate', { url });
    await sleep(1400);

    const evalRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const vw = document.documentElement.clientWidth;
        const docW = document.documentElement.scrollWidth;
        const bodyW = document.body.scrollWidth;
        const over = [];
        const seen = new Set();
        for (const el of document.querySelectorAll('body *')) {
          if (el.closest('.carousel__track, .carousel__dots, .gallery, .trip-modal, .lightbox, [hidden], details:not([open]) > *:not(summary)')) continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (r.right > vw + 1 || r.left < -1) {
            const cls = (el.className && typeof el.className === 'string') ? el.className.split(' ').slice(0,3).join('.') : '';
            const key = el.tagName + ':' + cls + ':' + Math.round(r.width);
            if (!seen.has(key)) { seen.add(key); over.push({ tag: el.tagName, cls, left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width) }); }
          }
        }
        const small = [];
        for (const el of document.querySelectorAll('a, button, summary, input, select, [role="button"]')) {
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (r.height < 44 || r.width < 44) {
            const label = (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\\s+/g,' ').slice(0, 40);
            small.push({ tag: el.tagName, cls: (typeof el.className === 'string' ? el.className.split(' ').slice(0,2).join('.') : ''), w: Math.round(r.width), h: Math.round(r.height), label });
          }
        }
        const broken = [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.currentSrc || i.src);
        const imgsNoDim = [...document.images].filter(i => !i.getAttribute('width') && !i.getAttribute('height') && !i.style.aspectRatio).length;
        return {
          title: document.title,
          vw, docW, bodyW,
          overflow: over.slice(0, 12),
          small: small.slice(0, 16),
          smallCount: small.length,
          brokenImages: broken,
          imgCount: document.images.length,
          imgsNoDim,
          detailsOpen: document.querySelectorAll('details[open]').length,
          scripts: document.scripts.length
        };
      })()`,
      returnByValue: true,
    });

    const errs = events.filter(e => e.method === 'Runtime.exceptionThrown' || (e.method === 'Log.entryAdded' && e.params.entry.level === 'error')).map(e => e.method === 'Runtime.exceptionThrown' ? e.params.exceptionDetails.text + ' ' + (e.params.exceptionDetails.exception?.description || '') : e.params.entry.text);

    report.push({ page: rel, ...evalRes.result.value, errors: errs.slice(0, 5) });

    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
    fs.writeFileSync(path.join(outDir, rel.replace(/[\\/]/g, '__').replace('.html', '') + '-' + VIEW + '.png'), Buffer.from(shot.data, 'base64'));
  }

  console.log(JSON.stringify(report, null, 2));
  ws.close();
}

main().catch(e => { console.error(e); process.exitCode = 1; }).finally(async () => {
  chrome.kill();
  await sleep(300);
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
});
