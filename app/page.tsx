import Link from 'next/link';
import { ArrowRight, FileText, ShoppingBag, Users, MapPin, TrendingUp, Landmark, Calendar, ChevronRight } from 'lucide-react';
import AnimateOnScroll from './components/AnimateOnScroll';
import HeroSection from './components/HeroSection';
import HomeStats from './components/HomeStats';
import HomeBeritaList from './components/HomeBeritaList';
import HomeProdukList from './components/HomeProdukList';
import { getBerita, getProduk } from '@/lib/data';

export default async function Home() {
  const berita = await getBerita();
  const produk = await getProduk();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ========== HERO SECTION (GSAP Animated) ========== */}
      <HeroSection />

      {/* ========== QUICK STATS (Realtime from localStorage) ========== */}
      <HomeStats />

      {/* ========== SAMBUTAN KEPALA DESA (Modern & Orbs) ========== */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Orbs */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-emerald-100 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 opacity-60 -z-10" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-blue-50 rounded-full blur-[80px] opacity-60 -z-10" />

        <div className="container mx-auto px-4 lg:px-8">
          <AnimateOnScroll>
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
              {/* Photo with geometric accents */}
              <div className="w-full lg:w-5/12 relative">
                {/* Decorative frames */}
                <div className="absolute -inset-6 bg-gradient-to-br from-green-400 to-emerald-600 rounded-[2.5rem] -z-10 rotate-3 opacity-20" />
                <div className="absolute -inset-6 bg-gradient-to-tr from-blue-400 to-cyan-500 rounded-[2.5rem] -z-20 -rotate-2 opacity-20" />
                
                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl shadow-green-900/10 border-4 border-white">
                  <img
                    src="/images/kades.jpg"
                    alt="Kepala Desa"
                    className="w-full h-full object-cover"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                {/* Floating Name Card */}
                <div className="absolute -bottom-8 -right-4 lg:-right-12 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white">
                  <p className="font-extrabold text-slate-900 text-xl">H. Tamin Komarudin</p>
                  <p className="text-emerald-600 font-bold text-sm tracking-wide mt-1">Kepala Desa Sukalaksana</p>
                  <div className="mt-4 pt-4 border-t border-slate-100 flex gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500/50" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500/30" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-7/12 mt-12 lg:mt-0">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-bold tracking-widest uppercase mb-6">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Sambutan Kepala Desa
                </span>
                <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-800 mb-8 leading-tight">
                  Menuju Desa yang <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">Mandiri & Berdaya Saing</span>
                </h2>
                <div className="prose prose-lg text-slate-600 leading-relaxed space-y-6">
                  <p className="text-xl text-slate-700 font-medium leading-relaxed">
                    "Website ini adalah wujud nyata komitmen kami untuk menghadirkan pelayanan publik yang transparan, cepat, dan mudah diakses oleh seluruh warga."
                  </p>
                  <p>
                    Di era digitalisasi, Desa Sukalaksana terus bertransformasi. Kami tidak hanya berfokus pada pembangunan infrastruktur fisik, tetapi juga membangun ekosistem digital untuk memajukan UMKM lokal dan mempermudah administrasi kependudukan.
                  </p>
                  <p>
                    Mari bersama-sama kita wujudkan Sukalaksana yang lebih maju, sejahtera, dan menjunjung tinggi nilai gotong royong.
                  </p>
                </div>
                
                <div className="mt-10">
                  <Link href="/profil" className="inline-flex items-center gap-2 font-bold text-slate-800 hover:text-emerald-600 transition-colors group">
                    <span className="border-b-2 border-emerald-500 pb-1">Lebih Lanjut Tentang Desa</span>
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ========== KABAR DESA (Premium Hover Effects) ========== */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimateOnScroll>
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-4xl font-extrabold text-slate-800 mb-4">Kabar Desa</h2>
                <p className="text-slate-500 text-lg">Ikuti perkembangan terbaru, program kerja, dan informasi penting seputar aktivitas di Desa Sukalaksana.</p>
              </div>
              <Link
                href="/berita"
                className="hidden md:inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 text-slate-700 font-bold hover:bg-slate-200 transition-colors"
              >
                Lihat Semua Berita
              </Link>
            </div>
          </AnimateOnScroll>

          <HomeBeritaList fallbackData={berita} />
        </div>
      </section>

      {/* ========== PRODUK UNGGULAN (Dark Mode Premium) ========== */}
      <section className="py-28 bg-slate-900 text-white relative overflow-hidden">
        {/* Abstract Dark Background Elements */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <AnimateOnScroll>
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-2xl">
                <span className="text-emerald-400 font-bold tracking-widest uppercase text-sm mb-4 block">UMKM Desa</span>
                <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
                  Produk Unggulan <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Lokal</span>
                </h2>
                <p className="text-slate-400 text-lg">
                  Karya otentik dari tangan warga Desa Sukalaksana. Dukung ekonomi lokal dengan membeli produk kebanggaan kami.
                </p>
              </div>
              <Link
                href="/belanja"
                className="hidden md:inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold transition-all border border-white/10 backdrop-blur-sm"
              >
                Lihat Katalog Penuh
              </Link>
            </div>
          </AnimateOnScroll>

          <HomeProdukList fallbackData={produk} />
          
          {/* Mobile only view all button */}
          <div className="mt-12 text-center md:hidden">
            <Link
              href="/belanja"
              className="inline-flex items-center justify-center w-full gap-2 px-8 py-4 rounded-xl bg-white/10 text-white font-bold border border-white/10"
            >
              Lihat Katalog Penuh
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}