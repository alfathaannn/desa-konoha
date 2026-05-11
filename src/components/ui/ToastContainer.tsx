'use client'

import React from 'react'
import { useToast, Toast, removeToast } from '@/hooks/useToast'
import { CheckCircle2, AlertCircle, AlertTriangle, X } from 'lucide-react'

/**
 * Kontainer untuk merender tumpukan (stack) toast di pojok layar.
 */
export default function ToastContainer() {
  const { toasts } = useToast()

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 w-full max-w-sm pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  )
}

function ToastItem({ toast }: { toast: Toast }) {
  const variantStyles = {
    success: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      text: 'text-emerald-800',
      icon: <CheckCircle2 className="text-emerald-500" size={20} />,
    },
    error: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      text: 'text-red-800',
      icon: <AlertCircle className="text-red-500" size={20} />,
    },
    warning: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      text: 'text-amber-800',
      icon: <AlertTriangle className="text-amber-500" size={20} />,
    },
  }

  const style = variantStyles[toast.variant]

  return (
    <div
      className={`
        pointer-events-auto flex items-start gap-3 p-4 rounded-2xl border shadow-lg 
        transition-all duration-300 transform animate-in slide-in-from-right-full 
        ${style.bg} ${style.border} ${style.text}
      `}
      role="alert"
    >
      <div className="shrink-0 mt-0.5">{style.icon}</div>
      
      <div className="flex-1 min-w-0">
        <h4 className="font-bold text-sm leading-tight">{toast.title}</h4>
        <p className="text-xs mt-1 opacity-90 leading-relaxed">{toast.message}</p>
      </div>

      <button
        onClick={() => removeToast(toast.id)}
        className="shrink-0 p-1 hover:bg-black/5 rounded-lg transition-colors"
        aria-label="Dismiss"
      >
        <X size={16} />
      </button>
    </div>
  )
}
