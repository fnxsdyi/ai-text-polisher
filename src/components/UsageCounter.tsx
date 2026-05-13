import { useState, useEffect } from 'react'
import { FREE_LIMIT } from '../constants/scenarios'
import type { UsageData } from '../types'

export function useUsageCounter() {
  const [usage, setUsage] = useState<UsageData>({ date: '', count: 0 })

  useEffect(() => {
    const stored = localStorage.getItem('usage')
    if (stored) {
      const parsed = JSON.parse(stored) as UsageData
      const today = new Date().toDateString()
      if (parsed.date === today) {
        setUsage(parsed)
      } else {
        // Reset for new day
        const newUsage: UsageData = { date: today, count: 0 }
        localStorage.setItem('usage', JSON.stringify(newUsage))
        setUsage(newUsage)
      }
    } else {
      const today = new Date().toDateString()
      const newUsage: UsageData = { date: today, count: 0 }
      localStorage.setItem('usage', JSON.stringify(newUsage))
      setUsage(newUsage)
    }
  }, [])

  const incrementUsage = () => {
    const today = new Date().toDateString()
    setUsage(prev => {
      const newUsage: UsageData = {
        date: today,
        count: prev.count + 1
      }
      localStorage.setItem('usage', JSON.stringify(newUsage))
      return newUsage
    })
  }

  const canUse = usage.count < FREE_LIMIT

  return { count: usage.count, limit: FREE_LIMIT, incrementUsage, canUse }
}
