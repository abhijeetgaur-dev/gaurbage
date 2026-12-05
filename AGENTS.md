# gaurbage.com

Abhijeet Gaur's personal site. Astro 5, static output. `npm run dev` to preview, `npm run build` to check.

## Where things live
- Most copy: `src/data/siteConfig.ts` (title, meta description, tagline, socials, metrics, experience, skills, the whole /now page).
- Homepage: `src/pages/index.astro`. Order: hero, log panel, metrics, 01 work, 02 open source, 03 stack, 04 writing, 05 about, contact. /now lives only on its own page.
- Hero log animation: `src/components/LogPanel.astro` (same lines as the banner images).
- Experience timeline: `src/components/Experience.astro`, data in `siteConfig.experience`.
- Resume: `public/resume.pdf`, shown at `/resume` (`src/pages/resume.astro`). When the resume changes, replace the PDF and bump `author.resumeUpdated`, then check `metrics` and `experience` still match it.
- Every number in `metrics` and `experience` comes from the resume. Don't add numbers that aren't on it.
- Job titles and company names must match LinkedIn (recruiters cross-check). ABS is "Software Engineer · ABS Technologies".
- Open source section: `src/components/OpenSource.astro`. Pulls PRs from the GitHub API at build time and falls back to a hardcoded list if GitHub is unreachable. Update the fallback list occasionally. Excludes own repos, employers' repos (`krgyaan`, `Volks-Energie-Pvt-Ltd`) and university lab repos (`arya2004`); don't count those. `.github/workflows/nightly-rebuild.yml` triggers a Cloudflare rebuild every night via the `CLOUDFLARE_DEPLOY_HOOK` secret so PR statuses stay fresh.
- Notes (blog posts): `src/content/notes/*.md`.
- Social preview image: `public/og-default.png` (1200×630). Keep the original favicons; he prefers them.
- Search engine profile data: `src/components/SchemaOrg.astro`.

## Positioning
Backend engineer first. AI (agents, RAG, MCP) is a strong second. Open source is shown as proof, not identity.
Don't lead with one niche (payments, DevOps, a single language). Keep it consistent with his LinkedIn, X and GitHub.

## Look
Dark-first "ops log" style taken from his banners: near-black background, cream text, muted green accent (`--accent`), faint grid paper, Inter + JetBrains Mono (self-hosted via @fontsource). Tokens in `src/styles/tokens.css`. Section headings use the shared `.section-heading` class ("01  work ───").

## Voice
- Serious first, warm second. Lead with evidence (what he built, numbers). The Gaur + garbage pun stays: it sits in the hero as the "why gaurbage?" aside, below the intro and above the buttons.
- No em dashes in new copy.
- Proper nouns and acronyms keep their real capitals: Kubernetes, LiveKit, AWS, RAG, MCP, AI.
- Don't invent facts about his work; ask him.
