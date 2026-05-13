import { SCENARIOS } from '../constants/scenarios'
import type { PolishResult } from '../types'

interface HistoryPanelProps {
  history: PolishResult[]
  visible: boolean
  onSelect: (item: PolishResult) => void
  onDelete: (id: string) => void
  onClear: () => void
  selectedId?: string
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts
  const minutes = Math.floor(diff / 60000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

export default function HistoryPanel({
  history,
  visible,
  onSelect,
  onDelete,
  onClear,
  selectedId,
}: HistoryPanelProps) {
  return (
    <div
      className={`bg-white rounded-xl shadow-lg p-4 mb-6 overflow-hidden transition-all duration-200 ${
        visible ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0 p-0 mb-0'
      }`}
    >
      <div className="overflow-y-auto max-h-80">
        {history.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">📭</div>
            <p className="text-gray-400">No polish history yet. Try polishing some text!</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-700">📋 History ({history.length})</h3>
              <button
                onClick={onClear}
                className="text-xs text-red-400 hover:text-red-600 transition-colors"
              >
                Clear all
              </button>
            </div>
            <div className="space-y-2">
              {history.map((item) => {
                const scenario = SCENARIOS[item.scenario]
                const isSelected = item.id === selectedId
                return (
                  <div
                    key={item.id}
                    onClick={() => onSelect(item)}
                    className={`p-3 rounded-lg border-2 cursor-pointer select-none
                      ${isSelected
                        ? 'border-blue-400 bg-blue-50'
                        : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                      }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span>{scenario?.icon}</span>
                          <span className="text-xs font-medium text-gray-500">{scenario?.name}</span>
                          <span className="text-xs text-gray-300">{timeAgo(item.timestamp)}</span>
                        </div>
                        <p className="text-sm text-gray-700 truncate">
                          {item.original}
                        </p>
                        <p className="text-sm text-blue-600 truncate mt-0.5">
                          → {item.polished}
                        </p>
                      </div>
                      <button
                        onMouseDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation()
                          onDelete(item.id)
                        }}
                        className="text-gray-300 hover:text-red-400 text-xs flex-shrink-0 p-1"
                        title="Delete"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
