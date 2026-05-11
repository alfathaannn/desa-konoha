'use client'

import React, { useEffect, useState } from 'react'

interface DashboardGreetingProps {
  fullName?: string | null
}

export default function DashboardGreeting({ fullName }: DashboardGreetingProps) {
  const [greeting, setGreeting] = useState('Selamat Datang')

  useEffect(() => {
    const getGreeting = () => {
      const hour = new Date().getHours()
      
      if (hour >= 5 && hour < 12) return 'Selamat Pagi'
      if (hour >= 12 && hour < 15) return 'Selamat Siang'
      if (hour >= 15 && hour < 18) return 'Selamat Sore'
      return 'Selamat Malam'
    }

    setGreeting(getGreeting())
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900">
        {greeting}, {fullName || 'Manager'}! 👋
      </h1>
      <p className="text-zinc-500">Berikut ringkasan data Desa hari ini.</p>
    </div>
  )
}
