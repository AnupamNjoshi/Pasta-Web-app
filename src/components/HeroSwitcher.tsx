import {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {formatINR, HERO_DISHES, type Dish, type DishId} from '../data/dishes';
import {DishPlateVisual} from './DishPlateVisual';
import {FloatingIngredients} from './FloatingIngredients';

gsap.registerPlugin(ScrollTrigger);

interface HeroSwitcherProps {
  activeDishId: DishId;
  onSelectDish: (id: DishId) => void;
  onSeePlate: (dish: Dish) => void;
}

export function HeroSwitcher({
  activeDishId,
  onSelectDish,
  onSeePlate,
}: HeroSwitcherProps) {
  const activeIndex = Math.max(
    0,
    HERO_DISHES.findIndex((d) => d.id === activeDishId),
  );
  const dish = HERO_DISHES[activeIndex] ?? HERO_DISHES[0];

  const sectionRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const plateStageRef = useRef<HTMLDivElement | null>(null);
  const pulseTimerRef = useRef<number | null>(null);
  const [tilt, setTilt] = useState({rx: 0, ry: 0});
  const [selectorHovered, setSelectorHovered] = useState(false);
  const [selectorPulsing, setSelectorPulsing] = useState(false);

  const triggerIngredientPulse = () => {
    if (pulseTimerRef.current) {
      window.clearTimeout(pulseTimerRef.current);
    }
    setSelectorPulsing(true);
    pulseTimerRef.current = window.setTimeout(() => {
      setSelectorPulsing(false);
    }, 360);
  };

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, []);

  const handleSelectWithFeedback = (id: DishId) => {
    triggerIngredientPulse();
    onSelectDish(id);
  };

  const handlePrev = () => {
    triggerIngredientPulse();
    const prevIndex =
      (activeIndex - 1 + HERO_DISHES.length) % HERO_DISHES.length;
    onSelectDish(HERO_DISHES[prevIndex].id);
  };

  const handleNext = () => {
    triggerIngredientPulse();
    const nextIndex = (activeIndex + 1) % HERO_DISHES.length;
    onSelectDish(HERO_DISHES[nextIndex].id);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // GSAP ScrollTrigger GPU-accelerated parallax across Scene 01
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (backdropRef.current) {
        gsap.to(backdropRef.current, {
          yPercent: 18,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      if (plateStageRef.current) {
        gsap.to(plateStageRef.current, {
          y: -48,
          rotate: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({rx: -ny * 5.5, ry: nx * 6.5});
  };

  const handlePointerLeave = () => {
    setTilt({rx: 0, ry: 0});
  };

  return (
    <section
      ref={sectionRef}
      id="menu"
      aria-label="Interactive pasta dish switcher"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        backgroundColor: dish.theme.bg,
        color: dish.theme.text,
      }}
      className="relative overflow-hidden transition-colors duration-500 ease-out"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-8 sm:pt-14 sm:pb-12 min-h-[calc(100svh-4rem)] flex flex-col justify-between">
        {/* Main Hero Stage */}
        <div className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6 py-4 sm:py-8">
          {/* Oversized condensed uppercase display title behind the centerpiece platter */}
          <div
            ref={backdropRef}
            aria-hidden="true"
            className="gpu-layer pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center items-center overflow-hidden z-0 select-none"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={dish.id}
                initial={{opacity: 0, y: 18, scale: 0.97}}
                animate={{opacity: 1, y: 0, scale: 1}}
                exit={{opacity: 0, y: -18, scale: 1.02}}
                transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                style={{color: dish.theme.displayColor}}
                className="font-display font-black uppercase tracking-[-0.04em] leading-[0.82] whitespace-nowrap text-[clamp(4.5rem,17.5vw,15.5rem)] opacity-30 lg:opacity-35"
              >
                {dish.name}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Left Editorial Column */}
          <div className="relative z-20 lg:col-span-5 order-2 lg:order-1 flex flex-col items-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={dish.id}
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
                className="w-full"
              >
                {/* Clean unboxed editorial metadata */}
                <div
                  style={{color: dish.theme.mutedText}}
                  className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] mb-4"
                >
                  <span className="font-mono-tabular">{dish.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dish.region}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dish.pastaShape}</span>
                </div>

                <h1 className="font-display font-black uppercase text-[clamp(2.5rem,4.6vw,4.25rem)] leading-[0.94] tracking-[-0.02em] text-balance mb-4">
                  {dish.headline}
                </h1>

                <p
                  style={{color: dish.theme.mutedText}}
                  className="text-base sm:text-[17px] leading-relaxed max-w-md mb-7"
                >
                  {dish.description}
                </p>

                {/* Price + specs + primary plate modal action */}
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display font-black text-4xl sm:text-5xl leading-none font-mono-tabular">
                      {formatINR(dish.price)}
                    </span>
                    <span
                      style={{color: dish.theme.mutedText}}
                      className="text-xs font-mono-tabular uppercase tracking-wider"
                    >
                      {dish.cookTime} · {dish.weight}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSeePlate(dish)}
                    style={{
                      backgroundColor: dish.theme.ctaBg,
                      color: dish.theme.ctaText,
                    }}
                    className="px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.14em] hover:opacity-90 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                  >
                    SEE THE PLATE
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center/Right Centerpiece Platter & Floating Ingredients with GPU 3D tilt + Scroll Scrub */}
          <div className="relative z-10 lg:col-span-7 order-1 lg:order-2 flex items-center justify-center py-4">
            <div
              ref={plateStageRef}
              style={{
                transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(0, 0, 0)`,
              }}
              className="gpu-layer relative flex items-center justify-center transition-transform duration-200 ease-out"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={dish.id}
                  initial={{opacity: 0, scale: 0.9, rotate: -10}}
                  animate={{opacity: 1, scale: 1, rotate: 0}}
                  exit={{opacity: 0, scale: 0.92, rotate: 10}}
                  transition={{duration: 0.42, ease: [0.16, 1, 0.3, 1]}}
                  className="relative"
                >
                  <FloatingIngredients
                    dishId={dish.id}
                    isActive={selectorHovered || selectorPulsing}
                  />
                  <div
                    className={`gpu-layer transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      selectorHovered || selectorPulsing
                        ? 'scale-[1.025] -translate-y-1'
                        : 'scale-100 translate-y-0'
                    }`}
                  >
                    <DishPlateVisual
                      dish={dish}
                      withPlatter
                      priority
                      sizeClass="w-72 h-72 sm:w-96 sm:h-96 lg:w-[440px] lg:h-[440px]"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Interactive Dish Switcher Bar */}
        <div
          style={{borderColor: dish.theme.border}}
          onMouseEnter={() => setSelectorHovered(true)}
          onMouseLeave={() => setSelectorHovered(false)}
          onFocus={() => setSelectorHovered(true)}
          onBlur={() => setSelectorHovered(false)}
          className="relative z-20 pt-5 border-t flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
        >
          <div
            role="tablist"
            aria-label="Select pasta world"
            className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-1 sm:pb-0 py-1"
          >
            {HERO_DISHES.map((item) => {
              const isActive = item.id === dish.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleSelectWithFeedback(item.id)}
                  style={
                    isActive
                      ? {
                          backgroundColor: dish.theme.ctaBg,
                          color: dish.theme.ctaText,
                        }
                      : {
                          color: dish.theme.text,
                        }
                  }
                  className={`gpu-layer px-3.5 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer flex items-center gap-2 hover:-translate-y-0.5 hover:scale-[1.03] active:translate-y-0 active:scale-[0.97] ${
                    isActive
                      ? 'shadow-md -translate-y-0.5 scale-[1.03]'
                      : 'hover:bg-black/10 opacity-80 hover:opacity-100'
                  }`}
                >
                  <span className="font-mono-tabular opacity-75">
                    {item.index}
                  </span>
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>

          {/* Prev / Next Controls */}
          <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous dish"
              style={{borderColor: dish.theme.border}}
              className="gpu-layer w-11 h-11 rounded-full border flex items-center justify-center hover:bg-black/10 hover:-translate-y-0.5 hover:scale-105 active:translate-y-0 active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next dish"
              style={{borderColor: dish.theme.border}}
              className="gpu-layer w-11 h-11 rounded-full border flex items-center justify-center hover:bg-black/10 hover:-translate-y-0.5 hover:scale-105 active:translate-y-0 active:scale-95 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
