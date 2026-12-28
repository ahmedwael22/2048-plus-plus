/** Only in the built app: a cache would get in the way during development. */
export function registerOffline(): void {
  if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("./sw.js").catch((error: unknown) => {
    console.warn("Offline mode is not available", error);
  });
}
