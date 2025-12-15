'use client'

export default function BookingBotPage() {
  return (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold neon-text mb-2">BookingBot</h1>
        <p className="text-gray-400">
          Manage appointments and sync with your calendar automatically
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="brass-border rounded-lg p-6 bg-deep-navy mb-6">
            <h2 className="text-xl font-bold text-brass mb-4">Calendar Integration</h2>
            <p className="text-gray-400 mb-4">
              Connect your Google Calendar or Outlook to enable automatic booking management.
            </p>
            <button className="px-6 py-3 bg-brass hover:bg-bright-brass text-dark-navy font-bold rounded">
              Connect Calendar
            </button>
          </div>

          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h2 className="text-xl font-bold text-brass mb-4">Upcoming Appointments</h2>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-4 bg-dark-navy border border-brass/50 rounded">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-bold text-white">Kitchen Installation - Mr. Johnson</div>
                      <div className="text-sm text-gray-400">Tomorrow, 9:00 AM - 5:00 PM</div>
                      <div className="text-sm text-gray-500 mt-1">123 High Street, London</div>
                    </div>
                    <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs rounded">
                      Confirmed
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h3 className="text-lg font-bold text-brass mb-4">This Week</h3>
            <div className="space-y-4">
              <div>
                <div className="text-2xl font-bold text-electric-blue">12</div>
                <div className="text-sm text-gray-400">Appointments</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400">8</div>
                <div className="text-sm text-gray-400">Confirmed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-400">4</div>
                <div className="text-sm text-gray-400">Pending</div>
              </div>
            </div>
          </div>

          <div className="brass-border rounded-lg p-6 bg-deep-navy">
            <h3 className="text-lg font-bold text-brass mb-4">Features</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>• Automatic booking confirmations</li>
              <li>• SMS/Email reminders</li>
              <li>• Calendar sync</li>
              <li>• Reschedule handling</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
