# Leave Maximiser India — Long-Weekend Planner

🚀 **Live Interactive Demo:** [Launch App](https://leave.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

Free India long-weekend planner: turn a few leave days into the longest breaks, with editable holidays.

**100% free. No payments, no sign-up.** Built locally for owner approval — not deployed.

## Run locally
```bash
npm test
npx --yes serve .
```
Open the printed URL. Core logic lives in `src/logic.js` (tested), UI in `src/app.js`.

## Admin account
Owner admin (full access, no payments/restrictions) is verified **server-side** by `functions/api/admin.js` against `ADMIN_EMAIL` / `ADMIN_SALT` / `ADMIN_PASSWORD_HASH` environment variables (see `.env.example`). No password is stored in code, files or this repo. Set the hash in Cloudflare Pages settings at deploy time; until then the admin panel reports "setup required".

## Privacy
Everything runs in the browser. No personal data is collected, uploaded or sold.

## Licence
MIT — see `LICENSE`.
