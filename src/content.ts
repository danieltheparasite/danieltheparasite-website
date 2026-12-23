/* Everything you might want to edit lives in this file. */

/* Day and month only, e.g. { day: 14, month: 3 }. Drives the clock at the top. */
export const BIRTHDAY: { day: number; month: number } | null = { day: 18, month: 6 }

export const EMAIL = "v.danielrobinson@proton.me"
export const RESUME = "/Daniel_Robinson_Resume.pdf"
export const SHOWCASE = "https://daniels-github-showcase.vercel.app/"
export const TRACKER = "https://comick.dev/user/e92006e7-3d3f-4be0-ac95-34e74d0605d9"
export const GITHUB_USER = "danieltheparasite"
export const LEETCODE_USER = "danieltheparasite"
export const OLD_SITES = {
  official: "https://danieltheparasite.carrd.co/",
  denial: "https://danielindenial.carrd.co/",
}

export interface Social {
  name: string
  handle: string
  icon: string
  href?: string
  email?: string
}

export const PRO_SOCIALS: Social[] = [
  { name: "Proton Mail", icon: "proton", handle: EMAIL, email: EMAIL },
  { name: "Gmail", icon: "gmail", handle: "vrdaniel2008@gmail.com", email: "vrdaniel2008@gmail.com" },
  { name: "LinkedIn", icon: "linkedin", handle: "danieltheparasite", href: "https://www.linkedin.com/in/danieltheparasite/" },
  { name: "GitHub", icon: "github", handle: "danieltheparasite", href: "https://github.com/danieltheparasite" },
  { name: "LeetCode", icon: "leetcode", handle: "danieltheparasite", href: "https://leetcode.com/u/danieltheparasite/" },
  { name: "Coddy", icon: "coddy", handle: "danieltheparasite", href: "https://coddy.tech/user/danieltheparasite" },
  { name: "Codewars", icon: "codewars", handle: "danieltheparasite", href: "https://www.codewars.com/users/danieltheparasite" },
  { name: "X", icon: "x", handle: "@denialsaidthat", href: "https://x.com/denialsaidthat" },
]

export const PERSONAL_SOCIALS: Social[] = [
  { name: "Chess.com", icon: "chess", handle: "danieltheparasite", href: "https://www.chess.com/member/danieltheparasite" },
  { name: "Proton Mail", icon: "proton", handle: "judassssssssss@proton.me", email: "judassssssssss@proton.me" },
  { name: "Instagram", icon: "instagram", handle: "@danielhathspoken", href: "https://www.instagram.com/danielhathspoken/" },
  { name: "Spotify", icon: "spotify", handle: "Listen along", href: "https://open.spotify.com/user/31dpkrx6xa43lt2vkvmpvy6mtxpq" },
  { name: "Discord", icon: "discord", handle: "Join the server", href: "https://discord.com/invite/cKTKg6MGAW" },
  { name: "Manhwa Community", icon: "manhwa", handle: "judas", href: "https://manhwacommunity.com/profile/judas/" },
]

export const EDUCATION = [
  { when: "2026 – 2030", school: "VIT Chennai", what: "B.Tech in Computer Science and Engineering (Core)", now: true },
  { when: "2024 – 2026", school: "PACE, Nerul", what: "Classes 11 and 12, integrated JEE programme" },
  { when: "2020 – 2024", school: "Dr. Pillai Global Academy", what: "Grades 7 to 10" },
  { when: "Until 2020", school: "Podar International School, Nerul", what: "Up to Grade 6" },
]

export const PROJECTS = [
  { name: "Argument Steelman Engine", stack: "Next.js, TypeScript, Gemma, Zod", what: "Team hackathon build that strengthens or counters a claim in stages, scoring each one and flagging fallacies.", link: "https://argument-steelman-engine.vercel.app", label: "Live demo" },
  { name: "BB84 Rx", stack: "React, Three.js, Vite", what: "Quantum key distribution simulation for pharmaceutical data, with interception detection and AES-GCM.", link: "https://bb84-beta.vercel.app", label: "Live demo" },
  { name: "Quantum Coin Lab", stack: "JavaScript, Python, NumPy", what: "Interactive 3D walkthrough of an 8-qubit quantum coin flip.", link: "https://quantum-coin-flip-python.vercel.app", label: "Live demo" },
  { name: "IEEE RAS Assistant", stack: "Node.js, Gemini API", what: "Retrieval-based Q&A assistant for the IEEE Robotics and Automation Society task at VIT Chennai.", link: "https://github.com/danieltheparasite/ieee-ras-assistant", label: "Code" },
  { name: "EVIDARA website", stack: "HTML, CSS, JavaScript, WebGL", what: "Multi-page site for a clinical trials research organisation.", link: "https://evidara-smoky.vercel.app", label: "Live demo" },
  { name: "Anonymous Chatrooms", stack: "JavaScript, PeerJS", what: "Browser-to-browser rooms for text and files, joined with a three-word code.", link: "https://github.com/danieltheparasite/protecting-private-daniel", label: "Code" },
]

export const SKILLS = [
  ["Languages", "Python, JavaScript, TypeScript, HTML5, CSS3"],
  ["Web", "React, Next.js, Vite, Tailwind CSS, Node.js, Vercel functions"],
  ["Graphics and motion", "Three.js / WebGL, Framer Motion, GSAP, anime.js"],
  ["AI", "Gemini API, Gemma, retrieval-augmented generation, Zod"],
  ["Other", "NumPy, Matplotlib, Qiskit, WebRTC, AES-GCM, Git, GitHub Actions"],
  ["How I work", "AI-assisted programming with Claude. I direct the design, review and debug."],
]

/* Add a new activity by copying a line. */
export const EXTRACURRICULARS = [
  { title: "IEEE ComSoc and IEEE RAS", when: "2026 – now", what: "Member of both chapters at VIT Chennai." },
  { title: "MLH hackathons", when: "Latest: Oct 2026", what: "Several events, including Hacktoberfest Hack Day Chennai × Android Club VITC." },
  { title: "Capture the Flag", when: "Security", what: "A few CTF competitions." },
  { title: "Make-Your-Own-Jarvis", when: "Workshop", what: "Attended." },
  { title: "School editorial team", when: "Grades 9 – 10", what: "Member of the team." },
  { title: "Piano", when: "Grade 5", what: "Trinity College London." },
]

export const SHELVES = [
  { id: "manhwa", title: "Manhwa", native: "만화", colour: "#7c1626", text: "Korean comics. Mostly long vertical scrolls, and “one more chapter” at 2 a.m." },
  { id: "manga", title: "Manga", native: "漫画", colour: "#2b2523", text: "Japanese comics, read right to left, one panel at a time." },
  { id: "manhua", title: "Manhua", native: "漫畫", colour: "#4d1f2c", text: "Chinese comics, usually in full colour." },
  { id: "webnovels", title: "Webnovels", native: "≡", colour: "#8a3a1c", text: "Stories published chapter by chapter online. The long ones are the good ones." },
]

export const FACES = [
  "normal", "wrath", "smile", "huge-cry", "excited", "bw", "blush", "sigma", "confused", "heart",
  "traumatised", "kind", "angry", "major-blush", "what", "mild-cry", "exclamation", "awkward", "tired", "eh",
]
export const face = (slug: string) => `/faces/${slug}.webp`
export const faceName = (slug: string) => (slug === "bw" ? "Black and white" : slug.charAt(0).toUpperCase() + slug.slice(1).replace("-", " "))
