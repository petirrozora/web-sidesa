'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { FileText, Landmark } from 'lucide-react';

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(badgeRef.current, { y: -30, opacity: 0, duration: 0.8 })
        .from(titleRef.current, { y: 50, opacity: 0, duration: 1 }, '-=0.4')
        .from(descRef.current, { y: 30, opacity: 0, duration: 0.8 }, '-=0.5')
        .from(ctaRef.current, { y: 20, opacity: 0, duration: 0.6 }, '-=0.3')
        .from(scrollRef.current, { opacity: 0, duration: 1 }, '-=0.2');

      // Floating particle effects
      gsap.to('.hero-orb-1', {
        y: -40, x: 30, duration: 6, ease: 'sine.inOut', repeat: -1, yoyo: true,
      });
      gsap.to('.hero-orb-2', {
        y: 30, x: -20, duration: 8, ease: 'sine.inOut', repeat: -1, yoyo: true,
      });
      gsap.to('.hero-orb-3', {
        y: -20, x: -40, duration: 7, ease: 'sine.inOut', repeat: -1, yoyo: true,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-screen min-h-[650px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/pemandangan-desa.jpg"
          alt="Pemandangan Desa"
          className="w-full h-full object-cover brightness-[0.4]"
        />
      </div>
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 z-[1]" />

      {/* Floating orbs */}
      <div className="hero-orb-1 absolute top-20 left-20 w-40 h-40 bg-green-400/10 rounded-full blur-2xl z-[2]" />
      <div className="hero-orb-2 absolute bottom-32 right-16 w-60 h-60 bg-emerald-500/10 rounded-full blur-3xl z-[2]" />
      <div className="hero-orb-3 absolute top-1/3 right-1/4 w-32 h-32 bg-green-300/10 rounded-full blur-2xl z-[2]" />

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div ref={badgeRef} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-white/90 font-medium text-sm mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
          </span>
          Portal Resmi Desa Sukalaksana
        </div>
        <h1 ref={titleRef} className="text-4xl md:text-7xl font-bold mb-6 tracking-tight drop-shadow-2xl">
          Selamat Datang di <br />
          <span className="bg-gradient-to-r from-green-300 to-emerald-400 bg-clip-text text-transparent">
            Desa Sukalaksana
          </span>
        </h1>
        <p ref={descRef} className="text-lg md:text-xl mb-10 text-white/80 max-w-2xl mx-auto drop-shadow-md leading-relaxed">
          Mewujudkan pelayanan publik yang transparan, akuntabel, dan inovatif untuk masyarakat Desa Sukalaksana.
        </p>
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/profil"
            className="px-8 py-4 bg-green-600 hover:bg-green-700 rounded-full font-semibold transition-all shadow-xl shadow-green-900/30 hover:scale-105 transform duration-200 flex items-center justify-center gap-2"
          >
            <Landmark size={20} /> Profil Desa
          </Link>
          <Link
            href="/layanan"
            className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/25 hover:bg-white/20 rounded-full font-semibold transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <FileText size={20} /> Layanan Surat
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 rounded-full bg-white/60 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
