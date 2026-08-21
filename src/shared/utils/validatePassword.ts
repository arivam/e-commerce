export interface PasswordResult {
  isValid: boolean
  errors: string[]
  strength: 'weak' | 'medium' | 'strong'
}

const RULES = [
  { test: (p: string) => p.length >= 12, error: 'Password must be at least 12 characters long' },
  { test: (p: string) => /[A-Z]/.test(p), error: 'Password must contain at least one uppercase letter' },
  { test: (p: string) => /[a-z]/.test(p), error: 'Password must contain at least one lowercase letter' },
  { test: (p: string) => /\d/.test(p), error: 'Password must contain at least one number' },
  { test: (p: string) => /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(p), error: 'Password must contain at least one special character' },
]

export function validatePassword(password: string): PasswordResult {
  const errors = RULES.filter((rule) => !rule.test(password)).map((rule) => rule.error)

  if (errors.length > 0) {
    return { isValid: false, errors, strength: 'weak' }
  }

  const strength = password.length >= 16 ? 'strong' : 'medium'
  return { isValid: true, errors: [], strength }
}
