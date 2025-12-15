'use client'

export default function ContractBotPage() {
  return (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold neon-text mb-2">ContractBot</h1>
        <p className="text-gray-400">
          Generate legally compliant contracts for your trades business
        </p>
        <div className="mt-2 inline-block px-3 py-1 bg-electric-blue/20 text-electric-blue text-xs font-bold rounded">
          ENTERPRISE ONLY
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 brass-border rounded-lg p-6 bg-deep-navy">
          <h2 className="text-xl font-bold text-brass mb-4">Contract Templates</h2>

          <div className="space-y-4">
            {[
              { name: 'Standard Service Agreement', desc: 'General trades service contract' },
              { name: 'Subcontractor Agreement', desc: 'For hiring subcontractors' },
              { name: 'Materials Supply Contract', desc: 'Materials procurement terms' },
              { name: 'Warranty Agreement', desc: 'Post-completion warranty terms' },
            ].map((template, i) => (
              <div key={i} className="p-4 bg-dark-navy border border-brass/50 rounded hover:border-brass transition-colors cursor-pointer">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-bold text-white">{template.name}</div>
                    <div className="text-sm text-gray-400">{template.desc}</div>
                  </div>
                  <button className="px-4 py-2 bg-brass hover:bg-bright-brass text-dark-navy text-sm font-bold rounded">
                    Use Template
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-bold text-brass mb-4">Custom Contract</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-brass mb-1">
                  Contract Type
                </label>
                <select className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue">
                  <option>Service Agreement</option>
                  <option>Subcontractor Agreement</option>
                  <option>Materials Contract</option>
                  <option>Custom</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-brass mb-1">
                  Client/Party Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                  placeholder="ABC Construction Ltd"
                />
              </div>
              <button className="w-full py-3 bg-brass hover:bg-bright-brass text-dark-navy font-bold rounded">
                Generate Contract
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h3 className="text-lg font-bold text-brass mb-4">This Month</h3>
            <div className="space-y-4">
              <div>
                <div className="text-2xl font-bold text-electric-blue">8</div>
                <div className="text-sm text-gray-400">Contracts Generated</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400">6</div>
                <div className="text-sm text-gray-400">Signed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-400">2</div>
                <div className="text-sm text-gray-400">Pending Signature</div>
              </div>
            </div>
          </div>

          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h3 className="text-lg font-bold text-brass mb-4">Legal Compliance</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>• UK consumer law compliant</li>
              <li>• Construction Act aligned</li>
              <li>• GDPR ready</li>
              <li>• E-signature compatible</li>
            </ul>
          </div>

          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h3 className="text-lg font-bold text-brass mb-4">⚠️ Legal Notice</h3>
            <p className="text-xs text-gray-400">
              These contracts are templates. Always have important contracts reviewed by a qualified solicitor.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
