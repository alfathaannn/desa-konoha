'use client'

import React, { useEffect, useRef } from 'react'
import { TriangleAlert, Loader2 } from 'lucide-react'

interface ConfirmModalProps {
  isOpen: boolean
  title: string
  message: string
  confirmLabel?: string
  confirmVariant?: 'danger' | 'warning' | 'primary'
  isLoading?: boolean
  onConfirm: () => void
  onCancel: () => void
}

/**
 * Komponen Modal Konfirmasi reusable.
 * Mendukung berbagai varian warna (danger, warning, primary) dan state loading.
 */
export default function ConfirmModal({
  isOpen,
  title,
  message,
  confirmLabel = 'Hapus',
  confirmVariant = 'danger',
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)

  // Menangani tombol Escape untuk menutup modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onCancel()
      }
    }

    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleEscape)
    }

    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onCancel])

  // Sederhana Focus Trap: Fokus ke tombol utama saat terbuka
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        const confirmBtn = modalRef.current?.querySelector('button[data-confirm="true"]') as HTMLButtonElement
        confirmBtn?.focus()
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  if (!isOpen) return null

  // Warna berdasarkan varian
  const variantStyles = {
    danger: {
      icon: 'text-red-600 bg-red-50',
      button: 'bg-red-600 hover:bg-red-700 text-white shadow-red-200',
    },
    warning: {
      icon: 'text-amber-500 bg-amber-50',
      button: 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-200',
    },
    primary: {
      icon: 'text-blue-600 bg-blue-50',
      button: 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200',
    },
  }

  const currentVariant = variantStyles[confirmVariant]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay Gelap */}
      <div 
        className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" 
        onClick={onCancel}
      />

      {/* Kartu Modal */}
      <div
        ref={modalRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-message"
        className="relative bg-white w-full max-w-[400px] rounded-2xl shadow-2xl p-6 transition-all animate-in zoom-in-95 fade-in duration-200"
      >
        <div className="flex flex-col items-center text-center">
          {/* Ikon Varian */}
          <div className={`p-4 rounded-full mb-4 ${currentVariant.icon}`}>
            <TriangleAlert size={32} />
          </div>

          {/* Judul & Pesan */}
          <h2 id="modal-title" className="text-xl font-bold text-zinc-900 mb-2">
            {title}
          </h2>
          <p id="modal-message" className="text-zinc-500 leading-relaxed">
            {message}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-8">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="px-4 py-2.5 text-sm font-semibold text-zinc-600 bg-white border border-zinc-200 rounded-xl hover:bg-zinc-50 transition-colors disabled:opacity-50"
          >
            Batal
          </button>
          <button
            type="button"
            data-confirm="true"
            onClick={onConfirm}
            disabled={isLoading}
            className={`
              relative flex items-center justify-center px-4 py-2.5 text-sm font-semibold rounded-xl transition-all shadow-lg
              ${currentVariant.button}
              disabled:opacity-70 disabled:cursor-not-allowed
            `}
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin mr-2" />
                Memproses...
              </>
            ) : (
              confirmLabel
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
