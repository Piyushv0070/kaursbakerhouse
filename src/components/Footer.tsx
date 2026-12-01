import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BAKERY_CONFIG, MELBOURNE_WEST_SUBURBS } from '../config/bakery';
import { buildQuickConciergeWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const quickUrl = buildQuickConciergeWhatsAppUrl('General Enquiry', '');

  return (
    <footer className="border-t border-[#E6D9CC] bg-[#F3EAE0] text-[#2A1D17]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3.5">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#D4B483] bg-[#FAF4ED] shadow-xs">
              <img
                src={BAKERY_CONFIG.logoUrl}
                alt={`${BAKERY_CONFIG.brandName} logo`}
                className="h-full w-full scale-[1.04] object-cover"
              />
            </div>
            <div>
              <div className="font-display text-3xl font-semibold text-[#2A1D17]">{BAKERY_CONFIG.brandName}</div>
              <div className="text-[11px] font-medium tracking-wider text-[#8C7062] uppercase">
                {BAKERY_CONFIG.tagline}
              </div>
            </div>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5A4338]">
            Bespoke custom-order celebration cakes, 100% eggless Indian-fusion &amp; classic bakes, and curated
            dessert gift hampers crafted in {BAKERY_CONFIG.locationLabel}.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              href={BAKERY_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#2A1D17] shadow-2xs transition hover:text-[#B56357]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#B56357]" />
              {BAKERY_CONFIG.brandName} ({BAKERY_CONFIG.instagramHandle})
            </a>
            <a
              href={quickUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#19994A] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition hover:bg-[#147F3D]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Order Desk
            </a>
          </div>
        </div>

        <div className="md:col-span-4">
          <h4 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#8C7062] uppercase">
            <MapPin className="h-3.5 w-3.5 text-[#B56357]" />
            Melbourne&apos;s West Delivery Suburbs
          </h4>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#5A4338]">
            {MELBOURNE_WEST_SUBURBS.slice(0, 8).map((s) => (
              <li key={s.name}>{s.name}</li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-xs font-bold tracking-wider text-[#8C7062] uppercase">Studio Address &amp; Notice</h4>
          <p className="mt-3 text-xs leading-relaxed text-[#5A4338]">
            <a
              href={BAKERY_CONFIG.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[#2A1D17] underline decoration-[#C89B54] underline-offset-2 hover:text-[#B56357]"
            >
              {BAKERY_CONFIG.pickupHub}
            </a>
            <br />
            <span className="mt-2 inline-block font-semibold text-[#2A1D17]">
              {BAKERY_CONFIG.noticeLeadTime}.
            </span>
          </p>
        </div>
      </div>

      <div className="border-t border-[#E4D6C8] py-5 text-center text-xs text-[#7A6256]">
        <div>
          © {new Date().getFullYear()} {BAKERY_CONFIG.brandName} ({BAKERY_CONFIG.instagramHandle}) · Aintree,
          Melbourne VIC 3336.
        </div>
        <div className="mt-1 text-[11px] text-[#8C7062]">
          Designer cakes storefront template inspired by{' '}
          <a
            href="https://cremecastle.in/collections/designer-cake"
            target="_blank"
            rel="noreferrer"
            className="underline hover:text-[#2A1D17]"
          >
            Creme Castle (cremecastle.in)
          </a>{' '}
          · Custom built for {BAKERY_CONFIG.brandName}.
        </div>
      </div>
    </footer>
  );
}
