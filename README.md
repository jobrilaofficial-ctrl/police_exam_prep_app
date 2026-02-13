# Nigerian Police Applicant AI Mock Examination Portal

Production-ready Next.js + Supabase platform for Nigerian Police recruitment preparation with aggressive conversion-oriented monetization and multi-level referral commissions.

## Features
- AI mock exams with randomized questions, timers, auto grading, weak-subject insights.
- Premium AI interview simulator with transcript and feedback storage.
- Single-role login via Supabase Auth (`user` or `admin`) and route-based dashboards.
- Revenue system: Free/Basic/Premium tiers (`₦0`, `₦2,500`, `₦6,000`) with urgency and social-proof landing experience.
- Referral engine with default multi-level downline payouts:
  - Level 1: 30%
  - Level 2: 10%
  - Level 3: 5%
- Wallet + withdrawals + admin payout controls.
- Paystack webhook integration with automatic commission distribution trigger.
- PostgreSQL schema and migration logs for auto-managed evolution.

## Stack
- Next.js 15 (App Router)
- TypeScript
- TailwindCSS + Framer Motion (glow animations)
- Supabase Auth + Postgres + Storage + Realtime-ready schema

## Project Structure
- `app/(public)` landing page.
- `app/(auth)/login` single login entry.
- `app/(candidate)/dashboard` candidate features.
- `app/(admin)/admin` admin control center.
- `app/api/paystack/webhook` Paystack payment webhook.
- `supabase/schema.sql` complete database schema + RLS + trigger/functions.
- `supabase/migrations` SQL migrations.
- `scripts/apply-migrations.js` migration runner and logging.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env template:
   ```bash
   cp .env.example .env.local
   ```
3. Fill all env values (`SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_DB_URL`, Paystack secrets).
4. Run migrations:
   ```bash
   npm run db:push
   ```
5. Start dev server:
   ```bash
   npm run dev
   ```

## Auto-Migration Behavior
- All SQL files in `supabase/migrations/*.sql` run in lexical order.
- `public.migration_logs` tracks applied files.
- Existing migrations are skipped safely.

## Paystack Flow
1. Client initiates payment (frontend integration point).
2. Paystack calls `POST /api/paystack/webhook`.
3. Signature verified with `PAYSTACK_WEBHOOK_SECRET`.
4. Successful charge logs payment and invokes `distribute_commission_for_payment(reference)`.
5. Commissions are inserted and pending balances credited automatically.

## RLS and Security
- RLS enabled on sensitive user-facing tables.
- Users can only view or mutate own records via `auth.uid()` policies.
- Role-based access should be enforced in middleware/server actions using `profiles.role`.

## Deployment Guide
1. Deploy on Vercel.
2. Set all `.env.example` variables in Vercel project settings.
3. Run `npm run db:push` against production DB URL during initial release.
4. Register Paystack webhook endpoint to `https://<domain>/api/paystack/webhook`.
5. Add Supabase Auth redirect URLs for production and preview domains.

## Conversion Optimization Included
- Glow CTA and plan cards.
- Urgency countdown.
- Referral earning highlight.
- Pricing clarity + limited-time campaign badge.

