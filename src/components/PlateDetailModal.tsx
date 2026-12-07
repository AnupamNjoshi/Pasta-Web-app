import {useEffect} from 'react';
import {ArrowLeft, ArrowRight, Check, Plus, X} from 'lucide-react';
import {DISHES, formatINR, type Dish} from '../data/dishes';
import {DishPlateVisual} from './DishPlateVisual';

interface PlateDetailModalProps {
  dish: Dish | null;
  onClose: () => void;
  onSelectDish: (dish: Dish) => void;
  onAddToOrder: (dish: Dish) => void;
  orderQuantities: Record<string, number>;
}

export function PlateDetailModal({
  dish,
  onClose,
  onSelectDish,
  onAddToOrder,
  orderQuantities,
}: PlateDetailModalProps) {
  useEffect(() => {
    if (!dish) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [dish, onClose]);

  if (!dish) return null;

  const currentIdx = DISHES.findIndex((d) => d.id === dish.id);
  const prevDish = DISHES[(currentIdx - 1 + DISHES.length) % DISHES.length];
  const nextDish = DISHES[(currentIdx + 1) % DISHES.length];
  const qtyInOrder = orderQuantities[dish.id] ?? 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="plate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F2] text-[#161412] shadow-2xl border border-black/10">
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-black/10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-600">
            <span className="font-mono-tabular">{dish.index}</span>
            <span aria-hidden="true">·</span>
            <span>{dish.region}</span>
            <span aria-hidden="true">·</span>
            <span>{dish.pastaShape}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close plate details"
            className="w-10 h-10 rounded-full border border-black/15 flex items-center justify-center hover:bg-black/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Plate Visual */}
          <div
            style={{backgroundColor: dish.theme.bg}}
            className="md:col-span-5 rounded-2xl p-6 flex items-center justify-center transition-colors duration-300"
          >
            <DishPlateVisual
              dish={dish}
              withPlatter
              sizeClass="w-56 h-56 sm:w-64 sm:h-64"
            />
          </div>

          {/* Plate Information */}
          <div className="md:col-span-7 flex flex-col">
            <h2
              id="plate-modal-title"
              className="font-display font-black uppercase text-4xl sm:text-5xl leading-[0.9] tracking-tight mb-1"
            >
              {dish.name}
            </h2>
            <p className="text-sm font-semibold text-neutral-600 mb-4">
              {dish.italianTitle}
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-neutral-800 mb-6">
              {dish.description}
            </p>

            {/* Tabular Spec Row */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-black/10 mb-6">
              <div>
                <span className="block text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                  Price
                </span>
                <span className="font-display font-black text-3xl font-mono-tabular">
                  {formatINR(dish.price)}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                  Cook Time
                </span>
                <span className="font-display font-black text-3xl font-mono-tabular">
                  {dish.cookTime}
                </span>
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                  Portion
                </span>
                <span className="font-display font-black text-3xl font-mono-tabular">
                  {dish.weight}
                </span>
              </div>
            </div>

            {/* Ingredients & Chef Note */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-7">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-neutral-500 mb-2">
                  Ingredients
                </h3>
                <ul className="space-y-1 text-sm text-neutral-800">
                  {dish.ingredients.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-neutral-500 mb-2">
                  Sommelier Pairing
                </h3>
                <p className="text-sm font-medium text-neutral-900 mb-3">
                  {dish.pairing}
                </p>
                <p className="text-xs leading-relaxed text-neutral-600">
                  {dish.chefNote}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/10">
              <button
                type="button"
                onClick={() => onAddToOrder(dish)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#161412] text-[#FAF7F2] text-xs font-bold uppercase tracking-[0.12em] hover:bg-neutral-800 active:scale-[0.98] transition-all min-h-[44px] cursor-pointer whitespace-nowrap shrink-0"
              >
                {qtyInOrder > 0 ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Added to Table ({qtyInOrder}) · Add Another</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Add Plate to Table</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectDish(prevDish)}
                  aria-label={`Previous plate: ${prevDish.name}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-black/15 text-xs font-semibold uppercase tracking-wider hover:bg-black/5 transition-colors min-h-[40px] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{prevDish.name}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectDish(nextDish)}
                  aria-label={`Next plate: ${nextDish.name}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-black/15 text-xs font-semibold uppercase tracking-wider hover:bg-black/5 transition-colors min-h-[40px] cursor-pointer"
                >
                  <span>{nextDish.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
