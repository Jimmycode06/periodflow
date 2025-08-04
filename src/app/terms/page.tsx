import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function Terms() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fade-in">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Use</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                <strong>Last updated:</strong> December 2024
              </p>
              
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Introduction</h2>
                <p className="text-gray-600 mb-4">
                  By accessing and using Period Tracker, you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use the application.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Use of Service</h2>
                <p className="text-gray-600 mb-4">
                  Period Tracker is designed for personal use to help with period tracking and health monitoring. You agree to use the service only for lawful purposes and in accordance with these terms:
                </p>
                <ul className="list-disc pl-6 text-gray-600 mb-4">
                  <li>Use the app for your personal health and well-being</li>
                  <li>Do not attempt to reverse engineer the application</li>
                  <li>Do not use the app for any illegal purposes</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Intellectual Property</h2>
                <p className="text-gray-600 mb-4">
                  All content, features, and functionality of Period Tracker are owned by us and are protected by international copyright, trademark, and other intellectual property laws.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Disclaimer</h2>
                <p className="text-gray-600 mb-4">
                  Period Tracker is provided &quot;as is&quot; without any warranties, expressed or implied. We do not guarantee that the app will be uninterrupted or error-free.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Limitation of Liability</h2>
                <p className="text-gray-600 mb-4">
                  We shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">Changes to Terms</h2>
                <p className="text-gray-600 mb-4">
                  We reserve the right to modify these terms at any time. We will notify users of any material changes through the app or via email.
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