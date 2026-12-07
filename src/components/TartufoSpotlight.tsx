import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {DISHES, formatINR, type Dish} from '../data/dishes';
import {CinematicSequenceCanvas} from './CinematicSequenceCanvas';
import {DishPlateVisual} from './DishPlateVisual';
import {FloatingIngredients} from './FloatingIngredients';

gsap.registerPlugin(ScrollTrigger);

interface TartufoSpotlightProps {
  onSeePlate: (dish: Dish) => void;
}

export function TartufoSpotlight({onSeePlate}: TartufoSpotlightProps) {
  const tartufo = DISHES.find((d) => d.id === 'tartufo')!;
  const sectionRef = useRef<HTMLElement | null>(null);
  const backdropWordRef = useRef<HTMLSpanElement | null>(null);
  const plateWrapRef = useRef<HTMLDivElement | null>(null);
  const [seqProgress, setSeqProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Scrub cinematic canvas image sequence across scroll
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => setSeqProgress(self.progress),
      });

      if (backdropWordRef.current) {
        gsap.fromTo(
          backdropWordRef.current,
          {xPercent: -6, scale: 0.96},
          {
            xPercent: 6,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      }

      if (plateWrapRef.current) {
        gsap.fromTo(
          plateWrapRef.current,
          {y: 36, rotate: -8},
          {
            y: -24,
            rotate: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tartufo"
      aria-label="Tartufo signature dish spotlight"
      style={{
        backgroundColor: tartufo.theme.bg,
        color: tartufo.theme.text,
      }}
      className="relative overflow-hidden py-16 sm:py-24"
    >
      {/* Pre-rendered 48-frame cinematic canvas environment scrubbed by scroll */}
      <CinematicSequenceCanvas progress={seqProgress} />

      {/* Oversized condensed backdrop title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center items-center overflow-hidden select-none z-[1]"
      >
        <span
          ref={backdropWordRef}
          style={{color: tartufo.theme.displayColor}}
          className="gpu-layer font-display font-black uppercase tracking-[-0.04em] leading-[0.82] whitespace-nowrap text-[clamp(5rem,21vw,18rem)] opacity-75"
        >
          {tartufo.name}
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        {/* Left Plate Visual with GPU Scroll Scrub */}
        <div className="lg:col-span-6 flex items-center justify-center">
          <div ref={plateWrapRef} className="relative gpu-layer">
            <FloatingIngredients dishId="tartufo" />
            <DishPlateVisual
              dish={tartufo}
              withPlatter
              sizeClass="w-72 h-72 sm:w-96 sm:h-96 lg:w-[420px] lg:h-[420px]"
            />
          </div>
        </div>

        {/* Right Spotlight Editorial Copy */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <div
            style={{color: tartufo.theme.mutedText}}
            className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] mb-4"
          >
            <span className="font-mono-tabular">06</span>
            <span aria-hidden="true">·</span>
            <span>Signature Plate</span>
            <span aria-hidden="true">·</span>
            <span>{tartufo.region}</span>
          </div>

          <h2 className="font-display font-black uppercase text-[clamp(2.75rem,5.5vw,4.75rem)] leading-[0.9] tracking-[-0.02em] text-balance mb-5">
            TARTUFO TAGLIOLINI.
          </h2>

          <p
            style={{color: tartufo.theme.mutedText}}
            className="text-base sm:text-lg leading-relaxed max-w-lg mb-8"
          >
            {tartufo.description}
          </p>

          {/* Specs row in tabular figures */}
          <div
            style={{borderColor: tartufo.theme.border}}
            className="w-full max-w-lg grid grid-cols-3 gap-4 py-5 border-y mb-8"
          >
            <div>
              <span
                style={{color: tartufo.theme.mutedText}}
                className="block text-[11px] uppercase tracking-[0.14em]"
              >
                Price
              </span>
              <span className="font-display font-black text-3xl sm:text-4xl font-mono-tabular">
                {formatINR(tartufo.price)}
              </span>
            </div>
            <div>
              <span
                style={{color: tartufo.theme.mutedText}}
                className="block text-[11px] uppercase tracking-[0.14em]"
              >
                Cook Time
              </span>
              <span className="font-display font-black text-3xl sm:text-4xl font-mono-tabular">
                {tartufo.cookTime}
              </span>
            </div>
            <div>
              <span
                style={{color: tartufo.theme.mutedText}}
                className="block text-[11px] uppercase tracking-[0.14em]"
              >
                Portion
              </span>
              <span className="font-display font-black text-3xl sm:text-4xl font-mono-tabular">
                {tartufo.weight}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSeePlate(tartufo)}
              style={{
                backgroundColor: tartufo.theme.ctaBg,
                color: tartufo.theme.ctaText,
              }}
              className="px-7 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.14em] hover:opacity-90 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer shadow-lg"
            >
              SEE THE PLATE
            </button>
            <span
              style={{color: tartufo.theme.mutedText}}
              className="text-xs uppercase tracking-[0.12em]"
            >
              Shaved tableside · Limited nightly harvest
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
