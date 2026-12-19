import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, STUDIO_FACTS } from '../data/salonData';
import { SalonImage } from './SalonImage';

interface HeroProps {
  onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section className="border-b border-[#E5DFD5]">
      <div className="max-w-[1240px] mx-auto px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs md:text-sm text-[#5C564F] tracking-wide mb-6">
                <span>Hair</span>
                <span aria-hidden="true" className="mx-2.5 text-[#B5AEA4]">·</span>
                <span>Botanical Color</span>
                <span aria-hidden="true" className="mx-2.5 text-[#B5AEA4]">·</span>
                <span>Scalp Rituals</span>
                <span aria-hidden="true" className="mx-2.5 text-[#B5AEA4]">·</span>
                <span>Kakinada</span>
              </p>

              <h1
                className="font-serif font-medium text-[#1A1816] leading-[1.08] tracking-tight mb-6 max-w-xl"
                style={{ fontSize: 'clamp(2.5rem, 4.2vw, 3.85rem)' }}
              >
                Precision cutting and botanical color tailored to your texture.
              </h1>

              <p className="text-base md:text-lg text-[#5C564F] leading-relaxed max-w-lg mb-10">
                An unhurried daylight studio near Bhanugudi Junction. We pair architectural
                dry-and-wet shaping with ammonia-free pigments and Japanese micro-mist scalp care so
                your hair grows out effortlessly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium text-[#FAF9F7] bg-[#1E2D24] hover:bg-[#15211A] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E2D24]"
              >
                <span>Book Your Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#1A1816] border-b border-[#1A1816]/40 hover:border-[#1A1816] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Service Menu
              </a>
            </div>
          </div>

          {/* Dominant Visual Focal Carrier */}
          <div className="lg:col-span-6">
            <div className="w-full h-full min-h-[320px] lg:min-h-[480px] overflow-hidden bg-[#EFECE6] border border-[#E5DFD5]">
              <SalonImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackLabel="Maison Verve Studio"
                priority
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Studio Facts Strip */}
        <div className="mt-12 pt-8 border-t border-[#E5DFD5] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STUDIO_FACTS.map((fact) => (
            <div key={fact.label} className="space-y-1">
              <p className="font-serif text-2xl font-medium text-[#1A1816] tabular-nums">
                {fact.value}
              </p>
              <p className="text-xs md:text-sm text-[#5C564F]">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
