export default function KegiatanPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-8 shadow-sm border border-zinc-100">
        <h1 className="text-2xl font-bold text-zinc-900">Kegiatan Desa</h1>
        <p className="mt-2 text-zinc-500">Agenda kegiatan, rapat, dan kerja bakti yang berlangsung di Desa Konoha.</p>
        
        <div className="mt-10 flex flex-col items-center justify-center py-20 border-2 border-dashed border-zinc-100 rounded-xl">
          <div className="bg-emerald-50 p-4 rounded-full text-emerald-600 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
          </div>
          <h2 className="text-xl font-semibold text-zinc-800">Halaman sedang dikembangkan</h2>
          <p className="text-zinc-400 mt-1">Modul kalender kegiatan desa sedang dalam proses pembangunan.</p>
        </div>
      </div>
    </div>
  )
}
