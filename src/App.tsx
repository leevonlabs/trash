import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServiceMenu } from './components/ServiceMenu';
import { StylistsSection } from './components/StylistsSection';
import { LookbookSection } from './components/LookbookSection';
import { VisitSection } from './components/VisitSection';
import { Footer } from './components/Footer';
import { BookingDrawer, SavedBooking } from './components/BookingDrawer';
import { SALON_SERVICES } from './data/salonData';

const STORAGE_KEY = 'maison_verve_kakinada_bookings_v1';

export default function App() {
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    SALON_SERVICES[0].id,
  ]);
  const [selectedStylistId, setSelectedStylistId] = useState<string>('any');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedBooking[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedBookings]);

  function handleToggleService(serviceId: string) {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId],
    );
  }

  function handleBookWithStylist(stylistId: string) {
    setSelectedStylistId(stylistId);
    setIsBookingOpen(true);
  }

  function handleSaveBooking(booking: SavedBooking) {
    setSavedBookings((prev) => [booking, ...prev]);
  }

  function handleCancelBooking(bookingId: string) {
    setSavedBookings((prev) => prev.filter((b) => b.id !== bookingId));
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#1A1816]">
      <Header
        onOpenBooking={() => setIsBookingOpen(true)}
        savedCount={savedBookings.length}
      />

      <main className="flex-1">
        <Hero onOpenBooking={() => setIsBookingOpen(true)} />
        <ServiceMenu
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onProceedToBook={() => setIsBookingOpen(true)}
        />
        <StylistsSection onBookWithStylist={handleBookWithStylist} />
        <LookbookSection />
        <VisitSection />
      </main>

      <Footer onOpenBooking={() => setIsBookingOpen(true)} />

      <BookingDrawer
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedServiceIds={selectedServiceIds}
        onToggleService={handleToggleService}
        selectedStylistId={selectedStylistId}
        onSelectStylist={setSelectedStylistId}
        savedBookings={savedBookings}
        onSaveBooking={handleSaveBooking}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
}
