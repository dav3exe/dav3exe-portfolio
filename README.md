# dav3exe.dev

Personal portfolio. Vite, React, TypeScript, plain CSS.

    npm install
    npm run dev

- `src/content.ts`: every word, project and link. Start here.
- `src/glyphs.ts`: the 13x13 pictures.
- `src/PixelGrid.tsx`: draws them.
- `src/App.tsx`, `src/styles.css`: layout and look.

## Deploy to dav3exe.dev

1. Push to GitHub. The `dav3exe-portfolio` Vercel project deploys `main`, once connected to the repo.
2. In the Vercel project, open Settings > Domains and add `dav3exe.dev` and `www.dav3exe.dev`.
3. In Cloudflare DNS, add the records Vercel shows, set to "DNS only". Leave the existing `jobgateway` record alone.
