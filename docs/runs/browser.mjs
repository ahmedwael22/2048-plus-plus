// Shared setup for the browser runs: builds nothing, serves the last build, opens phone-size Chrome.
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const PORT = 4179;
export const URL_BASE = `http://localhost:${PORT}/`;
export const OUTPUT = fileURLToPath(new URL("./output/", import.meta.url));

export async function openPhone(options = {}) {
  mkdirSync(OUTPUT, { recursive: true });
  const server = spawn(
    process.execPath,
    ["node_modules/vite/bin/vite.js", "preview", "apps/web", "--port", String(PORT), "--strictPort"],
    { cwd: ROOT, stdio: "ignore" },
  );
  await waitForServer(server);

  const browser = await chromium.launch({ channel: "chrome" });
  const context = await browser.newContext({
    viewport: { width: 390, height: 780 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
    ...options,
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  const close = async () => {
    await browser.close();
    server.kill();
  };
  return { page, context, server, errors, close };
}

export function check(condition, what) {
  console.log(`${condition ? "ok  " : "FAIL"} ${what}`);
  if (!condition) process.exitCode = 1;
}

/** A real touch swipe, sent through the browser's input pipeline. */
export async function swipe(page, dx, dy) {
  const box = await page.locator(".board").boundingBox();
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  const client = await page.context().newCDPSession(page);
  const send = (type, touchPoints) => client.send("Input.dispatchTouchEvent", { type, touchPoints });
  await send("touchStart", [{ x, y }]);
  await send("touchMove", [{ x: x + dx / 2, y: y + dy / 2 }]);
  await send("touchMove", [{ x: x + dx, y: y + dy }]);
  await send("touchEnd", []);
  await client.detach();
}

export function savedSession(page) {
  return page.evaluate(() => JSON.parse(localStorage.getItem("2048.save")));
}

export async function savedGame(page) {
  return (await savedSession(page)).game;
}

/** Changes the saved game and reloads, to jump to a moment that is hard to reach by playing. */
export async function setGame(page, changes) {
  await page.evaluate((changes) => {
    const save = JSON.parse(localStorage.getItem("2048.save"));
    Object.assign(save.game, changes);
    localStorage.setItem("2048.save", JSON.stringify(save));
  }, changes);
  await page.reload();
  await page.locator(".play").waitFor();
}

async function waitForServer(server) {
  for (let attempt = 0; attempt < 50; attempt++) {
    if (server.exitCode !== null) throw new Error(`Port ${PORT} is in use`);
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw new Error("The preview server didn't start");
}
