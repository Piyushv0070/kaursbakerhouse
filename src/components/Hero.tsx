import { ArrowRight, CheckCircle2, CreditCard, Instagram, MapPin, MessageCircle, Sparkles, Star } from 'lucide-react';
import { BAKERY_CONFIG } from '../config/bakery';

interface HeroProps {
  onStartCustomizing: () => void;
  onQuickWhatsApp: () => void;
  onBrowseReels: () => void;
}

export function Hero({ onStartCustomizing, onQuickWhatsApp, onBrowseReels }: HeroProps) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-[#EADFD4] bg-gradient-to-b from-[#FBF7F2] via-[#F7EFE6] to-[#FBF7F2]">
      {/* Animated Ambient Glows */}
      <div className="animate-float-gentle pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#E8C5BD]/30 blur-3xl" />
      <div className="animate-float-slow pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#D4B483]/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-18">
        {/* Left Editorial Content with Staggered Motion */}
        <div className="lg:col-span-6">
          <div className="animate-hero-up-1 mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#DFCBB8] bg-white/85 px-3.5 py-1.5 text-xs font-medium text-[#5A4338] shadow-xs">
            <span className="inline-flex items-center gap-1 font-semibold text-[#7A8B74]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              100% Eggless Specialist
            </span>
            <span className="text-[#D2C1B0]">|</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#B56357]" />
              {BAKERY_CONFIG.locationLabel}
            </span>
          </div>

          <h1 className="animate-hero-up-2 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-[#2A1D17] sm:text-5xl lg:text-6xl">
            Designer celebration cakes, baked fresh &amp; ordered via{' '}
            <span className="italic text-[#B56357]">WhatsApp or Razorpay.</span>
          </h1>

          <p className="animate-hero-up-3 mt-5 max-w-xl text-base leading-relaxed text-[#5A4338] sm:text-lg">
            Welcome to <strong className="font-semibold text-[#2A1D17]">{BAKERY_CONFIG.brandName}</strong> (
            <a
              href={BAKERY_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-[#C89B54] underline-offset-4 hover:text-[#B56357]"
            >
              {BAKERY_CONFIG.instagramHandle}
            </a>
            ). Design your dream heart, butterfly, or two-tier cake — pay online via Razorpay or order directly on
            WhatsApp &amp; Instagram DM.
          </p>

          {/* Animated CTA Buttons */}
          <div className="animate-hero-up-4 mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartCustomizing}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#2A1D17] px-6 py-3.5 text-sm font-semibold text-[#FBF7F2] shadow-md transition hover:-translate-y-0.5 hover:bg-[#3E2B22]"
            >
              <Sparkles className="h-4 w-4 text-[#E8C5BD] transition-transform group-hover:rotate-12" />
              <span>Customize Your Cake</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onQuickWhatsApp}
              className="inline-flex items-center gap-2 rounded-full border border-[#1E8E49]/30 bg-[#25D366]/12 px-5 py-3.5 text-sm font-semibold text-[#126834] transition hover:-translate-y-0.5 hover:bg-[#25D366]/20"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={onBrowseReels}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DFD1C3] bg-white/85 px-5 py-3.5 text-sm font-medium text-[#2A1D17] transition hover:-translate-y-0.5 hover:border-[#B56357]"
            >
              <Instagram className="h-4 w-4 text-[#B56357]" />
              <span>Watch Review Reels</span>
            </button>
          </div>

          {/* Highlights Strip */}
          <div className="animate-hero-up-4 mt-9 grid grid-cols-3 gap-4 border-t border-[#E6DACD] pt-6">
            <div>
              <div className="font-display text-2xl font-semibold text-[#2A1D17] sm:text-3xl">100%</div>
              <div className="mt-0.5 text-xs text-[#6B5449]">Eggless &amp; Vegan Options</div>
            </div>
            <div>
              <div className="font-display text-2xl font-semibold text-[#2A1D17] sm:text-3xl">Aintree 3336</div>
              <div className="mt-0.5 text-xs text-[#6B5449]">Melbourne West Delivery</div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1 font-display text-2xl font-semibold text-[#2A1D17] sm:text-3xl">
                <CreditCard className="h-5 w-5 text-[#072654]" />
                <span>Razorpay</span>
              </div>
              <div className="mt-0.5 text-xs text-[#6B5449]">+ WhatsApp &amp; Insta DM</div>
            </div>
          </div>
        </div>

        {/* Right Hero Photography with Floating Motion */}
        <div className="animate-hero-media relative lg:col-span-6">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div className="overflow-hidden rounded-[2rem] border border-[#E6D9CC] bg-[#EFE4D8] shadow-2xl">
              <img
                src="/images/hero-cake.jpg"
                alt="Kaur's BakerHouse bespoke two-tier blush and ivory buttercream celebration cake with garden roses and gold leaf"
                className="aspect-[4/3] w-full object-cover transition duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Floating Review Card */}
            <button
              type="button"
              onClick={onBrowseReels}
              className="animate-float-slow absolute -bottom-5 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-[#E8DBD0] bg-white/95 p-3.5 text-left shadow-xl backdrop-blur-sm transition hover:scale-[1.02] sm:left-6 sm:right-auto sm:max-w-xs"
            >
              <div className="flex items-center gap-3">
                <img
                  src="/images/future-mrs-heart.jpg"
                  alt="Future Mrs Heart Cake review"
                  className="h-12 w-12 rounded-xl object-cover"
                />
                <div>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <span className="ml-1 text-xs font-bold text-[#2A1D17]">5.0</span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-[#2A1D17]">Loved on {BAKERY_CONFIG.instagramHandle}</p>
                  <p className="text-[11px] text-[#7A6256]">Watch customer Reels &amp; reviews →</p>
                </div>
              </div>
            </button>

            {/* Top Floating Tag */}
            <div className="animate-float-gentle absolute top-4 right-4 rounded-full border border-white/60 bg-[#2A1D17]/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#FBF7F2] backdrop-blur-md">
              Made to Order · {BAKERY_CONFIG.noticeLeadTime}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
