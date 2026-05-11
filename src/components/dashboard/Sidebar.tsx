'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  House, Users, HandHeart, Calendar, 
  FileText, Wallet, X, Building2 
} from 'lucide-react'
import gsap from 'gsap'

const MENU_ITEMS = [
  { name: 'Dashboard', href: '/dashboard', icon: House },
  { name: 'Data Keluarga', href: '/keluarga', icon: Users },
  { name: 'Bantuan Sosial', href: '/bansos', icon: HandHeart },
  { name: 'Kegiatan Desa', href: '/kegiatan', icon: Calendar },
  { name: 'Surat & Izin', href: '/surat', icon: FileText },
  { name: 'Retribusi', href: '/retribusi', icon: Wallet },
]

interface SidebarProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const pathname = usePathname()
  const sidebarRef = useRef(null)
  const overlayRef = useRef(null)

  // Animasi GSAP yang cerdas: Hanya aktif di Mobile
  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add("(max-width: 1023px)", () => {
      // Logika Mobile
      if (isOpen) {
        gsap.to(overlayRef.current, { opacity: 1, display: 'block', duration: 0.3 })
        gsap.to(sidebarRef.current, { x: 0, duration: 0.4, ease: 'power2.out' })
      } else {
        gsap.to(overlayRef.current, { opacity: 0, display: 'none', duration: 0.3 })
        gsap.to(sidebarRef.current, { x: '-100%', duration: 0.4, ease: 'power2.in' })
      }
    })

    mm.add("(min-width: 1024px)", () => {
      // Logika Desktop: Reset semua posisi agar tetap tampil statis
      gsap.set(sidebarRef.current, { x: 0, clearProps: 'all' })
      gsap.set(overlayRef.current, { display: 'none', clearProps: 'all' })
    })

    return () => mm.revert() // Bersihkan saat komponen unmount
  }, [isOpen])

  return (
    <>
      {/* Overlay Gelap untuk Mobile */}
      <div 
        ref={overlayRef}
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 z-40 bg-black/50 hidden lg:hidden"
      />

      {/* Sidebar Container */}
      <aside 
        ref={sidebarRef}
        className="fixed top-0 left-0 z-50 h-screen w-[240px] bg-emerald-900 text-white shadow-2xl transition-transform -translate-x-full lg:translate-x-0 lg:static lg:block"
      >
        {/* Logo & Close Button */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-emerald-800">
          <div className="flex items-center gap-2">
            <Building2 className="text-emerald-400" />
            <span className="text-xl font-bold tracking-tight">Desa Konoha</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="lg:hidden text-emerald-200">
            <X size={24} />
          </button>
        </div>

        {/* Menu Navigasi */}
        <nav className="p-4 space-y-1">
          {MENU_ITEMS.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                  ${isActive 
                    ? 'bg-emerald-700 text-white shadow-inner font-semibold' 
                    : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'
                  }
                `}
              >
                <item.icon size={20} className={isActive ? 'text-white' : 'text-emerald-400'} />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>

        {/* Info Desa (Bottom) */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="p-4 rounded-xl bg-emerald-950/50 border border-emerald-800">
            <p className="text-[10px] uppercase tracking-widest text-emerald-500 mb-1">Wilayah</p>
            <p className="text-sm font-medium">Desa Konoha, Kec. Hi no Kuni</p>
          </div>
        </div>
      </aside>
    </>
  )
}
