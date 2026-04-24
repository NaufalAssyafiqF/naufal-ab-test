import React from 'react'

import HeroBanner from './HeroBanner'

const Homepage = () => {
  return (
    <div>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        {/* Navbar */}
        <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-slate-50/80 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <a href="#" className="text-lg font-extrabold tracking-tight">
              BrandKamu
            </a>

            <nav className="hidden items-center gap-6 md:flex">
              <a
                href="#fitur"
                className="text-sm font-semibold text-slate-700 hover:text-slate-900"
              >
                Fitur
              </a>
              <a
                href="#harga"
                className="text-sm font-semibold text-slate-700 hover:text-slate-900"
              >
                Harga
              </a>
              <a
                href="#kontak"
                className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700"
              >
                Mulai
              </a>
            </nav>

            <a
              href="#kontak"
              className="md:hidden rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700"
            >
              Mulai
            </a>
          </div>
        </header>

        {/* Hero with banner image */}
        <HeroBanner />

        {/* Fitur */}
        <section id="fitur" className="py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Fitur Unggulan
            </h2>
            <p className="mt-2 text-slate-600">Tiga poin singkat yang menjual.</p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold">Cepat</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Struktur ringan dan mudah dikembangkan.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold">Responsive</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Tampilan tetap rapi di semua perangkat.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-bold">Mudah diubah</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Ganti warna, teks, dan gambar sesuai brand.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="harga" className="pb-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="flex flex-col gap-6 rounded-2xl bg-gradient-to-br from-blue-700 to-blue-600 p-8 text-white md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">
                  Siap tingkatkan konversi?
                </h2>
                <p className="mt-2 text-white/90">
                  Tambahkan penawaran/bonus singkat di sini.
                </p>
              </div>
              <a
                href="#kontak"
                className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/0 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
              >
                Hubungi Kami
              </a>
            </div>
          </div>
        </section>

        {/* Kontak */}
        <section id="kontak" className="py-16">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Kontak
            </h2>
            <p className="mt-2 text-slate-600">Isi email/WA atau ganti jadi form.</p>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="text-sm">
                  <p className="font-semibold">Email</p>
                  <p className="text-slate-600">halo@brandkamu.com</p>
                </div>
                <div className="text-sm">
                  <p className="font-semibold">WhatsApp</p>
                  <p className="text-slate-600">08xx-xxxx-xxxx</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-200 py-8">
          <div className="mx-auto max-w-6xl px-4 text-sm text-slate-500">
            © {new Date().getFullYear()} BrandKamu. All rights reserved.
          </div>
        </footer>
      </div>
    </div>

  )
}

export default Homepage