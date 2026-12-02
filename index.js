/**
 * Host half of the chat-scroll-lock bundle.
 *
 * All behaviour lives in the client module. This half keeps the browser side
 * in step with the files on disk: `clientModules.rebuilt()` re-reads the
 * bundle, and only when mtime/ctime/size actually changed does it publish a
 * new revision, which the open page remounts.
 *
 * The heartbeat exists because this bundle is edited by hand in a linked
 * directory. `clientModules` composes its graph at startup, so without a
 * periodic re-publish an edited `client.js` stays invisible to an open page
 * until the whole app restarts.
 *
 * `csl-beat.log` in the temp directory gets at most one line a minute. The
 * gap is measured from the file's own mtime, not from module state, so a
 * second live instance of this plugin (a fiber reload does not always dispose
 * the previous instance's timer) cannot multiply the cadence: reloading never
 * turns the log back into 20 lines a minute.
 */
import { appendFileSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

/**
 * `ctx.clientModules` throws "cannot get property ... without inject" for a
 * plugin that did not declare the service, and an object entry in `inject` is
 * an *intercept config*, not an optionality flag — `{ required: false }` would
 * only make it a hard dependency with an unused config attached. The heartbeat
 * is a convenience, not the reason this bundle exists, so it reads through
 * `ctx.get()` instead: absent table means the host half stays loadable and just
 * reports `no-service` on every beat.
 */

const PACKAGE = '@local/dsh-chat-scroll-lock'
const HEARTBEAT_MS = 3000
const LOG_PATH = join(tmpdir(), 'csl-beat.log')
const LOG_LIMIT = 40
const LOG_EVERY_BEATS = 20
const LOG_MIN_GAP_MS = 55_000

export function apply(ctx) {
  let beats = 0
  let written = 0
  let lastState = null
  const logAgeMs = () => {
    try {
      return Date.now() - statSync(LOG_PATH).mtimeMs
    } catch {
      return Number.POSITIVE_INFINITY
    }
  }
  const write = (text) => {
    try {
      if (written % LOG_LIMIT === 0) writeFileSync(LOG_PATH, '')
      appendFileSync(LOG_PATH, `${new Date().toISOString()} ${text}\n`)
      written += 1
    } catch {
      // Logging is diagnostic only; never let it break the heartbeat.
    }
  }

  const publish = () => {
    let state = 'no-service'
    try {
      const modules = ctx.get('clientModules')
      if (modules !== undefined && modules !== null && typeof modules.rebuilt === 'function') {
        modules.rebuilt(PACKAGE)
        state = 'published'
      }
    } catch (error) {
      state = `error: ${error instanceof Error ? error.message : String(error)}`
    }
    beats += 1
    const quiet = logAgeMs() < LOG_MIN_GAP_MS
    if (state !== lastState) {
      lastState = state
      if (!quiet) write(state)
      return
    }
    if (beats % LOG_EVERY_BEATS === 0 && !quiet) write(`${state} (beat ${beats})`)
  }

  publish()
  const timer = setInterval(publish, HEARTBEAT_MS)
  if (typeof timer.unref === 'function') timer.unref()

  ctx.on('dispose', () => clearInterval(timer))
}