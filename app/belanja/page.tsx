'use client';

import { useState, useEffect } from 'react';
import { ShoppingBag, Search, Filter, X, Store, Eye } from 'lucide-react';
import PageHero from '../components/PageHero';
import AnimateOnScroll from '../components/AnimateOnScroll';
import ImageWithFallback from '../components/ImageWithFallback';
import { getAllProduk, seedProdukIfEmpty, type ProdukItem } from '@/lib/produk-store';

const categories = ['Semua', 'Makanan', 'Minuman', 'Makanan Ringan', 'Peternakan', 'Pertanian', 'Kerajinan'];

export default function BelanjaPage() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduk, setSelectedProduk] = useState<ProdukItem | null>(null);
  const [produkList, setProdukList] = useState<ProdukItem[]>([]);
  const [mounted, setMounted] = useState(false);

  // Load data from Supabase
  useEffect(() => {
    seedProdukIfEmpty().then(() => {
      getAllProduk().then(data => {
        setProdukList(data);
        setMounted(true);
      });
    });
  }, []);

  const filtered = produkList.filter((item) => {
    const matchCategory = activeCategory === 'Semua' || item.category === activeCategory;
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* ========== HERO ========== */}
      <div className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center max-w-3xl">
          <AnimateOnScroll>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-300 text-sm font-bold tracking-widest uppercase mb-6 shadow-xl">
              <Store size={16} /> Marketplace Desa
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg">
              Etalase <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">UMKM Lokal</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Katalog produk unggulan buatan warga Desa Sukalaksana. Lihat dan temukan produk lokal berkualitas dari UMKM desa kami.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-400 text-sm">
              <Eye size={14} /> Halaman ini bersifat katalog — hanya untuk melihat informasi produk
            </div>
          </AnimateOnScroll>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 -mt-16 relative z-20">
        <AnimateOnScroll delay={0.2}>
          {/* ========== SEARCH & FILTER (Glassmorphism) ========== */}
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-slate-200/50 border border-white p-6 md:p-8 mb-10">
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              {/* Search */}
              <div className="relative w-full lg:w-1/3">
                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari produk..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all text-slate-800 placeholder:text-slate-400 font-medium"
                />
              </div>

              {/* Category filter */}
              <div className="flex-1 overflow-x-auto pb-2 -mb-2 hide-scrollbar w-full">
                <div className="flex items-center gap-3">
                  <Filter size={18} className="text-slate-400 shrink-0 ml-2" />
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all shrink-0 border ${
                        activeCategory === cat
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-300 hover:text-emerald-600 hover:bg-emerald-50/50'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </AnimateOnScroll>

        {/* ========== PRODUCT COUNT ========== */}
        <AnimateOnScroll delay={0.3}>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-extrabold text-slate-800">
              {activeCategory === 'Semua' ? 'Semua Produk' : `Kategori: ${activeCategory}`}
            </h2>
            <p className="text-slate-500 text-sm font-medium bg-white px-4 py-1.5 rounded-full border border-slate-200 shadow-sm">
              <span className="text-slate-800 font-bold">{filtered.length}</span> Produk ditemukan
            </p>
          </div>
        </AnimateOnScroll>

        {/* ========== PRODUCT GRID ========== */}
        {filtered.length === 0 ? (
          <AnimateOnScroll delay={0.4}>
            <div className="text-center py-24 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag size={40} className="text-slate-300" />
              </div>
              <h3 className="text-2xl font-bold text-slate-700 mb-2">Produk tidak ditemukan</h3>
              <p className="text-slate-500">Coba gunakan kata kunci lain atau pilih kategori yang berbeda.</p>
            </div>
          </AnimateOnScroll>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filtered.map((item, idx) => (
              <AnimateOnScroll key={item.id} delay={idx * 0.1}>
                <div className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-emerald-900/5 hover:-translate-y-2 transition-all duration-500 flex flex-col h-full cursor-pointer">
                  <div className="relative h-60 overflow-hidden bg-slate-100 p-3">
                    <ImageWithFallback
                      src={item.image}
                      fallbackSrc="/images/placeholder.jpg"
                      alt={item.name}
                      className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-5 right-5 bg-white/90 backdrop-blur-md text-emerald-700 text-xs px-3 py-1.5 rounded-lg font-bold shadow-sm">
                      {item.category}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col grow relative">
                    <h3 className="font-extrabold text-slate-800 text-xl mb-2 line-clamp-1 group-hover:text-emerald-600 transition-colors">{item.name}</h3>
                    <p className="text-emerald-600 font-black text-lg mb-4">{item.price}</p>
                    
                    <div className="flex items-center gap-2 text-slate-500 text-sm mb-6 mt-auto">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                        <Store size={14} className="text-slate-600" />
                      </div>
                      <span className="truncate font-medium">{item.seller}</span>
                    </div>

                    <button
                      onClick={() => setSelectedProduk(item)}
                      className="w-full py-3 bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-slate-700 hover:text-emerald-700 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2"
                    >
                      <Eye size={16} /> Lihat Detail
                    </button>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        )}
      </div>

      {/* ========== PRODUCT DETAIL MODAL (Premium Glass) ========== */}
      {selectedProduk && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 lg:p-8" onClick={() => setSelectedProduk(null)}>
          <div
            className="bg-white rounded-[2.5rem] max-w-4xl w-full overflow-hidden shadow-2xl animate-fade-in-up flex flex-col md:flex-row relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProduk(null)}
              className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm text-slate-800 p-2.5 rounded-full hover:bg-white hover:scale-110 transition-all shadow-md"
            >
              <X size={20} />
            </button>
            
            {/* Image side */}
            <div className="w-full md:w-2/5 lg:w-1/2 h-64 md:h-auto relative bg-slate-100">
              <ImageWithFallback src={selectedProduk.image} fallbackSrc="/images/placeholder.jpg" alt={selectedProduk.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
            </div>

            {/* Content side */}
            <div className="w-full md:w-3/5 lg:w-1/2 p-8 lg:p-12 flex flex-col">
              <div className="inline-block bg-emerald-50 text-emerald-600 font-bold px-3 py-1 rounded-lg text-xs tracking-wider uppercase w-fit mb-4">
                {selectedProduk.category}
              </div>
              <h3 className="text-3xl lg:text-4xl font-extrabold text-slate-800 mb-2 leading-tight">{selectedProduk.name}</h3>
              <p className="text-emerald-600 font-black text-2xl lg:text-3xl mb-8">{selectedProduk.price}</p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="bg-white p-2 rounded-lg shadow-sm">
                    <Store size={20} className="text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Toko / Penjual</p>
                    <p className="font-bold text-slate-800">{selectedProduk.seller}</p>
                  </div>
                </div>
              </div>

              <div className="mb-8 grow">
                <p className="text-sm text-slate-400 font-bold uppercase tracking-wider mb-3">Deskripsi Produk</p>
                <p className="text-slate-600 leading-relaxed">{selectedProduk.description}</p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
                <p className="text-slate-500 text-sm">Halaman ini bersifat <span className="font-bold text-slate-700">katalog</span>. Untuk informasi lebih lanjut, silakan kunjungi langsung penjual.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
