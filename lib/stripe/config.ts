export const STRIPE_CONFIG = {
  plans: {
    starter: {
      name: 'Starter',
      priceId: process.env.STRIPE_PRICE_ID_STARTER,
      price: 49,
      currency: 'GBP',
      interval: 'month',
      features: [
        'QuoteBot - Unlimited quotes',
        'InvoiceBot - Up to 50/month',
        'Email support',
        'Basic analytics',
      ],
    },
    professional: {
      name: 'Professional',
      priceId: process.env.STRIPE_PRICE_ID_PROFESSIONAL,
      price: 99,
      currency: 'GBP',
      interval: 'month',
      features: [
        'All Starter features',
        'BookingBot - Calendar integration',
        'ReviewBot - Review management',
        'Priority support',
        'Advanced analytics',
      ],
    },
    enterprise: {
      name: 'Enterprise',
      priceId: process.env.STRIPE_PRICE_ID_ENTERPRISE,
      price: 199,
      currency: 'GBP',
      interval: 'month',
      features: [
        'All Professional features',
        'ContractBot - Legal documents',
        'TradesPA - Full automation',
        'Dedicated account manager',
        'Custom integrations',
        'White-label options',
      ],
    },
  },
}

export type PlanTier = keyof typeof STRIPE_CONFIG.plans
