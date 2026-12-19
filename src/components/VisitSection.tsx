import { useState, FormEvent } from 'react';
import { CheckCircle2, MapPin, Phone, Mail } from 'lucide-react';
import { SALON_HOURS } from '../data/salonData';

export function VisitSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [preferredWindow, setPreferredWindow] = useState('Morning (9 AM – 12 PM)');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    const trimmedContact = contact.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const digitsOnly = trimmedContact.replace(/\D/g, '');
    const isValidPhone = digitsOnly.length >= 10;

    if (!isValidEmail && !isValidPhone) {
      setError('Please enter a valid email address or 10-digit phone number.');
      return;
    }

    setError('');
    setSubmitted(true);
  }

  return (
    <section id="visit" className="py-20 md:py-24 bg-[#F2EFEA]">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Studio Address & Hours */}
          <div className="lg:col-span-6 space-y-10">
            <div>
              <p className="text-xs text-[#5C564F] tracking-wide mb-3">
                Visit the Atelier · Kakinada
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1A1816] tracking-tight mb-6">
                Bhanugudi Junction, Main Road
              </h2>
              <div className="space-y-2.5 text-sm text-[#5C564F]">
                <p className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#1E2D24] shrink-0" aria-hidden="true" />
                  <span>4-2-18 Main Road, Near Bhanugudi Junction, Kakinada, Andhra Pradesh 533003</span>
                </p>
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="w-4 h-4 text-[#1E2D24] shrink-0" aria-hidden="true" />
                  <a href="tel:+918842340184" className="hover:text-[#1A1816] transition-colors">
                    +91 884 234 0184
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#1E2D24] shrink-0" aria-hidden="true" />
                  <a
                    href="mailto:concierge@maisonverve.com"
                    className="hover:text-[#1A1816] transition-colors"
                  >
                    concierge@maisonverve.com
                  </a>
                </p>
              </div>
            </div>

            <div className="border-t border-[#DFD8CC] pt-8">
              <h3 className="text-sm font-medium text-[#1A1816] mb-4">Studio Hours</h3>
              <dl className="divide-y divide-[#DFD8CC] text-sm">
                {SALON_HOURS.map((row) => (
                  <div key={row.day} className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#5C564F]">{row.day}</dt>
                    <dd
                      className={`tabular-nums ${
                        row.isClosed ? 'text-[#5C564F]' : 'font-medium text-[#1A1816]'
                      }`}
                    >
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Concierge Consultation Callback Form */}
          <div className="lg:col-span-6 bg-[#FAF9F7] border border-[#DFD8CC] p-8 md:p-10">
            <h3 className="font-serif text-2xl md:text-3xl font-medium text-[#1A1816] mb-2">
              Request a Color or Bridal Consultation
            </h3>
            <p className="text-sm text-[#5C564F] mb-8">
              Unsure which service fits your hair history? Leave your details and our studio
              concierge will reach out with a tailored recommendation.
            </p>

            {submitted ? (
              <div className="p-6 bg-[#F2EFEA] border border-[#DFD8CC] space-y-3">
                <div className="flex items-center gap-2.5 text-[#1E2D24]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium">Consultation request received</span>
                </div>
                <p className="text-sm text-[#5C564F] leading-relaxed">
                  Thank you, <span className="text-[#1A1816] font-medium">{name}</span>. Our
                  concierge will contact you at{' '}
                  <span className="text-[#1A1816] font-medium">{contact}</span> during your
                  preferred window ({preferredWindow}).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setContact('');
                    setNote('');
                  }}
                  className="text-xs font-medium text-[#1E2D24] underline underline-offset-4 cursor-pointer"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label htmlFor="consult-name" className="block text-xs font-medium text-[#1A1816] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Claire Bennett"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D5CEC3] rounded-sm text-[#1A1816] placeholder:text-[#9A938A] focus:outline-none focus:border-[#1E2D24]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="consult-contact"
                      className="block text-xs font-medium text-[#1A1816] mb-1.5"
                    >
                      Phone or Email
                    </label>
                    <input
                      id="consult-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+91 98480 12345 or email"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D5CEC3] rounded-sm text-[#1A1816] placeholder:text-[#9A938A] focus:outline-none focus:border-[#1E2D24]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consult-window"
                      className="block text-xs font-medium text-[#1A1816] mb-1.5"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="consult-window"
                      value={preferredWindow}
                      onChange={(e) => setPreferredWindow(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D5CEC3] rounded-sm text-[#1A1816] focus:outline-none focus:border-[#1E2D24]"
                    >
                      <option>Morning (9 AM – 12 PM)</option>
                      <option>Afternoon (12 PM – 4 PM)</option>
                      <option>Evening (4 PM – 7 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="consult-note" className="block text-xs font-medium text-[#1A1816] mb-1.5">
                    Hair Goals or Color History (Optional)
                  </label>
                  <textarea
                    id="consult-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Share recent color treatments, texture goals, or event dates..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F7] border border-[#D5CEC3] rounded-sm text-[#1A1816] placeholder:text-[#9A938A] focus:outline-none focus:border-[#1E2D24]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#8B2E2E]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3 text-sm font-medium text-[#FAF9F7] bg-[#1E2D24] hover:bg-[#15211A] rounded-sm transition-colors duration-150 cursor-pointer"
                >
                  Request Consultation Call
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
