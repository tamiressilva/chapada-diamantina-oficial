// Usage: node tools/shot.js <page> <out> [width] [height] [scrollY|#selector]
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const root = path.resolve(__dirname, '..');
const [,, page = 'index.html', out = 'shot.png', width = '360', height = '800', target = '0'] = process.argv;
const port = 10000 + (process.pid % 50000);
const userDataDir = path.join(os.tmpdir(), 'chapada-shot-' + process.pid + '-' + Date.now());
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${userDataDir}`, '--no-first-run', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let t;
  for (let i = 0; i < 60; i++) { try { t = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(x => x.type === 'page'); if (t) break; } catch {} await sleep(250); }
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map();
  ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(m.error) : p.resolve(m.result); } };
  const send = (method, params = {}) => new Promise((resolve, reject) => { const mid = ++id; pending.set(mid, { resolve, reject }); ws.send(JSON.stringify({ id: mid, method, params })); });
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: +width, height: +height, deviceScaleFactor: 2, mobile: +width < 800 });
  await send('Page.navigate', { url: 'file:///' + path.join(root, page).replace(/\\/g, '/') });
  await sleep(1300);
  if (target.startsWith('#')) {
    await send('Runtime.evaluate', { expression: `document.documentElement.style.scrollBehavior='auto';document.querySelector(${JSON.stringify(target)}).scrollIntoView({block:'start',behavior:'instant'})` });
  } else if (+target) {
    await send('Runtime.evaluate', { expression: `document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,${+target})` });
  }
  await sleep(1400);
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.mkdirSync(path.dirname(path.resolve(root, 'tools', 'screens', out)), { recursive: true });
  fs.writeFileSync(path.resolve(root, 'tools', 'screens', out), Buffer.from(shot.data, 'base64'));
  console.log('saved', out);
  ws.close();
})().catch(e => { console.error(e); process.exitCode = 1; }).finally(async () => { chrome.kill(); await sleep(200); try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {} });
