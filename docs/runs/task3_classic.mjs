import { check, openPhone, OUTPUT, savedGame, swipe, URL_BASE } from "./browser.mjs";

const { page, errors, close } = await openPhone();
try {
  await page.goto(URL_BASE);
  const start = await savedGame(page);
  check(start.rules.target === 2048 && start.moves === 0, "opens a new game with the default target");

  for (const [dx, dy] of [[-80, 0], [0, 80], [80, 0], [0, -80]]) {
    await swipe(page, dx, dy);
    await page.waitForTimeout(60);
  }
  const swiped = await savedGame(page);
  check(swiped.moves >= 2, `swipes move tiles (${swiped.moves} moves)`);

  const keys = ["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowDown"];
  for (let press = 0; press < 80; press++) await page.keyboard.press(keys[press % 4]);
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

  await page.evaluate(() => {
    const save = JSON.parse(localStorage.getItem("2048.save"));
    save.game.cells = [1024, 1024, ...Array(14).fill(0)];
    save.game.status = "playing";
    localStorage.setItem("2048.save", JSON.stringify(save));
  });
  await page.reload();
  await page.keyboard.press("ArrowLeft");
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUTPUT}task3_target.png` });
  await page.getByRole("button", { name: "Keep going" }).click();
  check((await savedGame(page)).status === "endless", "keeps going after the target");

  await page.evaluate(() => localStorage.setItem("2048.save", "{broken"));
  await page.reload();
  check((await savedGame(page)).moves === 0, "a broken save starts a new game");
  check(errors.length === 0, `no browser errors ${errors.join(" | ")}`);
} finally {
  await close();
}
