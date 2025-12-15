'use client'

export default function TradesPAPage() {
  return (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold neon-text mb-2">Trades PA</h1>
        <p className="text-gray-400">
          Your AI personal assistant that orchestrates all your other employees
        </p>
        <div className="mt-2 inline-block px-3 py-1 bg-electric-blue/20 text-electric-blue text-xs font-bold rounded">
          ENTERPRISE ONLY
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="brass-border rounded-lg p-6 bg-deep-navy mb-6">
            <h2 className="text-xl font-bold text-brass mb-4">Chat with Your PA</h2>
            <div className="bg-dark-navy border border-brass/50 rounded p-4 h-96 overflow-y-auto mb-4">
              <div className="space-y-4">
                <div className="flex">
                  <div className="bg-brass/20 text-brass px-4 py-2 rounded-lg max-w-md">
                    Hello! I'm your Trades PA. I can help coordinate your quotes, invoices, bookings, and more. What would you like to do today?
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-electric-blue/20 text-electric-blue px-4 py-2 rounded-lg max-w-md">
                    Send a quote to John Smith for the kitchen renovation
                  </div>
                </div>
                <div className="flex">
                  <div className="bg-brass/20 text-brass px-4 py-2 rounded-lg max-w-md">
                    I'll get QuoteBot to generate that quote. Do you have the job details handy?
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                placeholder="Ask your PA anything..."
              />
              <button className="px-6 py-2 bg-brass hover:bg-bright-brass text-dark-navy font-bold rounded">
                Send
              </button>
            </div>
          </div>

          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h2 className="text-xl font-bold text-brass mb-4">Automation Rules</h2>
            <div className="space-y-3">
              {[
                { trigger: 'Quote accepted', action: 'Create invoice automatically' },
                { trigger: 'Invoice paid', action: 'Request review from client' },
                { trigger: 'Job completed', action: 'Send follow-up email' },
              ].map((rule, i) => (
                <div key={i} className="p-3 bg-dark-navy border border-brass/50 rounded text-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-gray-400">When: </span>
                      <span className="text-white">{rule.trigger}</span>
                      <span className="text-gray-400"> → Then: </span>
                      <span className="text-electric-blue">{rule.action}</span>
                    </div>
                    <button className="text-red-400 hover:text-red-300">Remove</button>
                  </div>
                </div>
              ))}
              <button className="w-full py-2 border border-brass text-brass hover:bg-brass hover:text-dark-navy rounded transition-all">
                + Add New Rule
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h3 className="text-lg font-bold text-brass mb-4">Today's Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Quotes sent</span>
                <span className="text-electric-blue font-bold">5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Invoices created</span>
                <span className="text-electric-blue font-bold">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Bookings managed</span>
                <span className="text-electric-blue font-bold">7</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Reviews collected</span>
                <span className="text-electric-blue font-bold">2</span>
              </div>
            </div>
          </div>

          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h3 className="text-lg font-bold text-brass mb-4">Capabilities</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>• Coordinate all AI employees</li>
              <li>• Set up automation workflows</li>
              <li>• Handle customer communication</li>
              <li>• Generate business insights</li>
              <li>• Schedule and prioritize tasks</li>
            </ul>
          </div>

          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h3 className="text-lg font-bold text-brass mb-4">Suggestions</h3>
            <div className="space-y-2 text-sm">
              <div className="p-2 bg-dark-navy border border-electric-blue/30 rounded text-gray-400">
                💡 Follow up with 3 pending quotes
              </div>
              <div className="p-2 bg-dark-navy border border-electric-blue/30 rounded text-gray-400">
                💡 Invoice #045 is overdue
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
