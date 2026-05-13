import { useState, useRef, useEffect } from 'react'

interface ResultDisplayProps {
  original: string
  polished: string
}

export default function ResultDisplay({ original, polished }: ResultDisplayProps) {
  const [showOriginal, setShowOriginal] = useState(false)
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<number | null>(null)

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      // Clear any existing timer
      if (timerRef.current) clearTimeout(timerRef.current)
      // Reset after 2 seconds
      timerRef.current = window.setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="mt-6 space-y-4">
      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-700">Polished Result</h3>
          <button
            onClick={() => copyToClipboard(polished)}
            className={`text-sm font-medium transition-all duration-200 ${copied ? 'text-green-600' : 'text-primary-600 hover:text-primary-700'}`}
          >
            {copied ? '✓ 已复制!' : '📋 Copy'}
          </button>
        </div>
        <p className="text-gray-800 whitespace-pre-wrap" translate="no">{polished}</p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <button
          onClick={() => setShowOriginal(!showOriginal)}
          className="text-sm font-medium text-gray-700 cursor-pointer w-full text-left"
        >
          {showOriginal ? '▼' : '▶'} View Original
        </button>
        {showOriginal && (
          <p className="mt-3 text-gray-600 whitespace-pre-wrap text-sm" translate="no">{original}</p>
        )}
      </div>
    </div>
  )
}
