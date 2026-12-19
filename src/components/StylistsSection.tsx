import { ArrowUpRight } from 'lucide-react';
import { STYLISTS } from '../data/salonData';
import { SalonImage } from './SalonImage';

interface StylistsSectionProps {
  onBookWithStylist: (stylistId: string) => void;
}

export function StylistsSection({ onBookWithStylist }: StylistsSectionProps) {
  return (
    <section id="stylists" className="py-20 md:py-24 bg-[#F2EFEA] border-b border-[#E5DFD5]">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="max-w-xl mb-14">
          <p className="text-xs text-[#5C564F] tracking-wide mb-3">
            The Atelier Team · By Appointment
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1A1816] tracking-tight">
            Senior craftspeople dedicated to unhurried, one-on-one sessions.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STYLISTS.map((stylist) => {
            const firstName = stylist.name.split(' ')[0];
            return (
              <article key={stylist.id} className="flex flex-col">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#E7E1D8] border border-[#DFD8CC] mb-5">
                  <SalonImage
                    src={stylist.image}
                    alt={stylist.imageAlt}
                    fallbackLabel={stylist.name}
                    className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>

                <div className="flex items-baseline justify-between gap-4 mb-1.5">
                  <h3 className="font-serif text-2xl font-medium text-[#1A1816]">
                    {stylist.name}
                  </h3>
                  <span className="text-xs text-[#5C564F] tabular-nums whitespace-nowrap shrink-0">
                    {stylist.experienceYears} yrs
                  </span>
                </div>

                <p className="text-xs text-[#5C564F] mb-3">
                  <span>{stylist.role}</span>
                  <span aria-hidden="true" className="mx-2 text-[#B5AEA4]">·</span>
                  <span>{stylist.availabilityNote}</span>
                </p>

                <p className="text-sm font-medium text-[#1A1816] mb-2">{stylist.specialty}</p>

                <p className="text-sm text-[#5C564F] leading-relaxed mb-6 flex-1">
                  {stylist.bio}
                </p>

                <div>
                  <button
                    type="button"
                    onClick={() => onBookWithStylist(stylist.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E2D24] border-b border-[#1E2D24]/40 hover:border-[#1E2D24] pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Book with {firstName}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
