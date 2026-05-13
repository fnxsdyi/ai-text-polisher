import { useEffect } from 'react'

interface Props {
  onBack: () => void
}

export default function Contact({ onBack }: Props) {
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
          <h1 className="text-xl font-bold text-gray-800">Contact Us</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">
          <div className="text-center">
            <span className="text-4xl">💬</span>
            <h2 className="text-2xl font-bold text-gray-800 mt-4">Get in Touch</h2>
            <p className="text-gray-500 mt-2">
              Have a question, suggestion, or issue? We'd love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 rounded-xl p-6 text-center">
              <span className="text-3xl">📧</span>
              <h3 className="font-bold text-gray-800 mt-3">Email</h3>
              <p className="text-blue-600 font-medium mt-2">hello@kaki.llc</p>
              <p className="text-gray-500 text-sm mt-1">
                We typically respond within 24 hours
              </p>
            </div>

            <div className="bg-indigo-50 rounded-xl p-6 text-center">
              <span className="text-3xl">🌐</span>
              <h3 className="font-bold text-gray-800 mt-3">Website</h3>
              <p className="text-blue-600 font-medium mt-2">kaki.llc</p>
              <p className="text-gray-500 text-sm mt-1">
                KAKI Write — AI-powered text polishing
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="font-bold text-gray-800 mb-4">Frequently Asked</h3>
            <div className="space-y-4 text-sm text-gray-600">
              <div>
                <p className="font-semibold text-gray-800">How do I upgrade to Pro?</p>
                <p>Click the "Support via PayPal" button on the pricing section. Once your payment is confirmed, Pro features will be unlocked.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-800">Is my text data stored on your servers?</p>
                <p>No. All your text and history are stored locally in your browser. We never see or store your content.</p>
              </div>
              <div>
                <p className="font-semibold text-gray-800">I found a bug. How do I report it?</p>
                <p>Send us an email at <a href="mailto:hello@kaki.llc" className="text-blue-600 hover:underline">hello@kaki.llc</a> with a description of the issue. Screenshots help!</p>
              </div>
            </div>
          </div>

          <div className="text-center text-gray-400 text-xs pt-4 border-t border-gray-100">
            <p>AI Text Polisher &copy; {new Date().getFullYear()} &middot; Make every word count</p>
          </div>
        </div>
      </main>
    </div>
  )
}
