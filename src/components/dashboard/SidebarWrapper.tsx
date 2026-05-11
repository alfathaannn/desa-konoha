'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Sidebar from './Sidebar'
import Header from './Header'

interface SidebarWrapperProps {
  children: React.ReactNode
  userName?: string
}

export default function SidebarWrapper({ children, userName }: SidebarWrapperProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen bg-[#f9fafb]">
      {/* Sidebar (Desktop & Mobile) */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <Header 
          onMenuClick={() => setIsSidebarOpen(true)} 
          userName={userName}
          pageTitle={pathname}
        />

        {/* Content with Independent Scroll */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {/* Tambahkan sedikit ruang agar konten tidak mepet di mobile */}
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
