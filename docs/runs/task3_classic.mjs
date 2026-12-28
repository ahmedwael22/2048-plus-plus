import { check, openPhone, OUTPUT, savedGame, setGame, swipe, URL_BASE } from "./browser.mjs";

const { page, errors, close } = await openPhone();
try {
  await page.goto(URL_BASE);
  await page.getByRole("radio", { name: "New game" }).check();
  await page.getByRole("button", { name: "Play", exact: true }).click();
  const start = await savedGame(page);
  const tiles = start.cells.filter((value) => value > 0);
  check(start.rules.target === 2048 && tiles.length === 2, "starts a classic game with the default target");

  for (const [dx, dy] of [[-80, 0], [0, 80], [80, 0], [0, -80]]) {
    await swipe(page, dx, dy);
    await page.waitForTimeout(60);
  }
  const swiped = await savedGame(page);
  check(swiped.moves >= 2, `swipes move tiles (${swiped.moves} moves)`);

  const keys = ["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowDown"];
  for (let press = 0; press < 40; press++) await page.keyboard.press(keys[press % 4]);
  await page.waitForTimeout(500);
  const played = await savedGame(page);
  check(played.moves > swiped.moves, `keys move tiles (${played.moves} moves)`);
  await page.screenshot({ path: `${OUTPUT}task3_light.png` });

  await page.reload();
  const label = await page.locator(".board").getAttribute("aria-label");
  const shown = label.match(/\d+|empty/g).map((cell) => (cell === "empty" ? 0 : Number(cell)));
  check(JSON.stringify(shown) === JSON.stringify(played.cells), "a reload keeps the board");

  await page.getByRole("button", { name: "Dark" }).click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUTPUT}task3_dark.png` });
  await setGame(page, {});
  check((await page.locator("html").getAttribute("data-theme")) === "dark", "a reload keeps the theme");

  await page.evaluate(() => localStorage.setItem("2048.save", "{broken"));
  await page.reload();
  await page.getByRole("button", { name: "Play", exact: true }).waitFor();
  check(true, "a broken save opens the start screen");
  check(errors.length === 0, `no browser errors ${errors.join(" | ")}`);
} finally {
  await close();
}
