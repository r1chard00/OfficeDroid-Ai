# OfficeDroid AI

AI-powered virtual employees for small businesses. Automates admin, bookings, documents, and customer communication with a Victorian steampunk aesthetic.

## 🎩 Overview

OfficeDroid AI is a Next.js 14 application that provides specialized AI-powered automation tools for small businesses, particularly trades and service industries. The application features a unique steampunk-inspired design aesthetic while delivering modern AI capabilities powered by Claude.

## 🏗️ Architecture

### Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication & Database**: Supabase
- **Payments**: Stripe
- **AI**: Anthropic Claude API
- **Animations**: Framer Motion
- **Particles**: tsparticles
- **PDF Generation**: jsPDF

### Project Structure

```
/app
  /api
    /auth          # Authentication endpoints
    /stripe        # Stripe webhooks and payment processing
    /claude        # Claude API integration endpoints
  /dashboard       # Main dashboard interface
  /login           # User login page
  /signup          # User registration page
  /(employee-workspaces)
    /trades-pa     # AI assistant for trades businesses
    /quotebot      # Automated quote generation
    /invoicebot    # Invoice generation and management

/components
  /ui              # Reusable UI components (buttons, forms, etc.)
  /steampunk       # Custom steampunk-themed components (gauges, levers, etc.)

/lib
  /supabase.ts     # Supabase client configuration
  /stripe.ts       # Stripe integration helpers
  /claude-api.ts   # Claude API client and utilities

/public
  /assets          # Static assets (images, fonts, etc.)
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account and project
- Stripe account
- Anthropic API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd OfficeDroid-Ai
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your credentials:
- Supabase project URL and keys
- Stripe secret key and webhook secret
- Anthropic API key
- Application URL

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 Features

### Employee Workspaces

1. **Trades PA**: Personal assistant for trades businesses
   - Customer communication
   - Appointment scheduling
   - Job tracking

2. **QuoteBot**: Automated quote generation
   - Smart pricing suggestions
   - Professional quote formatting
   - PDF export

3. **InvoiceBot**: Invoice automation
   - Automated invoice generation
   - Payment tracking
   - Integration with accounting systems

## 🔐 Environment Variables

Required environment variables (see `.env.example`):

- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anonymous key
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase service role key (server-side only)
- `STRIPE_SECRET_KEY`: Stripe secret key
- `STRIPE_WEBHOOK_SECRET`: Stripe webhook secret
- `ANTHROPIC_API_KEY`: Anthropic Claude API key
- `NEXT_PUBLIC_APP_URL`: Your application URL

## 🎨 Design Philosophy

OfficeDroid AI combines Victorian steampunk aesthetics with modern AI capabilities:

- **Steampunk UI**: Custom gauges, levers, and brass-inspired components
- **Industrial Color Palette**: Copper, brass, and iron tones
- **Mechanical Animations**: Gear-based transitions and effects
- **Vintage Typography**: Period-appropriate fonts and styling

## 📦 Key Libraries

- **@supabase/supabase-js**: Authentication and database
- **stripe**: Payment processing
- **@anthropic-ai/sdk**: Claude AI integration
- **framer-motion**: Smooth animations
- **tsparticles**: Particle effects for steampunk aesthetic
- **jspdf**: PDF generation for quotes and invoices

## 🛠️ Development

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

### Code Style

- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for styling
- Component-based architecture

## 🔄 API Routes

### Authentication
- `POST /api/auth`: User authentication

### Stripe
- `POST /api/stripe`: Webhook handler for Stripe events

### Claude
- `POST /api/claude`: Send messages to Claude API

## 📚 Future Enhancements

- Additional employee workspaces
- Advanced analytics dashboard
- Multi-language support
- Mobile app
- Integration with popular accounting software

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is proprietary software.

## 💬 Support

For support, please contact the development team or open an issue in the repository.
