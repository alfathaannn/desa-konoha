import React from 'react'
import FormKeluarga from '@/components/keluarga/FormKeluarga'
import { Users } from 'lucide-react'

export default function TambahKeluargaPage() {
  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
          <Users size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Tambah Keluarga Baru</h1>
          <p className="text-zinc-500">Daftarkan Kartu Keluarga (KK) baru ke dalam sistem desa.</p>
        </div>
      </div>

      <FormKeluarga />
    </div>
  )
}
