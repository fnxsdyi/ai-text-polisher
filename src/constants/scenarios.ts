import type { Scenario, ScenarioType } from '../types'

export const SCENARIOS: Record<ScenarioType, Scenario> = {
  email: {
    id: 'email',
    name: 'Business Email',
    description: 'Professional and clear',
    icon: '📧',
    prompt: `You are a professional writing assistant. Polish the following email to make it more professional, clear, and effective. Keep the original meaning and tone appropriate for business communication. Fix any grammar or spelling errors.`,
    placeholder: 'Paste your email here...'
  },
  resume: {
    id: 'resume',
    name: 'Resume/CV',
    description: 'Impactful and concise',
    icon: '📄',
    prompt: `You are a professional resume writer. Improve the following resume section to be more impactful and result-oriented. Use action verbs, quantify achievements where possible, and make it concise. Maintain professional tone.`,
    placeholder: 'Paste your resume section...'
  },
  social: {
    id: 'social',
    name: 'Social Media',
    description: 'Engaging and shareable',
    icon: '📱',
    prompt: `You are a social media expert. Rewrite the following post to be more engaging, shareable, and appropriate for social media platforms. Add relevant hashtags if suitable. Keep it concise and impactful.`,
    placeholder: 'Write your social media post...'
  },
  academic: {
    id: 'academic',
    name: 'Academic Paper',
    description: 'Scholarly and precise',
    icon: '🎓',
    prompt: `You are an academic writing assistant. Improve the following text to meet academic writing standards. Enhance clarity, coherence, and scholarly tone. Fix grammar and ensure appropriate vocabulary for academic context.`,
    placeholder: 'Paste your academic paragraph...'
  },
  business: {
    id: 'business',
    name: 'Business Report',
    description: 'Clear and professional',
    icon: '📊',
    prompt: `You are a business communication expert. Polish the following business text to be clear, professional, and effective. Improve structure and flow while maintaining business-appropriate language.`,
    placeholder: 'Paste your business text...'
  },
  chat: {
    id: 'chat',
    name: 'Chat Message',
    description: 'Natural and friendly',
    icon: '💬',
    prompt: `You are a messaging assistant. Polish the following chat message (for WhatsApp, iMessage, etc.) to make it sound more natural, friendly, and appropriate. Keep the casual tone but fix grammar and improve clarity. Do not make it too formal. Keep it short like a real chat message.`,
    placeholder: 'Type your chat message...'
  },
  dating: {
    id: 'dating',
    name: 'Dating App',
    description: 'Charming and confident',
    icon: '❤️',
    prompt: `You are a dating conversation coach. Polish the following dating app message (for Tinder, Bumble, Hinge, etc.) to make it more charming, confident, and engaging. Keep it conversational, not too long, and show personality. Avoid being generic or boring. Make it feel authentic.`,
    placeholder: 'Type your dating app message...'
  },
  'customer-support': {
    id: 'customer-support',
    name: 'Customer Support',
    description: 'Polite and helpful',
    icon: '🎧',
    prompt: `You are a customer support communication expert. Polish the following customer support message to be polite, empathetic, clear, and solution-oriented. Maintain a professional yet warm tone. Show understanding of the customer's issue and provide helpful guidance.`,
    placeholder: 'Type your support reply...'
  }
}

export const SCENARIO_LIST = Object.values(SCENARIOS)

export const FREE_LIMIT = 10 // Daily free usage limit

// Generate a unique ID using crypto API
export function generateId(): string {
  // Use crypto.randomUUID() for guaranteed uniqueness, fallback to timestamp+random
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  // Fallback for older browsers
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 10)
  const random2 = Math.random().toString(36).substring(2, 6)
  return `${timestamp}-${random}-${random2}`
}
