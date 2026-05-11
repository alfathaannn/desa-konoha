'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Menu, LogOut, User, Bell } from 'lucide-react'

interface HeaderProps {
  onMenuClick: () => void
  userName?: string
  pageTitle: string
}

export default function Header({ onMenuClick, userName, pageTitle }: HeaderProps) {
  const supabase = createClient()
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <header className="h-16 w-full flex items-center justify-between px-6 bg-white border-b border-zinc-200 sticky top-0 z-30">
      {/* Sisi Kiri: Menu & Title */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="p-2 rounded-lg hover:bg-zinc-100 lg:hidden text-zinc-600"
        >
          <Menu size={24} />
        </button>
        <h2 className="text-lg font-semibold text-zinc-800 capitalize">
          {pageTitle.replace('/dashboard', 'Dashboard').replace('/', '') || 'Dashboard'}
        </h2>
      </div>

      {/* Sisi Kanan: User Info & Logout */}
      <div className="flex items-center gap-4">
        {/* Notifikasi (Hiasan) */}
        <button className="p-2 rounded-lg hover:bg-zinc-100 text-zinc-400 relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="h-8 w-px bg-zinc-200 mx-2 hidden sm:block"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-zinc-900">{userName || 'Loading...'}</p>
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Petugas Desa</p>
          </div>
          <div className="bg-emerald-100 text-emerald-700 p-2 rounded-full border border-emerald-200">
            <User size={20} />
          </div>
          
          <button 
            onClick={handleLogout}
            className="ml-2 p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Keluar Aplikasi"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}
