import * as React from "react"
import { blip } from "@/sound"

/** Easter egg: poke the "God exists in real time" sign and it shows you the real time. */
export function RealTime({ style }: { style: React.CSSProperties }) {
  const [on, setOn] = React.useState(false)
  const [now, setNow] = React.useState(() => new Date())
  React.useEffect(() => {
    if (!on) return
    const tick = window.setInterval(() => setNow(new Date()), 200)
    const off = window.setTimeout(() => setOn(false), 6000)
    return () => {
      clearInterval(tick)
      clearTimeout(off)
    }
  }, [on])
  return (
    <button
      type="button"
      className="egg egg-sign"
      style={style}
      aria-label="The God exists in real time sign"
      onClick={() => {
        setNow(new Date())
        setOn((v) => !v)
        blip("switch")
      }}
    >
      {on && (
        <span role="status">
          <b>{now.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata" })}</b>
          <small>»right now, in Chennai</small>
        </span>
      )}
    </button>
  )
}
