import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import LoginDemo from './LoginDemo'

const TEST_CREDENTIALS = 'Abcd1234!efg'
const WRONG_EMAIL = 'wrong@example.com'

describe('LoginDemo', () => {
  it('renders email and password inputs', () => {
    render(<LoginDemo />)

    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
  })

  it('disables submit button when form is invalid', () => {
    render(<LoginDemo />)

    expect(screen.getByRole('button', { name: /sign in|log in|submit/i })).toBeDisabled()
  })

  it('enables submit button when form is valid', async () => {
    const user = userEvent.setup()
    render(<LoginDemo />)

    await user.type(screen.getByLabelText(/email/i), 'user@test.com')
    await user.type(screen.getByLabelText('Password'), TEST_CREDENTIALS)

    expect(screen.getByRole('button', { name: /sign in|log in|submit/i })).toBeEnabled()
  })

  it('shows success message with demo email', async () => {
    const user = userEvent.setup()
    render(<LoginDemo />)

    await user.type(screen.getByLabelText(/email/i), 'demo@example.com')
    await user.type(screen.getByLabelText('Password'), TEST_CREDENTIALS)
    await user.click(screen.getByRole('button', { name: /sign in|log in|submit/i }))

    expect(screen.getByText(/success|welcome|logged in/i)).toBeInTheDocument()
  })

  it('shows error message with invalid credentials', async () => {
    const user = userEvent.setup()
    render(<LoginDemo />)

    await user.type(screen.getByLabelText(/email/i), WRONG_EMAIL)
    await user.type(screen.getByLabelText('Password'), TEST_CREDENTIALS)
    await user.click(screen.getByRole('button', { name: /sign in|log in|submit/i }))

    expect(screen.getByText(/invalid|incorrect|failed/i)).toBeInTheDocument()
  })

  it('locks form after 3 failed attempts', async () => {
    const user = userEvent.setup()
    render(<LoginDemo />)

    const emailInput = screen.getByLabelText(/email/i)
    const passwordInput = screen.getByLabelText('Password')
    const submitButton = screen.getByRole('button', { name: /sign in|log in|submit/i })

    // Attempt 1
    await user.type(emailInput, WRONG_EMAIL)
    await user.type(passwordInput, TEST_CREDENTIALS)
    await user.click(submitButton)
    expect(screen.getByText(/2 attempt|2 intento/i)).toBeInTheDocument()

    // Clear between attempts 1→2
    await user.clear(emailInput)
    await user.clear(passwordInput)

    // Attempt 2
    await user.type(emailInput, WRONG_EMAIL)
    await user.type(passwordInput, TEST_CREDENTIALS)
    await user.click(submitButton)
    expect(screen.getByText(/1 attempt|1 intento/i)).toBeInTheDocument()

    // Clear between attempts 2→3
    await user.clear(emailInput)
    await user.clear(passwordInput)

    // Attempt 3
    await user.type(emailInput, WRONG_EMAIL)
    await user.type(passwordInput, TEST_CREDENTIALS)
    await user.click(submitButton)

    // Verify locked state
    expect(emailInput).toBeDisabled()
    expect(passwordInput).toBeDisabled()
    expect(submitButton).toBeDisabled()
    expect(screen.getByText(/locked|too many|blocked/i)).toBeInTheDocument()
  })
})
