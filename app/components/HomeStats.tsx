'use client';

import { useState, useEffect } from 'react';
import { Users, FileText, ShoppingBag, MapPin } from 'lucide-react';
import { getAllBerita, seedBeritaIfEmpty } from '@/lib/berita-store';
import { getAllProduk, seedProdukIfEmpty } from '@/lib/produk-store';
import AnimateOnScroll from './AnimateOnScroll';

export default function HomeStats() {
  const [beritaCount, setBeritaCount] = useState(0);
  const [produkCount, setProdukCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const loadStats = async () => {
      await Promise.all([seedBeritaIfEmpty(), seedProdukIfEmpty()]);
      const [berita, produk] = await Promise.all([
        getAllBerita(),
        getAllProduk(),
      ]);
      setBeritaCount(berita.length);
      setProdukCount(produk.length);
      setMounted(true);
    };
    loadStats();
  }, []);

  const stats = [
    { icon: Users, label: 'Total Penduduk', value: '7,472', color: 'text-blue-600 bg-blue-100/50' },
    { icon: FileText, label: 'Total Berita', value: mounted ? beritaCount.toString() : '...', color: 'text-emerald-600 bg-emerald-100/50' },
    { icon: ShoppingBag, label: 'UMKM Terdaftar', value: mounted ? produkCount.toString() : '...', color: 'text-orange-600 bg-orange-100/50' },
    { icon: MapPin, label: 'Luas Wilayah', value: '7.01 km²', color: 'text-purple-600 bg-purple-100/50' },
  ];

  return (
    <section className="relative -mt-24 z-20 mb-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="bg-white/70 backdrop-blur-xl border border-white/50 shadow-2xl shadow-slate-200/50 rounded-3xl p-4 md:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/50">
            {stats.map((stat, idx) => (
              <AnimateOnScroll key={idx} delay={idx * 0.1} className="w-full">
                <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-4 p-4 rounded-2xl hover:bg-white/60 transition-all duration-300">
                  <div className={`w-14 h-14 rounded-2xl ${stat.color} flex items-center justify-center shrink-0 shadow-sm`}>
                    <stat.icon size={26} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-extrabold text-slate-800 mb-1">{stat.value}</h3>
                    <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
