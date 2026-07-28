'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { getAllProduk, seedProdukIfEmpty } from '@/lib/produk-store';
import type { ProdukItem } from '@/lib/produk-store';
import AnimateOnScroll from './AnimateOnScroll';
import ImageWithFallback from './ImageWithFallback';

export default function HomeProdukList({ fallbackData }: { fallbackData: any[] }) {
  const [produk, setProduk] = useState<ProdukItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    seedProdukIfEmpty().then(() => {
      getAllProduk().then(data => {
        setProduk(data.slice(0, 4));
        setMounted(true);
      });
    });
  }, []);

  // Use static fallback data until mounted to prevent hydration mismatch layout shifts
  const displayData = mounted ? produk : fallbackData.slice(0, 4);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {displayData.map((item, idx) => (
        <AnimateOnScroll key={item.id} delay={idx * 0.1}>
          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden group hover:-translate-y-2 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm flex flex-col h-full">
            <div className="relative h-56 bg-slate-800 p-4">
              <ImageWithFallback
                src={item.image}
                fallbackSrc="/images/placeholder.jpg"
                alt={item.name}
                className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700 shadow-xl"
              />
              <span className="absolute top-7 left-7 bg-black/60 backdrop-blur-md border border-white/10 text-white text-xs px-3 py-1.5 rounded-lg font-bold shadow-sm">
                {item.category}
              </span>
            </div>
            <div className="p-6 flex flex-col grow">
              <h3 className="font-bold text-white text-xl mb-2 line-clamp-1">{item.name}</h3>
              <p className="text-emerald-400 font-bold text-lg mb-6">{item.price}</p>
              <Link
                href="/belanja"
                className="mt-auto w-full text-center bg-white hover:bg-emerald-500 text-slate-900 hover:text-white py-3 rounded-xl text-sm font-bold transition-colors duration-300 flex items-center justify-center gap-2"
              >
                <ShoppingBag size={18} /> Detail Produk
              </Link>
            </div>
          </div>
        </AnimateOnScroll>
      ))}
    </div>
  );
}
