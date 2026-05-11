'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Save, ArrowLeft, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { useToast } from '@/hooks/useToast'

interface FormKeluargaProps {
  id?: string // Jika ada ID, berarti mode EDIT
}

interface FormValues {
  nomor_kk: string
  nama_kepala: string
  nik_kepala: string
  alamat: string
  rt: string
  rw: string
}

export default function FormKeluarga({ id }: FormKeluargaProps) {
  const router = useRouter()
  const supabase = createClient()
  const { showToast } = useToast()
  
  const isEdit = !!id
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(isEdit)
  
  const [values, setValues] = useState<FormValues>({
    nomor_kk: '',
    nama_kepala: '',
    nik_kepala: '',
    alamat: '',
    rt: '',
    rw: '',
  })

  const [errors, setErrors] = useState<Partial<FormValues>>({})

  // Fetch data jika mode edit
  useEffect(() => {
    if (isEdit && id) {
      const fetchData = async () => {
        const { data, error } = await supabase
          .from('keluarga')
          .select('*')
          .eq('id', id)
          .single()

        if (error) {
          showToast('error', 'Gagal!', 'Data keluarga tidak ditemukan.')
          router.push('/dashboard/keluarga')
        } else if (data) {
          setValues({
            nomor_kk: data.nomor_kk || '',
            nama_kepala: data.nama_kepala || '',
            nik_kepala: data.nik_kepala || '',
            alamat: data.alamat || '',
            rt: data.rt || '',
            rw: data.rw || '',
          })
        }
        setIsFetching(false)
      }
      fetchData()
    }
  }, [id, isEdit, supabase, showToast, router])

  const validate = async () => {
    const newErrors: Partial<FormValues> = {}
    
    // Validasi Nomor KK
    if (!values.nomor_kk) {
      newErrors.nomor_kk = 'Nomor KK wajib diisi'
    } else if (!/^\d{16}$/.test(values.nomor_kk)) {
      newErrors.nomor_kk = 'Nomor KK harus 16 digit angka'
    } else {
      // Cek Unik ke Supabase
      let query = supabase.from('keluarga').select('id').eq('nomor_kk', values.nomor_kk)
      if (isEdit) query = query.neq('id', id)
      
      const { data } = await query.single()
      if (data) {
        newErrors.nomor_kk = 'Nomor KK sudah terdaftar'
      }
    }

    // Validasi Nama Kepala
    if (!values.nama_kepala) {
      newErrors.nama_kepala = 'Nama kepala keluarga wajib diisi'
    } else if (values.nama_kepala.length < 3) {
      newErrors.nama_kepala = 'Nama minimal 3 karakter'
    }

    // Validasi NIK Kepala
    if (!values.nik_kepala) {
      newErrors.nik_kepala = 'NIK kepala keluarga wajib diisi'
    } else if (!/^\d{16}$/.test(values.nik_kepala)) {
      newErrors.nik_kepala = 'NIK harus tepat 16 digit angka'
    } else {
      // Cek Unik ke Supabase (Tabel Anggota)
      // Karena kepala keluarga juga merupakan anggota, NIK-nya tidak boleh duplikat di sistem
      const { data: existingMember } = await supabase
        .from('anggota')
        .select('id')
        .eq('nik', values.nik_kepala)
        .single()
      
      if (existingMember) {
        newErrors.nik_kepala = 'NIK ini sudah terdaftar sebagai anggota warga lain'
      }
    }

    // Validasi Alamat
    if (!values.alamat) {
      newErrors.alamat = 'Alamat lengkap wajib diisi'
    } else if (values.alamat.length < 10) {
      newErrors.alamat = 'Alamat minimal 10 karakter'
    }

    // Validasi RT/RW
    if (!values.rt) newErrors.rt = 'Wajib diisi'
    if (!values.rw) newErrors.rw = 'Wajib diisi'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const isValid = await validate()
    if (!isValid) {
      setIsLoading(false)
      return
    }

    const payload = {
      ...values,
      rt: values.rt.padStart(2, '0'),
      rw: values.rw.padStart(2, '0'),
    }

    const { error } = isEdit
      ? await supabase.from('keluarga').update(payload).eq('id', id)
      : await supabase.from('keluarga').insert([payload])

    if (error) {
      showToast('error', 'Gagal!', error.message)
      setIsLoading(false)
    } else {
      showToast('success', 'Berhasil!', `Data keluarga berhasil ${isEdit ? 'diperbarui' : 'disimpan'}.`)
      router.push('/dashboard/keluarga')
      router.refresh()
    }
  }

  if (isFetching) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
        <Loader2 className="animate-spin mb-2" size={32} />
        <p>Memuat data...</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          
          {/* Nomor KK */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700 flex items-center gap-1">
              Nomor Kartu Keluarga (KK) <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              maxLength={16}
              value={values.nomor_kk}
              onChange={(e) => setValues({ ...values, nomor_kk: e.target.value.replace(/\D/g, '') })}
              className={`w-full px-4 py-2.5 rounded-xl text-gray-700 border outline-none transition-all focus:ring-4 ${
                errors.nomor_kk 
                  ? 'border-red-300 bg-red-50 focus:ring-red-500/10' 
                  : 'border-zinc-200 focus:border-emerald-500 focus:ring-emerald-500/10'
              }`}
              placeholder="Contoh: 3201234567890123"
            />
            {errors.nomor_kk && <p className="text-xs font-medium text-red-500">{errors.nomor_kk}</p>}
          </div>

          {/* Nama Kepala KK */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700 flex items-center gap-1">
              Nama Kepala Keluarga <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={values.nama_kepala}
              onChange={(e) => setValues({ ...values, nama_kepala: e.target.value })}
              className={`w-full px-4 py-2.5 text-gray-700 rounded-xl border outline-none transition-all focus:ring-4 ${
                errors.nama_kepala 
                  ? 'border-red-300 bg-red-50 focus:ring-red-500/10' 
                  : 'border-zinc-200 focus:border-emerald-500 focus:ring-emerald-500/10'
              }`}
              placeholder="Nama lengkap sesuai KK"
            />
            {errors.nama_kepala && <p className="text-xs font-medium text-red-500">{errors.nama_kepala}</p>}
          </div>

          {/* NIK Kepala KK */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-zinc-700 flex items-center gap-1">
              NIK Kepala Keluarga <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              maxLength={16}
              value={values.nik_kepala}
              onChange={(e) => setValues({ ...values, nik_kepala: e.target.value.replace(/\D/g, '') })}
              className={`w-full px-4 py-2.5 text-gray-700 rounded-xl border outline-none transition-all focus:ring-4 ${
                errors.nik_kepala 
                  ? 'border-red-300 bg-red-50 focus:ring-red-500/10' 
                  : 'border-zinc-200 focus:border-emerald-500 focus:ring-emerald-500/10'
              }`}
              placeholder="16 digit NIK"
            />
            {errors.nik_kepala && <p className="text-xs font-medium text-red-500">{errors.nik_kepala}</p>}
          </div>

          {/* RT / RW */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 flex items-center gap-1">
                RT <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                maxLength={2}
                value={values.rt}
                onChange={(e) => setValues({ ...values, rt: e.target.value.replace(/\D/g, '') })}
                className={`w-full px-4 py-2.5 text-gray-700 rounded-xl border outline-none transition-all focus:ring-4 ${
                  errors.rt 
                    ? 'border-red-300 bg-red-50 focus:ring-red-500/10' 
                    : 'border-zinc-200 focus:border-emerald-500 focus:ring-emerald-500/10'
                }`}
                placeholder="01"
              />
              {errors.rt && <p className="text-xs font-medium text-red-500">{errors.rt}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 flex items-center gap-1">
                RW <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                maxLength={2}
                value={values.rw}
                onChange={(e) => setValues({ ...values, rw: e.target.value.replace(/\D/g, '') })}
                className={`w-full px-4 py-2.5 text-gray-700 rounded-xl border outline-none transition-all focus:ring-4 ${
                  errors.rw 
                    ? 'border-red-300 bg-red-50 focus:ring-red-500/10' 
                    : 'border-zinc-200 focus:border-emerald-500 focus:ring-emerald-500/10'
                }`}
                placeholder="01"
              />
              {errors.rw && <p className="text-xs font-medium text-red-500">{errors.rw}</p>}
            </div>
          </div>

          {/* Alamat Lengkap */}
          <div className="md:col-span-2 space-y-2">
            <label className="text-sm font-semibold text-zinc-700 flex items-center gap-1">
              Alamat Lengkap <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={3}
              value={values.alamat}
              onChange={(e) => setValues({ ...values, alamat: e.target.value })}
              className={`w-full px-4 py-2.5 text-gray-700 rounded-xl border outline-none transition-all focus:ring-4 ${
                errors.alamat 
                  ? 'border-red-300 bg-red-50 focus:ring-red-500/10' 
                  : 'border-zinc-200 focus:border-emerald-500 focus:ring-emerald-500/10'
              }`}
              placeholder="Dusun, Jalan, No. Rumah"
            />
            {errors.alamat && <p className="text-xs font-medium text-red-500">{errors.alamat}</p>}
          </div>

        </div>
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-between">
        <Link
          href="/keluarga"
          className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-zinc-600 hover:bg-zinc-100 rounded-xl transition-all"
        >
          <ArrowLeft size={18} />
          Batal
        </Link>
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center gap-2 px-8 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-100 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <Loader2 className="animate-spin" size={18} />
          ) : (
            <Save size={18} />
          )}
          {isEdit ? 'Simpan Perubahan' : 'Simpan Data'}
        </button>
      </div>
    </form>
  )
}
