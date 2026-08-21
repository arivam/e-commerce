import { describe, expect, it } from 'vitest'
import { validatePassword } from './validatePassword'

const MISSING_LENGTH = 'Ab1!bcd'
const MISSING_UPPERCASE = 'alllowercase1!'
const MISSING_LOWERCASE = 'ALLUPPERCASE1!'
const MISSING_NUMBER = 'NoNumbersHere!'
const MISSING_SPECIAL = 'NoSpecialChars1a'
const VALID_MEDIUM = 'Abcd1234!efg'
const VALID_STRONG = 'Abcd1234!efghijk'
const VALID_PASS = 'S3cure!Passw0rd'

describe('validatePassword', () => {
  describe('validation rules', () => {
    it.each([
      { password: MISSING_LENGTH, expected: 'Password must be at least 12 characters long' },
      { password: MISSING_UPPERCASE, expected: 'Password must contain at least one uppercase letter' },
      { password: MISSING_LOWERCASE, expected: 'Password must contain at least one lowercase letter' },
      { password: MISSING_NUMBER, expected: 'Password must contain at least one number' },
      { password: MISSING_SPECIAL, expected: 'Password must contain at least one special character' },
    ])('fails for "$password"', ({ password, expected }) => {
      const result = validatePassword(password)

      expect(result.isValid).toBe(false)
      expect(result.errors).toContain(expected)
    })
  })

  describe('strength', () => {
    it('returns weak for invalid passwords', () => {
      const result = validatePassword('short')

      expect(result.strength).toBe('weak')
    })

    it('returns medium for valid passwords with 12-15 characters', () => {
      const result = validatePassword(VALID_MEDIUM)

      expect(result.strength).toBe('medium')
      expect(result.isValid).toBe(true)
    })

    it('returns strong for valid passwords with 16+ characters', () => {
      const result = validatePassword(VALID_STRONG)

      expect(result.strength).toBe('strong')
      expect(result.isValid).toBe(true)
    })
  })

  describe('valid password', () => {
    it('returns isValid true and empty errors', () => {
      const result = validatePassword(VALID_PASS)

      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })
  })
})
