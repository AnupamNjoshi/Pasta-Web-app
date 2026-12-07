/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {EditorialBanner} from './components/EditorialBanner';
import {Footer} from './components/Footer';
import {HeroSwitcher} from './components/HeroSwitcher';
import {LaTavolaSection} from './components/LaTavolaSection';
import {Navbar} from './components/Navbar';
import {PlateDetailModal} from './components/PlateDetailModal';
import {ReservationModal} from './components/ReservationModal';
import {SceneIndicator} from './components/SceneIndicator';
import {TartufoSpotlight} from './components/TartufoSpotlight';
import type {Dish, DishId} from './data/dishes';
import {useLenisGsap} from './hooks/useLenisGsap';

export default function App() {
  const [activeHeroDishId, setActiveHeroDishId] = useState<DishId>('carbonara');
  const [modalDish, setModalDish] = useState<Dish | null>(null);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [orderQuantities, setOrderQuantities] = useState<Record<string, number>>({});

  const {scrollToSection} = useLenisGsap();

  const totalOrderCount = Object.values(orderQuantities).reduce(
    (sum, q) => sum + q,
    0,
  );

  const handleJumpToHeroDish = (id: DishId) => {
    setActiveHeroDishId(id);
    scrollToSection('#menu');
  };

  const handleAddToOrder = (dish: Dish) => {
    setOrderQuantities((prev) => ({
      ...prev,
      [dish.id]: (prev[dish.id] ?? 0) + 1,
    }));
  };

  const handleUpdateOrderQty = (dish: Dish, delta: number) => {
    setOrderQuantities((prev) => {
      const next = Math.max(0, (prev[dish.id] ?? 0) + delta);
      if (next === 0) {
        const copy = {...prev};
        delete copy[dish.id];
        return copy;
      }
      return {...prev, [dish.id]: next};
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#161412]">
      <Navbar
        onOpenReserve={() => setReserveOpen(true)}
        tableOrderCount={totalOrderCount}
        onOpenOrderSummary={() => setReserveOpen(true)}
        onNavigate={scrollToSection}
      />

      <SceneIndicator onJumpToScene={scrollToSection} />

      <main className="flex-1">
        <HeroSwitcher
          activeDishId={activeHeroDishId}
          onSelectDish={setActiveHeroDishId}
          onSeePlate={(dish) => setModalDish(dish)}
        />

        <EditorialBanner
          onJumpToDish={handleJumpToHeroDish}
          onSeePlate={(dish) => setModalDish(dish)}
        />

        <TartufoSpotlight onSeePlate={(dish) => setModalDish(dish)} />

        <LaTavolaSection onSeePlate={(dish) => setModalDish(dish)} />

        <AboutSection />
      </main>

      <Footer
        onOpenReserve={() => setReserveOpen(true)}
        onNavigate={scrollToSection}
      />

      <PlateDetailModal
        dish={modalDish}
        onClose={() => setModalDish(null)}
        onSelectDish={(dish) => setModalDish(dish)}
        onAddToOrder={handleAddToOrder}
        orderQuantities={orderQuantities}
      />

      <ReservationModal
        isOpen={reserveOpen}
        onClose={() => setReserveOpen(false)}
        orderQuantities={orderQuantities}
        onUpdateOrderQty={handleUpdateOrderQty}
        onClearOrder={() => setOrderQuantities({})}
      />
    </div>
  );
}
