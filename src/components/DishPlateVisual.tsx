import {useState} from 'react';
import {UtensilsCrossed} from 'lucide-react';
import type {Dish} from '../data/dishes';

interface DishPlateVisualProps {
  dish: Dish;
  sizeClass?: string;
  withPlatter?: boolean;
  priority?: boolean;
}

export function DishPlateVisual({
  dish,
  sizeClass = 'w-64 h-64 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px]',
  withPlatter = false,
  priority = false,
}: DishPlateVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className={`relative flex items-center justify-center select-none ${sizeClass}`}>
      {withPlatter && (
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full wood-rim-bevel p-[3%] shadow-2xl"
        >
          <div className="w-full h-full rounded-full wood-platter-surface" />
        </div>
      )}

      {/* Circular ceramic pasta bowl cleanly cropped inside platter */}
      <div
        className={`relative overflow-hidden rounded-full bg-neutral-900 shadow-[0_22px_45px_rgba(0,0,0,0.45)] ring-1 ring-black/15 ${
          withPlatter ? 'w-[76%] h-[76%]' : 'w-full h-full'
        }`}
      >
        {!imgFailed ? (
          <img
            src={dish.image}
            alt={`${dish.italianTitle} — ${dish.pastaShape}`}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setImgFailed(true)}
            style={{
              objectPosition: dish.cropPosition,
              transform: `scale(${dish.cropScale})`,
            }}
            className="w-full h-full object-cover transition-transform duration-500 ease-out"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
            style={{
              background: `radial-gradient(circle at 35% 35%, ${dish.theme.bg}, #181411)`,
              color: dish.theme.text,
            }}
          >
            <UtensilsCrossed className="w-8 h-8 mb-2 opacity-80" aria-hidden="true" />
            <span className="font-display text-2xl font-extrabold uppercase tracking-tight">
              {dish.name}
            </span>
            <span className="text-xs opacity-75 mt-1">{dish.pastaShape}</span>
          </div>
        )}
      </div>
    </div>
  );
}
