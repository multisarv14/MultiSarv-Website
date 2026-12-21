# MultiSarv Website — CEO Playbook / Project Brief

Project: MultiSarv Website (multisarv.com). React + Vite single-page site (prerendered), Firebase Hosting, Firebase Auth and Firestore.

## Environments and branches

- `main` = production (pushing to `main` deploys via `.github/workflows/firebase-deploy.yml`).
- `develop` = development / preview.
- Env values live in `.env` files that are never committed. See `.env.example` for variable names only.
- Work on a branch, show a preview, deploy only after owner approval.

## GLOBAL RULES (apply to ALL W tickets)

a. All UI text, code, comments and docs in English.
b. One theme, mobile-first, subtle animation only.
c. NO product names, NO Real Estate, NO fake numbers / testimonials / team, NO "Pvt. Ltd." (company is not launched yet).
d. All website content comes from Firestore and is editable in core; no hardcoded copy except a fallback.
e. Security baseline: no secrets in code, deny-by-default Firestore rules, validate and sanitize input, rate-limit forms, App Check on.
f. The site stays noindex until the owner approves launch.
g. Work on a branch, show a preview, deploy only after owner approval.
