import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const tempDir = "C:\\Users\\Sahil Sharma\\AppData\\Local\\Temp\\chrome_cdp_profile_3";

if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

console.log("Starting Chrome with remote debugging on 9222...");
const chrome = spawn(chromePath, [
  '--headless=new',
  '--remote-debugging-port=9222',
  `--user-data-dir=${tempDir}`,
  '--no-first-run',
  '--no-default-browser-check',
  '--window-size=1440,1000',
  'about:blank'
]);

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  await sleep(2000);
  console.log("Connecting to Chrome target...");
  let res, data;
  for (let i = 0; i < 10; i++) {
    try {
      res = await fetch('http://127.0.0.1:9222/json/new?about:blank', { method: 'PUT' });
      data = await res.json();
      if (data && data.webSocketDebuggerUrl) break;
    } catch (e) {
      await sleep(1000);
    }
  }

  if (!data || !data.webSocketDebuggerUrl) {
    console.error("Failed to connect to Chrome CDP");
    chrome.kill();
    return;
  }

  const ws = new WebSocket(data.webSocketDebuggerUrl);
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
  console.log("Connected to CDP!");

  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false
  });

  console.log("Navigating to http://localhost:3001...");
  await send('Page.navigate', { url: 'http://localhost:3001' });

  // Wait 4 seconds for full hydration and fonts
  await sleep(4000);

  const artifactDir = "C:\\Users\\Sahil Sharma\\.gemini\\antigravity\\brain\\b9677269-8c8e-4cd6-bb00-e3288f0560c0";

  console.log("Capturing full page screenshot...");
  const fullScreenshot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    fromSurface: true
  });

  if (fullScreenshot && fullScreenshot.data) {
    const fullBuffer = Buffer.from(fullScreenshot.data, 'base64');
    fs.writeFileSync(path.join(artifactDir, "updated_website_full.png"), fullBuffer);
    console.log(`Saved updated_website_full.png (${fullBuffer.length} bytes)`);
  }

  // Capture section screenshots
  const sections = [
    { name: "hero", selector: "#hero" },
    { name: "about", selector: "#about" },
    { name: "tech_stack", selector: "#skills" },
    { name: "work", selector: "#work" },
    { name: "experience", selector: "#experience" },
    { name: "approach", selector: "#approach" },
    { name: "contact", selector: "#contact" }
  ];

  for (const s of sections) {
    try {
      await send('Runtime.evaluate', {
        expression: `document.querySelector('${s.selector}')?.scrollIntoView({ behavior: 'instant', block: 'start' });`
      });
      await sleep(600);
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      if (shot && shot.data) {
        fs.writeFileSync(path.join(artifactDir, `updated_${s.name}.png`), Buffer.from(shot.data, 'base64'));
        console.log(`Captured updated_${s.name}.png`);
      }
    } catch (err) {
      console.log(`Failed capture for ${s.name}:`, err);
    }
  }

  console.log("Completed all screenshots!");
  ws.close();
  chrome.kill();
  process.exit(0);
}

run().catch(e => {
  console.error("Run error:", e);
  chrome.kill();
  process.exit(1);
});
