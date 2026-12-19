import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { formatINR, SALON_SERVICES, ServiceCategory } from '../data/salonData';

interface ServiceMenuProps {
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onProceedToBook: () => void;
}

const CATEGORIES: Array<'All Services' | ServiceCategory> = [
  'All Services',
  'Cutting & Styling',
  'Dimensional Color',
  'Scalp & Rituals',
];

export function ServiceMenu({
  selectedServiceIds,
  onToggleService,
  onProceedToBook,
}: ServiceMenuProps) {
  const [activeCategory, setActiveCategory] = useState<'All Services' | ServiceCategory>(
    'All Services',
  );

  const visibleServices =
    activeCategory === 'All Services'
      ? SALON_SERVICES
      : SALON_SERVICES.filter((service) => service.category === activeCategory);

  const selectedServices = SALON_SERVICES.filter((s) => selectedServiceIds.includes(s.id));
  const totalAmount = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const totalMinutes = selectedServices.reduce((sum, s) => sum + s.durationMinutes, 0);

  return (
    <section id="services" className="py-20 md:py-24 border-b border-[#E5DFD5]">
      <div className="max-w-[1240px] mx-auto px-6">
        {/* Section Header & Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E5DFD5]">
          <div className="max-w-xl">
            <p className="text-xs text-[#5C564F] tracking-wide mb-3">
              Service Menu · Transparent Pricing
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1A1816] tracking-tight">
              Curated treatments for hair structure, color longevity, and scalp balance.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter salon services by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2EFEA] border border-[#E5DFD5] rounded-sm self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs md:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#1E2D24] text-[#FAF9F7]'
                      : 'text-[#5C564F] hover:text-[#1A1816]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service List */}
        <div className="divide-y divide-[#E5DFD5]">
          {visibleServices.map((service) => {
            const isSelected = selectedServiceIds.includes(service.id);
            return (
              <div
                key={service.id}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start md:items-center transition-colors duration-150"
              >
                <div className="md:col-span-6 space-y-1.5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-medium text-[#5C564F] tabular-nums">
                      {service.index}.
                    </span>
                    <h3 className="font-serif text-2xl font-medium text-[#1A1816]">
                      {service.name}
                    </h3>
                  </div>
                  <p className="text-sm text-[#5C564F] leading-relaxed pl-7 max-w-xl">
                    {service.description}
                  </p>
                </div>

                <div className="md:col-span-3 pl-7 md:pl-0 flex items-center gap-3 text-sm text-[#5C564F]">
                  <span>{service.category}</span>
                  <span aria-hidden="true" className="text-[#B5AEA4]">·</span>
                  <span className="tabular-nums">{service.durationMinutes} min</span>
                </div>

                <div className="md:col-span-3 pl-7 md:pl-0 flex items-center justify-between md:justify-end gap-6">
                  <span className="text-lg font-medium text-[#1A1816] tabular-nums">
                    {formatINR(service.price)}
                  </span>

                  <button
                    type="button"
                    onClick={() => onToggleService(service.id)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-sm border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#1E2D24] border-[#1E2D24] text-[#FAF9F7]'
                        : 'bg-transparent border-[#D5CEC3] text-[#1A1816] hover:border-[#1A1816]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Selected</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Select</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Appointment Estimate Strip */}
        <div className="mt-10 p-6 md:px-8 bg-[#F2EFEA] border border-[#E5DFD5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-medium text-[#1A1816]">
              {selectedServices.length === 0
                ? 'Select one or more treatments above to build your session.'
                : `${selectedServices.length} ${
                    selectedServices.length === 1 ? 'treatment' : 'treatments'
                  } selected`}
            </p>
            {selectedServices.length > 0 && (
              <p className="text-xs text-[#5C564F] tabular-nums">
                Estimated duration: {totalMinutes} min · Estimated total: {formatINR(totalAmount)}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onProceedToBook}
            className="px-6 py-3 text-sm font-medium text-[#FAF9F7] bg-[#1E2D24] hover:bg-[#15211A] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {selectedServices.length > 0
              ? 'Continue to Date & Time'
              : 'Schedule Consultation'}
          </button>
        </div>
      </div>
    </section>
  );
}
