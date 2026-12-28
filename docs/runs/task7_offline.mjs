import { check, openPhone, savedGame, URL_BASE } from "./browser.mjs";

const { page, server, errors, close } = await openPhone();
try {
  await page.goto(URL_BASE);
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  check(await page.evaluate(() => navigator.serviceWorker.controller !== null), "the service worker is in charge");

  // Stop the real server, so nothing but the cache can answer.
  server.kill();
  await new Promise((resolve) => server.once("exit", resolve));
  const reachable = await fetch(URL_BASE).then(() => true, () => false);
  check(!reachable, "the server is really gone");

  await page.reload();
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowDown");
  check((await savedGame(page)).moves > 0, "loads boards and plays offline");
  check(errors.length === 0, `no browser errors ${errors.join(" | ")}`);
} finally {
  await close();
}
