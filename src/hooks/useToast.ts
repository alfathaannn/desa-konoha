'use client'

import { useState, useCallback, useEffect } from 'react'

export type ToastVariant = 'success' | 'error' | 'warning'

export interface Toast {
  id: string
  variant: ToastVariant
  title: string
  message: string
}

// Global state for toasts (simple observer pattern)
let subscribers: ((toasts: Toast[]) => void)[] = []
let toasts: Toast[] = []

const notify = () => {
  subscribers.forEach((callback) => callback([...toasts]))
}

export const showToast = (variant: ToastVariant, title: string, message: string) => {
  const id = Math.random().toString(36).substring(2, 9)
  const newToast: Toast = { id, variant, title, message }
  
  toasts = [...toasts, newToast]
  notify()

  // Auto-remove after 4 seconds
  setTimeout(() => {
    removeToast(id)
  }, 4000)
}

export const removeToast = (id: string) => {
  toasts = toasts.filter((t) => t.id !== id)
  notify()
}

/**
 * Hook custom untuk mengelola toast notifications.
 * Mengembalikan fungsi showToast dan array toasts aktif.
 */
export function useToast() {
  const [activeToasts, setActiveToasts] = useState<Toast[]>(toasts)

  useEffect(() => {
    const callback = (newToasts: Toast[]) => {
      setActiveToasts(newToasts)
    }
    
    subscribers.push(callback)
    return () => {
      subscribers = subscribers.filter((cb) => cb !== callback)
    }
  }, [])

  return {
    showToast,
    removeToast,
    toasts: activeToasts,
  }
}
