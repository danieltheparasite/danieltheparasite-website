import * as React from "react"
import { blip } from "@/sound"

/** Runs `then` after `times` taps in a row. A pause of 1.5 seconds starts over. */
export function useTaps(times: number, then: () => void) {
  const count = React.useRef(0)
  const timer = React.useRef(0)
  return () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => (count.current = 0), 1500)
    blip("move")
    if (++count.current < times) return
    count.current = 0
    then()
  }
}
