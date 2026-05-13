import { useEffect } from 'react'

interface Props {
  onBack: () => void
}

const faqs = [
  {
    q: 'How many times can I use AI Text Polisher for free?',
    a: 'Free users get 10 polishes per day. The counter resets at midnight (your local time). Upgrade to Pro for unlimited usage.',
  },
  {
    q: 'What languages does AI Text Polisher support?',
    a: 'Currently, we support English text polishing only. We plan to add support for more languages in the future.',
  },
  {
    q: 'Is my text stored on your servers?',
    a: 'No. Your text and polish history are stored locally in your browser using localStorage. We never see, store, or have access to your content. You can clear your history at any time using the "Clear History" button.',
  },
  {
    q: 'How do I upgrade to Pro?',
    a: 'Click the "Support via PayPal" button on the pricing section. You can pay $9/month for Pro or $29/month for Business. Once confirmed, all Pro features will be unlocked.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept PayPal and major credit/debit cards through PayPal. You do not need a PayPal account to pay with a card.',
  },
  {
    q: 'Can I cancel my subscription anytime?',
    a: 'Yes. You can cancel your subscription through your PayPal account at any time. After cancellation, you will be downgraded to the Free plan at the end of your billing period.',
  },
  {
    q: 'What are the differences between Free, Pro, and Business?',
    a: 'Free: 10 polishes/day, 3 basic scenarios. Pro ($9/month): Unlimited polishes, all 8 scenarios, export to PDF/Word. Business ($29/month): Everything in Pro, plus team support for up to 5 members, brand customization, and API access.',
  },
  {
    q: 'How accurate is the AI polishing?',
    a: 'Our AI is powered by DeepSeek, a state-of-the-art language model. It provides high-quality suggestions for grammar, tone, clarity, and style. However, we recommend reviewing the suggestions before using them in important communications.',
  },
  {
    q: 'Does the AI rewrite my entire text?',
    a: 'No. The AI enhances your text while preserving your original meaning, tone, and intent. It focuses on improving grammar, word choice, clarity, and flow.',
  },
  {
    q: 'Is my data secure?',
    a: 'Yes. All communications are encrypted via HTTPS (TLS 1.2+). Since we do not store your data on our servers, there is minimal security risk. Your browser\'s localStorage is only accessible by you.',
  },
]

export default function FAQ({ onBack }: Props) {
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
          <h1 className="text-xl font-bold text-gray-800">Frequently Asked Questions</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 text-base">
                <span className="text-blue-500 mr-2">Q:</span>
                {faq.q}
              </h3>
              <p className="text-gray-600 text-sm mt-2 ml-6 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            Still have questions?
          </p>
          <button
            onClick={onBack}
            className="mt-2 text-blue-600 hover:text-blue-800 font-medium text-sm"
          >
            Contact Us &rarr;
          </button>
        </div>
      </main>
    </div>
  )
}
