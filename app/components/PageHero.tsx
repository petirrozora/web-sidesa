'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import AnimateOnScroll from './AnimateOnScroll';

interface PageHeroProps {
  badge: string;
  title: string;
  description: string;
}

export default function PageHero({ badge, title, description }: PageHeroProps) {
  const orbRef1 = useRef<HTMLDivElement>(null);
  const orbRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (orbRef1.current) {
        gsap.to(orbRef1.current, {
          y: -30,
          x: 20,
          duration: 4,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      }
      if (orbRef2.current) {
        gsap.to(orbRef2.current, {
          y: 20,
          x: -15,
          duration: 5,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-green-900 text-white pt-32 pb-24 px-4 relative overflow-hidden">
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      {/* Animated gradient orbs */}
      <div ref={orbRef1} className="absolute top-0 right-0 w-96 h-96 bg-green-400/10 rounded-full blur-3xl -mr-48 -mt-48" />
      <div ref={orbRef2} className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-400/10 rounded-full blur-3xl -ml-36 -mb-36" />

      <div className="container mx-auto text-center relative z-10">
        <AnimateOnScroll direction="scale">
          <span className="inline-block py-1.5 px-4 rounded-full bg-green-800/80 text-green-200 text-sm font-semibold mb-5 border border-green-700/50 backdrop-blur-sm">
            {badge}
          </span>
        </AnimateOnScroll>
        <AnimateOnScroll delay={0.1}>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">{title}</h1>
        </AnimateOnScroll>
        <AnimateOnScroll delay={0.2}>
          <p className="text-green-100/90 max-w-3xl mx-auto text-lg leading-relaxed">{description}</p>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
