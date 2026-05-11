import { createClient } from '@/lib/supabase/server'
import React, { Suspense } from 'react'
import KeluargaList from './KeluargaList'

export default async function KeluargaPage() {
  const supabase = await createClient()

  // Ambil data keluarga dengan count anggota
  // Note: anggota(count) akan mengembalikan objek dengan properti count
  const { data: keluarga, count } = await supabase
    .from('keluarga')
    .select('*, anggota(count)', { count: 'exact' })
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6">
      <Suspense fallback={<KeluargaLoading />}>
        <KeluargaList 
          initialData={keluarga || []} 
          totalCount={count || 0} 
        />
      </Suspense>
    </div>
  )
}

function KeluargaLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-zinc-200 rounded-lg" />
          <div className="h-4 w-32 bg-zinc-100 rounded-lg" />
        </div>
        <div className="h-10 w-32 bg-zinc-200 rounded-xl" />
      </div>
      <div className="h-12 w-full bg-zinc-100 rounded-2xl" />
      <div className="h-96 w-full bg-zinc-50 rounded-2xl border border-zinc-100" />
    </div>
  )
}
