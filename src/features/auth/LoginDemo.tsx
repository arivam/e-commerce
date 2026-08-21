import { useState } from 'react'
import { validatePassword } from '../../shared/utils/validatePassword'
import PasswordInput from './components/PasswordInput'

const MAX_ATTEMPTS = 3
const DEMO_EMAIL = 'demo@example.com'

type FormStatus = 'idle' | 'success' | 'error' | 'locked'

function isValidEmail(email: string): boolean {
  const [local, domain] = email.split('@')
  return Boolean(local) && Boolean(domain) && domain.includes('.')
}

function LoginDemo() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState<FormStatus>('idle')
  const [attempts, setAttempts] = useState(0)

  const isFormValid = isValidEmail(email) && validatePassword(password).isValid
  const isEmailInvalid = email.length > 0 && !isValidEmail(email)
  const isLocked = status === 'locked'
  const isDisabled = isLocked || status === 'success'
  const remainingAttempts = MAX_ATTEMPTS - attempts

  const handleSubmit = () => {
    if (email === DEMO_EMAIL) {
      setStatus('success')
      return
    }

    const nextAttempts = attempts + 1
    setAttempts(nextAttempts)

    if (nextAttempts >= MAX_ATTEMPTS) {
      setStatus('locked')
    } else {
      setStatus('error')
    }
  }

  return (
    <div className="mx-auto max-w-sm space-y-4 p-6">
      <h2 className="text-center text-xl font-bold">Sign In</h2>

      <div>
        <label htmlFor="email-input" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="email-input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isDisabled}
          className={`mt-1 w-full rounded-md border px-3 py-2 disabled:opacity-50 ${isEmailInvalid ? 'border-red-500' : 'border-gray-300'}`}
        />
      </div>

        <div>
        <span className="block text-sm font-medium">Password</span>
        <PasswordInput
          value={password}
          onChange={setPassword}
          disabled={isDisabled}
        />
      </div>

      {status === 'error' && (
        <p className="text-sm text-red-500">
          Invalid credentials. {remainingAttempts} attempt{remainingAttempts !== 1 ? 's' : ''} remaining.
        </p>
      )}

      {status === 'locked' && (
        <p className="text-sm text-red-500">
          Too many failed attempts. Account locked.
        </p>
      )}

      {status === 'success' && (
        <p className="text-sm text-green-600">
          Welcome! You are logged in.
        </p>
      )}

      <button
        type="button"
        onClick={handleSubmit}
        disabled={!isFormValid || isDisabled}
        className="w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        Sign In
      </button>
    </div>
  )
}

export default LoginDemo
