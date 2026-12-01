const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const root = path.resolve(__dirname, '..');
const port = 15000 + (process.pid % 40000);
const userDataDir = path.join(os.tmpdir(), 'chapada-int-' + process.pid + '-' + Date.now());
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${userDataDir}`, '--no-first-run', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let t;
  for (let i = 0; i < 60; i++) { try { t = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(x => x.type === 'page'); if (t) break; } catch {} await sleep(250); }
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map(); const errors = [];
  ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(m.error) : p.resolve(m.result); } else if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.text); };
  const send = (method, params = {}) => new Promise((resolve, reject) => { const mid = ++id; pending.set(mid, { resolve, reject }); ws.send(JSON.stringify({ id: mid, method, params })); });
  const ev = async expression => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;
  const nav = async rel => { await send('Page.navigate', { url: 'file:///' + path.join(root, rel).replace(/\\/g, '/') }); await sleep(1500); };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 360, height: 800, deviceScaleFactor: 2, mobile: true });

  const results = {};

  await nav('index.html');
  results.filterOptions = await ev(`JSON.stringify({days:[...document.querySelectorAll('[data-filter-days] option')].map(o=>o.value), levels:[...document.querySelectorAll('[data-filter-level] option')].map(o=>o.value)})`);
  results.filter = await ev(`(()=>{const d=document.querySelector('[data-filter-days]');d.value='2-3';d.dispatchEvent(new Event('change',{bubbles:true}));const vis=[...document.querySelectorAll('.route-card')].filter(c=>!c.hidden).length;const txt=document.querySelector('[data-filter-count]').textContent;const c=document.querySelector('[data-filter-clear]');const clearHidden=c.hidden;c.click();const after=[...document.querySelectorAll('.route-card')].filter(x=>!x.hidden).length;return JSON.stringify({visible:vis,text:txt,clearHidden,afterClear:after})})()`);

  results.carousel = await ev(`(async()=>{const card=document.querySelector('.route-card');const c=card.querySelector('[data-carousel]');const next=c.querySelector('[data-carousel-next]');const before=c.querySelector('[data-carousel-count]').textContent;next.click();await new Promise(r=>setTimeout(r,900));const after=c.querySelector('[data-carousel-count]').textContent;const active=[...c.querySelectorAll('.carousel__dot')].findIndex(d=>d.getAttribute('aria-current')==='true');return JSON.stringify({before,after,active});})()`);

  results.menu = await ev(`(async()=>{const t=document.querySelector('[data-nav-toggle]');const p=document.getElementById('site-menu');t.click();await new Promise(r=>setTimeout(r,100));const open={expanded:t.getAttribute('aria-expanded'),hidden:p.hidden,links:p.querySelectorAll('a').length};document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));await new Promise(r=>setTimeout(r,100));const closed={expanded:t.getAttribute('aria-expanded'),hidden:p.hidden,focus:document.activeElement===t};return JSON.stringify({open,closed})})()`);

  results.trip = await ev(`(async()=>{const b=document.querySelector('[data-trip]');b.click();await new Promise(r=>setTimeout(r,350));const m=document.getElementById('trip-modal');const open={hidden:m.hidden,locked:document.body.classList.contains('is-locked'),title:m.querySelector('[data-trip-title]').textContent,price:m.querySelector('[data-trip-price]').textContent.trim(),imgs:m.querySelectorAll('[data-trip-media] img').length};document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));await new Promise(r=>setTimeout(r,250));return JSON.stringify({open,closed:m.hidden,unlocked:!document.body.classList.contains('is-locked')})})()`);

  results.review = await ev(`(async()=>{const b=document.querySelector('.review__more:not([hidden])');if(!b)return JSON.stringify({missing:true});const text=b.closest('.review').querySelector('.review__text');const before={open:text.classList.contains('is-open'),expanded:b.getAttribute('aria-expanded'),label:b.textContent};b.click();await new Promise(r=>setTimeout(r,100));return JSON.stringify({before,after:{open:text.classList.contains('is-open'),expanded:b.getAttribute('aria-expanded'),label:b.textContent}})})()`);

  results.faq = await ev(`(async()=>{const d=document.querySelector('.faq details');const before=d.open;d.querySelector('summary').click();await new Promise(r=>setTimeout(r,100));return JSON.stringify({before,after:d.open})})()`);

  await nav('encante-se.html');
  results.lightbox = await ev(`(async()=>{const item=document.querySelector('[data-lightbox-item]');item.click();await new Promise(r=>setTimeout(r,300));const box=document.getElementById('lightbox');const img=box.querySelector('[data-lightbox-img]');const open={hidden:box.hidden,src:!!img.getAttribute('src'),alt:img.alt,count:box.querySelector('[data-lightbox-count]').textContent,locked:document.body.classList.contains('is-locked')};box.querySelector('[data-lightbox-next]').click();await new Promise(r=>setTimeout(r,250));const nextCount=box.querySelector('[data-lightbox-count]').textContent;document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));await new Promise(r=>setTimeout(r,250));return JSON.stringify({open,nextCount,closed:box.hidden,unlocked:!document.body.classList.contains('is-locked')})})()`);

  results.errors = errors;
  console.log(JSON.stringify(results, null, 2));
  ws.close();
})().catch(e => { console.error(e); process.exitCode = 1; }).finally(async () => { chrome.kill(); await sleep(200); try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {} });
