import * as React from "react"
import type { useLeetCodeStats } from "@/hooks/use-leetcode-stats"
import { LEETCODE_USER } from "@/content"
import { still } from "@/components/ui"

type LC = ReturnType<typeof useLeetCodeStats>

/*  LeetCode as an RPG character sheet. Every number is real:
    10 problems solved = 1 level, and the XP bar is the progress to the next one. */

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

/** Rolls from 0 up to the real number, and on from there if a newer figure arrives. */
function useCountUp(target: number, ready: boolean) {
  const [n, set] = React.useState(0)
  const from = React.useRef(0)
  React.useEffect(() => {
    if (!ready) return
    if (still()) return set(target)
    const start = performance.now() + 500, a = from.current
    let raf = requestAnimationFrame(function tick(now: number) {
      const k = Math.min(1, Math.max(0, (now - start) / 1800))
      from.current = Math.round(a + (target - a) * (1 - (1 - k) * (1 - k)))
      set(from.current)
      if (k < 1) raf = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(raf)
  }, [target, ready])
  return n
}

function view(lc: LC) {
  const loading = lc.status === "loading" && !lc.live
  return {
    loading,
        label: loading ? "Loading LeetCode count" : `${lc.stats.total} LeetCode problems solved`,
    state: loading ? "Syncing with LeetCode" : !lc.live ? "Offline. Résumé figure, Oct 2026" : lc.stale ? "Saved copy" : "Live from LeetCode",
    warn: !loading && (!lc.live || lc.stale),
  }
}

const pad = (n: number) => String(n).padStart(3, "0")

function useLevel(lc: LC) {
  const v = view(lc)
  const count = useCountUp(lc.stats.total, !v.loading)
  return { ...v, count, level: Math.floor(count / 10), xp: count % 10 }
}

/** A chunky segmented bar, like a health bar. */
function Bar({ on, of, tone }: { on: number; of: number; tone?: string }) {
  return (
    <span className="seg" aria-hidden="true" style={tone ? ({ "--tone": tone } as React.CSSProperties) : undefined}>
      {Array.from({ length: of }, (_, i) => (
        <i key={i} data-on={i < on} />
      ))}
    </span>
  )
}

export function LeetMini({ lc, onOpen }: { lc: LC; onOpen: () => void }) {
  const v = useLevel(lc)
  const now = useSecond()
  return (
    <button type="button" className="lv-mini" onClick={onOpen} data-warn={v.warn}>
      <span className="lv-badge" aria-hidden="true">
        <small>LV</small>
        <b>{v.loading ? "?" : v.level}</b>
      </span>
      <span className="lv-mini-body">
        <span className="lv-line">
          <b aria-label={v.label}>{v.loading ? "---" : pad(v.count)}</b> LeetCode solved
        </span>
        <Bar on={v.xp} of={10} />
        <small>
          {v.state}
          {lc.fetchedAt && lc.live ? `, ${clock(now - lc.fetchedAt)} ago` : ""}
        </small>
      </span>
    </button>
  )
}

const LOOT = [
  { key: "easy", tier: "Common", label: "Easy", tone: "#7dffb4" },
  { key: "medium", tier: "Rare", label: "Medium", tone: "#ffc14d" },
  { key: "hard", tier: "Legendary", label: "Hard", tone: "#ff5a63" },
] as const

export function LeetCard({ lc }: { lc: LC }) {
  const v = useLevel(lc)
  const now = useSecond()
  const { topics, total } = lc.stats
  const top = Math.max(1, ...topics.map((t) => t.n))
  return (
    <div className="arena">
      <div className="player">
        <div className="player-level">
          <span>Level</span>
          <b>{v.loading ? "?" : v.level}</b>
        </div>
        <p className="player-total">
          <b aria-label={v.label}>{v.loading ? "---" : pad(v.count)}</b> problems solved
        </p>
        <Bar on={v.xp} of={10} />
        <p className="player-xp">
          {v.xp} / 10 XP to level {v.level + 1}
        </p>
        <dl className="loot">
          {LOOT.map((l) =>
            lc.stats[l.key] == null ? null : (
              <div key={l.key} style={{ "--tone": l.tone } as React.CSSProperties}>
                <dt>
                  <i aria-hidden="true" />
                  {l.tier}
                </dt>
                <dd>{lc.stats[l.key]}</dd>
                <small>{l.label}</small>
              </div>
            ),
          )}
        </dl>
        <p className="player-state" data-warn={v.warn} role="status">
          {v.state}
          {lc.fetchedAt && lc.live ? `, synced ${clock(now - lc.fetchedAt)} ago` : ""}
        </p>
      </div>

      <div>
        <h3>Skill tree</h3>
        {topics.length ? (
          <ul className="tree">
            {topics.map((t) => (
              <li key={t.name}>
                <span>{t.name}</span>
                <Bar on={Math.max(1, Math.round((t.n / top) * 16))} of={16} tone="var(--bright)" />
                <b>{t.n}</b>
              </li>
            ))}
          </ul>
        ) : (
          <p>Skill data is unavailable right now.</p>
        )}
        <p className="fine">10 solved = 1 level. One problem can train several skills, so these add up to more than {total}. All solved in Python.</p>
        {lc.status === "error" && <p className="fine warn">Couldn’t reach LeetCode just now.</p>}
        <div className="row">
          <button type="button" className="btn" onClick={lc.refresh}>Refresh</button>
          <a className="btn" href={`https://leetcode.com/u/${LEETCODE_USER}/`} target="_blank" rel="noreferrer">Open LeetCode profile</a>
        </div>
      </div>
    </div>
  )
}
