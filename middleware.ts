import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

/**
 * Middleware untuk memproteksi route dan mengelola session Supabase secara otomatis.
 */
export async function middleware(request: NextRequest) {
  // 1. Inisialisasi response awal
  let supabaseResponse = NextResponse.next({
    request,
  })

  // 2. Inisialisasi Supabase Client dengan pengelolaan cookie otomatis
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          // Set cookie ke request agar dapat dibaca di Server Components
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          
          // Perbarui response dengan cookie baru
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // 3. Refresh session dengan memanggil getUser()
  // Ini penting agar token yang expired diperbarui secara otomatis
  const { data: { user } } = await supabase.auth.getUser()

  const { pathname } = request.nextUrl

  // 4. Logika Proteksi Route /dashboard
  if (pathname.startsWith('/dashboard')) {
    // A. Jika user BELUM LOGIN
    if (!user) {
      const url = new URL('/login', request.url)
      // Simpan URL asal agar bisa kembali setelah login (opsional)
      url.searchParams.set('next', pathname)
      return NextResponse.redirect(url)
    }

    // B. Jika user SUDAH LOGIN, cek role di tabel profiles
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    // C. Jika role bukan 'manager', redirect ke halaman unauthorized
    if (profile?.role !== 'manager') {
      return NextResponse.redirect(new URL('/unauthorized', request.url))
    }
  }

  // Izinkan akses jika semua pengecekan lolos atau bukan route yang diproteksi
  return supabaseResponse
}

export const config = {
  matcher: [
    /*
     * Matcher ini mengecualikan file statis agar middleware tidak berjalan tidak perlu.
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, dsb.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
