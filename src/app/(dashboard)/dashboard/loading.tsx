import React from 'react'

export default function DashboardLoading() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Header Skeleton */}
      <div className="space-y-2">
        <div className="h-8 w-64 bg-zinc-200 rounded-lg" />
        <div className="h-4 w-96 bg-zinc-100 rounded-lg" />
      </div>

      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 h-32 flex flex-col justify-between">
            <div className="flex justify-end">
              <div className="w-10 h-10 bg-zinc-100 rounded-full" />
            </div>
            <div className="space-y-2">
              <div className="h-8 w-16 bg-zinc-200 rounded-lg mx-auto" />
              <div className="h-3 w-20 bg-zinc-100 rounded-lg mx-auto" />
            </div>
          </div>
        ))}
      </div>

      {/* Tables Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Letters Skeleton */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 space-y-4">
          <div className="h-6 w-32 bg-zinc-200 rounded-lg" />
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-zinc-50 last:border-0">
                <div className="space-y-2">
                  <div className="h-4 w-32 bg-zinc-100 rounded" />
                  <div className="h-3 w-20 bg-zinc-50 rounded" />
                </div>
                <div className="h-6 w-16 bg-zinc-100 rounded-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Activities Skeleton */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 space-y-4">
          <div className="h-6 w-40 bg-zinc-200 rounded-lg" />
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 py-2 border-b border-zinc-50 last:border-0">
                <div className="h-10 w-10 bg-zinc-100 rounded-lg shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 bg-zinc-100 rounded" />
                  <div className="h-3 w-1/2 bg-zinc-50 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
