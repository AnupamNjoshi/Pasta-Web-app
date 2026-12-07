import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {RotateCcw, RotateCw} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {DISHES, formatINR, type Dish} from '../data/dishes';
import {DishPlateVisual} from './DishPlateVisual';
import {ThreeLaTavolaCanvas} from './ThreeLaTavolaCanvas';

gsap.registerPlugin(ScrollTrigger);

interface LaTavolaSectionProps {
  onSeePlate: (dish: Dish) => void;
}

export function LaTavolaSection({onSeePlate}: LaTavolaSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  // Cumulative steps allow smooth continuous rotation without snapping backward across 0/360
  const [cumulativeSteps, setCumulativeSteps] = useState(0);
  const [use2dFallback, setUse2dFallback] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const bgWordRef = useRef<HTMLSpanElement | null>(null);

  const count = DISHES.length;
  const stepAngle = 360 / count; // 60deg per bowl
  const activeDish = DISHES[activeIndex];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion || !sectionRef.current || !bgWordRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgWordRef.current,
        {yPercent: 10, scale: 0.94},
        {
          yPercent: -10,
          scale: 1.03,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const rotateToIndex = (targetIndex: number) => {
    const normalizedTarget = ((targetIndex % count) + count) % count;
    let delta = normalizedTarget - activeIndex;
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;
    setActiveIndex(normalizedTarget);
    setCumulativeSteps((prev) => prev + delta);
  };

  const handlePrev = () => {
    const nextIdx = (activeIndex - 1 + count) % count;
    setActiveIndex(nextIdx);
    setCumulativeSteps((prev) => prev - 1);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % count;
    setActiveIndex(nextIdx);
    setCumulativeSteps((prev) => prev + 1);
  };

  const tableRotationDeg = -cumulativeSteps * stepAngle;

  return (
    <section
      ref={sectionRef}
      id="la-tavola"
      aria-label="La Tavola interactive 3D rotating table"
      className="relative overflow-hidden bg-[#F3EDE2] text-[#161412] py-16 sm:py-24 border-y border-black/10"
    >
      {/* Giant Background Display Word: TAVOLA (GSAP scrubbed) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center items-center overflow-hidden select-none z-0"
      >
        <span
          ref={bgWordRef}
          className="gpu-layer font-display font-black uppercase tracking-[-0.04em] leading-[0.82] whitespace-nowrap text-[clamp(5.5rem,23vw,20rem)] text-[#E5DCCD]"
        >
          TAVOLA
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Kicker */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-black/10 mb-10 sm:mb-14">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-700">
            <span>LA TAVOLA</span>
            <span aria-hidden="true">·</span>
            <span>ALL EXPERIENCES</span>
          </div>
          <span className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-neutral-600">
            Click or swipe any 3D bowl to turn the table
          </span>
        </div>

        {/* 3-Column Editorial + Interactive 3D Three.js Turntable + Spec Callouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
          {/* Left Column Copy & Turntable Controls */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <h2 className="font-display font-black uppercase text-[clamp(2.5rem,4vw,3.75rem)] leading-[0.9] tracking-[-0.02em] text-balance mb-3">
              ORDER FOR THE TABLE.
            </h2>
            <p className="font-display font-bold uppercase text-2xl sm:text-3xl text-neutral-700 tracking-tight mb-5">
              Everything turns.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-neutral-700 mb-7 max-w-xs">
              All six pasta worlds share one hand-turned oak lazy susan. Click
              any stoneware bowl or drag horizontally to inspect timing and
              weight.
            </p>

            {/* Rotation Controls */}
            <div className="flex items-center gap-2.5 mb-6">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Turn table counter-clockwise"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-black/20 bg-white/80 hover:bg-white text-xs font-bold uppercase tracking-[0.12em] transition-colors min-h-[44px] cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Turn table clockwise"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#161412] text-[#FAF7F2] hover:bg-neutral-800 text-xs font-bold uppercase tracking-[0.12em] transition-colors min-h-[44px] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Next</span>
                <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Quick Dish Index Selectors */}
            <div className="grid grid-cols-3 gap-1.5 w-full max-w-xs">
              {DISHES.map((dish, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => rotateToIndex(idx)}
                    className={`px-2.5 py-2 rounded-lg text-[11px] font-bold uppercase tracking-[0.08em] text-left transition-colors min-h-[38px] cursor-pointer whitespace-nowrap truncate ${
                      isSelected
                        ? 'bg-[#161412] text-[#FAF7F2]'
                        : 'bg-white/75 text-neutral-800 hover:bg-white'
                    }`}
                  >
                    <span className="font-mono-tabular opacity-65 mr-1">
                      {dish.index}
                    </span>
                    {dish.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Column: Interactive Three.js 3D Lazy-Susan (with 2D CSS fallback) */}
          <div className="lg:col-span-6 flex items-center justify-center py-2 sm:py-4">
            <div className="relative w-full max-w-[520px] aspect-square flex items-center justify-center">
              {!use2dFallback ? (
                <ThreeLaTavolaCanvas
                  activeIndex={activeIndex}
                  cumulativeSteps={cumulativeSteps}
                  onSelectIndex={rotateToIndex}
                  onFallback={() => setUse2dFallback(true)}
                />
              ) : (
                <div
                  style={{transform: `rotate(${tableRotationDeg}deg)`}}
                  className="gpu-layer relative w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full wood-rim-bevel p-[2.8%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_32px_70px_-15px_rgba(24,14,5,0.45)]"
                >
                  <div className="relative w-full h-full rounded-full wood-platter-surface flex items-center justify-center">
                    <div className="w-[28%] h-[28%] rounded-full border border-amber-200/25 bg-[#5d3716]/75 shadow-inner flex flex-col items-center justify-center text-center select-none">
                      <span
                        style={{transform: `rotate(${-tableRotationDeg}deg)`}}
                        className="font-display font-black text-xl sm:text-2xl tracking-wider uppercase text-amber-100/90 transition-transform duration-700"
                      >
                        VOLTA
                      </span>
                    </div>
                    {DISHES.map((dish, idx) => {
                      const angleDeg = 90 + idx * stepAngle;
                      const angleRad = (angleDeg * Math.PI) / 180;
                      const radiusPercent = 34;
                      const leftPercent =
                        50 + radiusPercent * Math.cos(angleRad);
                      const topPercent =
                        50 + radiusPercent * Math.sin(angleRad);
                      const isFocused = idx === activeIndex;

                      return (
                        <button
                          key={dish.id}
                          type="button"
                          onClick={() => rotateToIndex(idx)}
                          aria-label={`Select ${dish.name} on table`}
                          aria-pressed={isFocused}
                          style={{
                            left: `${leftPercent}%`,
                            top: `${topPercent}%`,
                            transform: `translate(-50%, -50%) rotate(${-tableRotationDeg}deg) scale(${
                              isFocused ? 1.2 : 0.92
                            })`,
                          }}
                          className={`absolute z-20 rounded-full transition-all duration-700 cursor-pointer ${
                            isFocused
                              ? 'ring-4 ring-[#FAF7F2] shadow-2xl z-30'
                              : 'opacity-90 hover:opacity-100 shadow-lg'
                          }`}
                        >
                          <DishPlateVisual
                            dish={dish}
                            sizeClass="w-[74px] h-[74px] sm:w-[104px] sm:h-[104px]"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Bottom Center Focus Readout */}
              <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 z-20">
                <span className="px-3.5 py-1 rounded-full bg-[#161412] text-[#FAF7F2] text-[10px] font-mono-tabular font-semibold uppercase tracking-[0.16em] shadow-md">
                  Focus · {activeDish.index} {activeDish.name}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Spec Callouts */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDish.id}
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -8}}
                transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                className="w-full"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-600 mb-2">
                  <span className="font-mono-tabular">{activeDish.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeDish.region}</span>
                </div>

                <h3 className="font-display font-black uppercase text-4xl sm:text-5xl leading-[0.9] tracking-tight mb-1">
                  {activeDish.name}
                </h3>
                <p className="text-sm font-medium text-neutral-700 mb-6">
                  {activeDish.italianTitle}
                </p>

                {/* Tabular Timing & Weight Spec Callouts */}
                <div className="grid grid-cols-3 gap-3 py-4 border-y border-black/15 mb-6">
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.12em] text-neutral-600">
                      Cook
                    </span>
                    <span className="font-display font-black text-2xl sm:text-3xl font-mono-tabular">
                      {activeDish.cookTime}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.12em] text-neutral-600">
                      Weight
                    </span>
                    <span className="font-display font-black text-2xl sm:text-3xl font-mono-tabular">
                      {activeDish.weight}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.12em] text-neutral-600">
                      Plate
                    </span>
                    <span className="font-display font-black text-2xl sm:text-3xl font-mono-tabular">
                      {formatINR(activeDish.price)}
                    </span>
                  </div>
                </div>

                {/* Ingredients list */}
                <div className="mb-6">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-600 mb-2">
                    Core Ingredients
                  </span>
                  <ul className="space-y-1.5 text-sm text-neutral-800">
                    {activeDish.ingredients.map((ing) => (
                      <li key={ing} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0"
                        />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSeePlate(activeDish)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#161412] text-[#FAF7F2] text-xs font-bold uppercase tracking-[0.14em] hover:bg-neutral-800 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                >
                  SEE THE PLATE
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
