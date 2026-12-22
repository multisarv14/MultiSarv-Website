# MultiSarv Website

Source for [multisarv.com](https://multisarv.com) — a React + Vite single-page site hosted on Firebase Hosting, with Firebase Auth and Firestore for the contact form and admin dashboard.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # type-check
npm run build    # vite build + prerender (per-route HTML, sitemap.xml, 404.html)
npm run preview  # serve the built site
```

## Deploy

Pushing to `main` runs `.github/workflows/firebase-deploy.yml`, which builds the site and deploys it to Firebase Hosting.

Firestore rules (`firestore.rules`) are **not** deployed by the workflow. The database lives in the `gen-lang-client-0137412133` Firebase project, so deploy rule changes with:

```bash
firebase deploy --only firestore:rules --project gen-lang-client-0137412133
```

## Staging

`firebase.staging.json` is the hosting config for a preview channel: the hosting section of `firebase.json` with an `X-Robots-Tag: noindex, nofollow` header that stays on after launch. It has no password protection, and the preview uses the live Firestore database. Keep the two files in step.

```bash
firebase hosting:channel:deploy staging --config firebase.staging.json --project multisarv-website
```

## Launch

Search indexing is off. After the owner approves launch in writing, set `ALLOW_SEARCH_ENGINES` to `true` in `src/seo.ts`, remove the `X-Robots-Tag` header from `firebase.json` (keep it in `firebase.staging.json`), and change the robots meta in `index.html`. `robots.txt` stays open so crawlers can read the `noindex`.

Domain plan:

1. `multisarv.com` is the main address; in Firebase Hosting's custom domain settings, redirect `www.multisarv.com` to it.
2. Confirm HTTPS works on both, then check the `Strict-Transport-Security` header.
3. HSTS: start with `max-age=31536000`, without `includeSubDomains` until every subdomain (including `core`) serves HTTPS.

## Where things live

- `src/data/services.ts` — services shown on the site
- `src/data/master-data.ts` — per-app privacy policy data only (`/privacy/:id`); products are not shown on the site until launch
- `src/seo.ts` — page titles and descriptions (used by pages and by `scripts/prerender.mjs`)
- `public/` — favicon, social share image, `robots.txt`
- `/admin` — contact inquiries and leads (Google sign-in; admin access is enforced by Firestore rules)
