import { SCENARIO_LIST } from '../constants/scenarios'
import type { ScenarioType } from '../types'

interface ScenarioSelectProps {
  value: ScenarioType
  onChange: (value: ScenarioType) => void
}

export default function ScenarioSelect({ value, onChange }: ScenarioSelectProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Choose your scenario
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {SCENARIO_LIST.map((scenario) => (
          <button
            key={scenario.id}
            onClick={() => onChange(scenario.id)}
            className={`p-3 rounded-lg border-2 text-center
                       ${value === scenario.id
                         ? 'border-blue-500 bg-blue-50 shadow-sm'
                         : 'border-gray-200 bg-white'
                       }`}
          >
            <div className="text-xl mb-1">{scenario.icon}</div>
            <div className="text-xs font-semibold text-gray-700">{scenario.name}</div>
            <div className="text-[10px] text-gray-400 mt-0.5 leading-tight">{scenario.description}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
