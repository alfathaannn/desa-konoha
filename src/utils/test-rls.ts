import { createClient } from '@/lib/supabase/client'

export const runRlsTest = async () => {
  const supabase = createClient()
  console.log('%c--- MEMULAI UJI RLS DESA KONOHA ---', 'color: #10b981; font-weight: bold; font-size: 14px;')

  // 1. Cek Sesi Saat Ini
  const { data: { user } } = await supabase.auth.getUser()
  console.log('%cUser Saat Ini:', 'font-weight: bold', user ? user.email : 'TIDAK LOGIN')

  // 2. Test Fetch Keluarga
  console.log('\n[TEST 1] Mengambil Data Keluarga...')
  const { data: keluarga, error: errKeluarga } = await supabase
    .from('keluarga')
    .select('*')
  
  if (errKeluarga) {
    console.error('❌ Gagal ambil keluarga:', errKeluarga.message)
  } else {
    console.log('✅ Sukses! Jumlah keluarga ditemukan:', keluarga?.length)
  }

  // 3. Test Fetch Surat
  console.log('\n[TEST 2] Mengambil Data Surat...')
  const { data: surat, error: errSurat } = await supabase
    .from('surat')
    .select('*')

  if (errSurat) {
    console.error('❌ Gagal ambil surat:', errSurat.message)
  } else {
    console.log('✅ Sukses! Jumlah surat ditemukan:', surat?.length)
    if (surat && user) {
      const bukanMilikSaya = surat.filter(s => s.pemohon_id !== user.id)
      if (bukanMilikSaya.length > 0) {
        console.warn('⚠️ PERINGATAN: Ada ' + bukanMilikSaya.length + ' surat milik orang lain yang bocor!')
      } else {
        console.log('🔒 Privasi Aman: Tidak ada surat orang lain yang bocor.')
      }
    }
  }

  console.log('\n%c--- UJI SELESAI ---', 'color: #10b981; font-weight: bold;')
}
