# OfficeDroid AI - SaaS Platform for UK Trades

A production-ready Next.js 14 application providing AI employees (QuoteBot, InvoiceBot, etc.) for UK trades professionals via subscription.

## Features

- **AI Employees**: QuoteBot, InvoiceBot, BookingBot, ReviewBot, ContractBot, and Trades PA
- **Steampunk/Cyberpunk UI**: Custom gauges, levers, and terminal components
- **Subscription Management**: Stripe integration with tiered pricing
- **AI Generation**: Claude API integration for content generation
- **Authentication**: Supabase auth with email/password
- **PDF Generation**: Create professional quotes, invoices, and contracts

## Tech Stack

- **Framework**: Next.js 14 (App Router, TypeScript)
- **Database & Auth**: Supabase
- **Payments**: Stripe
- **AI**: Anthropic Claude API
- **Animation**: Framer Motion
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   Fill in your API keys and configuration.

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open** [http://localhost:3000](http://localhost:3000)

## Environment Variables

Required environment variables (see `.env.example`):

- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
- `SUPABASE_SERVICE_ROLE_KEY` - Supabase service role key
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key
- `STRIPE_SECRET_KEY` - Stripe secret key
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook secret
- `ANTHROPIC_API_KEY` - Anthropic Claude API key
- `NEXT_PUBLIC_APP_URL` - Your app URL

## Project Structure

```
/app
  /(auth)           - Authentication pages
  /(dashboard)      - Dashboard and employee pages
  /api              - API routes
/components
  /ui               - Base UI components
  /steampunk        - Custom steampunk components
  /layout           - Layout components
  /dashboard        - Dashboard components
/lib
  /supabase         - Supabase client and middleware
  /stripe           - Stripe client and config
  /claude           - Claude API client and prompts
  /utils            - Types, helpers, constants
/public
  /assets           - Static assets
```

## Deployment

This project is optimized for deployment on Vercel:

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

## Database Schema

Set up the following tables in Supabase:

- `subscriptions` - User subscription data
- `usage_logs` - AI employee usage tracking
- `payment_history` - Payment records
- `activity_feed` - User activity logs

## License

Proprietary - All rights reserved
