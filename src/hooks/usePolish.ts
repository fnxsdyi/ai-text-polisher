import { useState } from 'react'
import { polishText } from '../api/polish'
import { SCENARIOS } from '../constants/scenarios'
import type { ScenarioType } from '../types'

export function usePolish() {
  const [isPolishing, setIsPolishing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const polishTextAsync = async (text: string, scenario: ScenarioType): Promise<string> => {
    setIsPolishing(true)
    setError(null)
    
    try {
      const prompt = SCENARIOS[scenario].prompt
      const polished = await polishText(text, prompt)
      return polished
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'An error occurred'
      setError(msg)
      return ''
    } finally {
      setIsPolishing(false)
    }
  }

  return {
    isPolishing,
    error,
    polishText: polishTextAsync
  }
}
