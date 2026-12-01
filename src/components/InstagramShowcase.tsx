import { useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Film,
  Heart,
  Instagram,
  MapPin,
  Play,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { BAKERY_CONFIG, INSTAGRAM_FEED_PHOTOS, INSTAGRAM_REEL_REVIEWS } from '../config/bakery';
import type { CustomCakeConfig, InstagramReelReview } from '../types/bakery';

interface InstagramShowcaseProps {
  onCustomizeFromReel: (preset: Partial<CustomCakeConfig>) => void;
}

export function InstagramShowcase({ onCustomizeFromReel }: InstagramShowcaseProps) {
  const [activeReelIndex, setActiveReelIndex] = useState<number | null>(null);
  const [likedReels, setLikedReels] = useState<Record<string, boolean>>({});
  const modalTouchX = useRef<number | null>(null);

  const activeReel: InstagramReelReview | null =
    activeReelIndex !== null ? INSTAGRAM_REEL_REVIEWS[activeReelIndex] ?? null : null;

  const toggleLike = (id: string) => {
    setLikedReels((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const goPrevReel = () => {
    setActiveReelIndex((idx) =>
      idx === null ? null : (idx - 1 + INSTAGRAM_REEL_REVIEWS.length) % INSTAGRAM_REEL_REVIEWS.length
    );
  };

  const goNextReel = () => {
    setActiveReelIndex((idx) => (idx === null ? null : (idx + 1) % INSTAGRAM_REEL_REVIEWS.length));
  };

  return (
    <section id="instagram" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      {/* Instagram Profile Header Card */}
      <div className="rounded-3xl border border-[#E6D9CC] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4 sm:items-center sm:gap-6">
            <div className="relative shrink-0 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[3px]">
              <div className="overflow-hidden rounded-full bg-[#FAF4ED] p-0.5">
                <img
                  src={BAKERY_CONFIG.logoUrl}
                  alt={`${BAKERY_CONFIG.brandName} Instagram Logo`}
                  className="h-16 w-16 scale-[1.04] rounded-full object-cover sm:h-20 sm:w-20"
                />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-display text-2xl font-semibold text-[#2A1D17] sm:text-3xl">
                  {BAKERY_CONFIG.brandName}
                </h2>
                <a
                  href={BAKERY_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#FBF2F4] px-3 py-1 text-xs font-semibold text-[#B56357] transition hover:bg-[#F5E0E4]"
                >
                  {BAKERY_CONFIG.instagramHandle}
                </a>
                <span className="rounded-full border border-[#E5D9CD] bg-[#FBF7F2] px-2.5 py-0.5 text-[11px] font-medium text-[#7A6256]">
                  Bakery
                </span>
              </div>
              <p className="mt-2 max-w-xl text-sm text-[#5A4338]">
                {BAKERY_CONFIG.tagline} · Custom Celebration Cakes, Butterfly Cakes, Wedding Reception Tiers &amp;
                Eggless Bakes. Delivery available across Melbourne West.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-[#2A1D17]">
                <span>{BAKERY_CONFIG.instagramStats.posts} posts</span>
                <span className="text-[#D4C4B7]">•</span>
                <span>{BAKERY_CONFIG.instagramStats.followers} followers</span>
                <span className="text-[#D4C4B7]">•</span>
                <a
                  href={BAKERY_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[#7A8B74] hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {BAKERY_CONFIG.pickupHub}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BAKERY_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C13584] via-[#E1306C] to-[#F56040] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
            >
              <Instagram className="h-4 w-4" />
              <span>Follow {BAKERY_CONFIG.instagramHandle}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Customer Review Reels Section */}
      <div className="mt-12">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-[#B56357] uppercase">
              <Film className="h-3.5 w-3.5" />
              Instagram Reels · Verified Customer Love
            </span>
            <h3 className="font-display mt-1.5 text-3xl font-semibold text-[#2A1D17] sm:text-4xl">
              Cake Unboxings &amp; Review Reels
            </h3>
          </div>
          <p className="text-xs text-[#7A6256]">
            Tap any Reel to watch &amp; swipe between customer reviews
          </p>
        </div>

        <div className="mt-7 flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4">
          {INSTAGRAM_REEL_REVIEWS.map((reel, idx) => {
            const isLiked = !!likedReels[reel.id];
            return (
              <div
                key={reel.id}
                className="group relative flex w-[76vw] shrink-0 flex-col overflow-hidden rounded-3xl border border-[#E6D9CC] bg-[#1E1410] text-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-auto"
              >
                <button
                  type="button"
                  onClick={() => setActiveReelIndex(idx)}
                  className="relative aspect-[9/14] w-full overflow-hidden text-left"
                >
                  <img
                    src={reel.thumbnail}
                    alt={`${reel.cakeOrdered} review reel by ${reel.customerName}`}
                    className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A110D] via-[#1A110D]/25 to-black/30" />

                  <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs">
                      <Film className="h-3 w-3 text-[#E8C5BD]" />
                      Reel · {reel.duration}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#3C5037]">
                      {reel.dietary}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/50 bg-black/40 text-white backdrop-blur-md transition group-hover:scale-110 group-hover:bg-[#B56357]">
                      <Play className="ml-0.5 h-6 w-6 fill-white" />
                    </span>
                  </div>

                  <div className="absolute right-3.5 bottom-3.5 left-3.5">
                    <div className="flex items-center gap-1 text-amber-400">
                      {Array.from({ length: reel.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                      ))}
                      <span className="ml-1.5 text-[11px] font-medium text-white/85">{reel.suburb}</span>
                    </div>
                    <h4 className="mt-1.5 text-sm leading-snug font-semibold text-white">{reel.cakeOrdered}</h4>
                    <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-white/85">&ldquo;{reel.quote}&rdquo;</p>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-white/75">
                      <span>
                        {reel.customerName} ({reel.customerHandle})
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Eye className="h-3 w-3" /> {reel.views}
                      </span>
                    </div>
                  </div>
                </button>

                <div className="flex items-center justify-between border-t border-white/10 bg-[#241813] px-3.5 py-2.5">
                  <button
                    type="button"
                    onClick={() => toggleLike(reel.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 transition hover:text-white"
                  >
                    <Heart className={`h-4 w-4 ${isLiked ? 'fill-[#E1306C] text-[#E1306C]' : ''}`} />
                    <span>{isLiked ? 'Liked' : reel.likes}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onCustomizeFromReel(reel.presetConfig)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5 text-[11px] font-semibold text-[#FBF7F2] transition hover:bg-[#B56357]"
                  >
                    <SlidersHorizontal className="h-3 w-3" />
                    <span>Order This Style</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Instagram Photo Feed Grid */}
      <div className="mt-14">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl font-semibold text-[#2A1D17] sm:text-3xl">
            Recent Creations on {BAKERY_CONFIG.instagramHandle}
          </h3>
          <a
            href={BAKERY_CONFIG.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#B56357] hover:underline"
          >
            <span>Open full Instagram</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {INSTAGRAM_FEED_PHOTOS.map((photo) => (
            <a
              key={photo.id}
              href={BAKERY_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-2xl border border-[#E7DBD0] bg-[#EFE4D8]"
            >
              <img
                src={photo.image}
                alt={photo.caption}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-108"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-transparent to-transparent p-3 opacity-0 transition duration-300 group-hover:opacity-100">
                <p className="text-[11px] leading-snug font-medium text-white">{photo.caption}</p>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Swipeable Reel Playback Modal */}
      {activeReel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveReelIndex(null)}
        >
          <div
            className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl bg-[#1F1510] text-white shadow-2xl md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              modalTouchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (modalTouchX.current === null) return;
              const dx = e.changedTouches[0].clientX - modalTouchX.current;
              if (dx < -55) goNextReel();
              if (dx > 55) goPrevReel();
              modalTouchX.current = null;
            }}
          >
            <button
              type="button"
              onClick={() => setActiveReelIndex(null)}
              className="absolute top-3.5 right-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/85"
              aria-label="Close Reel modal"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[9/14] max-h-[540px] w-full bg-black">
              {activeReel.reelUrl ? (
                <iframe
                  src={`${activeReel.reelUrl.replace(/\/$/, '')}/embed`}
                  className="h-full w-full border-0"
                  allowFullScreen
                  title={`Instagram Reel by ${activeReel.customerName}`}
                />
              ) : (
                <>
                  <img
                    src={activeReel.thumbnail}
                    alt={activeReel.cakeOrdered}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
                  <div className="absolute top-3 right-3 left-3 h-1 overflow-hidden rounded-full bg-white/30">
                    <div key={activeReel.id} className="animate-reel-progress h-full rounded-full bg-white" />
                  </div>
                  <div className="absolute right-3 bottom-4 left-3 flex items-center justify-between text-xs text-white/85">
                    <span>{BAKERY_CONFIG.instagramHandle}</span>
                    <span>Swipe ← / → for more Reels</span>
                  </div>
                </>
              )}

              {/* Prev / Next Controls */}
              <button
                type="button"
                onClick={goPrevReel}
                className="absolute top-1/2 left-2.5 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/80"
                aria-label="Previous Reel"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNextReel}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/80"
                aria-label="Next Reel"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col justify-between bg-[#FBF7F2] p-6 text-[#2A1D17]">
              <div>
                <div className="flex items-center gap-1.5 text-amber-500">
                  {Array.from({ length: activeReel.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-amber-400" />
                  ))}
                  <span className="ml-1 text-xs font-bold text-[#2A1D17]">5.0 Verified Customer Review</span>
                </div>

                <h4 className="font-display mt-3 text-3xl leading-tight font-semibold text-[#2A1D17]">
                  {activeReel.cakeOrdered}
                </h4>

                <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-full bg-[#3C5037]/12 px-2.5 py-1 text-[#3C5037]">{activeReel.dietary}</span>
                  <span className="rounded-full bg-[#EFE4D8] px-2.5 py-1 text-[#5A4338]">{activeReel.suburb}</span>
                </div>

                <blockquote className="mt-5 rounded-2xl border border-[#E8DBD0] bg-white p-4 text-sm leading-relaxed text-[#5A4338] italic">
                  &ldquo;{activeReel.quote}&rdquo;
                </blockquote>

                <div className="mt-3 text-xs font-semibold text-[#7A6256]">
                  — {activeReel.customerName} · {activeReel.customerHandle}
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-[#E8DBD0] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    onCustomizeFromReel(activeReel.presetConfig);
                    setActiveReelIndex(null);
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2A1D17] px-5 py-3 text-xs font-semibold text-[#FBF7F2] transition hover:bg-[#412E25]"
                >
                  <SlidersHorizontal className="h-4 w-4 text-[#E8C5BD]" />
                  <span>Customize This Exact Cake</span>
                </button>
                <a
                  href={activeReel.reelUrl || BAKERY_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#DFCFC0] bg-white px-5 py-2.5 text-xs font-semibold text-[#2A1D17] transition hover:border-[#B56357]"
                >
                  <Instagram className="h-4 w-4 text-[#B56357]" />
                  <span>View on {BAKERY_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
