import { useRef, useState } from 'react';
import {
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { BAKERY_CONFIG } from '../config/bakery';
import type { AppView } from '../types/bakery';

export interface QuickCategoryPreset {
  id: string;
  label: string;
  category: string;
  occasion: string;
  egglessOnly: boolean;
  query: string;
}

export const COLLECTION_STRIP_LINKS: QuickCategoryPreset[] = [
  { id: 'all', label: 'All Cakes', category: 'All', occasion: 'All Occasions', egglessOnly: false, query: '' },
  {
    id: 'wedding',
    label: 'Wedding & Bridal',
    category: 'All',
    occasion: 'Bridal & Bachelorette',
    egglessOnly: false,
    query: '',
  },
  {
    id: 'heart',
    label: 'Vintage Heart',
    category: 'Bridal & Heart Cakes',
    occasion: 'All Occasions',
    egglessOnly: false,
    query: '',
  },
  {
    id: 'eggless',
    label: '100% Eggless',
    category: '100% Eggless',
    occasion: 'All Occasions',
    egglessOnly: true,
    query: '',
  },
  {
    id: 'butterfly',
    label: 'Butterfly & Floral',
    category: 'All',
    occasion: 'All Occasions',
    egglessOnly: false,
    query: 'Butterfly',
  },
  {
    id: 'biscoff',
    label: 'Biscoff & Drip',
    category: 'All',
    occasion: 'All Occasions',
    egglessOnly: false,
    query: 'Biscoff',
  },
  {
    id: 'bento',
    label: 'Bento & Hampers',
    category: 'Gift Hampers',
    occasion: 'All Occasions',
    egglessOnly: false,
    query: '',
  },
];

interface NavbarProps {
  activeView: AppView;
  activeStripId: string | null;
  cartCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategoryQuick: (preset: QuickCategoryPreset) => void;
  onNavigate: (view: AppView) => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: { id: AppView; label: string; icon?: boolean }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Designer Cakes' },
  { id: 'studio', label: 'Cake Studio', icon: true },
  { id: 'instagram', label: 'Instagram & Reels' },
  { id: 'whatsapp', label: 'WhatsApp Order' },
];

export function Navbar({
  activeView,
  activeStripId,
  cartCount,
  searchQuery,
  onSearchChange,
  onSelectCategoryQuick,
  onNavigate,
  onOpenCart,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const drawerTouchX = useRef<number | null>(null);

  const handleNavClick = (view: AppView) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeView !== 'menu') {
      onNavigate('menu');
    }
  };

  return (
    <>
      {/* Top Announcement Strip */}
      <div className="bg-[#2A1D17] px-3 py-1.5 text-center text-[11px] font-medium tracking-wide text-[#FBF7F2]">
        <span className="text-[#E8C5BD]">100% Eggless Specialist</span> · Handcrafted in{' '}
        <a href={BAKERY_CONFIG.mapsUrl} target="_blank" rel="noreferrer" className="underline decoration-[#C89B54]">
          18 Tuckeroo Rd, Aintree
        </a>{' '}
        · Pay via Razorpay or Order on WhatsApp /{' '}
        <a
          href={BAKERY_CONFIG.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-[#E8C5BD] hover:underline"
        >
          {BAKERY_CONFIG.instagramHandle}
        </a>
      </div>

      <header className="sticky top-0 z-40 border-b border-[#E7DDD2] bg-[#FBF7F2]/96 backdrop-blur-md">
        {/* Main Header Row */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-2.5 text-left"
          >
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#D4B483] bg-[#FAF4ED] shadow-sm transition-transform group-hover:scale-105 sm:h-11 sm:w-11">
              <img
                src={BAKERY_CONFIG.logoUrl}
                alt={`${BAKERY_CONFIG.brandName} logo`}
                className="h-full w-full scale-[1.04] object-cover"
              />
            </div>
            <div>
              <div className="font-display text-lg leading-none font-semibold tracking-tight text-[#2A1D17] sm:text-2xl">
                {BAKERY_CONFIG.brandName}
              </div>
              <div className="mt-0.5 flex items-center gap-1 text-[10px] font-medium tracking-wider text-[#7A6256] uppercase sm:text-[11px]">
                <span>Melbourne West</span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden text-[#B56357] sm:inline">{BAKERY_CONFIG.instagramHandle}</span>
              </div>
            </div>
          </button>

          {/* Centered Search Pill */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden max-w-md flex-1 items-center gap-2 rounded-full border border-[#DFD2C5] bg-white px-4 py-2 shadow-2xs transition focus-within:border-[#B56357] md:flex"
          >
            <Search className="h-4 w-4 text-[#8C7062]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activeView !== 'menu' && activeView !== 'home') {
                  onNavigate('menu');
                }
              }}
              placeholder="Search For Birthday, Bridal Heart, Rasmalai..."
              className="w-full bg-transparent text-xs text-[#2A1D17] outline-none placeholder:text-[#9E8271]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-[11px] font-semibold text-[#B56357]"
              >
                Clear
              </button>
            )}
          </form>

          {/* Right Support / Insta / Order Bag */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleNavClick('whatsapp')}
              className="hidden items-center gap-2 rounded-full border border-[#E2D5C8] bg-white px-3 py-1.5 text-left transition hover:border-[#19994A] lg:inline-flex"
            >
              <MessageCircle className="h-4 w-4 text-[#19994A]" />
              <div className="leading-tight">
                <div className="text-[10px] font-medium text-[#7A6256]">WhatsApp Order Desk</div>
                <div className="text-[11px] font-bold text-[#2A1D17]">{BAKERY_CONFIG.whatsappDisplay}</div>
              </div>
            </button>

            <a
              href={BAKERY_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-[#E2D5C8] bg-white/85 px-3 py-2 text-xs font-semibold text-[#2A1D17] transition hover:border-[#B56357] hover:text-[#B56357] sm:inline-flex"
              aria-label="Visit Kaur's BakerHouse on Instagram"
            >
              <Instagram className="h-3.5 w-3.5 text-[#B56357]" />
              <span className="hidden xl:inline">{BAKERY_CONFIG.instagramHandle}</span>
            </a>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-1.5 rounded-full bg-[#2A1D17] px-3.5 py-2 text-xs font-semibold text-[#FBF7F2] shadow-sm transition hover:bg-[#412E25]"
            >
              <ShoppingBag className="h-4 w-4 text-[#E8C5BD]" />
              <span className="hidden sm:inline">Order Bag</span>
              {cartCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B56357] px-1.5 text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DFD1C3] bg-white text-[#2A1D17] lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Warm Cocoa Navigation + Working Category Quick-Links Bar */}
        <div className="bg-[#6B4637] text-[#FBF7F2]">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 overflow-x-auto px-4 py-2 text-xs font-medium sm:px-6 lg:px-8">
            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeView === item.id || (item.id === 'menu' && activeView === 'product');
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 transition ${
                      isActive
                        ? 'bg-[#FBF7F2] font-semibold text-[#2A1D17]'
                        : 'text-[#F6EAE0] hover:bg-white/12 hover:text-white'
                    }`}
                  >
                    {item.icon && <Sparkles className="h-3 w-3 text-[#E8C5BD]" />}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex shrink-0 items-center gap-1.5 border-l border-white/25 pl-3">
              {COLLECTION_STRIP_LINKS.map((cat) => {
                const active = activeStripId === cat.id && activeView === 'menu';
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategoryQuick(cat)}
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] transition ${
                      active
                        ? 'bg-[#E8C5BD] font-semibold text-[#2A1D17]'
                        : 'text-[#F2E4D9] hover:bg-white/12 hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-black/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="flex h-full w-80 max-w-[85vw] flex-col justify-between bg-[#FBF7F2] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              drawerTouchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (drawerTouchX.current !== null && drawerTouchX.current - e.changedTouches[0].clientX > 65) {
                setMobileMenuOpen(false);
              }
              drawerTouchX.current = null;
            }}
          >
            <div className="overflow-y-auto">
              <div className="flex items-center justify-between border-b border-[#E7DBD0] pb-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src={BAKERY_CONFIG.logoUrl}
                    alt={BAKERY_CONFIG.brandName}
                    className="h-10 w-10 rounded-full border border-[#D4B483] object-cover"
                  />
                  <div>
                    <div className="font-display text-xl font-semibold text-[#2A1D17]">{BAKERY_CONFIG.brandName}</div>
                    <div className="text-[11px] text-[#7A6256]">{BAKERY_CONFIG.instagramHandle}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full p-2 text-[#5A4338] hover:bg-[#EFE4D8]"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form
                onSubmit={handleSearchSubmit}
                className="mt-4 flex items-center gap-2 rounded-xl border border-[#DFD2C5] bg-white px-3 py-2"
              >
                <Search className="h-4 w-4 text-[#8C7062]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search cakes..."
                  className="w-full bg-transparent text-xs outline-none"
                />
              </form>

              <div className="mt-4 space-y-1.5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                        isActive ? 'bg-[#2A1D17] text-[#FBF7F2]' : 'text-[#2A1D17] hover:bg-[#EFE5DA]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.icon && <Sparkles className="h-4 w-4 text-[#C89B54]" />}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-[#E7DBD0] pt-4">
                <div className="mb-2 text-[10px] font-bold tracking-wider text-[#8C7062] uppercase">
                  Quick Cake Categories
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {COLLECTION_STRIP_LINKS.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onSelectCategoryQuick(cat);
                      }}
                      className="rounded-full border border-[#DFCFC0] bg-white px-3 py-1.5 text-xs font-medium text-[#2A1D17]"
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-[#E7DBD0] pt-4 text-xs text-[#5A4338]">
              <a
                href={BAKERY_CONFIG.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2 rounded-2xl bg-white p-3"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B56357]" />
                <span>{BAKERY_CONFIG.pickupHub}</span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={BAKERY_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DFCFC0] bg-white py-2.5 font-semibold text-[#2A1D17]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#B56357]" />
                  Instagram
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCart();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#19994A] py-2.5 font-semibold text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Order Bag
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
