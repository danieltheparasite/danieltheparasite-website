import ContributionSkyline, { type PaletteInput } from "@/components/ui/contribution-skyline"
import { useGithubContributions } from "@/hooks/use-github-contributions"
import { ago, useNow } from "@/lib/ago"
import { GITHUB_USER } from "@/content"

const ramp = ["#5a1724", "#8c1f31", "#c33244", "#f06a6f"]
const PALETTE: PaletteInput = { light: ramp, dark: ramp }

export default function Skyline() {
  const { data, status, stale, fetchedAt, refresh } = useGithubContributions(GITHUB_USER)
  const now = useNow(30_000)
  return (
    <div>
      {data.length ? (
        <ContributionSkyline data={data} palette={PALETTE} unit="contribution" defaultView="3d" />
      ) : (
        <div className="empty">{status === "loading" ? `Reading github.com/${GITHUB_USER}…` : "No GitHub data to show. Check your connection, then refresh."}</div>
      )}
      <div className="row" role="status">
        <span className="fine">{data.length && fetchedAt ? `${stale ? "Saved copy from" : "Updated"} ${ago(fetchedAt, now)}` : ""}</span>
        <button type="button" className="btn" onClick={refresh}>Refresh</button>
        <a className="btn" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer">Open GitHub profile</a>
      </div>
    </div>
  )
}
