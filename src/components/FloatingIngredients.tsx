import type {DishId} from '../data/dishes';

interface FloatingIngredientsProps {
  dishId: DishId;
  isActive?: boolean;
}

export function FloatingIngredients({
  dishId,
  isActive = false,
}: FloatingIngredientsProps) {
  const primaryMotionClass = `gpu-layer transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
    isActive
      ? '-translate-y-3 scale-115 -rotate-6'
      : 'translate-y-0 scale-100 rotate-0'
  }`;

  const secondaryMotionClass = `gpu-layer transition-transform duration-300 delay-75 ease-[cubic-bezier(0.16,1,0.3,1)] ${
    isActive
      ? '-translate-y-2.5 translate-x-1.5 scale-110 rotate-6'
      : 'translate-y-0 translate-x-0 scale-100 rotate-0'
  }`;

  const tertiaryMotionClass = `gpu-layer transition-transform duration-300 delay-100 ease-[cubic-bezier(0.16,1,0.3,1)] ${
    isActive
      ? '-translate-y-2 scale-112 rotate-12'
      : 'translate-y-0 scale-100 rotate-0'
  }`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-visible z-20"
    >
      {dishId === 'carbonara' && (
        <>
          {/* Egg yolk */}
          <div className={`absolute -top-4 left-2 sm:left-4 ${primaryMotionClass}`}>
            <svg
              viewBox="0 0 80 80"
              className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-xl ingredient-float-slow"
            >
              <circle cx="40" cy="40" r="30" fill="#F59E0B" />
              <circle cx="34" cy="34" r="22" fill="#FBBF24" />
              <ellipse
                cx="28"
                cy="26"
                rx="8"
                ry="4"
                transform="rotate(-25 28 26)"
                fill="#FEF3C7"
                opacity="0.75"
              />
            </svg>
          </div>
          {/* Cracked peppercorns */}
          <div className={`absolute bottom-6 -right-3 sm:right-0 ${secondaryMotionClass}`}>
            <svg
              viewBox="0 0 90 90"
              className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-lg ingredient-float-delayed"
            >
              <circle cx="28" cy="36" r="8" fill="#1C1917" />
              <circle cx="26" cy="34" r="2.5" fill="#57534E" />
              <circle cx="54" cy="28" r="6.5" fill="#292524" />
              <circle cx="48" cy="58" r="9" fill="#171412" />
              <circle cx="45" cy="55" r="2.5" fill="#57534E" />
              <polygon points="68,54 76,60 70,66 64,61" fill="#44403C" />
            </svg>
          </div>
          {/* Guanciale cube */}
          <div className={`hidden sm:block absolute top-14 -right-6 ${tertiaryMotionClass}`}>
            <svg
              viewBox="0 0 80 80"
              className="w-14 h-14 drop-shadow-lg rotate-12 ingredient-float-slow"
            >
              <rect x="18" y="20" width="42" height="32" rx="6" fill="#9A3412" />
              <rect x="22" y="24" width="34" height="10" rx="3" fill="#FDE68A" opacity="0.85" />
              <rect x="22" y="38" width="34" height="10" rx="3" fill="#7C2D12" />
            </svg>
          </div>
        </>
      )}

      {dishId === 'pomodoro' && (
        <>
          {/* Cherry tomato top-left */}
          <div className={`absolute -top-3 left-2 sm:left-4 ${primaryMotionClass}`}>
            <svg
              viewBox="0 0 80 80"
              className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-xl ingredient-float-slow"
            >
              <circle cx="40" cy="42" r="26" fill="#DC2626" />
              <circle cx="33" cy="34" r="14" fill="#EF4444" opacity="0.7" />
              <ellipse cx="29" cy="29" rx="5" ry="3" fill="#FEE2E2" opacity="0.8" />
              <path d="M40 16 L34 8 L40 12 L48 7 L43 15 L52 17 L42 19 Z" fill="#15803D" />
            </svg>
          </div>
          {/* Basil leaf bottom-right */}
          <div className={`absolute bottom-4 -right-3 sm:right-0 ${secondaryMotionClass}`}>
            <svg
              viewBox="0 0 90 90"
              className="w-18 h-18 sm:w-22 sm:h-22 drop-shadow-lg rotate-12 ingredient-float-delayed"
            >
              <path
                d="M45 14 C65 22, 74 48, 45 76 C16 48, 25 22, 45 14 Z"
                fill="#16A34A"
              />
              <path
                d="M45 18 L45 72 M45 36 L60 28 M45 48 L30 40 M45 58 L58 50"
                stroke="#86EFAC"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.6"
              />
            </svg>
          </div>
          {/* Sliced tomato right */}
          <div className={`hidden sm:block absolute top-12 -right-5 ${tertiaryMotionClass}`}>
            <svg
              viewBox="0 0 80 80"
              className="w-16 h-16 drop-shadow-lg -rotate-12 ingredient-float-slow"
            >
              <circle cx="40" cy="40" r="24" fill="#991B1B" />
              <circle cx="40" cy="40" r="19" fill="#EF4444" />
              <circle cx="32" cy="36" r="2" fill="#FEF08A" />
              <circle cx="48" cy="35" r="2" fill="#FEF08A" />
              <circle cx="41" cy="49" r="2" fill="#FEF08A" />
            </svg>
          </div>
        </>
      )}

      {dishId === 'limone' && (
        <>
          {/* Amalfi lemon slice top-left */}
          <div className={`absolute -top-4 left-0 sm:left-4 ${primaryMotionClass}`}>
            <svg
              viewBox="0 0 90 90"
              className="w-18 h-18 sm:w-22 sm:h-22 drop-shadow-xl -rotate-12 ingredient-float-slow"
            >
              <circle cx="45" cy="45" r="32" fill="#FACC15" />
              <circle cx="45" cy="45" r="27" fill="#FEF9C3" />
              <circle cx="45" cy="45" r="23" fill="#FDE047" />
              <path
                d="M45 20 L45 70 M20 45 L70 45 M27 27 L63 63 M63 27 L27 63"
                stroke="#FEF9C3"
                strokeWidth="3"
              />
              <circle cx="45" cy="45" r="4" fill="#FEF9C3" />
            </svg>
          </div>
          {/* Zest curl & thyme bottom-right */}
          <div className={`absolute bottom-5 -right-2 sm:right-2 ${secondaryMotionClass}`}>
            <svg
              viewBox="0 0 90 90"
              className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-lg ingredient-float-delayed"
            >
              <path
                d="M22 60 C34 24, 62 24, 68 54"
                fill="none"
                stroke="#FEF08A"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M22 60 C34 24, 62 24, 68 54"
                fill="none"
                stroke="#CA8A04"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <ellipse cx="48" cy="64" rx="8" ry="4" fill="#3F6212" transform="rotate(-20 48 64)" />
              <ellipse cx="62" cy="58" rx="7" ry="3.5" fill="#4D7C0F" transform="rotate(15 62 58)" />
            </svg>
          </div>
        </>
      )}

      {dishId === 'nero' && (
        <>
          {/* Mediterranean prawn silhouette top-left */}
          <div className={`absolute -top-3 left-0 sm:left-3 ${primaryMotionClass}`}>
            <svg
              viewBox="0 0 90 90"
              className="w-18 h-18 sm:w-22 sm:h-22 drop-shadow-xl ingredient-float-slow"
            >
              <path
                d="M26 56 C18 38, 34 18, 56 22 C70 25, 74 42, 62 52 C54 58, 44 54, 42 46 C40 39, 47 36, 52 38"
                fill="none"
                stroke="#F97316"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M26 56 L16 66 M26 56 L28 70"
                stroke="#EA580C"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          {/* Red Calabrian chili bottom-right */}
          <div className={`absolute bottom-4 -right-2 sm:right-1 ${secondaryMotionClass}`}>
            <svg
              viewBox="0 0 90 90"
              className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-lg rotate-12 ingredient-float-delayed"
            >
              <path
                d="M22 62 C36 60, 56 44, 64 20 C68 34, 58 62, 24 68 Z"
                fill="#EF4444"
              />
              <path d="M62 20 L68 12" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
          </div>
        </>
      )}

      {dishId === 'basil' && (
        <>
          {/* Crisp basil cluster top-left */}
          <div className={`absolute -top-4 left-2 sm:left-4 ${primaryMotionClass}`}>
            <svg
              viewBox="0 0 90 90"
              className="w-18 h-18 sm:w-22 sm:h-22 drop-shadow-xl -rotate-12 ingredient-float-slow"
            >
              <path
                d="M45 14 C66 24, 72 52, 45 74 C18 52, 24 24, 45 14 Z"
                fill="#22C55E"
              />
              <path d="M45 18 L45 70" stroke="#DCFCE7" strokeWidth="2" opacity="0.65" />
            </svg>
          </div>
          {/* Pine nuts + basil leaf bottom-right */}
          <div className={`absolute bottom-5 -right-2 sm:right-1 ${secondaryMotionClass}`}>
            <svg
              viewBox="0 0 90 90"
              className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-lg ingredient-float-delayed"
            >
              <ellipse cx="34" cy="40" rx="8" ry="4.5" transform="rotate(-30 34 40)" fill="#FDE68A" />
              <ellipse cx="52" cy="30" rx="7" ry="4" transform="rotate(20 52 30)" fill="#FCD34D" />
              <ellipse cx="58" cy="54" rx="8.5" ry="4.5" transform="rotate(-12 58 54)" fill="#FDE68A" />
              <ellipse cx="38" cy="60" rx="7" ry="4" transform="rotate(35 38 60)" fill="#FBBF24" />
            </svg>
          </div>
        </>
      )}

      {dishId === 'tartufo' && (
        <>
          {/* Shaved black truffle petals */}
          <div className={`absolute -top-3 left-2 sm:left-4 ${primaryMotionClass}`}>
            <svg
              viewBox="0 0 90 90"
              className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-xl ingredient-float-slow"
            >
              <path
                d="M24 44 C20 26, 44 18, 60 28 C72 36, 66 60, 46 64 C30 68, 26 56, 24 44 Z"
                fill="#292524"
                stroke="#57534E"
                strokeWidth="1.5"
              />
              <path
                d="M34 40 Q46 32 54 44 M38 52 Q48 48 56 54"
                fill="none"
                stroke="#A8A29E"
                strokeWidth="1.2"
                opacity="0.5"
              />
            </svg>
          </div>
          <div className={`absolute bottom-6 -right-2 sm:right-2 ${secondaryMotionClass}`}>
            <svg
              viewBox="0 0 80 80"
              className="w-14 h-14 sm:w-18 sm:h-18 drop-shadow-lg rotate-45 ingredient-float-delayed"
            >
              <path
                d="M20 40 C18 24, 42 18, 56 26 C64 34, 58 56, 42 58 C26 60, 22 50, 20 40 Z"
                fill="#1C1917"
                stroke="#44403C"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        </>
      )}
    </div>
  );
}
