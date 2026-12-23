import * as React from "react"
import type { useLeetCodeStats } from "@/hooks/use-leetcode-stats"
import { LEETCODE_USER } from "@/content"

type LC = ReturnType<typeof useLeetCodeStats>

/*  A ticking-device look for a real number. Nothing counts down: the ring is a
    clock hand, the timer counts up from the last sync, the digits are solved problems. */

const SEG: Record<string, string> = { "0": "abcdef", "1": "bc", "2": "abged", "3": "abgcd", "4": "fgbc", "5": "afgcd", "6": "afgedc", "7": "abc", "8": "abcdefg", "9": "abcdfg", "-": "g" }
const SHAPE: Record<string, string> = {
  a: "5,2 25,2 21,7 9,7", b: "26,3 26,24 21,21 21,8", c: "26,26 26,47 21,42 21,29",
  d: "5,48 25,48 21,43 9,43", e: "4,26 9,29 9,42 4,47", f: "4,3 9,8 9,21 4,24", g: "6,25 9,22.5 21,22.5 24,25 21,27.5 9,27.5",
}

export function Digits({ value, label }: { value: string; label: string }) {
  return (
    <span className="lcd" role="img" aria-label={label}>
      {value.split("").map((ch, i) => (
        <svg key={i} viewBox="0 0 30 50" aria-hidden="true">
          {Object.entries(SHAPE).map(([k, p]) => (
            <polygon key={k} points={p} className={SEG[ch]?.includes(k) ? "on" : "off"} />
          ))}
        </svg>
      ))}
    </span>
  )
}

function useSecond() {
  const [now, set] = React.useState(Date.now())
  React.useEffect(() => {
    const id = window.setInterval(() => set(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  return now
}

const clock = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000))
  const mm = String(Math.floor(s / 60)).padStart(2, "0")
  return s >= 3600 ? `${Math.floor(s / 3600)}h` : `${mm}:${String(s % 60).padStart(2, "0")}`
}

function view(lc: LC) {
  const loading = lc.status === "loading" && !lc.live
  return {
    loading,
    digits: loading ? "---" : String(lc.stats.total).padStart(3, "0"),
    label: loading ? "Loading LeetCode count" : `${lc.stats.total} LeetCode problems solved`,
    state: loading ? "Syncing with LeetCode" : !lc.live ? "Offline. Résumé figure, Oct 2026" : lc.stale ? "Saved copy" : "Live from LeetCode",
    warn: !loading && (!lc.live || lc.stale),
  }
}

function Ring({ now }: { now: number }) {
  const s = Math.floor(now / 1000) % 60
  return (
    <svg className="dial" viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({ length: 60 }, (_, i) => (
        <line key={i} x1="50" y1="3" x2="50" y2={i % 5 ? 8 : 12} transform={`rotate(${i * 6} 50 50)`} className={i === s ? "hand" : (s - i + 60) % 60 < 8 ? "trail" : ""} />
      ))}
    </svg>
  )
}

export function BombMini({ lc, onOpen }: { lc: LC; onOpen: () => void }) {
  const v = view(lc)
  const now = useSecond()
  return (
    <button type="button" className="bomb-mini" onClick={onOpen} data-warn={v.warn}>
      <span className="led" key={Math.floor(now / 1000)} aria-hidden="true" />
      <Digits value={v.digits} label={v.label} />
      <span className="bomb-mini-text">
        <b>Solved on LeetCode</b>
        <small>
          {v.state}
          {lc.fetchedAt && lc.live ? `, ${clock(now - lc.fetchedAt)} ago` : ""}
        </small>
      </span>
    </button>
  )
}

const WIRES = ["#c4283c", "#e9e1d3", "#8a6a2b", "#6d2033", "#b9541f", "#55606a"]

export function BombFull({ lc }: { lc: LC }) {
  const v = view(lc)
  const now = useSecond()
  const { easy, medium, hard, topics, total } = lc.stats
  const top = Math.max(1, ...topics.map((t) => t.n))
  return (
    <div className="bomb">
      <div className="bomb-case">
        {["tl", "tr", "bl", "br"].map((c) => (
          <i key={c} className={`screw ${c}`} aria-hidden="true" />
        ))}
        <div className="bomb-face">
          <Ring now={now} />
          <div className="bomb-read">
            <Digits value={v.digits} label={v.label} />
            <span>problems solved</span>
          </div>
        </div>
        <div className="bomb-status" data-warn={v.warn} role="status">
          <span className="led" key={Math.floor(now / 1000)} aria-hidden="true" />
          {v.state}
          {lc.fetchedAt && lc.live && <b>synced {clock(now - lc.fetchedAt)} ago</b>}
        </div>
        {easy != null && (
          <dl className="bomb-diff">
            <div><dt>Easy</dt><dd>{easy}</dd></div>
            <div><dt>Medium</dt><dd>{medium}</dd></div>
            <div><dt>Hard</dt><dd>{hard}</dd></div>
          </dl>
        )}
      </div>

      <div>
        <h3>Wired topics</h3>
        {topics.length ? (
          <ul className="wires">
            {topics.map((t, i) => (
              <li key={t.name}>
                <span>{t.name}</span>
                <span className="wire" aria-hidden="true">
                  <i style={{ width: `${(t.n / top) * 100}%`, background: WIRES[i % WIRES.length] }} />
                </span>
                <b>{t.n}</b>
              </li>
            ))}
          </ul>
        ) : (
          <p>Topic data is unavailable right now.</p>
        )}
        <p className="fine">One problem can carry several topic tags, so these add up to more than {total}. All solved in Python.</p>
        {lc.status === "error" && <p className="fine warn">Couldn’t reach LeetCode just now.</p>}
        <div className="row">
          <button type="button" className="btn" onClick={lc.refresh}>Refresh</button>
          <a className="btn" href={`https://leetcode.com/u/${LEETCODE_USER}/`} target="_blank" rel="noreferrer">Open LeetCode profile</a>
        </div>
      </div>
    </div>
  )
}
