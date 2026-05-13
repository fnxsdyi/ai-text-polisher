import { useState } from 'react'
import { SCENARIOS, generateId } from './constants/scenarios'
import type { ScenarioType, PolishResult } from './types'
import TextInput from './components/TextInput'
import ScenarioSelect from './components/ScenarioSelect'
import ResultDisplay from './components/ResultDisplay'
import HistoryPanel from './components/HistoryPanel'
import { useUsageCounter } from './components/UsageCounter'
import { usePolish } from './hooks/usePolish'
import Footer from './components/Footer'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'

type Page = 'main' | 'privacy' | 'contact' | 'faq'

const HISTORY_KEY = 'polish_history'
const MAX_HISTORY = 50

function loadHistory(): PolishResult[] {
  try {
    const stored = localStorage.getItem(HISTORY_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

function saveHistory(history: PolishResult[]) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)))
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('main')
  const [inputText, setInputText] = useState('')
  const [scenario, setScenario] = useState<ScenarioType>('email')
  const [history, setHistory] = useState<PolishResult[]>(loadHistory)
  const [showHistory, setShowHistory] = useState(false)
  const [selectedResult, setSelectedResult] = useState<PolishResult | null>(null)

  const { isPolishing, error, polishText } = usePolish()
  const { count, limit, incrementUsage, canUse } = useUsageCounter()

  const remaining = limit - count
  const scenarioName = SCENARIOS[scenario]?.name || ''

  const handlePolish = async () => {
    if (!inputText.trim()) return
    if (!canUse) {
      alert('Daily limit reached! Please try again tomorrow or upgrade to Pro.')
      return
    }

    // 先扣次数，避免用户多次点击
    incrementUsage()

    try {
      const polished = await polishText(inputText, scenario)
      if (polished) {
        const entry: PolishResult = {
          id: generateId(),
          original: inputText,
          polished,
          scenario,
          timestamp: Date.now(),
        }
        const newHistory = [entry, ...history]
        setHistory(newHistory)
        saveHistory(newHistory)
        setSelectedResult(entry)
      }
    } catch (err) {
      // Error already set by usePolish hook, just prevent crash
      console.error('handlePolish error:', err)
    }
  }

  const handleSelectHistory = (item: PolishResult) => {
    setInputText(item.original)
    setScenario(item.scenario)
    setSelectedResult(item)
    setShowHistory(false)
  }

  const handleDeleteHistory = (id: string) => {
    const newHistory = history.filter(h => h.id !== id)
    setHistory(newHistory)
    saveHistory(newHistory)
    if (selectedResult?.id === id) {
      setSelectedResult(null)
    }
  }

  const handleClearHistory = () => {
    setHistory([])
    saveHistory([])
    setSelectedResult(null)
  }

  if (currentPage === 'privacy') return <PrivacyPolicy onBack={() => setCurrentPage('main')} />
  if (currentPage === 'contact') return <Contact onBack={() => setCurrentPage('main')} />
  if (currentPage === 'faq') return <FAQ onBack={() => setCurrentPage('main')} />

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 notranslate" translate="no">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-blue-600">
              ✨ AI Text Polisher
            </h1>
            <p className="text-gray-500 text-sm">Make every word count</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="relative px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              📋 History
              {history.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {history.length}
                </span>
              )}
            </button>
            <div className="text-sm text-gray-500">
              <span className={`font-semibold ${remaining <= 1 ? 'text-red-500' : 'text-blue-600'}`}>
                {remaining}
              </span>
              <span>/{limit} free today</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* History Panel (always mounted, CSS controls visibility) */}
        <HistoryPanel
          history={history}
          visible={showHistory}
          onSelect={handleSelectHistory}
          onDelete={handleDeleteHistory}
          onClear={handleClearHistory}
          selectedId={selectedResult?.id}
        />

        {/* Main Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 space-y-5">
          {/* Scenario Selector */}
          <ScenarioSelect value={scenario} onChange={setScenario} />

          {/* Text Input */}
          <TextInput value={inputText} onChange={setInputText} />

          {/* Action Bar */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">{scenarioName}</span>
            <button
              onClick={handlePolish}
              disabled={isPolishing || !inputText.trim()}
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg
                         hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed
                         transition-colors duration-200 flex items-center gap-2"
            >
              {isPolishing ? (
                <>
                  <span className="animate-spin">⏳</span> Polishing...
                </>
              ) : (
                <>✨ Polish Text</>
              )}
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              ❌ {error}
            </div>
          )}

          {/* Result Display */}
          {selectedResult && (
            <ResultDisplay
              original={selectedResult.original}
              polished={selectedResult.polished}
            />
          )}
        </div>

        {/* Pricing Plans */}
        <div className="mt-8">
          <h2 className="text-xl font-bold text-center text-gray-800 mb-6">
            Choose Your Plan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Free Plan */}
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
              <div className="text-center mb-4">
                <span className="text-2xl">🆓</span>
                <h3 className="text-lg font-bold text-gray-800 mt-2">Free</h3>
                <div className="mt-1">
                  <span className="text-2xl font-bold text-gray-900">$0</span>
                  <span className="text-gray-500">/month</span>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> 10 polishes/day
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> 3 basic scenarios
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Copy results
                </li>
              </ul>
              <button
                disabled
                className="w-full py-2 bg-gray-200 text-gray-500 rounded-lg font-medium cursor-not-allowed"
              >
                Current Plan
              </button>
            </div>

            {/* Pro Plan */}
            <div className="bg-blue-50 rounded-xl p-5 border-2 border-blue-400 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                Popular
              </div>
              <div className="text-center mb-4">
                <span className="text-2xl">⭐</span>
                <h3 className="text-lg font-bold text-gray-800 mt-2">Pro</h3>
                <div className="mt-1">
                  <span className="text-2xl font-bold text-blue-600">$19</span>
                  <span className="text-gray-500">/month</span>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Unlimited polishes
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> All 8 scenarios
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Full history
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Export to PDF/Word
                </li>
              </ul>
              <a
                href="https://paypal.me/SHOUJIANGDAN?amount=19.00"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-md text-center"
              >
                Support via PayPal ($9/month)
              </a>
              <p className="text-xs text-gray-500 text-center mt-2">
                One-time or recurring • Unlocks Pro features
              </p>
            </div>

            {/* Business Plan */}
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
              <div className="text-center mb-4">
                <span className="text-2xl">🏢</span>
                <h3 className="text-lg font-bold text-gray-800 mt-2">Business</h3>
                <div className="mt-1">
                  <span className="text-2xl font-bold text-gray-900">$49</span>
                  <span className="text-gray-500">/month</span>
                </div>
              </div>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Everything in Pro
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Team (up to 5)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Brand customization
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> API access
                </li>
              </ul>
              <button className="w-full py-2 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-900 transition-colors">
                Contact Us
              </button>
            </div>
          </div>
          <p className="text-center text-gray-400 text-xs mt-4">
            💳 PayPal • 支持可获 Pro 功能 • 取消后降级为 Free 档
          </p>
        </div>
      </main>
      <Footer currentPage={currentPage} onNavigate={setCurrentPage} />
    </div>
  )
}

export default App
