type Page = 'main' | 'privacy' | 'contact' | 'faq'

interface Props {
  currentPage: Page
  onNavigate: (page: Page) => void
}

export default function Footer({ currentPage, onNavigate }: Props) {
  if (currentPage !== 'main') return null

  return (
    <footer className="mt-12 py-8 bg-white border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
          <span className="text-gray-400">
            &copy; {new Date().getFullYear()} AI Text Polisher
          </span>
          <button
            onClick={() => onNavigate('privacy')}
            className="hover:text-blue-600 transition-colors"
          >
            Privacy Policy
          </button>
          <button
            onClick={() => onNavigate('faq')}
            className="hover:text-blue-600 transition-colors"
          >
            FAQ
          </button>
          <button
            onClick={() => onNavigate('contact')}
            className="hover:text-blue-600 transition-colors"
          >
            Contact Us
          </button>
        </div>
        <p className="text-center text-gray-400 text-xs mt-4">
          Make every word count
        </p>
      </div>
    </footer>
  )
}
