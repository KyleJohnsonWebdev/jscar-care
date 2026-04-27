# jscar-care — Repo CLAUDE.md

## Stack
React 19, Vite, Tailwind CSS v4, Sanity CMS, deployed via Netlify.

## Commands
- Dev: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`
- Lint: `npm run lint`
- Sanity Studio: `npm run sanity:dev`

## Project Context (Vault)
Client brief, copy, and design system live in the vault:
~/Library/Mobile Documents/com~apple~CloudDocs/Jon_Project/

Read at session start when relevant:
- [vault]/project-management/status.md — current phase
- [vault]/design/DESIGN.md — design system router
- [vault]/copy/[page].md — Jonathan's verbatim copy

## Architecture
- Pages in `src/pages/`, services in `src/pages/services/`
- Shared components in `src/components/`
- Sanity client in `src/lib/sanity.js`
- Sanity Studio embedded in `studio/`
- Design tokens in `src/app.css` @theme block

## Working Style
- Propose a plan before writing code. I review, then you execute.
- Max 150 lines per component. If approaching, propose a split.
- Extract custom hooks for logic beyond basic useState/useEffect.
- Use available skills when relevant.
- Never substitute AI imagery for Jonathan's illustrations.
- Preserve Jonathan's em-dashes with spaces ( — not —).

## Gotchas
- Sanity Studio lives in `/studio`, not root.
- Netlify handles SPA routing via netlify.toml redirects.
- Illustrations must be transparent PNG on paper background.
- Accent color is #9C4E2F (deep terracotta, WCAG AA verified).
