import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const tempDir = "C:\\Users\\Sahil Sharma\\AppData\\Local\\Temp\\chrome_capture_profile";

if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

const outDir = "C:\\Users\\Sahil Sharma\\.gemini\\antigravity\\brain\\b9677269-8c8e-4cd6-bb00-e3288f0560c0";

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  console.log("Launching Chrome...");
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    `--user-data-dir=${tempDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--window-size=1440,900',
    'about:blank'
  ]);

  await sleep(1500);

  // Get websocket url
  let wsUrl = null;
  for (let i = 0; i < 10; i++) {
    try {
      const res = await fetch('http://127.0.0.1:9222/json');
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0 && data[0].webSocketDebuggerUrl) {
        wsUrl = data[0].webSocketDebuggerUrl;
        break;
      }
    } catch (e) {
      await sleep(500);
    }
  }

  if (!wsUrl) {
    console.error("Could not find WebSocket URL");
    chrome.kill();
    process.exit(1);
  }

  console.log("Connecting to:", wsUrl);
  const ws = new WebSocket(wsUrl);

  let idCounter = 1;
  const pending = new Map();

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const resolver = pending.get(msg.id);
      pending.delete(msg.id);
      resolver(msg.result || msg.error);
    }
  };

  function send(method, params = {}) {
    return new Promise((resolve) => {
      const id = idCounter++;
      pending.set(id, resolve);
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  await new Promise(r => ws.onopen = r);
  console.log("Connected to Chrome via WebSocket!");

  await send('Page.enable');
  await send('DOM.enable');
  await send('CSS.enable');
  await send('Runtime.enable');

  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });

  console.log("Navigating to http://localhost:3000...");
  await send('Page.navigate', { url: 'http://localhost:3000' });

  // Wait for load and render
  await sleep(5000);

  // Extract element metrics and styles
  const evalRes = await send('Runtime.evaluate', {
    expression: `(() => {
      const getStyles = (el) => {
        if (!el) return null;
        const cs = window.getComputedStyle(el);
        return {
          fontFamily: cs.fontFamily,
          fontSize: cs.fontSize,
          fontWeight: cs.fontWeight,
          color: cs.color,
          backgroundColor: cs.backgroundColor,
          backgroundImage: cs.backgroundImage
        };
      };

      const sections = Array.from(document.querySelectorAll('section, header, footer')).map(s => ({
        id: s.id,
        tagName: s.tagName,
        className: s.className,
        rect: s.getBoundingClientRect(),
        bg: window.getComputedStyle(s).backgroundImage,
        bgColor: window.getComputedStyle(s).backgroundColor
      }));

      const headings = Array.from(document.querySelectorAll('h1, h2, h3')).map(h => ({
        tag: h.tagName,
        text: h.innerText.slice(0, 50),
        styles: getStyles(h)
      }));

      const images = Array.from(document.querySelectorAll('img')).map(img => ({
        src: img.src,
        alt: img.alt,
        width: img.naturalWidth || img.width,
        height: img.naturalHeight || img.height,
        rect: img.getBoundingClientRect()
      }));

      const bodyBg = window.getComputedStyle(document.body).backgroundImage;
      const bodyColor = window.getComputedStyle(document.body).backgroundColor;

      return {
        title: document.title,
        bodyBg,
        bodyColor,
        totalHeight: document.documentElement.scrollHeight,
        sections,
        headings,
        images
      };
    })()`,
    returnByValue: true
  });

  fs.writeFileSync(path.join(outDir, 'page_audit_data.json'), JSON.stringify(evalRes.value, null, 2));
  console.log("Saved page_audit_data.json");

  // Capture full page screenshot
  console.log("Taking full page screenshot...");
  const fullShot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true
  });

  if (fullShot && fullShot.data) {
    fs.writeFileSync(path.join(outDir, 'live_full_page.png'), Buffer.from(fullShot.data, 'base64'));
    console.log("Saved live_full_page.png");
  }

  // Also capture viewport screenshots by scrolling
  const totalHeight = evalRes.value.totalHeight || 4000;
  console.log("Total page height:", totalHeight);

  const sectionsToCapture = [
    { name: 'hero', y: 0 },
    { name: 'about', y: 800 },
    { name: 'skills', y: 1600 },
    { name: 'projects', y: 2400 },
    { name: 'projects_part2', y: 3200 },
    { name: 'experience_approach', y: 4000 },
    { name: 'contact_footer', y: Math.max(0, totalHeight - 900) }
  ];

  for (const sec of sectionsToCapture) {
    await send('Runtime.evaluate', {
      expression: `window.scrollTo(0, ${sec.y});`
    });
    await sleep(600);
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    if (shot && shot.data) {
      fs.writeFileSync(path.join(outDir, `live_section_${sec.name}.png`), Buffer.from(shot.data, 'base64'));
      console.log(`Saved live_section_${sec.name}.png`);
    }
  }

  ws.close();
  chrome.kill();
  console.log("All screenshots and audit data captured successfully!");
  process.exit(0);
}

run().catch(e => {
  console.error("Error:", e);
  process.exit(1);
});
