# Daniel Okpara’s portfolio

Next.js App Router, React, TypeScript, Tailwind CSS and Framer Motion. All pages are generated at build time. Images and fonts are served locally. No API keys are required.

## Run locally

Use Node 24 and pnpm 10. The Tailwind PostCSS plugin requires support for loading ES modules from CommonJS. With nvm, run `nvm use` from the project directory.

```sh
pnpm install --frozen-lockfile
pnpm dev --webpack -H 127.0.0.1 -p 3030
```

Open the URL printed by Next.js. To run the checks, use `pnpm lint`, `pnpm typecheck` and `pnpm test`. The test command builds the production site before checking links and assets. Use `pnpm start` to serve the production build.

## Update the portfolio

- Edit `lib/portfolio.ts` for all copy, links, photos, work history, project stories and labels. The `sites` array sets the order of the two homepage reels. Each site needs a unique slug, an icon, mobile and desktop WebP posters and MP4 recordings, and a detail still in `public/showcase`. Desktop assets use the `-wide` suffix.
- A site can include `role`, `year`, `stack` and `sections`. Add a section with `title`, `paragraphs` or `media` in the order you want it to appear. For video sections, provide a matching WebP poster. For example, a section can contain `media: { kind: "video", path: "/showcase/demo.mp4", label: "Checkout on mobile", portrait: true }`.
- The `projects` array holds longer case studies. Use the same slug as a site to display both on one page. The `works` export combines both lists for project navigation. Opening a project from a gallery preserves the previous page. Closing a direct visit goes to `/works`.
- The viewer uses Framer Motion in `components/project-viewer.tsx` and `components/project-story.tsx`. The shadcn button and tooltip live in `components/ui`.
- The Daniel signature is drawn in `components/intro.tsx`. Adjust the Framer Motion timings there. The galleries use `components/track.tsx` for movement and `components/work.tsx` for playback.
- Use Tailwind utilities on the components. Common utility groups live in `components/styles.ts`. Edit the palette, font aliases and breakpoints in `app/globals.css`.
- Keep existing project slugs when renaming a project. If a URL changes, add a redirect in `next.config.mjs`.
- The résumé lives at `/resume`. Print it or select Save as PDF in the browser. The previous PDF URL redirects here.

## Assets

The personal photos and older case study screenshots come from the original portfolio. The galleries use captures from the four public project websites. Recordings are silent H.264 MP4 files with fast start, encoded with FFmpeg. The payment receipt illustrates a sandbox test. Daniel supplied Beni Bold. Inter is from Google Fonts, with its license in `app/fonts/Inter-OFL.txt`.
