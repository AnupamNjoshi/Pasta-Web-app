import {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {DISHES, type Dish, type DishId} from '../data/dishes';

gsap.registerPlugin(ScrollTrigger);

interface EditorialBannerProps {
  onJumpToDish: (id: DishId) => void;
  onSeePlate: (dish: Dish) => void;
}

export function EditorialBanner({
  onJumpToDish,
  onSeePlate,
}: EditorialBannerProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineOneRef = useRef<HTMLSpanElement | null>(null);
  const lineTwoRef = useRef<HTMLSpanElement | null>(null);
  const rightStackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (lineOneRef.current && lineTwoRef.current) {
        gsap.fromTo(
          lineOneRef.current,
          {xPercent: -6, opacity: 0.4},
          {
            xPercent: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              end: 'top 25%',
              scrub: 0.7,
            },
          },
        );
        gsap.fromTo(
          lineTwoRef.current,
          {xPercent: 8, opacity: 0.4},
          {
            xPercent: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              end: 'top 25%',
              scrub: 0.7,
            },
          },
        );
      }

      if (rightStackRef.current) {
        gsap.fromTo(
          rightStackRef.current.children,
          {y: 28, opacity: 0},
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              once: true,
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
      id="manifesto"
      aria-label="Six Plates Six Worlds editorial manifesto"
      className="relative overflow-hidden bg-[#1D4ED8] text-[#FAF8F5]"
    >
      {/* Vibrant geometric blue / crimson / white architectural band */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left & Center Cobalt Blue Field */}
        <div className="lg:col-span-8 px-4 sm:px-8 py-14 sm:py-20 flex flex-col justify-between bg-[#1D4ED8]">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-100 mb-4">
              Volta Manifesto · Seasonal Menu
            </p>
            <h2 className="font-display font-black uppercase tracking-[-0.03em] leading-[0.86] text-[clamp(3.25rem,8.5vw,7.5rem)] text-balance text-white overflow-hidden">
              <span ref={lineOneRef} className="gpu-layer block">
                SIX PLATES.
              </span>
              <span ref={lineTwoRef} className="gpu-layer block">
                SIX WORLDS.
              </span>
            </h2>
          </div>

          <div className="mt-10 pt-6 border-t border-white/25 flex flex-wrap items-center gap-x-6 gap-y-3">
            {DISHES.map((dish) => (
              <button
                key={dish.id}
                type="button"
                onClick={() =>
                  dish.isHeroDish ? onJumpToDish(dish.id) : onSeePlate(dish)
                }
                className="group inline-flex items-baseline gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white/90 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1"
              >
                <span className="font-mono-tabular text-blue-200">
                  {dish.index}
                </span>
                <span className="group-hover:underline underline-offset-4">
                  {dish.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Crimson & Warm White Editorial Split */}
        <div ref={rightStackRef} className="lg:col-span-4 grid grid-rows-2">
          <div className="gpu-layer bg-[#DC2626] text-white px-6 sm:px-8 py-8 sm:py-10 flex flex-col justify-between">
            <span className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-red-100">
              Extruded Daily
            </span>
            <p className="font-display font-extrabold uppercase text-3xl sm:text-4xl leading-[0.95] tracking-tight mt-4">
              40-Yolk Dough &amp; Gragnano Bronze Dies.
            </p>
          </div>
          <div className="gpu-layer bg-[#FAF8F5] text-[#161412] px-6 sm:px-8 py-8 sm:py-10 flex flex-col justify-between border-t border-black/10">
            <span className="font-mono-tabular text-xs uppercase tracking-[0.16em] text-neutral-600">
              Six Regions · One Kitchen
            </span>
            <p className="text-sm sm:text-base leading-relaxed text-neutral-800 mt-3">
              Every plate isolates a single Italian pantry obsession—from cured
              Amatrice guanciale to wild Calabrian chili and shaved Périgord
              truffle.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
