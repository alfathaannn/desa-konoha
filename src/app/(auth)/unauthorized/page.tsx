'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ShieldAlert, ArrowLeft } from 'lucide-react'
import gsap from 'gsap'

export default function UnauthorizedPage() {
  const containerRef = useRef(null)

  useEffect(() => {
    // Animasi muncul perlahan
    gsap.fromTo(containerRef.current,
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' }
    )
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100 p-4 font-sans">
      <div 
        ref={containerRef}
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl text-center"
      >
        {/* Header - Nuansa Merah Peringatan */}
        <div className="bg-red-600 p-10 text-white">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-white/20 p-4 animate-pulse">
              <ShieldAlert size={60} />
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Akses Terbatas</h1>
        </div>

        {/* Content Area */}
        <div className="p-8 space-y-6">
          <p className="text-zinc-600 leading-relaxed text-lg">
            Maaf, halaman ini hanya dapat diakses oleh petugas desa 
            yang berwenang. Hubungi administrator untuk informasi lebih lanjut.
          </p>

          <div className="pt-4">
            <Link 
              href="/login"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 py-3.5 font-semibold text-white transition hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2"
            >
              <ArrowLeft size={20} />
              Kembali ke Login
            </Link>
          </div>
        </div>

        {/* Footer Kecil */}
        <div className="bg-zinc-50 py-4 border-t border-zinc-100">
          <p className="text-xs text-zinc-400 uppercase tracking-widest">
            Sistem Keamanan Desa Digital
          </p>
        </div>
      </div>
    </div>
  )
}
