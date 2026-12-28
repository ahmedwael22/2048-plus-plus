import { check, openPhone, OUTPUT, savedGame, savedSession, setGame, swipe, URL_BASE } from "./browser.mjs";

const { page, errors, close } = await openPhone();
const button = (name) => page.getByRole("button", { name, exact: true });
const boardLabel = () => page.locator(".board").getAttribute("aria-label");
try {
  await page.goto(URL_BASE);
  await button("Play").waitFor();
  await page.screenshot({ path: `${OUTPUT}task6_start.png`, fullPage: true });
  check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "nothing overflows sideways");
  check(await button("Play").evaluate((el) => el.getBoundingClientRect().bottom <= innerHeight), "Play is visible without scrolling");

  check((await page.locator(".board").count()) === 0, "the board is hidden at first");
  await button("Preview board").click();
  await page.screenshot({ path: `${OUTPUT}task6_preview.png`, fullPage: true });
  const first = await boardLabel();
  await button("Other board").click();
  check((await boardLabel()) !== first, "Other board shows a different one");

  await page.getByRole("slider").fill("0");
  check((await boardLabel()).match(/\d+/g).length === 2, "a filled board still allows 0%");
  await page.getByRole("slider").fill("4");
  await page.getByRole("radio", { name: "New game" }).check();
  check((await page.getByRole("slider").count()) === 0, "a new game has no slider");
  check((await page.getByRole("radio", { name: "1024" }).count()) === 0, "a new game has no target choice");
  await page.screenshot({ path: `${OUTPUT}task6_new_game.png` });
  await page.getByRole("radio", { name: "Filled board" }).check();
  check((await page.getByRole("slider").inputValue()) === "4", "switching back keeps the slider");

  await page.getByRole("radio", { name: "1024" }).check();
  await page.getByRole("slider").fill("9");
  await page.getByRole("radio", { name: "Messy" }).check();
  const preview = await boardLabel();
  await button("Play").click();
  check((await boardLabel()) === preview, "plays the board from the preview");
  const started = await savedSession(page);
  check(started.challenge.target === 1024 && started.challenge.progress === 90, "uses the chosen target and progress");

  for (const [dx, dy] of [[-80, 0], [0, 80], [80, 0], [0, -80]]) await swipe(page, dx, dy);
  check((await savedGame(page)).moves > 0, "swipes work");
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUTPUT}task6_play.png` });
  await button("Restart").click();
  check((await boardLabel()) === preview && (await savedGame(page)).score === 0, "Restart gives the same board");

  await setGame(page, { cells: [512, 512, ...Array(14).fill(0)], status: "playing" });
  await page.keyboard.press("ArrowLeft");
  await button("Next challenge").waitFor();
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${OUTPUT}task6_target.png` });
  const covered = await page.locator(".overlay").evaluate((overlay) => {
    const box = overlay.getBoundingClientRect();
    const spots = [1, 3, 5, 7].flatMap((x) => [1, 3, 5, 7].map((y) => [x / 8, y / 8]));
    return spots.every(([x, y]) => overlay.contains(document.elementFromPoint(box.x + box.width * x, box.y + box.height * y)));
  });
  check(covered, "no tile sits above the win screen");
  await button("Keep going").click();
  check((await savedGame(page)).status === "endless", "keeps going after the target");
  await button("Next challenge").click();
  const next = await savedSession(page);
  check(next.challenge.difficulty === "dire" && next.challenge.progress === 90, "the next challenge is one level harder");

  const almostWon = { cells: [512, 512, ...Array(14).fill(0)], status: "playing" };
  await setGame(page, almostWon);
  await page.keyboard.press("ArrowLeft");
  await page.waitForTimeout(700);
  const secondWin = await savedGame(page);
  check(secondWin.status === "endless" && (await page.locator(".overlay").count()) === 0, "a second win doesn't ask");
  await page.screenshot({ path: `${OUTPUT}task6_second_win.png` });

  const rules = { ...secondWin.rules, target: 2048 };
  const session = await savedSession(page);
  await page.evaluate((save) => localStorage.setItem("2048.save", JSON.stringify(save)), {
    ...session,
    challenge: { ...session.challenge, target: 2048 },
    game: { ...secondWin, rules, cells: [1024, 1024, ...Array(14).fill(0)], status: "playing" },
  });
  await page.reload();
  await page.locator(".play").waitFor();
  await page.keyboard.press("ArrowLeft");
  await button("Keep going").waitFor();
  check(true, "another target still asks the first time");
  await button("Keep going").click();

  // Stuck after this move, whether a 2 or a 4 appears.
  await setGame(page, { cells: [2, 4, 8, 16, 32, 64, 128, 256, 16, 8, 4, 2, 32, 64, 128, 0], status: "playing" });
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(700);
  const over = await savedGame(page);
  check(over.status === "over", "the game ends when no move is left");
  await page.screenshot({ path: `${OUTPUT}task6_over.png` });
  await button("Try this board again").click();
  check((await savedGame(page)).status === "playing", "tries the same board again");

  await button("New board").click();
  await button("Back to my game").click();
  check((await page.locator(".play").count()) === 1, "goes back to the running game");
  check(errors.length === 0, `no browser errors ${errors.join(" | ")}`);
} finally {
  await close();
}
