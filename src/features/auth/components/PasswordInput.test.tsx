import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import PasswordInput from './PasswordInput'

describe('PasswordInput', () => {
  it('renders a password input', () => {
    render(<PasswordInput value="" onChange={vi.fn()} />)

    const input = screen.getByLabelText('Password')
    expect(input).toBeInTheDocument()
    expect(input).toHaveAttribute('type', 'password')
  })

  it('calls onChange when the user types', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<PasswordInput value="" onChange={onChange} />)
    await user.type(screen.getByLabelText('Password'), 'abc')

    expect(onChange).toHaveBeenCalledTimes(3)
  })

  it('shows requirements list when showRequirements is true', () => {
    render(<PasswordInput value="" onChange={vi.fn()} showRequirements />)

    expect(screen.getByText(/12 characters/)).toBeInTheDocument()
    expect(screen.getByText(/uppercase/)).toBeInTheDocument()
    expect(screen.getByText(/lowercase/)).toBeInTheDocument()
    expect(screen.getByText(/number/)).toBeInTheDocument()
    expect(screen.getByText(/special character/)).toBeInTheDocument()
  })

  it('hides requirements when showRequirements is false', () => {
    render(<PasswordInput value="" onChange={vi.fn()} />)

    expect(screen.queryByText(/12 characters/)).not.toBeInTheDocument()
  })

  it('shows the strength indicator', () => {
    render(<PasswordInput value="abc" onChange={vi.fn()} />)

    expect(screen.getByText(/weak|medium|strong/i)).toBeInTheDocument()
  })
})
