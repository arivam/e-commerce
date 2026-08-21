import { useState } from 'react'
import { validatePassword } from '../../../shared/utils/validatePassword'

interface PasswordInputProps {
  value: string
  onChange: (value: string) => void
  showRequirements?: boolean
  disabled?: boolean
}

const RULE_LABELS: Record<string, string> = {
  'Password must be at least 12 characters long': 'At least 12 characters',
  'Password must contain at least one uppercase letter': 'One uppercase letter',
  'Password must contain at least one lowercase letter': 'One lowercase letter',
  'Password must contain at least one number': 'One number',
  'Password must contain at least one special character': 'One special character',
}

const STRENGTH_COLORS = {
  weak: 'bg-red-500',
  medium: 'bg-yellow-500',
  strong: 'bg-green-500',
}

const STRENGTH_WIDTH = {
  weak: '33%',
  medium: '66%',
  strong: '100%',
}

function PasswordInput({ value, onChange, showRequirements = false, disabled = false }: PasswordInputProps) {
  const [visible, setVisible] = useState(false)
  const result = validatePassword(value)

  return (
    <div>
      <div className="relative">
        <input
          id="password-input"
          type={visible ? 'text' : 'password'}
          aria-label="Password"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10 disabled:opacity-50"
        />
        <button
          type="button"
          aria-label={visible ? 'Hide password' : 'Show password'}
          onClick={() => setVisible(!visible)}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
        >
          {visible ? '🙈' : '👁️'}
        </button>
      </div>

      <div aria-hidden="true" className="mt-2 h-2 w-full rounded-full bg-gray-200">
        <div
          className={`h-2 rounded-full transition-all ${STRENGTH_COLORS[result.strength]}`}
          style={{ width: STRENGTH_WIDTH[result.strength] }}
        />
      </div>
      <span className="text-sm capitalize">{result.strength}</span>

      {showRequirements && (
        <ul className="mt-2 space-y-1 text-sm">
          {Object.entries(RULE_LABELS).map(([rule, label]) => {
            const passed = !result.errors.includes(rule)
            return (
              <li key={rule} className={passed ? 'text-green-600' : 'text-red-500'}>
                {passed ? '✓' : '✗'} {label}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default PasswordInput
