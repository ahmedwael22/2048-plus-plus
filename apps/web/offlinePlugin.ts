import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";

const WORKER_SOURCE = fileURLToPath(new URL("./src/offline/worker.js", import.meta.url));
const PUBLIC_FOLDER = fileURLToPath(new URL("./public", import.meta.url));

/** Writes sw.js with the list of built files, so the whole game works offline. */
export function offlinePlugin(): Plugin {
  return {
    name: "offline",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      const hash = createHash("sha256");
      const built = Object.values(bundle);
      for (const file of built) hash.update(file.type === "chunk" ? file.code : file.source);
      const publicFiles = readdirSync(PUBLIC_FOLDER);
      for (const name of publicFiles) hash.update(readFileSync(`${PUBLIC_FOLDER}/${name}`));

      const files = ["./", ...built.map((file) => file.fileName), ...publicFiles];
      const source = readFileSync(WORKER_SOURCE, "utf8")
        .replace("__VERSION__", hash.digest("hex").slice(0, 12))
        .replace("__FILES__", JSON.stringify([...new Set(files)].filter((name) => name !== "index.html")));
      this.emitFile({ type: "asset", fileName: "sw.js", source });
    },
  };
}
