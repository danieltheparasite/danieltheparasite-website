import * as React from "react"
import { BIRTHDAY } from "@/content"

const IST = 5.5 * 3600_000
const DAY = 86_400_000

/** Milliseconds until the next birthday, Chennai time. 0 on the day itself. */
function left(now: number) {
  if (!BIRTHDAY) return null
  const year = new Date(now + IST).getUTCFullYear()
  let at = Date.UTC(year, BIRTHDAY.month - 1, BIRTHDAY.day) - IST
  if (now >= at + DAY) at = Date.UTC(year + 1, BIRTHDAY.month - 1, BIRTHDAY.day) - IST
  return Math.max(0, at - now)
}

/** One split-flap card. The old top half falls away, then the new bottom half lands. */
function Flap({ d }: { d: string }) {
  const [{ now, was }, set] = React.useState({ now: d, was: d })
  if (d !== now) set({ now: d, was: now })
  return (
    <span className="flap">
      <span className="half hi"><b>{now}</b></span>
      <span className="half lo"><b>{was}</b></span>
      {now !== was && (
        <React.Fragment key={`${was}${now}`}>
          <span className="half hi fall"><b>{was}</b></span>
          <span className="half lo land"><b>{now}</b></span>
        </React.Fragment>
      )}
    </span>
  )
}

/** Pacific Rim style doomsday clock. */
export function WarClock({ onTap }: { onTap?: () => void }) {
  const [now, set] = React.useState(Date.now)
  React.useEffect(() => {
    const id = window.setInterval(() => set(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const ms = left(now)
  const s = ms === null ? null : Math.ceil(ms / 1000)
  const parts: [string, number | null, number][] = [
    ["days", s === null ? null : Math.floor(s / 86400), 3],
    ["hrs", s === null ? null : Math.floor(s / 3600) % 24, 2],
    ["min", s === null ? null : Math.floor(s / 60) % 60, 2],
    ["sec", s === null ? null : s % 60, 2],
  ]
  const title = ms === 0 ? "Happy birthday, Daniel" : ms === null ? "Birthday not set" : "Until my next birthday"
  return (
    <div className="warclock" onClick={onTap} role="timer" aria-label={ms === null || ms === 0 ? title : `${parts[0][1]} days ${parts[1][1]} hours until my next birthday`}>
      <p aria-hidden="true">{title}</p>
      <div aria-hidden="true">
        {parts.map(([unit, v, width]) => (
          <span key={unit}>
            <span className="cards">
              {[...(v === null ? "-".repeat(width) : String(v).padStart(width, "0"))].map((d, i) => (
                <Flap key={i} d={d} />
              ))}
            </span>
            <small>{unit}</small>
          </span>
        ))}
      </div>
    </div>
  )
}
