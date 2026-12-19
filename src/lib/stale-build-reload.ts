/**
 * Reload the page once when a lazily loaded file from an older build is gone.
 *
 * Each deploy gives the app's files new names, and the old ones stop being
 * served. A tab opened before a deploy still asks for the old names when the
 * user moves to a page it has not loaded yet, and that request fails with a
 * 404. Vite reports this as a `vite:preloadError` event; reloading fetches the
 * current build. The timestamp guard stops a reload loop if the file is
 * missing for some other reason.
 */

const KEY = 'll:stale-build-reload-at'
const MIN_INTERVAL_MS = 10_000

export function installStaleBuildReload() {
  window.addEventListener('vite:preloadError', (event) => {
    let last = 0
    try {
      last = Number(sessionStorage.getItem(KEY) ?? 0)
    } catch {
      // Storage can be unavailable (private mode); fall through and reload.
    }
    if (Date.now() - last < MIN_INTERVAL_MS) return
    try {
      sessionStorage.setItem(KEY, String(Date.now()))
    } catch {
      // Ignore: the reload still helps even if the guard cannot be saved.
    }
    event.preventDefault()
    window.location.reload()
  })
}
