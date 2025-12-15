'use client'

export default function ReviewBotPage() {
  return (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold neon-text mb-2">ReviewBot</h1>
        <p className="text-gray-400">
          Automatically request and manage customer reviews to boost your reputation
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="brass-border rounded-lg p-6 bg-deep-navy mb-6">
            <h2 className="text-xl font-bold text-brass mb-4">Recent Reviews</h2>
            <div className="space-y-4">
              {[
                { name: 'Sarah Mitchell', rating: 5, text: 'Excellent work on our bathroom renovation. Very professional and efficient.' },
                { name: 'John Davies', rating: 5, text: 'Great service, would highly recommend! The team was punctual and clean.' },
                { name: 'Emma Wilson', rating: 4, text: 'Good quality work, minor delay but overall satisfied with the results.' },
              ].map((review, i) => (
                <div key={i} className="p-4 bg-dark-navy border border-brass/50 rounded">
                  <div className="flex justify-between items-start mb-2">
                    <div className="font-bold text-white">{review.name}</div>
                    <div className="flex">
                      {[...Array(5)].map((_, j) => (
                        <span key={j} className={j < review.rating ? 'text-yellow-400' : 'text-gray-600'}>
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-400">{review.text}</p>
                  <div className="mt-2 text-xs text-gray-500">2 days ago</div>
                </div>
              ))}
            </div>
          </div>

          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h2 className="text-xl font-bold text-brass mb-4">Request Review</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-brass mb-1">
                  Client Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                  placeholder="client@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-brass mb-1">
                  Job Completed
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 bg-dark-navy border border-brass rounded focus:outline-none focus:ring-2 focus:ring-electric-blue"
                  placeholder="Kitchen renovation"
                />
              </div>
              <button className="w-full py-3 bg-brass hover:bg-bright-brass text-dark-navy font-bold rounded">
                Send Review Request
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h3 className="text-lg font-bold text-brass mb-4">Review Stats</h3>
            <div className="space-y-4">
              <div>
                <div className="text-2xl font-bold text-electric-blue">4.8</div>
                <div className="text-sm text-gray-400">Average Rating</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400">47</div>
                <div className="text-sm text-gray-400">Total Reviews</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-400">3</div>
                <div className="text-sm text-gray-400">Pending Requests</div>
              </div>
            </div>
          </div>

          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h3 className="text-lg font-bold text-brass mb-4">Platforms</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Google</span>
                <span className="text-electric-blue">28 reviews</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Trustpilot</span>
                <span className="text-electric-blue">12 reviews</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Facebook</span>
                <span className="text-electric-blue">7 reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
