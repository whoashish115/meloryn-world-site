# Meloryn project page

Academic project page for the Meloryn world model: neutral page, the game's indigo and pink as accents,
pixel headings, day/night toggle. Next.js App Router, exported as a static site.

    npm install
    npm run dev      # http://localhost:3123
    npm run build    # writes the static site to ./out

Before publishing:

- `app/page.tsx`: set the author line and BibTeX, and check every reference (they were written from memory).
- The results on the page are final (training finished 27 Nov 2026). They come from the Results section of
  ../meloryn/README.md (`runs/*/eval/report.json`); change them only together with it.
- After any art change, run `python make_site_media.py` in ../meloryn to refresh `public/media/`.
