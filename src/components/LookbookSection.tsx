import { CLIENT_OUTCOMES, LOOKBOOK_IMAGES } from '../data/salonData';
import { SalonImage } from './SalonImage';

export function LookbookSection() {
  return (
    <section id="lookbook" className="py-20 md:py-24 border-b border-[#E5DFD5]">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="max-w-xl mb-14">
          <p className="text-xs text-[#5C564F] tracking-wide mb-3">
            Studio Lookbook &amp; Client Outcomes
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1A1816] tracking-tight">
            Healthy cuticle integrity and natural grow-out measured in months, not days.
          </h2>
        </div>

        {/* Asymmetric Visual Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <figure className="lg:col-span-7 flex flex-col">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE6] border border-[#E5DFD5] mb-4">
              <SalonImage
                src={LOOKBOOK_IMAGES.dimensionalColor.src}
                alt={LOOKBOOK_IMAGES.dimensionalColor.alt}
                fallbackLabel={LOOKBOOK_IMAGES.dimensionalColor.caption}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <span className="font-serif text-xl font-medium text-[#1A1816]">
                {LOOKBOOK_IMAGES.dimensionalColor.caption}
              </span>
              <span className="text-xs text-[#5C564F] tabular-nums">
                {LOOKBOOK_IMAGES.dimensionalColor.detail}
              </span>
            </figcaption>
          </figure>

          <figure className="lg:col-span-5 flex flex-col">
            <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 w-full overflow-hidden bg-[#EFECE6] border border-[#E5DFD5] mb-4">
              <SalonImage
                src={LOOKBOOK_IMAGES.botanicalRitual.src}
                alt={LOOKBOOK_IMAGES.botanicalRitual.alt}
                fallbackLabel={LOOKBOOK_IMAGES.botanicalRitual.caption}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="flex flex-col gap-1">
              <span className="font-serif text-xl font-medium text-[#1A1816]">
                {LOOKBOOK_IMAGES.botanicalRitual.caption}
              </span>
              <span className="text-xs text-[#5C564F] tabular-nums">
                {LOOKBOOK_IMAGES.botanicalRitual.detail}
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Attributable Client Outcomes Adjacent to Visual Proof */}
        <div className="pt-12 border-t border-[#E5DFD5] grid grid-cols-1 md:grid-cols-3 gap-8">
          {CLIENT_OUTCOMES.map((item) => (
            <div key={item.id} className="space-y-3">
              <p className="text-xs text-[#5C564F]">{item.serviceTag}</p>
              <p className="text-sm md:text-[15px] text-[#1A1816] leading-relaxed">
                “{item.outcome}”
              </p>
              <div className="pt-1">
                <p className="text-sm font-medium text-[#1A1816]">{item.clientName}</p>
                <p className="text-xs text-[#5C564F]">{item.clientRole}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
