'use client';

import { useEffect, useState, useRef } from 'react';
import { Users, Map, TrendingUp, MapPin, ArrowUpRight, House, Zap } from 'lucide-react';
import PageHero from '../components/PageHero';
import AnimateOnScroll from '../components/AnimateOnScroll';
import { fallbackStatistik, type Statistik } from '@/lib/data';

function AnimatedCounter({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = performance.now();
          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(target * easeOut));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count.toLocaleString('id-ID')}</span>;
}

export default function InfoGrafisPage() {
  const stats = fallbackStatistik;

  const totalPenduduk = stats.filter(s => s.category === 'gender').reduce((acc, s) => acc + s.value, 0);
  const luasWilayah = stats.find(s => s.label.includes('Luas'))?.value || 7;
  const kepadatan = luasWilayah > 0 ? Math.round(totalPenduduk / luasWilayah) : 0;
  const lakiLaki = stats.find(s => s.label === 'Laki-laki')?.value || 0;
  const perempuan = stats.find(s => s.label === 'Perempuan')?.value || 0;
  const kepalaKeluarga = stats.find(s => s.label === 'Kepala Keluarga')?.value || 0;
  const lakiPersen = totalPenduduk > 0 ? ((lakiLaki / totalPenduduk) * 100).toFixed(1) : '0';
  const perempuanPersen = totalPenduduk > 0 ? ((perempuan / totalPenduduk) * 100).toFixed(1) : '0';

  const wilayah = stats.filter(s => s.category === 'wilayah');
  const sarana = stats.filter(s => s.category === 'sarana');
  const ekonomi = stats.filter(s => s.category === 'ekonomi');

  const [barWidth, setBarWidth] = useState({ laki: '0%', perempuan: '0%' });

  useEffect(() => {
    const timer = setTimeout(() => {
      setBarWidth({
        laki: `${lakiPersen}%`,
        perempuan: `${perempuanPersen}%`,
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [lakiPersen, perempuanPersen]);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <PageHero
        badge="Data & Statistik"
        title="Info Grafis Desa"
        description="Data statistik perkembangan Desa Sukalaksana yang transparan dan akurat."
      />

      <div className="container mx-auto px-4 lg:px-8 -mt-16 relative z-20 space-y-16">
        {/* ========== TOP STAT CARDS ========== */}
        <AnimateOnScroll>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Users, label: 'Total Penduduk', value: totalPenduduk, unit: 'Jiwa', color: 'border-blue-500', iconBg: 'bg-blue-50 text-blue-600' },
            { icon: Map, label: 'Luas Wilayah', value: luasWilayah, unit: 'Kilometer Persegi', color: 'border-emerald-500', iconBg: 'bg-emerald-50 text-emerald-600' },
            { icon: TrendingUp, label: 'Kepadatan', value: kepadatan, unit: 'Jiwa / km²', color: 'border-orange-500', iconBg: 'bg-orange-50 text-orange-600' },
          ].map((card, idx) => (
            <div
              key={idx}
              className={`bg-white p-8 rounded-2xl shadow-xl border-b-4 ${card.color} hover:shadow-2xl transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`p-3 ${card.iconBg} rounded-xl`}>
                  <card.icon size={32} />
                </div>
                <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">{card.label}</p>
              </div>
              <h3 className="text-5xl font-bold text-slate-800">
                <AnimatedCounter target={card.value} />
              </h3>
              <p className="text-sm text-slate-400 mt-2">{card.unit}</p>
            </div>
          ))}
        </div>
        </AnimateOnScroll>

        {/* ========== DEMOGRAFI ========== */}
        <AnimateOnScroll delay={0.15}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Demografi Penduduk</h2>
            <div className="space-y-6">
              {/* Laki-laki */}
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition">
                <div className="flex justify-between mb-3">
                  <span className="font-bold text-slate-700 flex items-center gap-2">
                    <Users size={18} className="text-blue-500" />
                    Laki-laki
                  </span>
                  <span className="font-bold text-2xl text-slate-800">
                    <AnimatedCounter target={lakiLaki} />
                    <span className="text-xs text-slate-400 font-normal ml-1">Jiwa</span>
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full progress-bar"
                    style={{ width: barWidth.laki }}
                  />
                </div>
                <p className="text-right text-xs text-slate-400 mt-2">{lakiPersen}%</p>
              </div>

              {/* Perempuan */}
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition">
                <div className="flex justify-between mb-3">
                  <span className="font-bold text-slate-700 flex items-center gap-2">
                    <Users size={18} className="text-pink-500" />
                    Perempuan
                  </span>
                  <span className="font-bold text-2xl text-slate-800">
                    <AnimatedCounter target={perempuan} />
                    <span className="text-xs text-slate-400 font-normal ml-1">Jiwa</span>
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-full progress-bar"
                    style={{ width: barWidth.perempuan }}
                  />
                </div>
                <p className="text-right text-xs text-slate-400 mt-2">{perempuanPersen}%</p>
              </div>

              {/* Kepala Keluarga */}
              <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition">
                <div className="flex justify-between mb-3">
                  <span className="font-bold text-slate-700 flex items-center gap-2">
                    <House size={18} className="text-emerald-500" />
                    Kepala Keluarga
                  </span>
                  <span className="font-bold text-2xl text-slate-800">
                    <AnimatedCounter target={kepalaKeluarga} />
                    <span className="text-xs text-slate-400 font-normal ml-1">KK</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl group">
            <img
              src="/images/warga-desa.jpeg"
              alt="Warga Desa"
              className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-green-900/80 to-transparent" />
            <div className="absolute bottom-6 left-6 text-white max-w-sm">
              <p className="font-bold text-lg">Desa Sukalaksana</p>
              <p className="text-sm text-green-100">
                Masyarakat yang rukun, damai, dan saling gotong royong membangun desa.
              </p>
            </div>
          </div>
        </div>
        </AnimateOnScroll>

        {/* ========== WILAYAH STATS ========== */}
        <AnimateOnScroll delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {wilayah.map((item, idx) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-green-50 text-green-600 rounded-lg">
                  <MapPin size={24} />
                </div>
                <ArrowUpRight size={20} className="text-slate-300" />
              </div>
              <h3 className="text-3xl font-bold text-slate-800 mb-1">
                <AnimatedCounter target={item.value} />
              </h3>
              <p className="text-slate-500 text-sm font-medium">{item.label}</p>
            </div>
          ))}
        </div>
        </AnimateOnScroll>

        {/* ========== PETA LOKASI KANTOR DESA ========== */}
        <AnimateOnScroll delay={0.1}>
        <div className="pb-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <MapPin size={28} />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-800">Lokasi Kantor Desa</h2>
              <p className="text-slate-500 text-sm">Kantor Pemerintah Desa Sukalaksana, Kec. Sukakarya, Kab. Bekasi</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Map */}
            <div className="lg:col-span-2 rounded-2xl overflow-hidden shadow-xl border border-slate-200 h-[400px] lg:h-[450px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.4831875709574!2d107.21053057475005!3d-6.163568293823685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6980d8a97f153f%3A0xd5e65032abc66f10!2sKantor%20Desa%20Sukalaksana!5e1!3m2!1sid!2sid!4v1784352039534!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Kantor Desa Sukalaksana"
              />
            </div>

            {/* Info Cards */}
            <div className="space-y-4">
              {[
                { icon: '🏛️', title: 'Alamat', desc: 'Jl. Balai Desa No. 1, Desa Sukalaksana, Kec. Sukakarya, Kab. Bekasi, Jawa Barat' },
                { icon: '🕐', title: 'Jam Operasional', desc: 'Senin – Jumat: 08:00 – 15:00 WIB' },
                { icon: '📞', title: 'Telepon', desc: '(021) 123-4567' },
                { icon: '📧', title: 'Email', desc: 'admin@desadigital.id' },
              ].map((info, i) => (
                <div key={i} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition flex items-start gap-4">
                  <span className="text-2xl shrink-0">{info.icon}</span>
                  <div>
                    <p className="font-bold text-slate-800 text-sm">{info.title}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{info.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        </AnimateOnScroll>

        {/* ========== PETA WILAYAH DESA ========== */}
        <AnimateOnScroll delay={0.1}>
        <div className="pb-12">
          <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 rounded-3xl overflow-hidden shadow-2xl relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay" />
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 p-8 md:p-12">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                  <Map size={28} className="text-emerald-400" />
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white">Wilayah Desa Sukalaksana</h2>
                  <p className="text-slate-400 text-sm">Batas-batas wilayah administrasi desa</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Map */}
                <div className="lg:col-span-2 rounded-2xl overflow-hidden border border-white/10 h-[350px] lg:h-[400px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30164.323933832915!2d107.18747519025756!3d-6.155499555214445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6980da9b1c1faf%3A0x539d2fa72598e71a!2sSukalaksana%2C%20Kec.%20Sukakarya%2C%20Kabupaten%20Bekasi%2C%20Jawa%20Barat!5e1!3m2!1sid!2sid!4v1784351878160!5m2!1sid!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Wilayah Desa Sukalaksana"
                  />
                </div>

                {/* Boundary Info */}
                <div className="space-y-4">
                  <h3 className="text-white font-bold text-lg mb-2">Batas Wilayah</h3>
                  {[
                    { direction: 'Utara', neighbor: 'Desa Sukakarsa', color: 'from-blue-500 to-blue-600' },
                    { direction: 'Selatan', neighbor: 'Desa Sukamakmur', color: 'from-emerald-500 to-emerald-600' },
                    { direction: 'Timur', neighbor: 'Desa Karangreja', color: 'from-orange-500 to-orange-600' },
                    { direction: 'Barat', neighbor: 'Desa Sukajadi', color: 'from-purple-500 to-purple-600' },
                  ].map((b, i) => (
                    <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 hover:bg-white/10 transition flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${b.color} flex items-center justify-center text-white text-xs font-bold shadow-lg`}>
                        {b.direction[0]}
                      </div>
                      <div>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">{b.direction}</p>
                        <p className="text-white font-semibold">{b.neighbor}</p>
                      </div>
                    </div>
                  ))}

                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-5 mt-6">
                    <p className="text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">Luas Wilayah</p>
                    <p className="text-white text-3xl font-bold">7.01 <span className="text-lg text-slate-400 font-normal">km²</span></p>
                    <p className="text-emerald-400/60 text-xs mt-1">7 RW · 16 RT</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </AnimateOnScroll>
      </div>
    </div>
  );
}
