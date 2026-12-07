import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pillarsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion || !sectionRef.current || !pillarsRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        pillarsRef.current!.children,
        {y: 26, opacity: 0},
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About Volta Pasta Kitchen"
      className="bg-[#FAF7F2] text-[#161412] py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-600 mb-3">
            05 · The Kitchen Philosophy
          </p>
          <h2 className="font-display font-black uppercase text-[clamp(2.5rem,4.5vw,4rem)] leading-[0.9] tracking-[-0.02em] text-balance">
            ONE DOUGH AT DAWN. SIX PLATES BY NIGHT.
          </h2>
        </div>

        <div
          ref={pillarsRef}
          className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t lg:border-t-0 lg:border-l border-black/10 pt-8 lg:pt-0 lg:pl-12"
        >
          <div className="gpu-layer">
            <h3 className="font-display font-bold uppercase text-2xl tracking-tight mb-2">
              01. Bronze &amp; Semolina
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-neutral-700">
              Every morning at six, Sicilian durum wheat semolina and deep
              amber pasture yolks are extruded through vintage bronze dies for a
              porous surface that clings to sauce.
            </p>
          </div>
          <div className="gpu-layer">
            <h3 className="font-display font-bold uppercase text-2xl tracking-tight mb-2">
              02. Restrained Menu
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-neutral-700">
              Instead of twenty distracted options, VOLTA commits to six
              regional pasta plates—each tuned to its own heat, timing, and
              exact gram portion.
            </p>
          </div>
          <div className="gpu-layer sm:col-span-2 pt-6 border-t border-black/10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5">
            <div>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                Daily Service
              </span>
              <span className="font-mono-tabular text-sm font-semibold">
                Tue–Sun · 18:00 – 23:30
              </span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                Address
              </span>
              <span className="text-sm font-semibold">
                69, Laxmi Enclave, Dakoli, Zirakpur
              </span>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                Contact Number
              </span>
              <a
                href="tel:+918847374914"
                className="font-mono-tabular text-sm font-semibold hover:underline underline-offset-4"
              >
                +91-8847374914
              </a>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                Email
              </span>
              <a
                href="mailto:joshianupam32@gmail.com"
                className="text-sm font-semibold hover:underline underline-offset-4 break-all"
              >
                joshianupam32@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
