import {useEffect, useState} from 'react';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

export interface SceneItem {
  id: string;
  num: string;
  label: string;
}

export const SCENES: SceneItem[] = [
  {id: 'menu', num: '01', label: 'Plates'},
  {id: 'manifesto', num: '02', label: 'Manifesto'},
  {id: 'tartufo', num: '03', label: 'Tartufo'},
  {id: 'la-tavola', num: '04', label: 'La Tavola'},
  {id: 'about', num: '05', label: 'Craft'},
];

interface SceneIndicatorProps {
  onJumpToScene: (selector: string) => void;
}

export function SceneIndicator({onJumpToScene}: SceneIndicatorProps) {
  const [activeScene, setActiveScene] = useState('menu');

  useEffect(() => {
    const triggers = SCENES.map((scene) => {
      const el = document.getElementById(scene.id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 52%',
        end: 'bottom 48%',
        onEnter: () => setActiveScene(scene.id),
        onEnterBack: () => setActiveScene(scene.id),
      });
    });

    return () => {
      triggers.forEach((t) => t?.kill());
    };
  }, []);

  return (
    <aside
      aria-label="Scene navigation"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 pointer-events-auto"
    >
      {SCENES.map((scene) => {
        const isActive = activeScene === scene.id;
        return (
          <button
            key={scene.id}
            type="button"
            onClick={() => onJumpToScene(`#${scene.id}`)}
            aria-current={isActive ? 'location' : undefined}
            className={`group flex items-center gap-2.5 py-1 px-2 rounded-md text-right transition-all cursor-pointer ${
              isActive
                ? 'bg-[#161412] text-[#FAF7F2] shadow-md'
                : 'bg-[#FAF7F2]/85 text-[#161412]/70 hover:text-[#161412] border border-black/10'
            }`}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap">
              {scene.label}
            </span>
            <span className="font-mono-tabular text-[10px] font-bold">
              {scene.num}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
