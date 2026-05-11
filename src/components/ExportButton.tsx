'use client'

import React, { useState } from 'react'
import { Download, Loader2 } from 'lucide-react'

interface ExportButtonProps<T> {
  data: T[]
  filename: string
  headers: string[]
  mapping: (item: T) => (string | number | undefined | null)[]
  className?: string
}

/**
 * Komponen reusable untuk mengeksport data ke format CSV.
 */
export default function ExportButton<T>({
  data,
  filename,
  headers,
  mapping,
  className = '',
}: ExportButtonProps<T>) {
  const [isExporting, setIsExporting] = useState(false)

  const handleExport = () => {
    setIsExporting(true)

    try {
      // 1. Buat Header CSV
      const csvRows = [headers.join(',')]

      // 2. Map Data ke Baris CSV
      data.forEach((item) => {
        const values = mapping(item).map((val) => {
          // Escape double quotes and wrap in quotes if contains comma
          const escaped = String(val ?? '').replace(/"/g, '""')
          return `"${escaped}"`
        })
        csvRows.push(values.join(','))
      })

      // 3. Gabungkan menjadi satu string
      const csvString = csvRows.join('\n')

      // 4. Buat Blob dan Download
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      
      const date = new Date().toISOString().split('T')[0]
      const finalFilename = filename.includes('[tanggal]') 
        ? filename.replace('[tanggal]', date) 
        : `${filename}-${date}.csv`

      link.setAttribute('href', url)
      link.setAttribute('download', finalFilename)
      link.style.visibility = 'hidden'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error('Gagal mengekspor CSV:', error)
      alert('Gagal mengekspor data ke CSV.')
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <button
      onClick={handleExport}
      disabled={isExporting || data.length === 0}
      className={`
        inline-flex items-center justify-center gap-2 px-4 py-2.5 
        bg-white border border-zinc-200 text-zinc-700 font-semibold rounded-xl 
        hover:bg-zinc-50 transition-all shadow-sm active:scale-95
        disabled:opacity-50 disabled:pointer-events-none
        ${className}
      `}
    >
      {isExporting ? (
        <Loader2 size={18} className="animate-spin text-emerald-500" />
      ) : (
        <Download size={18} className="text-emerald-500" />
      )}
      <span>Export CSV</span>
    </button>
  )
}
