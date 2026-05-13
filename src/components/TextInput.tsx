import type { ChangeEvent } from 'react'

interface TextInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function TextInput({ value, onChange, placeholder = 'Enter your text here...' }: TextInputProps) {
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value)
  }

  return (
    <div>
      <label htmlFor="text-input" className="block text-sm font-medium text-gray-700 mb-2">
        Your Text
      </label>
      <textarea
        id="text-input"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        rows={8}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent
                   resize-none transition-all duration-200 text-gray-800 placeholder:text-gray-400"
      />
      <p className="mt-2 text-sm text-gray-500">
        {value.length} characters
      </p>
    </div>
  )
}
