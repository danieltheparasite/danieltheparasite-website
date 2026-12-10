/** A strip of masking tape, for sticking a portrait or a certificate to the page. Purely decorative. */
export function Tape({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-10 h-6 w-20 bg-foreground/20 shadow-[0_1px_0_color-mix(in_oklab,var(--foreground)_12%,transparent)] backdrop-blur-[1px] [clip-path:polygon(0_0,100%_0,97%_25%,100%_50%,97%_75%,100%_100%,0_100%,3%_75%,0_50%,3%_25%)] ${className}`}
    />
  )
}
