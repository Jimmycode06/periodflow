import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function Privacy() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-in">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                <strong>Last updated:</strong> December 2024
              </p>
              
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Data Collection</h2>
                <p className="text-gray-600 mb-4">
                  Period Tracker does not collect any data through the app. We believe in complete privacy and transparency.
                </p>
                <ul className="list-disc pl-6 text-gray-600 mb-4">
                  <li>No personal information is collected</li>
                  <li>No usage data is tracked</li>
                  <li>No analytics are implemented</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Data Usage</h2>
                <p className="text-gray-600 mb-4">
                  Since we do not collect any data, there is no data usage to report.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Protection and Security</h2>
                <p className="text-gray-600 mb-4">
                  Your privacy is our top priority:
                </p>
                <ul className="list-disc pl-6 text-gray-600 mb-4">
                  <li>No data collection means no data to protect</li>
                  <li>All app functionality works offline</li>
                  <li>No internet connection required</li>
                  <li>No third-party services or trackers</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your Rights</h2>
                <p className="text-gray-600 mb-4">
                  Since we do not collect any data, there are no data rights to exercise. Your privacy is guaranteed by design.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Cookies and Trackers</h2>
                <p className="text-gray-600 mb-4">
                  Period Tracker does not use any cookies, trackers, or analytics tools. The app is completely free of any tracking mechanisms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact</h2>
                <p className="text-gray-600 mb-4">
                  If you have any questions about our privacy-first approach, please contact us at:
                </p>
                <p className="text-gray-600">
                  <strong>Email:</strong> period.trackerflow@gmail.com
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
} 