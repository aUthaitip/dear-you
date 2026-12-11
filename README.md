# Dear You

Bilingual Next.js gift studio. Create a free letter, preview albums and diaries, and share letters by URL.

## Development

Use Node 22.14 or newer. Run `npm ci` and `npm run dev`. Work on `dev` and merge reviewed changes into `main`.

## Production

GitHub Pages publishes the committed `docs/` directory from `main`. After editing on `dev`, run `npm run build:pages` and commit the generated output together with the source before merging to `main`. Static hosting supports the public catalog, gift previews and free shareable letters.

For paid checkout, run `npm run build` and `npm start` on a Node host with a persistent SQLite disk. Set PUBLIC_URL, DB_PATH and STRIPE_SECRET_KEY on that host. Test with a Stripe test key before setting ENABLE_LIVE_PAYMENTS=yes for a live key. Store credentials only on the host.
