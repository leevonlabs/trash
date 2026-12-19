import { useState, useEffect, useMemo, FormEvent } from 'react';
import { X, Check, Calendar, Clock, Trash2, CheckCircle2 } from 'lucide-react';
import { formatINR, SALON_SERVICES, STYLISTS, TIME_SLOTS } from '../data/salonData';

export interface SavedBooking {
  id: string;
  reference: string;
  serviceIds: string[];
  stylistId: string;
  dateIso: string;
  dateLabel: string;
  timeSlot: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  notes: string;
  totalPrice: number;
  totalMinutes: number;
  createdAt: string;
}

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  selectedStylistId: string;
  onSelectStylist: (stylistId: string) => void;
  savedBookings: SavedBooking[];
  onSaveBooking: (booking: SavedBooking) => void;
  onCancelBooking: (bookingId: string) => void;
}

interface OpenDateOption {
  iso: string;
  weekday: string;
  dayMonth: string;
}

function getUpcomingOpenDates(count = 8): OpenDateOption[] {
  const results: OpenDateOption[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (results.length < count) {
    const dayOfWeek = cursor.getDay();
    // Studio closed on Mondays (day 1)
    if (dayOfWeek !== 1) {
      results.push({
        iso: cursor.toISOString().split('T')[0],
        weekday: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
        dayMonth: cursor.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return results;
}

export function BookingDrawer({
  isOpen,
  onClose,
  selectedServiceIds,
  onToggleService,
  selectedStylistId,
  onSelectStylist,
  savedBookings,
  onSaveBooking,
  onCancelBooking,
}: BookingDrawerProps) {
  const openDates = useMemo(() => getUpcomingOpenDates(8), []);

  const [activeTab, setActiveTab] = useState<'new' | 'saved'>('new');
  const [selectedDateIso, setSelectedDateIso] = useState<string>(openDates[0]?.iso || '');
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[1]);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<SavedBooking | null>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedServices = SALON_SERVICES.filter((s) => selectedServiceIds.includes(s.id));
  const totalPrice = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const totalMinutes = selectedServices.reduce((sum, s) => sum + s.durationMinutes, 0);

  const selectedDateObj = openDates.find((d) => d.iso === selectedDateIso) || openDates[0];

  function handleConfirm(e: FormEvent) {
    e.preventDefault();
    if (selectedServiceIds.length === 0) {
      setFormError('Please select at least one service to continue.');
      return;
    }
    if (!guestName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (guestPhone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }

    setFormError('');
    const refNumber = `MV-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: SavedBooking = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      reference: refNumber,
      serviceIds: [...selectedServiceIds],
      stylistId: selectedStylistId,
      dateIso: selectedDateObj.iso,
      dateLabel: `${selectedDateObj.weekday}, ${selectedDateObj.dayMonth}`,
      timeSlot: selectedTime,
      guestName: guestName.trim(),
      guestEmail: guestEmail.trim(),
      guestPhone: guestPhone.trim(),
      notes: notes.trim(),
      totalPrice,
      totalMinutes,
      createdAt: new Date().toISOString(),
    };

    onSaveBooking(newBooking);
    setConfirmedBooking(newBooking);
  }

  function handleResetForNew() {
    setConfirmedBooking(null);
    setNotes('');
    setFormError('');
  }

  function getStylistName(stylistId: string): string {
    if (stylistId === 'any') return 'First Available Master Stylist';
    return STYLISTS.find((s) => s.id === stylistId)?.name || 'Master Stylist';
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1A1816]/45 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-xl bg-[#FAF9F7] h-full flex flex-col border-l border-[#E5DFD5] overflow-hidden">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#E5DFD5] flex items-center justify-between gap-4 bg-[#FAF9F7]">
          <div>
            <h2
              id="booking-drawer-title"
              className="font-serif text-2xl font-medium text-[#1A1816]"
            >
              Book an Appointment
            </h2>
            <p className="text-xs text-[#5C564F]">
              Maison Verve · Bhanugudi Junction, Kakinada
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="p-2 text-[#5C564F] hover:text-[#1A1816] border border-[#E5DFD5] rounded-sm transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Navigation Tabs */}
        <div className="px-6 pt-4 pb-3 border-b border-[#E5DFD5] bg-[#F2EFEA]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('new')}
              className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === 'new'
                  ? 'bg-[#1E2D24] text-[#FAF9F7]'
                  : 'text-[#5C564F] hover:text-[#1A1816]'
              }`}
            >
              Reserve Session
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('saved')}
              className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                activeTab === 'saved'
                  ? 'bg-[#1E2D24] text-[#FAF9F7]'
                  : 'text-[#5C564F] hover:text-[#1A1816]'
              }`}
            >
              Saved Visits ({savedBookings.length})
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {activeTab === 'saved' ? (
            <div className="space-y-4">
              {savedBookings.length === 0 ? (
                <div className="py-16 text-center border border-dashed border-[#D5CEC3] bg-[#F2EFEA]/60 px-6">
                  <Calendar className="w-6 h-6 text-[#5C564F] mx-auto mb-3 stroke-[1.5]" />
                  <p className="font-serif text-xl text-[#1A1816] mb-1">
                    No upcoming appointments saved
                  </p>
                  <p className="text-sm text-[#5C564F] mb-5">
                    Select your preferred treatments and time slot to reserve a visit.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('new')}
                    className="px-5 py-2.5 text-xs font-medium bg-[#1E2D24] text-[#FAF9F7] rounded-sm cursor-pointer"
                  >
                    Reserve a Session
                  </button>
                </div>
              ) : (
                savedBookings.map((booking) => {
                  const bookedServices = SALON_SERVICES.filter((s) =>
                    booking.serviceIds.includes(s.id),
                  );
                  return (
                    <div
                      key={booking.id}
                      className="p-5 bg-[#F2EFEA] border border-[#E5DFD5] space-y-3"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-medium text-[#1E2D24] tabular-nums">
                            Confirmed · {booking.reference}
                          </p>
                          <p className="font-serif text-xl font-medium text-[#1A1816] mt-0.5 tabular-nums">
                            {booking.dateLabel} at {booking.timeSlot}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onCancelBooking(booking.id)}
                          aria-label={`Cancel appointment ${booking.reference}`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-[#5C564F] hover:text-[#8B2E2E] border border-[#D5CEC3] rounded-sm transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Cancel</span>
                        </button>
                      </div>

                      <p className="text-xs text-[#5C564F]">
                        Stylist: <span className="text-[#1A1816]">{getStylistName(booking.stylistId)}</span>
                        <span className="mx-2 text-[#B5AEA4]">·</span>
                        Guest: <span className="text-[#1A1816]">{booking.guestName}</span>
                      </p>

                      <ul className="pt-2 border-t border-[#DFD8CC] space-y-1 text-xs text-[#1A1816]">
                        {bookedServices.map((s) => (
                          <li key={s.id} className="flex justify-between gap-4">
                            <span>{s.name}</span>
                            <span className="tabular-nums text-[#5C564F]">{formatINR(s.price)}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2 border-t border-[#DFD8CC] flex items-center justify-between text-xs font-medium text-[#1A1816] tabular-nums">
                        <span>Estimated Duration: {booking.totalMinutes} min</span>
                        <span>Total: {formatINR(booking.totalPrice)}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          ) : confirmedBooking ? (
            <div className="py-6 space-y-6">
              <div className="p-6 bg-[#F2EFEA] border border-[#DFD8CC] space-y-4">
                <div className="flex items-center gap-2.5 text-[#1E2D24]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium tabular-nums">
                    Appointment {confirmedBooking.reference} Confirmed
                  </span>
                </div>

                <h3 className="font-serif text-3xl font-medium text-[#1A1816]">
                  We look forward to welcoming you, {confirmedBooking.guestName}.
                </h3>

                <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#DFD8CC] text-sm">
                  <div>
                    <p className="text-xs text-[#5C564F] mb-1">Date &amp; Time</p>
                    <p className="font-medium text-[#1A1816] tabular-nums">
                      {confirmedBooking.dateLabel} · {confirmedBooking.timeSlot}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#5C564F] mb-1">Stylist</p>
                    <p className="font-medium text-[#1A1816]">
                      {getStylistName(confirmedBooking.stylistId)}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <p className="text-xs text-[#5C564F]">Reserved Treatments</p>
                  {SALON_SERVICES.filter((s) =>
                    confirmedBooking.serviceIds.includes(s.id),
                  ).map((s) => (
                    <div key={s.id} className="flex justify-between text-[#1A1816]">
                      <span>{s.name}</span>
                      <span className="tabular-nums">{formatINR(s.price)}</span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-[#DFD8CC] flex justify-between font-medium text-[#1A1816] tabular-nums">
                    <span>Total ({confirmedBooking.totalMinutes} min)</span>
                    <span>{formatINR(confirmedBooking.totalPrice)}</span>
                  </div>
                </div>

                <p className="text-xs text-[#5C564F]">
                  A summary has been saved to your browser under Saved Visits. Payment is settled
                  in-studio after your session.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('saved')}
                  className="px-5 py-2.5 text-sm font-medium bg-[#1E2D24] text-[#FAF9F7] rounded-sm cursor-pointer"
                >
                  View Saved Visits
                </button>
                <button
                  type="button"
                  onClick={handleResetForNew}
                  className="px-5 py-2.5 text-sm font-medium border border-[#D5CEC3] text-[#1A1816] rounded-sm hover:border-[#1A1816] cursor-pointer"
                >
                  Book Another Visit
                </button>
              </div>
            </div>
          ) : (
            <form id="booking-form" onSubmit={handleConfirm} noValidate className="space-y-8">
              {/* Step 1: Services */}
              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="text-sm font-medium text-[#1A1816]">
                    01. Select Treatments
                  </h3>
                  <span className="text-xs text-[#5C564F] tabular-nums">
                    {selectedServices.length} selected
                  </span>
                </div>

                <div className="divide-y divide-[#E5DFD5] border border-[#E5DFD5] bg-[#FAF9F7]">
                  {SALON_SERVICES.map((service) => {
                    const isChecked = selectedServiceIds.includes(service.id);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => onToggleService(service.id)}
                        className={`w-full px-4 py-3 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                          isChecked ? 'bg-[#F2EFEA]' : 'hover:bg-[#F2EFEA]/50'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 ${
                              isChecked
                                ? 'bg-[#1E2D24] border-[#1E2D24] text-[#FAF9F7]'
                                : 'border-[#B5AEA4]'
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3" />}
                          </span>
                          <div>
                            <p className="text-sm font-medium text-[#1A1816]">{service.name}</p>
                            <p className="text-xs text-[#5C564F] tabular-nums">
                              {service.category} · {service.durationMinutes} min
                            </p>
                          </div>
                        </div>
                        <span className="text-sm font-medium text-[#1A1816] tabular-nums shrink-0">
                          {formatINR(service.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Stylist */}
              <div>
                <h3 className="text-sm font-medium text-[#1A1816] mb-3">
                  02. Choose Stylist
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectStylist('any')}
                    className={`px-4 py-3 text-left border rounded-sm transition-colors cursor-pointer ${
                      selectedStylistId === 'any'
                        ? 'bg-[#1E2D24] border-[#1E2D24] text-[#FAF9F7]'
                        : 'bg-[#FAF9F7] border-[#D5CEC3] text-[#1A1816] hover:border-[#1A1816]'
                    }`}
                  >
                    <p className="text-sm font-medium">First Available</p>
                    <p
                      className={`text-xs ${
                        selectedStylistId === 'any' ? 'text-[#D5CEC3]' : 'text-[#5C564F]'
                      }`}
                    >
                      Earliest studio opening
                    </p>
                  </button>

                  {STYLISTS.map((stylist) => {
                    const active = selectedStylistId === stylist.id;
                    return (
                      <button
                        key={stylist.id}
                        type="button"
                        onClick={() => onSelectStylist(stylist.id)}
                        className={`px-4 py-3 text-left border rounded-sm transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1E2D24] border-[#1E2D24] text-[#FAF9F7]'
                            : 'bg-[#FAF9F7] border-[#D5CEC3] text-[#1A1816] hover:border-[#1A1816]'
                        }`}
                      >
                        <p className="text-sm font-medium">{stylist.name}</p>
                        <p
                          className={`text-xs ${
                            active ? 'text-[#D5CEC3]' : 'text-[#5C564F]'
                          }`}
                        >
                          {stylist.role}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Date & Time */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-[#1A1816]">
                  03. Preferred Date &amp; Time
                </h3>

                <div className="grid grid-cols-4 gap-2">
                  {openDates.map((d) => {
                    const active = selectedDateObj.iso === d.iso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => setSelectedDateIso(d.iso)}
                        className={`py-2.5 px-2 text-center border rounded-sm transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1E2D24] border-[#1E2D24] text-[#FAF9F7]'
                            : 'bg-[#FAF9F7] border-[#D5CEC3] text-[#1A1816] hover:border-[#1A1816]'
                        }`}
                      >
                        <span
                          className={`block text-[11px] ${
                            active ? 'text-[#D5CEC3]' : 'text-[#5C564F]'
                          }`}
                        >
                          {d.weekday}
                        </span>
                        <span className="block text-xs font-medium tabular-nums mt-0.5">
                          {d.dayMonth}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const active = selectedTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2 px-2.5 text-xs font-medium border rounded-sm transition-colors tabular-nums cursor-pointer flex items-center justify-center gap-1.5 ${
                          active
                            ? 'bg-[#1E2D24] border-[#1E2D24] text-[#FAF9F7]'
                            : 'bg-[#FAF9F7] border-[#D5CEC3] text-[#1A1816] hover:border-[#1A1816]'
                        }`}
                      >
                        <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{slot}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Guest Details */}
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-[#1A1816]">04. Guest Details</h3>

                <div>
                  <label htmlFor="guest-name" className="block text-xs font-medium text-[#1A1816] mb-1">
                    Full Name
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Jordan Ellis"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D5CEC3] rounded-sm text-[#1A1816] placeholder:text-[#9A938A] focus:outline-none focus:border-[#1E2D24]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="guest-email"
                      className="block text-xs font-medium text-[#1A1816] mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      id="guest-email"
                      type="email"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      placeholder="jordan@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D5CEC3] rounded-sm text-[#1A1816] placeholder:text-[#9A938A] focus:outline-none focus:border-[#1E2D24]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="guest-phone"
                      className="block text-xs font-medium text-[#1A1816] mb-1"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="guest-phone"
                      type="tel"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+91 98480 12345"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D5CEC3] rounded-sm text-[#1A1816] placeholder:text-[#9A938A] focus:outline-none focus:border-[#1E2D24]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="guest-notes" className="block text-xs font-medium text-[#1A1816] mb-1">
                    Notes for Your Stylist (Optional)
                  </label>
                  <textarea
                    id="guest-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Sensitivity notes, reference inspiration, or quiet-chair preference"
                    className="w-full px-3.5 py-2 text-sm bg-[#FAF9F7] border border-[#D5CEC3] rounded-sm text-[#1A1816] placeholder:text-[#9A938A] focus:outline-none focus:border-[#1E2D24]"
                  />
                </div>
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#8B2E2E]">
                  {formError}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Sticky Footer Bar for Active Booking Form */}
        {activeTab === 'new' && !confirmedBooking && (
          <div className="px-6 py-4 border-t border-[#E5DFD5] bg-[#F2EFEA] flex items-center justify-between gap-4">
            <div className="tabular-nums">
              <p className="text-sm font-medium text-[#1A1816]">
                {formatINR(totalPrice)}{' '}
                <span className="text-xs font-normal text-[#5C564F]">
                  · {totalMinutes} min
                </span>
              </p>
              <p className="text-xs text-[#5C564F]">No deposit required</p>
            </div>

            <button
              type="submit"
              form="booking-form"
              className="px-6 py-3 text-sm font-medium text-[#FAF9F7] bg-[#1E2D24] hover:bg-[#15211A] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Confirm Reservation
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
