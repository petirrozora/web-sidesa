import { Calendar, Target, CircleCheck, MapPin, ArrowRight, Quote } from 'lucide-react';
import PageHero from '../components/PageHero';
import AnimateOnScroll from '../components/AnimateOnScroll';
import ImageWithFallback from '../components/ImageWithFallback';
import { getPerangkatDesa } from '@/lib/data';

export default async function ProfilPage() {
  const perangkat = await getPerangkatDesa();

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <PageHero
        badge="Profil Desa"
        title="Mengenal Desa Sukalaksana"
        description="Sebuah desa yang asri, mandiri, dan menjunjung tinggi nilai gotong royong di Kecamatan Sukakarya, Kabupaten Bekasi."
      />

      {/* ========== SEJARAH DESA (Modern Asymmetrical) ========== */}
      <section className="container mx-auto px-4 lg:px-8 -mt-24 relative z-20 mb-28">
        <AnimateOnScroll delay={0.2}>
          <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl shadow-slate-200/50 overflow-hidden border border-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0 p-4 lg:p-4">
              {/* Image Section */}
              <div className="relative h-[400px] lg:h-[600px] rounded-[2rem] overflow-hidden group">
                <div className="absolute inset-0 bg-green-900/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img
                  src="/images/sejarah-desa.jpg"
                  alt="Suasana Desa Sukalaksana"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating Year Badge */}
                <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl z-20 border border-white">
                  <p className="text-xs text-slate-500 uppercase font-extrabold tracking-widest mb-1">Tahun Berdiri</p>
                  <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400">1985</p>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 md:p-12 lg:p-16 flex flex-col justify-center">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-600 text-xs font-bold tracking-widest uppercase mb-8 w-fit">
                  <Calendar size={14} /> Cerita Kami
                </span>
                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-8 leading-tight">
                  Sejarah <span className="text-emerald-600">Desa</span>
                </h2>
                <div className="space-y-6">
                  <p className="text-lg text-slate-600 leading-relaxed font-medium">
                    Desa Sukalaksana merupakan salah satu desa yang berada di wilayah Kecamatan Sukakarya, Kabupaten Bekasi. Nama <strong className="text-slate-800">"Sukalaksana"</strong> sendiri diambil dari filosofi masyarakat terdahulu yang memiliki arti <em>"Suka Melaksanakan"</em> kebaikan dan pembangunan demi kemajuan bersama.
                  </p>
                  <p className="text-slate-500 leading-relaxed">
                    Sejak awal berdirinya, desa ini dikenal dengan lahan pertaniannya yang subur dan masyarakatnya yang mayoritas bermatapencaharian sebagai petani. Seiring berjalannya waktu, Desa Sukalaksana terus bertransformasi menjadi desa yang tidak hanya mengandalkan sektor agraris, tetapi juga mulai mengembangkan potensi UMKM dan pelayanan publik berbasis digital.
                  </p>
                </div>
                
                <div className="mt-12 pt-8 border-t border-slate-100 flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center p-1 border-2 border-emerald-500 border-dashed">
                    <img
                      src="/images/kades.jpg"
                      alt="Kepala Desa"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div>
                    <p className="font-extrabold text-slate-800 text-xl">H. Tamin Komarudin</p>
                    <p className="text-sm text-emerald-600 font-bold mt-1 tracking-wide">Kepala Desa Saat Ini</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      </section>

      {/* ========== VISI MISI (Gradient Mesh & Glass) ========== */}
      <section className="container mx-auto px-4 lg:px-8 mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Visi */}
          <AnimateOnScroll delay={0.3} className="lg:col-span-5 h-full">
            <div className="relative bg-slate-900 text-white p-10 md:p-14 rounded-[2.5rem] h-full flex flex-col justify-center overflow-hidden group">
              {/* Animated mesh gradients */}
              <div className="absolute inset-0 opacity-40 mix-blend-screen bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-[80px] group-hover:scale-150 transition-transform duration-1000 opacity-50" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600 rounded-full blur-[80px] group-hover:scale-150 transition-transform duration-1000 opacity-50" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20">
                  <Target size={28} className="text-emerald-300" />
                </div>
                <h3 className="text-sm font-bold tracking-widest text-emerald-400 uppercase mb-4">
                  Visi Desa
                </h3>
                <h4 className="text-3xl md:text-4xl font-extrabold leading-tight mb-8">
                  <Quote className="inline-block text-white/20 w-8 h-8 -mt-4 mr-2" />
                  Terwujudnya Desa Sukalaksana yang Maju, Mandiri, Sejahtera, dan Religius.
                </h4>
                <div className="w-16 h-1.5 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full" />
              </div>
            </div>
          </AnimateOnScroll>

          {/* Misi */}
          <AnimateOnScroll delay={0.4} className="lg:col-span-7 h-full">
            <div className="bg-white p-10 md:p-14 rounded-[2.5rem] border border-slate-200 h-full shadow-xl shadow-slate-200/40">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-14 h-14 bg-slate-50 text-slate-800 rounded-2xl flex items-center justify-center shadow-sm">
                  <Target size={28} />
                </div>
                <h3 className="text-3xl font-extrabold text-slate-800">Misi Pembangunan</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  'Mewujudkan pemerintahan desa yang jujur, transparan, dan berwibawa.',
                  'Meningkatkan kualitas pelayanan publik yang cepat dan mudah.',
                  'Mengembangkan perekonomian desa melalui BUMDes dan UMKM.',
                  'Meningkatkan kualitas infrastruktur dan sarana prasarana desa.',
                  'Melestarikan nilai-nilai budaya dan kearifan lokal.',
                  'Meningkatkan kualitas sumber daya manusia melalui pendidikan dan kesehatan.',
                ].map((misi, idx) => (
                  <div key={idx} className="group flex gap-4 items-start p-6 bg-slate-50 hover:bg-emerald-50 rounded-2xl transition-colors duration-300 border border-transparent hover:border-emerald-100">
                    <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0 text-emerald-500 group-hover:scale-110 transition-transform">
                      {idx + 1}
                    </div>
                    <p className="text-slate-600 font-medium leading-relaxed">{misi}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ========== GAMBARAN WILAYAH ========== */}
      <section className="bg-gradient-to-b from-slate-100 to-white py-28 mb-20 relative overflow-hidden">
        {/* Deco lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-slate-800 mb-4">Gambaran Umum Wilayah</h2>
            <p className="text-slate-500 text-lg">Data geografis berdasarkan statistik kecamatan terbaru tahun 2024.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: MapPin, label: 'Luas Wilayah', value: '7,01 km²' },
              { icon: ArrowRight, label: 'Jarak ke Kecamatan', value: '6 km' },
              { icon: ArrowRight, label: 'Jarak ke Kabupaten', value: '30 km' },
              { icon: MapPin, label: 'Status Wilayah', value: 'Bukan Tepi Laut' },
            ].map((item, idx) => (
              <AnimateOnScroll key={idx} delay={idx * 0.1}>
                <div className="bg-white p-8 rounded-[2rem] shadow-lg shadow-slate-200/40 border border-white text-center hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-emerald-50 to-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-emerald-100">
                    <item.icon size={28} />
                  </div>
                  <h4 className="text-2xl lg:text-3xl font-extrabold text-slate-800 mb-2">{item.value}</h4>
                  <p className="text-xs lg:text-sm text-slate-500 font-bold uppercase tracking-widest">{item.label}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PERANGKAT DESA (Premium Cards) ========== */}
      <section className="container mx-auto px-4 lg:px-8 mb-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-extrabold text-slate-800 mb-4">Struktur Perangkat Desa</h2>
          <p className="text-slate-500 text-lg">Para pelayan masyarakat yang berdedikasi membangun Desa Sukalaksana.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {perangkat.map((person, idx) => (
            <AnimateOnScroll key={person.id} delay={idx * 0.1}>
              <div className="group relative h-[420px] rounded-[2rem] overflow-hidden shadow-lg bg-slate-100 cursor-pointer">
                <ImageWithFallback
                  src={person.image}
                  fallbackSrc="/images/placeholder.jpg"
                  alt={person.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 absolute inset-0"
                />
                
                {/* Gradient overlays for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                <div className="absolute inset-0 bg-emerald-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay" />

                <div className="absolute bottom-0 left-0 w-full p-8 text-white transform transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="inline-block bg-white/20 backdrop-blur-md border border-white/20 text-[11px] font-extrabold tracking-widest px-3 py-1.5 rounded-lg mb-3 uppercase shadow-sm">
                    {person.position}
                  </div>
                  <h3 className="text-2xl font-bold leading-tight mb-1 group-hover:text-emerald-300 transition-colors">{person.name}</h3>
                  {person.period && (
                    <p className="text-white/60 text-sm font-medium">{person.period}</p>
                  )}
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
}
