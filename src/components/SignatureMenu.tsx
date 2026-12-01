import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  ChevronRight,
  Heart,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { BAKERY_CONFIG, DESIGNER_THEME_TILES, SIGNATURE_ITEMS } from '../config/bakery';
import type { SignatureItem } from '../types/bakery';

interface SignatureMenuProps {
  searchQuery?: string;
  activeCategory: string;
  activeOccasion: string;
  egglessOnly: boolean;
  onSearchChange?: (q: string) => void;
  onCategoryChange: (cat: string) => void;
  onOccasionChange: (occ: string) => void;
  onEgglessToggle: (val: boolean) => void;
  onAddToCart: (item: SignatureItem) => void;
  onSelectProduct: (item: SignatureItem) => void;
}

const CATEGORIES = [
  'All',
  'Bridal & Heart Cakes',
  '100% Eggless',
  'Celebration Cakes',
  'Gift Hampers',
  'Bento & Cupcakes',
] as const;

const OCCASION_CHIPS = [
  'All Occasions',
  'Bridal & Bachelorette',
  'Birthday',
  'Wedding & Engagement',
  'Anniversary',
  'For Her',
  'For Him',
] as const;

type SortOption = 'featured' | 'bestselling' | 'price-asc' | 'price-desc' | 'alpha';

