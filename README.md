# JXT ELITE — jxtelite.ca

A simple React + Vite + Tailwind storefront for soccer jerseys and cleats.

## Local Development
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy to Vercel (Free)
1. Create an account at https://vercel.com
2. New Project → **Import** this folder from GitHub or upload manually.
3. Framework preset: **Vite** (auto-detected). No extra settings needed.
4. Deploy.

## Connect the domain (jxtelite.ca)
- In your Vercel project → **Settings → Domains** → Add `jxtelite.ca`.
- Follow the DNS instructions (CNAME for `www`, A/ALIAS or CNAME for root depending on registrar).

## Next: Payments (Stripe)
- Create a Stripe account (Canada, CAD).
- Replace the `Checkout (Coming Soon)` button with Stripe Checkout.
- Optional: Add GST/PST via Stripe Tax.

## Notes
- Product data is hardcoded in `src/App.jsx` under `PRODUCTS` — replace with your catalog or a JSON feed later.
