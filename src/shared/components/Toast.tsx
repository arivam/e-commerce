import { useEffect } from 'react'

interface ToastProps {
  message: string
  variant?: 'success' | 'error' | 'info'
  onClose: () => void
}

const VARIANT_CLASSES = {
  success: 'bg-green-500',
  error: 'bg-red-500',
  info: 'bg-blue-500',
}

function Toast({ message, variant = 'info', onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={`flex items-center justify-between rounded-md px-4 py-3 text-white ${VARIANT_CLASSES[variant]}`}
    >
      <span>{message}</span>
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="ml-4 text-white hover:text-gray-200"
      >
        ✕
      </button>
    </div>
  )
}

export default Toast
