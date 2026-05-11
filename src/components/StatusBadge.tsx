import React from 'react'

interface StatusBadgeProps {
  status: string
}

/**
 * Komponen StatusBadge untuk menampilkan label status dengan warna yang konsisten.
 */
export default function StatusBadge({ status }: StatusBadgeProps) {
  // Mapping status ke label dan skema warna
  const getStatusConfig = (status: string) => {
    const s = status.toLowerCase()
    
    switch (s) {
      case 'pending':
        return { label: 'Menunggu', color: 'bg-yellow-100 text-yellow-800' }
      case 'diproses':
        return { label: 'Diproses', color: 'bg-blue-100 text-blue-800' }
      case 'selesai':
        return { label: 'Selesai', color: 'bg-emerald-100 text-emerald-800' }
      case 'ditolak':
        return { label: 'Ditolak', color: 'bg-red-100 text-red-800' }
      case 'aktif':
        return { label: 'Aktif', color: 'bg-emerald-100 text-emerald-800' }
      case 'nonaktif':
        return { label: 'Nonaktif', color: 'bg-zinc-100 text-zinc-800' }
      case 'tersalurkan':
        return { label: 'Tersalurkan', color: 'bg-emerald-100 text-emerald-800' }
      case 'belum_bayar':
        return { label: 'Belum Bayar', color: 'bg-yellow-100 text-yellow-800' }
      case 'lunas':
        return { label: 'Lunas', color: 'bg-emerald-100 text-emerald-800' }
      case 'jatuh_tempo':
        return { label: 'Jatuh Tempo', color: 'bg-red-100 text-red-800' }
      default:
        return { label: status, color: 'bg-zinc-100 text-zinc-800' }
    }
  }

  const { label, color } = getStatusConfig(status)

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
      {label}
    </span>
  )
}
