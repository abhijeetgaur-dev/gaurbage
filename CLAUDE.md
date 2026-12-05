# gaurbage.com

Abhijeet Gaur's personal site. Astro 5, static output. `npm run dev` to preview, `npm run build` to check.

## Where things live
- Most copy: `src/data/siteConfig.ts` (title, meta description, headline, socials, the whole /now page).
- Homepage intro: `src/pages/index.astro`.
- Open source section: `src/components/OpenSource.astro`. Pulls PRs from the GitHub API at build time and falls back to a hardcoded list if GitHub is unreachable. Update the fallback list occasionally.
- Notes (blog posts): `src/content/notes/*.md`.
- Search engine profile data: `src/components/SchemaOrg.astro`.

## Positioning
Backend engineer first. AI (agents, RAG, MCP) is a strong second. Open source is shown as proof, not identity.
Don't lead with one niche (payments, DevOps, a single language). Keep it consistent with his LinkedIn, X and GitHub.

## Voice
- The site uses normal sentence case and a warm, slightly funny tone (keep the Gaur + garbage pun).
- No em dashes in new copy.
- Proper nouns and acronyms keep their real capitals: Kubernetes, LiveKit, AWS, RAG, MCP, AI.
- Don't invent facts about his work; ask him.

## Open questions for Abhijeet (Dec 2026)
- /now: are the translation platform, Promises reading, Casey Muratori talk and gym items still current?
- /now: check the drafted items "My own MCP server", "Big Go codebases" and "Making AI agents boring" sound like him.
