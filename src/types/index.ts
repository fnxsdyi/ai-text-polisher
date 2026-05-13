export type ScenarioType = 'email' | 'resume' | 'social' | 'academic' | 'business' | 'chat' | 'dating' | 'customer-support'

export interface Scenario {
  id: ScenarioType
  name: string
  description: string
  icon: string
  prompt: string
  placeholder: string
}

export interface PolishResult {
  id: string
  original: string
  polished: string
  scenario: ScenarioType
  timestamp: number
}

export interface UsageData {
  date: string
  count: number
}
