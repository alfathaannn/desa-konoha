'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Loader2, Lock, Mail, Building2 } from 'lucide-react'
import gsap from 'gsap'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const router = useRouter()
  const supabase = createClient()
  
  // Ref untuk animasi GSAP
  const cardRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  // Efek GSAP saat halaman dimuat
  useEffect(() => {
    const tl = gsap.timeline()
    
    // Tahap 1: Munculkan kartu dari bawah dengan efek fade
    tl.fromTo(cardRef.current, 
      { y: 50, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    )
    
    // Tahap 2: Munculkan elemen form satu per satu (stagger)
    tl.fromTo(formRef.current?.children,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.7)' },
      "-=0.4" // Mulai sedikit lebih awal sebelum kartu selesai
    )
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      // 1. Proses Autentikasi Supabase
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (authError) throw new Error(authError.message)

      if (data.user) {
        // 2. Cek Role di tabel profiles
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', data.user.id)
          .single()

        if (profileError) throw new Error(`Profil tidak ditemukan: ${profileError.message}`)

        // 3. Logika Redirect berdasarkan Role
        if (profile.role === 'manager') {
          router.push('/dashboard')
        } else {
          // Logout jika bukan manager agar tidak ada session yang nyangkut
          await supabase.auth.signOut()
          router.push('/unauthorized')
        }
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('Terjadi kesalahan yang tidak diketahui')
      }
      
      // Animasi getar (shake) pada kartu jika error
      gsap.to(cardRef.current, {
        x: 10,
        repeat: 3,
        yoyo: true,
        duration: 0.05,
        onComplete: () => gsap.set(cardRef.current, { x: 0 })
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100 p-4 font-sans">
      {/* Container Kartu Login */}
      <div 
        ref={cardRef}
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl"
      >
        {/* Header Kartu - Nuansa Hijau Pemerintahan (Hijau Tua/Army) */}
        <div className="bg-emerald-800 p-8 text-center text-white">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-white/20 p-3">
              <Building2 size={40} />
            </div>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard Desa Konoha</h1>
          <p className="mt-2 text-emerald-100 text-sm">Silakan masuk untuk mengelola data desa</p>
        </div>

        {/* Form Area */}
        <div className="p-8">
          {error && (
            <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-600 border border-red-100">
              {error}
            </div>
          )}

          <form ref={formRef} onSubmit={handleLogin} className="space-y-5">
            {/* Input Email */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">Email Petugas</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                <input
                  type="email"
                  required
                  placeholder="nama@desa.id"
                  className="w-full rounded-lg border border-zinc-300 py-2.5 pl-10 pr-4 text-zinc-900 outline-none transition focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Input Password */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">Kata Sandi</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-zinc-400" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-zinc-300 py-2.5 pl-10 pr-4 text-zinc-900 outline-none transition focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {/* Tombol Masuk */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-lg bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Memproses...
                </>
              ) : (
                'Masuk ke Dashboard'
              )}
            </button>

            {/* Link Tambahan */}
            <div className="mt-6 text-center">
              <a href="#" className="text-sm text-zinc-500 hover:text-emerald-700 transition">
                Lupa kata sandi? Hubungi Admin Kabupaten
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
