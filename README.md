# LeaseLens

LeaseLens is a polished public web app that helps college students understand apartment leases before signing. It is an educational tool, not legal advice.

## Features

- Next.js App Router with TypeScript and Tailwind CSS
- Local, rule-based lease text analysis with no backend, database, auth, or paid APIs
- Analyzer dashboard with risk score, risk level, flagged clauses, landlord/broker questions, and copyable questions
- SEO metadata, `robots.txt`, `sitemap.xml`, and favicon support

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run start
```

## Deploy To Vercel

1. Push this project to a Git repository.
2. Import the repository in Vercel.
3. Use the default Next.js settings.
4. Optional: set `NEXT_PUBLIC_SITE_URL` to the production URL for canonical sitemap and metadata output.

## Analysis Model

The analyzer uses deterministic TypeScript rules in `lib/analyzeLease.ts`. It scans pasted text in the browser for common categories such as broker fees, security deposits, guarantors, subletting, renewals, late fees, rent increases, maintenance responsibility, early termination, utilities, renter's insurance, and no-pets language.

No lease text is uploaded to a server.
