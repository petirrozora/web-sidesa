'use client';

import { useEffect, useRef, ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimateOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
}

export default function AnimateOnScroll({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const fromVars: gsap.TweenVars = {
      opacity: 0,
      duration: 1,
      delay,
      ease: 'power3.out',
    };

    switch (direction) {
      case 'up':
        fromVars.y = 60;
        break;
      case 'left':
        fromVars.x = -60;
        break;
      case 'right':
        fromVars.x = 60;
        break;
      case 'scale':
        fromVars.scale = 0.8;
        break;
    }

    const ctx = gsap.context(() => {
      gsap.from(element, {
        ...fromVars,
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => ctx.revert();
  }, [delay, direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
