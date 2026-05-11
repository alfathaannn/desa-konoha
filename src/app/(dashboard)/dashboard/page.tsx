import { createClient } from '@/lib/supabase/server'
import { Home, HandHeart, Calendar, FileText, Wallet, MapPin, Users } from 'lucide-react'
import React from 'react'
import DashboardGreeting from '@/components/dashboard/DashboardGreeting'

interface SuratWithProfile {
  id: string
  jenis_surat: string
  status: string
  created_at: string
  profiles: {
    full_name: string
  }[] | {
    full_name: string
  } | null
}

export default async function DashboardOverviewPage() {
  const supabase = await createClient()

  // Fetch Current User Profile
  const { data: { user } } = await supabase.auth.getUser()
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user?.id)
    .single()

  // 1. Total KK Terdaftar
  const { count: totalKK } = await supabase
    .from('keluarga')
    .select('*', { count: 'exact', head: true })

  // 2. Penerima Bansos Aktif (status = 'tersalurkan')
  const { count: bansosAktif } = await supabase
    .from('bansos')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'tersalurkan')

  // 3. Kegiatan Bulan Ini
  const now = new Date()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59).toISOString()
  
  const { count: kegiatanBulanIni } = await supabase
    .from('kegiatan')
    .select('*', { count: 'exact', head: true })
    .gte('waktu', startOfMonth)
    .lte('waktu', endOfMonth)

  // 4. Surat Pending Approval
  const { count: suratPending } = await supabase
    .from('surat')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'pending')

  // 5. Retribusi Belum Lunas
  const { count: retribusiBelumLunas } = await supabase
    .from('retribusi')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'belum_bayar')

  // Fetch Tables Data
  const { data: latestSurat } = await supabase
    .from('surat')
    .select(`
      id,
      jenis_surat,
      status,
      created_at,
      user_id,
      profiles (
        full_name
      )
    `)
    .order('created_at', { ascending: false })
    .limit(5)

  const { data: upcomingKegiatan } = await supabase
    .from('kegiatan')
    .select('*')
    .gte('waktu', now.toISOString())
    .order('waktu', { ascending: true })
    .limit(3)

  const stats = [
    {
      label: 'Total KK Terdaftar',
      value: totalKK || 0,
      icon: Home,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-100',
    },
    {
      label: 'Penerima Bansos Aktif',
      value: bansosAktif || 0,
      icon: HandHeart,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-100',
    },
    {
      label: 'Kegiatan Bulan Ini',
      value: kegiatanBulanIni || 0,
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-100',
    },
    {
      label: 'Surat Pending Approval',
      value: suratPending || 0,
      icon: FileText,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-100',
    },
    {
      label: 'Retribusi Belum Lunas',
      value: retribusiBelumLunas || 0,
      icon: Wallet,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-100',
    },
  ]

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <DashboardGreeting fullName={profile?.full_name} />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex justify-end">
              <div className={`${stat.bgColor} ${stat.color} p-2.5 rounded-full`}>
                <stat.icon size={20} />
              </div>
            </div>
            <div className="mt-4 text-center">
              <div className="text-3xl font-bold text-zinc-900">{stat.value}</div>
              <div className="text-xs font-medium text-zinc-500 uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Letters Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden">
          <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
            <h2 className="font-bold text-zinc-900 flex items-center gap-2">
              <FileText size={18} className="text-zinc-400" />
              Surat Terbaru
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-zinc-50 text-zinc-500 text-xs uppercase tracking-wider">
                  <th className="px-6 py-3 font-semibold">Pemohon</th>
                  <th className="px-6 py-3 font-semibold">Jenis Surat</th>
                  <th className="px-6 py-3 font-semibold">Tanggal</th>
                  <th className="px-6 py-3 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {latestSurat?.map((surat: SuratWithProfile) => {
                  const profileData = Array.isArray(surat.profiles) ? surat.profiles[0] : surat.profiles;
                  return (
                    <tr key={surat.id} className="hover:bg-zinc-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-zinc-900">{profileData?.full_name || 'Warga'}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-zinc-600 text-sm capitalize">{surat.jenis_surat.replace('_', ' ')}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-zinc-500 text-sm">
                          {new Date(surat.created_at).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          surat.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                          surat.status === 'proses' ? 'bg-blue-100 text-blue-700' :
                          surat.status === 'selesai' ? 'bg-emerald-100 text-emerald-700' :
                          'bg-zinc-100 text-zinc-700'
                        }`}>
                          {surat.status}
                        </span>
                      </td>
                    </tr>
                  )
                })}
                {(!latestSurat || latestSurat.length === 0) && (
                  <tr>
                    <td colSpan={4} className="px-6 py-10 text-center text-zinc-400 text-sm">
                      Tidak ada data surat terbaru.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upcoming Activities Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 overflow-hidden">
          <div className="p-6 border-b border-zinc-100">
            <h2 className="font-bold text-zinc-900 flex items-center gap-2">
              <Calendar size={18} className="text-zinc-400" />
              Kegiatan Mendatang
            </h2>
          </div>
          <div className="p-6 space-y-4">
            {upcomingKegiatan?.map((kegiatan) => (
              <div key={kegiatan.id} className="flex gap-4 p-4 rounded-xl border border-zinc-100 hover:border-zinc-200 transition-colors">
                <div className="bg-zinc-50 p-3 rounded-lg flex flex-col items-center justify-center min-w-[64px] h-[64px]">
                  <span className="text-zinc-400 text-[10px] uppercase font-bold tracking-tighter">
                    {new Date(kegiatan.waktu).toLocaleDateString('id-ID', { month: 'short' })}
                  </span>
                  <span className="text-xl font-bold text-zinc-900 leading-none">
                    {new Date(kegiatan.waktu).getDate()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-zinc-900 truncate">{kegiatan.judul}</h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                      <MapPin size={12} />
                      <span className="truncate">{kegiatan.lokasi}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                      <Users size={12} />
                      <span>Kuota: {kegiatan.kuota || 'Terbatas'}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {(!upcomingKegiatan || upcomingKegiatan.length === 0) && (
              <div className="py-10 text-center text-zinc-400 text-sm">
                Tidak ada kegiatan mendatang.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
