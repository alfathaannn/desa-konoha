'use client'

import React from 'react'
import { Eye, Pencil, Trash2, Database } from 'lucide-react'

export interface Column<T> {
  key: keyof T | string
  label: string
  render?: (value: unknown, row: T, index?: number) => React.ReactNode
}

export interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  isLoading?: boolean
  onEdit?: (row: T) => void
  onDelete?: (row: T) => void
  onView?: (row: T) => void
}

/**
 * Komponen DataTable reusable dengan dukungan generics.
 * Digunakan untuk menampilkan data dalam bentuk tabel dengan fitur:
 * - Striped rows
 * - Loading skeleton
 * - Empty state
 * - Action buttons (View, Edit, Delete)
 * - Responsif (Horizontal scroll)
 */
export default function DataTable<T>({
  columns,
  data,
  isLoading = false,
  onEdit,
  onDelete,
  onView,
}: DataTableProps<T>) {
  // Cek apakah ada aksi yang diberikan untuk menentukan kolom "Aksi"
  const hasActions = onEdit || onDelete || onView

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-zinc-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          {/* Header Tabel */}
          <thead>
            <tr className="bg-emerald-600 text-white">
              {columns.map((col, index) => (
                <th
                  key={String(col.key) + index}
                  className="px-6 py-4 text-sm font-semibold uppercase tracking-wider"
                >
                  {col.label}
                </th>
              ))}
              {hasActions && (
                <th className="px-6 py-4 text-sm font-semibold uppercase tracking-wider text-right">
                  Aksi
                </th>
              )}
            </tr>
          </thead>

          {/* Body Tabel */}
          <tbody className="divide-y divide-zinc-100">
            {isLoading ? (
              /* Loading State: Skeleton Shimmer */
              [...Array(5)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  {columns.map((_, j) => (
                    <td key={j} className="px-6 py-4">
                      <div className="h-4 bg-zinc-100 rounded w-full" />
                    </td>
                  ))}
                  {hasActions && (
                    <td className="px-6 py-4">
                      <div className="h-8 bg-zinc-100 rounded w-24 ml-auto" />
                    </td>
                  )}
                </tr>
              ))
            ) : data.length > 0 ? (
              /* Data Ready State */
              data.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className={`
                    transition-colors hover:bg-zinc-50
                    ${rowIndex % 2 === 1 ? 'bg-zinc-50/30' : 'bg-white'}
                  `}
                >
                  {columns.map((col, colIndex) => (
                    <td key={colIndex} className="px-6 py-4 text-sm text-zinc-600">
                      {/* Gunakan render kustom jika ada, jika tidak tampilkan nilai mentah */}
                      {col.render
                        ? col.render((row as Record<string, unknown>)[col.key as string], row, rowIndex)
                        : String((row as Record<string, unknown>)[col.key as string] || '-')}
                    </td>
                  ))}
                  
                  {/* Kolom Aksi Otomatis */}
                  {hasActions && (
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        {onView && (
                          <button
                            onClick={() => onView(row)}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Lihat Detail"
                          >
                            <Eye size={18} />
                          </button>
                        )}
                        {onEdit && (
                          <button
                            onClick={() => onEdit(row)}
                            className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="Edit Data"
                          >
                            <Pencil size={18} />
                          </button>
                        )}
                        {onDelete && (
                          <button
                            onClick={() => onDelete(row)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Hapus Data"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              /* Empty State */
              <tr>
                <td
                  colSpan={columns.length + (hasActions ? 1 : 0)}
                  className="px-6 py-20 text-center"
                >
                  <div className="flex flex-col items-center justify-center text-zinc-400">
                    <Database size={48} className="mb-4 opacity-20" />
                    <p className="text-sm font-medium">Belum ada data</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
