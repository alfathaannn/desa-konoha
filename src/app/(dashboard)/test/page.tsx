'use client'

import React, { useState } from 'react'
import DataTable, { Column } from '@/components/ui/DataTable'
import ConfirmModal from '@/components/ui/ConfirmModal'
import StatusBadge from '@/components/StatusBadge'

interface DummyData {
  id: string
  nama: string
  status: string
  tanggal: string
}

export default function TestPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isModalLoading, setIsModalLoading] = useState(false)

  // 1. Data Dummy untuk DataTable
  const dummyData: DummyData[] = [
    { id: '1', nama: 'Uzumaki Naruto', status: 'aktif', tanggal: '2026-05-10' },
    { id: '2', nama: 'Uchiha Sasuke', status: 'pending', tanggal: '2026-05-11' },
    { id: '3', nama: 'Haruno Sakura', status: 'selesai', tanggal: '2026-05-12' },
  ]

  const columns: Column<DummyData>[] = [
    { key: 'nama', label: 'Nama Lengkap' },
    { 
      key: 'status', 
      label: 'Status', 
      render: (val) => <StatusBadge status={String(val)} /> 
    },
    { key: 'tanggal', label: 'Tanggal' },
  ]

  // 2. Daftar semua status untuk testing StatusBadge
  const allStatuses = [
    'pending', 'diproses', 'selesai', 'ditolak', 
    'aktif', 'nonaktif', 'tersalurkan', 
    'belum_bayar', 'lunas', 'jatuh_tempo', 'unknown'
  ]

  const handleConfirm = () => {
    setIsModalLoading(true)
    setTimeout(() => {
      setIsModalLoading(false)
      setIsModalOpen(false)
      alert('Data berhasil dihapus!')
    }, 2000)
  }

  return (
    <div className="p-8 space-y-12 pb-20">
      <section className="space-y-4">
        <h1 className="text-3xl font-bold text-zinc-900 underline decoration-emerald-500 underline-offset-8">
          Component Testing Lab
        </h1>
        <p className="text-zinc-500 italic">Halaman sementara untuk memvalidasi komponen UI yang baru dibuat.</p>
      </section>

      {/* Section 1: DataTable Variants */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-zinc-800 border-l-4 border-emerald-500 pl-3">1. DataTable Variants</h2>
        
        <div className="space-y-8">
          {/* Normal State */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-zinc-500 uppercase">Normal State (with Actions)</h3>
            <DataTable 
              columns={columns} 
              data={dummyData} 
              onEdit={(row) => console.log('Edit', row)}
              onDelete={(row) => setIsModalOpen(true)}
              onView={(row) => console.log('View', row)}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Loading State */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-zinc-500 uppercase">Loading State</h3>
              <DataTable columns={columns} data={[]} isLoading={true} />
            </div>

            {/* Empty State */}
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-zinc-500 uppercase">Empty State</h3>
              <DataTable columns={columns} data={[]} />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: ConfirmModal */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-zinc-800 border-l-4 border-emerald-500 pl-3">2. ConfirmModal Interaction</h2>
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-zinc-100 flex items-center gap-4">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-red-100 active:scale-95"
          >
            Trigger Delete Action
          </button>
          <p className="text-zinc-500 text-sm">Klik tombol di samping untuk menguji modal konfirmasi bahaya.</p>
        </div>

        <ConfirmModal 
          isOpen={isModalOpen}
          title="Hapus Data Warga?"
          message="Tindakan ini tidak dapat dibatalkan. Seluruh data terkait warga ini akan dihapus permanen dari database."
          confirmLabel="Ya, Hapus"
          confirmVariant="danger"
          isLoading={isModalLoading}
          onConfirm={handleConfirm}
          onCancel={() => setIsModalOpen(false)}
        />
      </section>

      {/* Section 3: StatusBadge Showcase */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-zinc-800 border-l-4 border-emerald-500 pl-3">3. StatusBadge Showcase</h2>
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-zinc-100">
          <div className="flex flex-wrap gap-3">
            {allStatuses.map((status) => (
              <div key={status} className="flex flex-col items-center gap-2 border border-zinc-50 p-4 rounded-xl min-w-[120px]">
                <code className="text-[10px] text-zinc-400">{status}</code>
                <StatusBadge status={status} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cleanup Reminder */}
      <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl text-amber-800 text-sm flex items-center gap-3">
        <span className="text-xl">⚠️</span>
        <p><strong>Reminder:</strong> Halaman ini hanya untuk testing. Harap hapus folder <code>app/(dashboard)/test</code> sebelum deploy ke produksi.</p>
      </div>
    </div>
  )
}
