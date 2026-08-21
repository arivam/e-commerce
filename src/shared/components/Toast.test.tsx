import { render, screen, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Toast from './Toast'

describe('Toast', () => {
  it('renders the message with role="alert"', () => {
    render(<Toast message="Item added" onClose={vi.fn()} />)

    expect(screen.getByRole('alert')).toHaveTextContent('Item added')
  })

  it('applies success color', () => {
    render(<Toast message="OK" variant="success" onClose={vi.fn()} />)

    expect(screen.getByRole('alert')).toHaveClass('bg-green-500')
  })

  it('applies error color', () => {
    render(<Toast message="Fail" variant="error" onClose={vi.fn()} />)

    expect(screen.getByRole('alert')).toHaveClass('bg-red-500')
  })

  it('applies info color', () => {
    render(<Toast message="Heads up" variant="info" onClose={vi.fn()} />)

    expect(screen.getByRole('alert')).toHaveClass('bg-blue-500')
  })

  it('calls onClose when close button is clicked', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()

    render(<Toast message="Done" onClose={onClose} />)
    await user.click(screen.getByRole('button', { name: /close/i }))

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('auto-closes after 3 seconds', () => {
    vi.useFakeTimers()
    const onClose = vi.fn()

    render(<Toast message="Auto" onClose={onClose} />)

    act(() => vi.advanceTimersByTime(3000))

    expect(onClose).toHaveBeenCalledTimes(1)

    vi.useRealTimers()
  })
})
