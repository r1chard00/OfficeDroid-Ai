'use client'

import { useState } from 'react'

const PLANS = [
  {
    name: 'Starter',
    price: '£49',
    period: '/month',
    features: [
      'QuoteBot - Unlimited quotes',
      'InvoiceBot - Up to 50/month',
      'Email support',
      'Basic analytics',
    ],
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_STARTER,
  },
  {
    name: 'Professional',
    price: '£99',
    period: '/month',
    popular: true,
    features: [
      'All Starter features',
      'BookingBot - Calendar integration',
      'ReviewBot - Review management',
      'Priority support',
      'Advanced analytics',
    ],
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_PROFESSIONAL,
  },
  {
    name: 'Enterprise',
    price: '£199',
    period: '/month',
    features: [
      'All Professional features',
      'ContractBot - Legal documents',
      'TradesPA - Full automation',
      'Dedicated account manager',
      'Custom integrations',
      'White-label options',
    ],
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_ENTERPRISE,
  },
]

export default function BillingPage() {
  const [loading, setLoading] = useState<string | null>(null)

  const handleSubscribe = async (priceId: string | undefined) => {
    if (!priceId) return

    setLoading(priceId)

    try {
      const response = await fetch('/api/stripe/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId }),
      })

      const { url } = await response.json()
      window.location.href = url
    } catch (error) {
      console.error('Error:', error)
      setLoading(null)
    }
  }

  return (
    <div>
      <h1 className="text-4xl font-bold neon-text mb-2">Billing & Plans</h1>
      <p className="text-gray-400 mb-8">Choose the plan that works for your business</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`brass-border rounded-lg p-6 bg-deep-navy ${
              plan.popular ? 'ring-2 ring-electric-blue shadow-neon-blue' : ''
            }`}
          >
            {plan.popular && (
              <div className="text-center mb-4">
                <span className="inline-block px-3 py-1 bg-electric-blue text-dark-navy text-xs font-bold rounded-full">
                  MOST POPULAR
                </span>
              </div>
            )}

            <h3 className="text-2xl font-bold text-brass mb-2">{plan.name}</h3>
            <div className="mb-6">
              <span className="text-4xl font-bold text-white">{plan.price}</span>
              <span className="text-gray-400">{plan.period}</span>
            </div>

            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <span className="text-electric-blue mr-2">✓</span>
                  <span className="text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleSubscribe(plan.priceId)}
              disabled={loading === plan.priceId}
              className={`w-full py-3 font-bold rounded transition-all duration-200 ${
                plan.popular
                  ? 'bg-electric-blue hover:bg-neon-cyan text-dark-navy'
                  : 'bg-brass hover:bg-bright-brass text-dark-navy'
              } disabled:opacity-50`}
            >
              {loading === plan.priceId ? 'Processing...' : 'Subscribe'}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-12 brass-border rounded-lg p-6 bg-deep-navy">
        <h3 className="text-xl font-bold text-brass mb-4">
          Current Subscription
        </h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400">No active subscription</p>
            <p className="text-sm text-gray-500">Choose a plan above to get started</p>
          </div>
          <button className="px-6 py-2 border border-brass text-brass hover:bg-brass hover:text-dark-navy rounded transition-all">
            Manage Billing
          </button>
        </div>
      </div>
    </div>
  )
}
