'use client';

import { useState, useEffect } from 'react';
import { Users, FileText, ShoppingBag, Eye, TrendingUp } from 'lucide-react';
import { getAllBerita, seedBeritaIfEmpty } from '@/lib/berita-store';
import { getAllProduk, seedProdukIfEmpty } from '@/lib/produk-store';
import { getAllActivity, formatTimeAgo, getActivityIcon, getActivityColor, type ActivityItem } from '@/lib/activity-store';

export default function AdminDashboard() {
  const [beritaCount, setBeritaCount] = useState(0);
  const [produkCount, setProdukCount] = useState(0);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [mounted, setMounted] = useState(false);

  const loadData = async () => {
    const [berita, produk, acts] = await Promise.all([
      getAllBerita(),
      getAllProduk(),
      getAllActivity(),
    ]);
    setBeritaCount(berita.length);
    setProdukCount(produk.length);
    setActivities(acts.slice(0, 10));
    setMounted(true);
  };

  useEffect(() => {
    const init = async () => {
      await Promise.all([seedBeritaIfEmpty(), seedProdukIfEmpty()]);
      await loadData();
    };
    init();
  }, []);

  // Refresh data every 10 seconds for realtime feel
  useEffect(() => {
    if (!mounted) return;
    const interval = setInterval(() => {
      loadData();
    }, 10000);
    return () => clearInterval(interval);
  }, [mounted]);

  const stats = [
    { title: 'Total Penduduk', value: '7.472', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', iconBg: 'bg-blue-100' },
    { title: 'Total Berita', value: mounted ? beritaCount.toString() : '...', icon: FileText, color: 'text-green-600', bg: 'bg-green-50', iconBg: 'bg-green-100' },
    { title: 'Produk UMKM', value: mounted ? produkCount.toString() : '...', icon: ShoppingBag, color: 'text-orange-600', bg: 'bg-orange-50', iconBg: 'bg-orange-100' },
    { title: 'Pengunjung Bulan Ini', value: '14', icon: Eye, color: 'text-purple-600', bg: 'bg-purple-50', iconBg: 'bg-purple-100' },
  ];

  return (
    <div>
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-1 md:mb-2">Dashboard</h1>
        <p className="text-slate-500 text-sm md:text-base">Selamat datang kembali di panel administrasi Desa Sukalaksana.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 border border-slate-100 shadow-sm flex items-center gap-3 md:gap-4 hover:shadow-md transition-shadow">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${stat.bg}`}>
              <stat.icon className={`w-7 h-7 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.title}</p>
              <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl md:rounded-2xl p-4 md:p-8 border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-800">Aktivitas Terbaru</h2>
          {mounted && activities.length > 0 && (
            <span className="flex items-center gap-1.5 text-xs font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Realtime
            </span>
          )}
        </div>

        {mounted && activities.length > 0 ? (
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4 pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-lg ${getActivityColor(activity.type)}`}>
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-slate-800 font-medium mb-0.5 truncate">{activity.title}</p>
                  <p className="text-sm text-slate-500 truncate">{activity.description}</p>
                </div>
                <span className="text-xs text-slate-400 whitespace-nowrap shrink-0 mt-0.5">
                  {formatTimeAgo(activity.timestamp)}
                </span>
              </div>
            ))}
          </div>
        ) : mounted ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp size={28} className="text-slate-300" />
            </div>
            <p className="text-slate-500 font-medium">Belum ada aktivitas tercatat.</p>
            <p className="text-sm text-slate-400 mt-1">Aktivitas akan muncul saat Anda mengelola konten.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start gap-4 pb-4 border-b border-slate-50 last:border-0 animate-pulse">
                <div className="w-10 h-10 rounded-full bg-slate-100 shrink-0" />
                <div className="flex-1">
                  <div className="h-4 bg-slate-100 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-slate-50 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
