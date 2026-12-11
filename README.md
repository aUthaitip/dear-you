# Dear You

Bilingual Next.js gift studio. Create a free letter, preview albums and diaries, and share letters by URL.

## Development

Use Node 22.14 or newer. Run `npm ci` and `npm run dev`. Work on `dev` and merge reviewed changes into `main`.

## Production

GitHub Pages publishes the committed `docs/` directory from `main`. After editing on `dev`, run `npm run build:pages` and commit the generated output together with the source before merging to `main`. The public app calls the Sites backend for paid orders. Configure STRIPE_SECRET_KEY as a live secret on Sites and deploy the worker with the BUCKET R2 binding. Gifts are stored privately and are readable via their random recipient link after Stripe confirms the THB total and order. The production worker requests PromptPay only. Sandbox keys keep production checkout disabled.

For local development, the Next.js API uses SQLite. Use STRIPE_SECRET_KEY with a test key and PUBLIC_URL pointing to your local server. Keep all private keys out of Git.
