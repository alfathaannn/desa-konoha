export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Profile {
  id: string
  full_name: string
  avatar_url?: string
  role: 'admin' | 'warga' | 'perangkat_desa'
  updated_at: string
}

export interface Keluarga {
  id: string
  nomor_kk: string
  alamat: string
  rt: string
  rw: string
  kepala_keluarga_id: string
  created_at: string
}

export interface Anggota {
  id: string
  keluarga_id: string
  nik: string
  nama: string
  hubungan_keluarga: string
  jenis_kelamin: 'L' | 'P'
  tanggal_lahir: string
}

export interface Bansos {
  id: string
  nama_program: string
  deskripsi: string
  kuota: number
  status: 'aktif' | 'selesai'
  tanggal_mulai: string
  tanggal_selesai?: string
}

export interface Kegiatan {
  id: string
  judul: string
  deskripsi: string
  lokasi: string
  waktu: string
  penyelenggara: string
}

export interface Surat {
  id: string
  user_id: string
  jenis_surat: 'domisili' | 'kematian' | 'kelahiran' | 'usaha'
  status: 'pending' | 'proses' | 'selesai' | 'ditolak'
  catatan?: string
  created_at: string
}

export interface Retribusi {
  id: string
  user_id: string
  jenis_layanan: string
  jumlah: number
  status_pembayaran: 'unpaid' | 'paid' | 'expired'
  snap_token?: string
  created_at: string
}
