# RecruitMX Landing — Next.js + Tailwind + API

This is a production-ready landing page for RecruitMX with a working waitlist endpoint that can email you (SendGrid) and save to Airtable.

## 1) Local run
```bash
npm i
npm run dev
```

## 2) Deploy to Vercel
- Import this repo into Vercel.
- Add environment variables from `.env.example` in Vercel Project Settings → Environment Variables.
- Connect your domain in Vercel → Domains.

## 3) Stripe Checkout (links)
Create three Stripe Products (MXN currency) and create **Payment Links**:
- Starter — $999 MXN / month
- Growth — $2,999 MXN / month
- Pro — $6,999 MXN / month

Copy each Payment Link URL into:
- `NEXT_PUBLIC_STRIPE_STARTER_URL`
- `NEXT_PUBLIC_STRIPE_GROWTH_URL`
- `NEXT_PUBLIC_STRIPE_PRO_URL`

## 4) SendGrid (optional, but recommended)
- Create API key with "Mail Send" permission.
- Set `SENDGRID_API_KEY`, `SENDGRID_FROM` (e.g. hello@recruitmx.com), and `SENDGRID_TO` (your inbox).

## 5) Airtable (optional, for list storage)
- Create a Base with a table named `Waitlist` and three fields: `email` (single line), `notes` (long text), `created_at` (date/time).
- Set `AIRTABLE_API_KEY`, `AIRTABLE_BASE_ID`, `AIRTABLE_TABLE_NAME` (defaults to Waitlist).

## 6) DNS for Vercel
- Root (apex) A record: `@` → `76.76.21.21`
- `www` CNAME: `www` → `cname.vercel-dns.com.`
