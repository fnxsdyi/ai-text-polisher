import { useEffect } from 'react'

interface Props {
  onBack: () => void
}

export default function PrivacyPolicy({ onBack }: Props) {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" translate="no">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={onBack}
            className="text-blue-600 hover:text-blue-800 font-medium text-sm"
          >
            &larr; Back
          </button>
          <h1 className="text-xl font-bold text-gray-800">Privacy Policy</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 space-y-6 text-gray-700 text-sm leading-relaxed">
          <div>
            <p className="text-gray-400">Last updated: May 12, 2026</p>
          </div>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">1. Introduction</h2>
            <p>
              AI Text Polisher ("we," "our," or "us") is committed to protecting your privacy.
              This Privacy Policy explains how we collect, use, and safeguard your information
              when you use our service at <strong>app.mailoil.com</strong>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">2. Information We Collect</h2>
            <h3 className="font-semibold text-gray-800 mb-2">2.1 Text You Submit</h3>
            <p>
              When you use our text polishing service, the text you enter is sent to our AI provider
              (DeepSeek) for processing. We do <strong>not</strong> store your submitted text on our servers.
            </p>
            <h3 className="font-semibold text-gray-800 mt-4 mb-2">2.2 Local Storage Data</h3>
            <p>
              Your polish history and daily usage count are stored <strong>locally in your browser</strong>
              using localStorage. This data never leaves your device and is not accessible to us.
            </p>
            <h3 className="font-semibold text-gray-800 mt-4 mb-2">2.3 Payment Information</h3>
            <p>
              Payment processing is handled entirely by <strong>PayPal</strong>. We do not collect,
              store, or have access to your credit card or banking details.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>To provide AI-powered text polishing services</li>
              <li>To maintain your polish history in your browser</li>
              <li>To enforce daily usage limits for free-tier users</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">4. Third-Party Services</h2>
            <p>We use the following third-party services:</p>
            <table className="w-full mt-3 text-left">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="pb-2 font-semibold">Service</th>
                  <th className="pb-2 font-semibold">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="py-2">DeepSeek AI</td>
                  <td className="py-2">Text processing &amp; polishing</td>
                </tr>
                <tr>
                  <td className="py-2">PayPal</td>
                  <td className="py-2">Payment processing</td>
                </tr>
                <tr>
                  <td className="py-2">Cloudflare Pages</td>
                  <td className="py-2">Website hosting</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-3">
              Each service has its own privacy policy. We encourage you to review them.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">5. Data Retention &amp; Deletion</h2>
            <p>
              Since all personal data is stored locally in your browser, you can delete it at any time by:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Clearing your browser's localStorage</li>
              <li>Using the "Clear History" button in the app</li>
              <li>Using your browser's private/incognito mode</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">6. Cookies</h2>
            <p>
              AI Text Polisher does <strong>not</strong> use cookies. We use localStorage only,
              which is confined to your browser and does not send data to our servers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">7. Data Security</h2>
            <p>
              All communications with our AI provider are encrypted via HTTPS (TLS 1.2+).
              We do not store any personal data on our servers, minimizing security risks.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">8. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li>Access, correct, or delete your locally stored data at any time</li>
              <li>Opt out of any future data collection by simply not using the service</li>
              <li>Request information about what data is processed</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">9. Children's Privacy</h2>
            <p>
              Our service is not intended for children under 13. We do not knowingly collect
              information from children.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will be posted on this page
              with an updated revision date.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-3">11. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at:
              <br />
              <a href="mailto:hello@mailoil.com" className="text-blue-600 hover:underline">hello@mailoil.com</a>
            </p>
          </section>
        </div>
      </main>
    </div>
  )
}
