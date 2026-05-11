'use client'

import React, { useState, useMemo } from 'react'
import { Search, Plus, Users, Trash2, Pencil, Eye } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import DataTable, { Column } from '@/components/ui/DataTable'
import ConfirmModal from '@/components/ui/ConfirmModal'
import { createClient } from '@/lib/supabase/client'
import ExportButton from '@/components/ExportButton'

interface KeluargaWithCount {
  id: string
  nomor_kk: string
  nama_kepala: string
  rt: string
  rw: string
  alamat?: string
  created_at?: string
  anggota: { count: number }[] | { count: number } | null
}

interface KeluargaListProps {
  initialData: KeluargaWithCount[]
  totalCount: number
}

export default function KeluargaList({ initialData, totalCount }: KeluargaListProps) {
  const router = useRouter()
  const supabase = createClient()
  
  const [data, setData] = useState<KeluargaWithCount[]>(initialData)
  const [search, setSearch] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [selectedKeluarga, setSelectedKeluarga] = useState<KeluargaWithCount | null>(null)

  // Filter data berdasarkan search
  const filteredData = useMemo(() => {
    if (!search) return data
    const s = search.toLowerCase()
    return data.filter(item => 
      item.nama_kepala?.toLowerCase().includes(s) || 
      item.nomor_kk?.toLowerCase().includes(s)
    )
  }, [search, data])

  // Definisi kolom tabel
  const columns: Column<KeluargaWithCount>[] = [
    { 
      key: 'no', 
      label: 'No', 
      render: (_, __, index?: number) => (index !== undefined ? index + 1 : '-') 
    },
    { key: 'nomor_kk', label: 'Nomor KK' },
    { key: 'nama_kepala', label: 'Nama Kepala KK' },
    { 
      key: 'rtrw', 
      label: 'RT/RW', 
      render: (_, row) => `RT ${row.rt} / RW ${row.rw}` 
    },
    { 
      key: 'anggota', 
      label: 'Anggota', 
      render: (val) => {
        const count = Array.isArray(val) ? val[0]?.count : (val as { count: number })?.count
        return (
          <div className="flex items-center gap-1.5">
            <Users size={14} className="text-zinc-400" />
            <span>{count || 0} orang</span>
          </div>
        )
      }
    },
  ]

  const handleDeleteClick = (row: KeluargaWithCount) => {
    setSelectedKeluarga(row)
    setIsDeleting(true)
  }

  const handleConfirmDelete = async () => {
    if (!selectedKeluarga) return
    
    setIsDeleting(true)
    const { error } = await supabase
      .from('keluarga')
      .delete()
      .eq('id', selectedKeluarga.id)

    if (error) {
      alert('Gagal menghapus data: ' + error.message)
      setIsDeleting(false)
    } else {
      setData(prev => prev.filter(item => item.id !== selectedKeluarga.id))
      setIsDeleting(false)
      setSelectedKeluarga(null)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Halaman */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Data Keluarga</h1>
          <p className="text-zinc-500">{totalCount} KK terdaftar di sistem.</p>
        </div>
        <div className="flex items-center gap-3">
          <ExportButton
            data={data}
            filename="data-keluarga-[tanggal]"
            headers={['No KK', 'Nama Kepala KK', 'RT', 'RW', 'Alamat', 'Jumlah Anggota', 'Tanggal Daftar']}
            mapping={(item) => [
              item.nomor_kk,
              item.nama_kepala,
              item.rt,
              item.rw,
              item.alamat,
              Array.isArray(item.anggota) ? item.anggota[0]?.count : (item.anggota as { count: number })?.count || 0,
              item.created_at ? new Date(item.created_at).toLocaleDateString('id-ID') : '-',
            ]}
          />
          <Link 
            href="/keluarga/tambah"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-emerald-100"
          >
            <Plus size={18} />
            Tambah KK
          </Link>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-emerald-500 transition-colors">
          <Search size={18} />
        </div>
        <input
          type="text"
          placeholder="Cari nama kepala keluarga atau nomor KK..."
          className="w-full pl-11 pr-4 py-3 text-gray-600 bg-white border border-zinc-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Tabel Data */}
      <DataTable
        columns={columns}
        data={filteredData}
        onView={(row) => router.push(`/keluarga/${row.id}`)}
        onEdit={(row) => router.push(`/keluarga/${row.id}/edit`)}
        onDelete={handleDeleteClick}
      />

      {/* Modal Konfirmasi Hapus */}
      <ConfirmModal
        isOpen={isDeleting && !!selectedKeluarga}
        title="Hapus Data Keluarga?"
        message={`Apakah Anda yakin ingin menghapus data keluarga ${selectedKeluarga?.nama_kepala}? Semua data anggota keluarga ini juga akan terhapus.`}
        confirmLabel="Ya, Hapus"
        confirmVariant="danger"
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setIsDeleting(false)
          setSelectedKeluarga(null)
        }}
      />
    </div>
  )
}
