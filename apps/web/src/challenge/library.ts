import type { Library } from "@2048/boards";

/** A separate file, so a saved game shows before the library has loaded. */
export async function loadLibrary(): Promise<Library> {
  const file = await import("@2048/boards/library.json");
  return file.default as unknown as Library;
}
