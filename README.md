# Daniel Robinson, portfolio

Two rooms: Professional life and Personal life. React 19, TypeScript, Vite, Tailwind 4 (used by the GitHub skyline), GSAP.

## Run it
    npm install
    npm run dev       # http://localhost:5173  (GitHub and LeetCode numbers work here too)
    npm run build

## Put it online (free)
Push this folder to a GitHub repo, then import it on vercel.com. No settings to change.
The two files in `api/` fetch your live GitHub and LeetCode numbers.

## Edit your details
Almost everything (links, emails, education, projects, activities, interests) is in `src/content.ts`.
Résumé: replace `public/Daniel_Robinson_Resume.pdf`, keep the name.

## Where things are
| What | File |
|---|---|
| Room videos and hidden links | `src/components/Room.tsx`, `public/video/` |
| Professional menu and panels | `src/components/Professional.tsx` |
| Birthday flip clock (date is in `src/content.ts`) | `src/components/WarClock.tsx` |
| Hidden drawings (click the character in the personal room) | `src/components/FaceEggs.tsx` |
| Personal menu and panels | `src/components/Personal.tsx` |
| Game menu (right side) | `src/components/Hud.tsx`, styles under "game HUD" in `src/index.css` |
| Pixel menu icons | `src/components/PixelIcon.tsx` |
| Menu sounds | `src/sound.ts` |
| Heading font only (bold Fraktur, from STIX, open licence) | `src/fonts/` |
| LeetCode character sheet | `src/components/LeetCode.tsx` |
| Theme stones | `src/components/Themes.tsx` |
| Surveillance mode (REC button) | `src/components/Surveillance.tsx` |
| Secrets: poster links, 4 taps on the name, 5 taps on the countdown | `src/components/Room.tsx`, `src/use-taps.ts` |
| The crack | `src/components/Rift.tsx` |
| Colours and layout | `src/index.css` |

## About the videos
Your 1920×1080 clips had side bars, so they were cropped to the 1440×1080 picture. The burned-in REC mark
and corner brackets were removed and redrawn by the site (REC now turns on surveillance mode, which has the pause button). Each clip plays forwards
then backwards, so the loop has no jump. The wall posters were repainted and the laptop logos removed. Sound was removed. `*-m.mp4` is a small version for slow connections.