export function SignatureMenu({
  searchQuery = '',
  activeCategory,
  activeOccasion,
  egglessOnly,
  onSearchChange,
  onCategoryChange,
  onOccasionChange,
  onEgglessToggle,
  onAddToCart,
  onSelectProduct,
}: SignatureMenuProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({});

  const toggleWish = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = SIGNATURE_ITEMS.filter((item) => {
      if (activeCategory === '100% Eggless') {
        if (item.category !== '100% Eggless' && !item.dietaryTags.includes('100% Eggless')) return false;
      } else if (activeCategory !== 'All' && item.category !== activeCategory) {
        return false;
      }

      if (activeOccasion !== 'All Occasions' && !item.occasions.includes(activeOccasion)) {
        return false;
      }

      if (egglessOnly && !item.dietaryTags.includes('100% Eggless')) {
        return false;
      }

      if (q) {
        const hay = `${item.name} ${item.designCode} ${item.category} ${item.description} ${item.occasions.join(' ')} ${item.dietaryTags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'bestselling') sorted.sort((a, b) => a.bestsellerRank - b.bestsellerRank);
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'alpha') sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [activeCategory, activeOccasion, egglessOnly, searchQuery, sortBy]);

  return (
    <section id="menu" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      {/* Collection Breadcrumb + Banner (Creme Castle Designer Cakes Collection style) */}
      <div className="rounded-3xl border border-[#E7DBD0] bg-gradient-to-r from-[#F9F2EA] via-white to-[#FBF4EE] p-6 sm:p-8">
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#8C7062]">
          <span>Home</span>
          <ChevronRight className="h-3.5 w-3.5" />
          <span>Collections</span>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-[#B56357]">Designer Cakes</span>
        </div>

        <div className="mt-3 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-[#B56357] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              {BAKERY_CONFIG.brandName} · Designer Cakes Collection
            </span>
            <h2 className="font-display mt-1.5 text-3xl font-semibold text-[#2A1D17] sm:text-4xl lg:text-5xl">
              Designer &amp; Custom Celebration Cakes
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#5A4338] sm:text-base">
              Browse by occasion, recipient, or eggless preference. Tap any cake to open its full{' '}
              <strong className="font-semibold text-[#2A1D17]">Customization Page</strong> (weight, flavour, piping
              colour, custom message &amp; Melbourne West delivery).
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            {onSearchChange && (
              <div className="relative flex-1 sm:w-56 sm:flex-none">
                <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-[#8C7062]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Filter cakes or code..."
                  className="w-full rounded-full border border-[#DFCFC0] bg-white py-2 pr-3 pl-8 text-xs text-[#2A1D17] outline-none focus:border-[#B56357]"
                />
              </div>
            )}

            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DFCFC0] bg-white px-3 py-1.5">
              <ArrowUpDown className="h-3.5 w-3.5 text-[#8C7062]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort designer cakes"
                className="bg-transparent text-xs font-semibold text-[#2A1D17] outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="bestselling">Best Selling</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="alpha">Alphabetical (A–Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Designer Theme Thumbnail Strip (Creme Castle Screenshot 1 layout) */}
        <div className="mt-5 border-t border-[#EAE0D5] pt-4">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#B56357]">
              Melbourne West Delivery:{' '}
              <span className="font-normal text-[#5A4338]">
                Aintree, Deanside, Caroline Springs, Tarneit, Truganina, Werribee, Point Cook.
              </span>
            </span>
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange?.('')}
                className="font-semibold text-[#B56357] underline"
              >
                Show all {SIGNATURE_ITEMS.length} designs
              </button>
            )}
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {DESIGNER_THEME_TILES.map((tile) => {
              const isSelected = searchQuery.toLowerCase() === tile.filterQuery.toLowerCase();
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => onSearchChange?.(isSelected ? '' : tile.filterQuery)}
                  className="group flex w-20 shrink-0 flex-col items-center text-center sm:w-24"
                >
                  <div
                    className={`h-20 w-20 overflow-hidden rounded-2xl border-2 bg-[#F3EAE0] transition sm:h-24 sm:w-24 ${
                      isSelected
                        ? 'border-[#B56357] ring-2 ring-[#B56357]/30'
                        : 'border-[#E6DAD0] group-hover:border-[#B56357]'
                    }`}
                  >
                    <img
                      src={tile.image}
                      alt={tile.label}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span
                    className={`mt-1.5 text-[11px] font-semibold ${
                      isSelected ? 'text-[#B56357]' : 'text-[#2A1D17]'
                    }`}
                  >
                    {tile.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#2A1D17] text-[#FBF7F2] shadow-xs'
                    : 'border border-[#E3D6C9] bg-white text-[#5A4338] hover:border-[#B56357] hover:text-[#2A1D17]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Occasion / Recipient Strip + Eggless Toggle */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE0D5] pt-3.5">
          <div className="flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
            {OCCASION_CHIPS.map((occ) => {
              const active = activeOccasion === occ;
              return (
                <button
                  key={occ}
                  type="button"
                  onClick={() => onOccasionChange(occ)}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition ${
                    active
                      ? 'bg-[#B56357] text-white'
                      : 'bg-[#F3EAE0]/80 text-[#5A4338] hover:bg-[#EAE0D5]'
                  }`}
                >
                  {occ}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onEgglessToggle(!egglessOnly)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${
                egglessOnly
                  ? 'border-[#2E7D32] bg-[#E8F5E9] text-[#1B5E20]'
                  : 'border-[#DFCFC0] bg-white text-[#5A4338]'
              }`}
            >
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-xs border border-[#2E7D32]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2E7D32]" />
              </span>
              100% Eggless Only
            </button>
            <span className="text-xs font-medium text-[#7A6256]">
              Showing {filtered.length} of {SIGNATURE_ITEMS.length}
            </span>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#E7DBD0] bg-white p-12 text-center">
          <p className="font-display text-2xl font-semibold text-[#2A1D17]">No matching cakes found</p>
          <p className="mt-1 text-sm text-[#7A6256]">Try clearing your search or occasion filters.</p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('All');
              onOccasionChange('All Occasions');
              onEgglessToggle(false);
              onSearchChange?.('');
            }}
            className="mt-4 rounded-full bg-[#2A1D17] px-5 py-2.5 text-xs font-semibold text-[#FBF7F2]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const wished = !!wishlist[item.id];
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E7DBD0] bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#F3EAE0]">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="h-full w-full text-left"
                    aria-label={`Customize ${item.name}`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </button>

                  {item.badge && (
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#2A1D17]/88 px-3 py-1 text-[11px] font-semibold text-[#FBF7F2] backdrop-blur-xs">
                      {item.badge}
                    </span>
                  )}

                  {/* Wishlist Heart + Design Code */}
                  <button
                    type="button"
                    onClick={(e) => toggleWish(item.id, e)}
                    className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#5A4338] shadow-xs transition hover:scale-105"
                    aria-label="Save cake to favourites"
                  >
                    <Heart className={`h-4 w-4 ${wished ? 'fill-[#B56357] text-[#B56357]' : ''}`} />
                  </button>

                  <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-white backdrop-blur-xs">
                      Code: {item.designCode}
                    </span>
                    {item.dietaryTags.includes('100% Eggless') && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1B5E20] shadow-xs">
                        <span className="flex h-3 w-3 items-center justify-center rounded-xs border border-[#2E7D32]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#2E7D32]" />
                        </span>
                        Eggless
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <button type="button" onClick={() => onSelectProduct(item)} className="text-left">
                      <h3 className="font-display text-2xl leading-tight font-semibold text-[#2A1D17] transition group-hover:text-[#B56357]">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#8C7062]">{item.serves}</p>
                    </button>
                    <div className="text-right">
                      <span className="font-display text-2xl font-semibold text-[#B56357]">${item.price}</span>
                      <span className="block text-[10px] text-[#8C7062]">AUD</span>
                    </div>
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5A4338]">{item.description}</p>

                  <div className="mt-5 flex items-center gap-2.5 border-t border-[#F0E6DC] pt-3">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#2A1D17] px-4 py-2.5 text-xs font-semibold text-[#FBF7F2] transition hover:bg-[#412E25]"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5 text-[#E8C5BD]" />
                      <span>Customize &amp; Order</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className="inline-flex items-center justify-center gap-1 rounded-full border border-[#DFCFC0] bg-[#FBF7F2] px-3.5 py-2.5 text-xs font-semibold text-[#2A1D17] transition hover:border-[#B56357] hover:text-[#B56357]"
                      title="Quick add default cake to Order Bag"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Quick Add</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
