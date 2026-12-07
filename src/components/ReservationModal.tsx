import {useEffect, useState, type FormEvent} from 'react';
import {CheckCircle2, Minus, Plus, X} from 'lucide-react';
import {DISHES, formatINR, type Dish} from '../data/dishes';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderQuantities: Record<string, number>;
  onUpdateOrderQty: (dish: Dish, delta: number) => void;
  onClearOrder: () => void;
}

export function ReservationModal({
  isOpen,
  onClose,
  orderQuantities,
  onUpdateOrderQty,
  onClearOrder,
}: ReservationModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState('2');
  const [date, setDate] = useState('2026-12-12');
  const [time, setTime] = useState('19:30');
  const [seating, setSeating] = useState('La Tavola Counter');
  const [error, setError] = useState('');
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedPlates = DISHES.filter((d) => (orderQuantities[d.id] ?? 0) > 0);
  const subtotal = selectedPlates.reduce(
    (sum, d) => sum + d.price * (orderQuantities[d.id] ?? 0),
    0,
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter a guest name for the reservation.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setConfirmedCode(`VLT-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const resetAndClose = () => {
    setConfirmedCode(null);
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={resetAndClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F2] text-[#161412] shadow-2xl border border-black/10">
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/10">
          <span className="font-display font-black uppercase text-2xl tracking-tight">
            VOLTA · TABLE RESERVATION
          </span>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close reservation dialog"
            className="w-10 h-10 rounded-full border border-black/15 flex items-center justify-center hover:bg-black/5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {confirmedCode ? (
            <div className="py-6 text-center max-w-md mx-auto">
              <CheckCircle2 className="w-12 h-12 mx-auto mb-4 text-emerald-700" />
              <h2
                id="reserve-modal-title"
                className="font-display font-black uppercase text-4xl mb-2"
              >
                TABLE RESERVED
              </h2>
              <p className="text-sm text-neutral-700 mb-6">
                Confirmation{' '}
                <span className="font-mono-tabular font-semibold">
                  {confirmedCode}
                </span>{' '}
                for {guests} guests on {date} at {time} ({seating}).
              </p>

              {selectedPlates.length > 0 && (
                <div className="text-left p-4 rounded-xl bg-white border border-black/10 mb-6 text-sm">
                  <div className="font-semibold uppercase text-xs tracking-wider text-neutral-500 mb-2">
                    Pre-Selected Plates
                  </div>
                  {selectedPlates.map((plate) => (
                    <div
                      key={plate.id}
                      className="flex justify-between py-1 font-mono-tabular"
                    >
                      <span>
                        {orderQuantities[plate.id]}× {plate.name}
                      </span>
                      <span>{formatINR(plate.price * (orderQuantities[plate.id] ?? 0))}</span>
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  onClearOrder();
                  resetAndClose();
                }}
                className="px-6 py-3 rounded-full bg-[#161412] text-[#FAF7F2] text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <h2
                  id="reserve-modal-title"
                  className="font-display font-black uppercase text-3xl sm:text-4xl leading-none mb-2"
                >
                  RESERVE YOUR SEAT AT LA TAVOLA
                </h2>
                <p className="text-sm text-neutral-700">
                  Fresh pasta is extruded twice daily. Reserve a counter seat or
                  a round table for all six plates.
                </p>
              </div>

              {selectedPlates.length > 0 && (
                <div className="p-4 rounded-2xl bg-white border border-black/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-neutral-600">
                      Table Pre-Order
                    </span>
                    <span className="font-mono-tabular text-sm font-semibold">
                      Subtotal {formatINR(subtotal)}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {selectedPlates.map((dish) => {
                      const qty = orderQuantities[dish.id] ?? 0;
                      return (
                        <div
                          key={dish.id}
                          className="flex items-center justify-between text-sm"
                        >
                          <span className="font-medium">{dish.name}</span>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => onUpdateOrderQty(dish, -1)}
                              aria-label={`Remove one ${dish.name}`}
                              className="w-7 h-7 rounded-full border border-black/15 flex items-center justify-center hover:bg-black/5 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-mono-tabular w-4 text-center">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateOrderQty(dish, 1)}
                              aria-label={`Add one ${dish.name}`}
                              className="w-7 h-7 rounded-full border border-black/15 flex items-center justify-center hover:bg-black/5 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                    Guest Name
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Marco Bellini"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-2 focus:outline-neutral-900"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                    Email Address
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="marco@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm focus:outline-2 focus:outline-neutral-900"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                    Date
                  </span>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-black/15 text-sm font-mono-tabular focus:outline-2 focus:outline-neutral-900"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                      Time
                    </span>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-black/15 text-sm font-mono-tabular focus:outline-2 focus:outline-neutral-900"
                    >
                      <option value="18:30">18:30</option>
                      <option value="19:30">19:30</option>
                      <option value="20:30">20:30</option>
                      <option value="21:30">21:30</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1.5">
                      Guests
                    </span>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-white border border-black/15 text-sm font-mono-tabular focus:outline-2 focus:outline-neutral-900"
                    >
                      <option value="2">2 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="6">6 Guests</option>
                      <option value="8">8 Guests</option>
                    </select>
                  </label>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-2">
                  Seating Zone
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {['La Tavola Counter', 'Main Dining Room'].map((zone) => (
                    <button
                      key={zone}
                      type="button"
                      onClick={() => setSeating(zone)}
                      className={`py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                        seating === zone
                          ? 'bg-[#161412] text-[#FAF7F2] border-[#161412]'
                          : 'bg-white text-neutral-800 border-black/15 hover:bg-black/5'
                      }`}
                    >
                      {zone}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-red-700">
                  {error}
                </p>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-7 py-3.5 rounded-full bg-[#161412] text-[#FAF7F2] text-xs font-bold uppercase tracking-[0.14em] hover:bg-neutral-800 transition-colors min-h-[44px] cursor-pointer"
                >
                  Confirm Reservation
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
