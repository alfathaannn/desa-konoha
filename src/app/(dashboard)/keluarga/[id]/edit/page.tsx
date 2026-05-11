import React from 'react'
import FormKeluarga from '@/components/keluarga/FormKeluarga'
import { Pencil } from 'lucide-react'

interface EditKeluargaPageProps {
  params: Promise<{ id: string }>
}

export default async function EditKeluargaPage({ params }: EditKeluargaPageProps) {
  const { id } = await params

  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
          <Pencil size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-zinc-900">Edit Data Keluarga</h1>
          <p className="text-zinc-500">Perbarui informasi Kartu Keluarga yang sudah terdaftar.</p>
        </div>
      </div>

      <FormKeluarga id={id} />
    </div>
  )
}
