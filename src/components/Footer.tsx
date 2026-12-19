interface FooterProps {
  onOpenBooking: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-[#FAF9F7] border-t border-[#E5DFD5] py-12">
      <div className="max-w-[1240px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-serif text-xl font-medium text-[#1A1816]">Maison Verve</p>
          <p className="text-xs text-[#5C564F]">
            4-2-18 Main Road, Near Bhanugudi Junction, Kakinada · Hair, Botanical Color &amp; Scalp Atelier
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#5C564F]">
          <a href="#services" className="hover:text-[#1A1816] transition-colors">
            Services
          </a>
          <a href="#stylists" className="hover:text-[#1A1816] transition-colors">
            Stylists
          </a>
          <a href="#lookbook" className="hover:text-[#1A1816] transition-colors">
            Lookbook
          </a>
          <a href="#visit" className="hover:text-[#1A1816] transition-colors">
            Visit
          </a>
          <button
            type="button"
            onClick={onOpenBooking}
            className="font-medium text-[#1E2D24] hover:underline underline-offset-4 cursor-pointer"
          >
            Book Appointment
          </button>
        </div>

        <p className="text-xs text-[#5C564F] tabular-nums">
          © {new Date().getFullYear()} Maison Verve Studio LLC
        </p>
      </div>
    </footer>
  );
}
