import { useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronRight,
  CreditCard,
  Gift,
  Instagram,
  MapPin,
  MessageCircle,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  BAKERY_CONFIG,
  CELEBRATION_ADDONS,
  COLOR_PALETTES,
  DIETARY_OPTIONS,
  FILLINGS,
  MELBOURNE_WEST_SUBURBS,
  SPONGE_FLAVOURS,
  WEIGHT_OPTIONS,
} from '../config/bakery';
import type { CustomCakeConfig, DietaryOption, SignatureItem } from '../types/bakery';
import { AddOnsModal } from './AddOnsModal';
import { CakeVisualizerSVG } from './CakeVisualizerSVG';

interface ProductDetailPageProps {
  product: SignatureItem;
  onBack: () => void;
  onOpenStudioWithConfig: (config: CustomCakeConfig) => void;
  onAddCustomizedProduct: (payload: {
    title: string;
    image: string;
    unitPrice: number;
    dietary: DietaryOption;
    summaryLines: string[];
    customConfig: CustomCakeConfig;
    openDrawer: boolean;
  }) => void;
}

export function ProductDetailPage({
  product,
  onBack,
  onOpenStudioWithConfig,
  onAddCustomizedProduct,
}: ProductDetailPageProps) {
  const [weightId, setWeightId] = useState(WEIGHT_OPTIONS[1].id); // Default 1 Kg
  const [dietary, setDietary] = useState<DietaryOption>(product.dietaryTags[0] ?? '100% Eggless');
  const [flavourId, setFlavourId] = useState(product.presetCustom?.flavourId ?? SPONGE_FLAVOURS[0].id);
  const [fillingId, setFillingId] = useState(product.presetCustom?.fillingId ?? FILLINGS[0].id);
  const [paletteId, setPaletteId] = useState(product.presetCustom?.paletteId ?? COLOR_PALETTES[0].id);
  const [inscription, setInscription] = useState(product.defaultInscription ?? 'Future Mrs. Kaur');
  const [giftMessage, setGiftMessage] = useState('');
  const [deliverySuburb, setDeliverySuburb] = useState(MELBOURNE_WEST_SUBURBS[0].name);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [previewTab, setPreviewTab] = useState<'photo' | 'live'>('photo');
  const [justAdded, setJustAdded] = useState(false);
  const [selectedAddOns, setSelectedAddOns] = useState<Record<string, string | true>>({});
  const [addOnsModalOpen, setAddOnsModalOpen] = useState(false);

  const toggleAddOn = (id: string, customLabel?: string) => {
    setSelectedAddOns((prev) => {
      if (customLabel) {
        return { ...prev, [id]: customLabel };
      }
      if (prev[id]) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: true };
    });
  };

  // Touch swipe-right gesture to go back on mobile
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = Math.abs(e.changedTouches[0].clientY - touchStartY.current);
    if (dx > 85 && dy < 55) {
      onBack();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  const selectedWeight = WEIGHT_OPTIONS.find((w) => w.id === weightId) ?? WEIGHT_OPTIONS[1];
  const selectedDietary = DIETARY_OPTIONS.find((d) => d.label === dietary) ?? DIETARY_OPTIONS[0];
  const selectedFlavour = SPONGE_FLAVOURS.find((f) => f.id === flavourId) ?? SPONGE_FLAVOURS[0];
  const selectedFilling = FILLINGS.find((f) => f.id === fillingId) ?? FILLINGS[0];
  const selectedPalette = COLOR_PALETTES.find((p) => p.id === paletteId) ?? COLOR_PALETTES[0];
  const suburbObj = MELBOURNE_WEST_SUBURBS.find((s) => s.name === deliverySuburb) ?? MELBOURNE_WEST_SUBURBS[0];

  const addOnsTotal = Object.keys(selectedAddOns).reduce((sum, id) => {
    const found = CELEBRATION_ADDONS.find((a) => a.id === id);
    return sum + (found?.price ?? 0);
  }, 0);

  const selectedAddOnNames = Object.entries(selectedAddOns)
    .map(([id, val]) => {
      const found = CELEBRATION_ADDONS.find((a) => a.id === id);
      if (!found) return null;
      return typeof val === 'string' ? `${found.name} (${val})` : found.name;
    })
    .filter(Boolean) as string[];

  const computedPrice =
    Math.round(product.price * selectedWeight.multiplier) +
    selectedDietary.surcharge +
    Math.round(selectedFlavour.surcharge * 0.75) +
    Math.round(selectedFilling.surcharge * 0.5) +
    addOnsTotal;

  const liveConfig: CustomCakeConfig = {
    styleId: selectedWeight.isTwoTier ? 'two-tier' : product.presetCustom?.styleId ?? 'heart',
    dietary,
    flavourId,
    fillingId,
    paletteId,
    finish: product.presetCustom?.finish ?? 'Piped Vintage Lambeth',
    toppings: product.presetCustom?.toppings ?? ['pearl-sprinkles'],
    inscription,
    giftMessage,
    sweetness: 'Balanced',
    notes: '',
  };

  const handleSubmit = (openDrawer: boolean) => {
    const summaryLines = [
      `Weight / Size: ${selectedWeight.label} (${selectedWeight.serves})`,
      `Dietary: ${dietary}`,
      `Flavour: ${selectedFlavour.name}`,
      `Filling: ${selectedFilling.name}`,
      `Colour & Piping: ${selectedPalette.name} · ${liveConfig.finish}`,
      inscription.trim() ? `Message on Cake: "${inscription.trim()}"` : 'Message on Cake: None',
    ];
    if (giftMessage.trim()) {
      summaryLines.push(`Gift Card Message: "${giftMessage.trim()}"`);
    }
    if (selectedAddOnNames.length > 0) {
      summaryLines.push(`Celebration Add-Ons: ${selectedAddOnNames.join(', ')}`);
    }
    if (deliveryDate) {
      summaryLines.push(`Preferred Date: ${deliveryDate} (${suburbObj.name})`);
    }

    onAddCustomizedProduct({
      title: `${product.name} (${selectedWeight.label})`,
      image: product.image,
      unitPrice: computedPrice,
      dietary,
      summaryLines,
      customConfig: liveConfig,
      openDrawer,
    });

    if (!openDrawer) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2000);
    }
  };

  const handleDirectWhatsApp = () => {
    const text = [
      `Hi ${BAKERY_CONFIG.brandName}! 🎂`,
      `I'd like to order: *${product.name} (${selectedWeight.label})*`,
      `• Dietary: ${dietary}`,
      `• Flavour: ${selectedFlavour.name}`,
      `• Frosting/Filling: ${selectedFilling.name}`,
      `• Colour & Piping: ${selectedPalette.name}`,
      inscription.trim() ? `• Message on Cake: "${inscription.trim()}"` : '',
      giftMessage.trim() ? `• Gift Card: "${giftMessage.trim()}"` : '',
      `• Suburb: ${suburbObj.name}${deliveryDate ? ` on ${deliveryDate}` : ''}`,
      `• Estimated Price: $${computedPrice} AUD (+$${suburbObj.fee} delivery)`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(
      `https://wa.me/${BAKERY_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleDirectInstagram = async () => {
    const text = `Hi ${BAKERY_CONFIG.instagramHandle}! I'd like to order ${product.name} (${selectedWeight.label}, ${dietary}, ${selectedFlavour.name}, "${inscription.trim()}") for ${deliveryDate || 'upcoming date'} in ${suburbObj.name}.`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard optional
    }
    window.open(BAKERY_CONFIG.instagramDmUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      className="mx-auto max-w-7xl px-4 py-8 pb-24 sm:px-6 lg:px-8 lg:py-12"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top Breadcrumb + Back Button Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#EADFD4] pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DFCFC0] bg-white px-4 py-2 text-xs font-semibold text-[#2A1D17] shadow-2xs transition hover:border-[#B56357] hover:text-[#B56357]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>

          <nav className="hidden items-center gap-1.5 text-xs text-[#7A6256] sm:flex" aria-label="Breadcrumb">
            <button type="button" onClick={onBack} className="hover:text-[#2A1D17]">
              Signature Cakes
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-[#2A1D17]">{product.name}</span>
          </nav>
        </div>

        <span className="text-[11px] font-medium text-[#8C7062] sm:hidden">Swipe right to go back →</span>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
        {/* LEFT COLUMN: Product Photo + Live Customization Preview */}
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <div className="overflow-hidden rounded-3xl border border-[#E7DBD0] bg-white p-4 shadow-md">
            {/* Switch between Real Photo & Live SVG Preview */}
            <div className="mb-3 grid grid-cols-2 gap-1.5 rounded-2xl bg-[#F5ECE2] p-1">
              <button
                type="button"
                onClick={() => setPreviewTab('photo')}
                className={`rounded-xl py-2 text-xs font-semibold transition ${
                  previewTab === 'photo' ? 'bg-[#2A1D17] text-[#FBF7F2]' : 'text-[#5A4338]'
                }`}
              >
                Bakery Photo
              </button>
              <button
                type="button"
                onClick={() => setPreviewTab('live')}
                className={`rounded-xl py-2 text-xs font-semibold transition ${
                  previewTab === 'live' ? 'bg-[#2A1D17] text-[#FBF7F2]' : 'text-[#5A4338]'
                }`}
              >
                Live Piped Preview
              </button>
            </div>

            {previewTab === 'photo' ? (
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#F3EAE0]">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                {inscription.trim() && (
                  <div className="absolute right-3 bottom-3 left-3 rounded-xl border border-white/60 bg-white/92 px-3 py-2 text-center backdrop-blur-xs">
                    <div className="text-[10px] font-semibold tracking-wider text-[#8C7062] uppercase">
                      Your Custom Piping Text
                    </div>
                    <div className="font-display text-lg font-semibold italic text-[#B56357]">
                      &ldquo;{inscription.trim()}&rdquo;
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <CakeVisualizerSVG config={liveConfig} />
            )}

            <div className="mt-4 flex items-center justify-between border-t border-[#F0E6DC] pt-3 text-xs text-[#6B5449]">
              <span>Crafted fresh in {BAKERY_CONFIG.locationLabel}</span>
              <button
                type="button"
                onClick={() => onOpenStudioWithConfig(liveConfig)}
                className="font-semibold text-[#B56357] underline hover:text-[#2A1D17]"
              >
                Advanced Studio →
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Creme Castle Inspired Customization Controls */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[#E7DBD0] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#3C5037]/10 px-3 py-1 text-[11px] font-semibold text-[#3C5037]">
                {dietary}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                5.0 · Made to Order
              </span>
            </div>

            <h1 className="font-display mt-3 text-3xl font-semibold text-[#2A1D17] sm:text-4xl">{product.name}</h1>

            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-display text-4xl font-semibold text-[#B56357]">${computedPrice}</span>
              <span className="text-xs font-medium text-[#7A6256]">AUD · {selectedWeight.serves}</span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#5A4338]">{product.description}</p>

            {/* 1. Cake Weight Selector */}
            <div className="mt-6 border-t border-[#F0E6DC] pt-5">
              <label className="block text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                1. Select Cake Weight / Size
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {WEIGHT_OPTIONS.map((w) => {
                  const active = weightId === w.id;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setWeightId(w.id)}
                      className={`rounded-2xl border px-3.5 py-2.5 text-left transition ${
                        active
                          ? 'border-[#B56357] bg-[#FDF6F4] ring-1 ring-[#B56357]'
                          : 'border-[#EAE0D5] bg-[#FBF7F2] hover:border-[#C9B3A1]'
                      }`}
                    >
                      <div className="text-sm font-semibold text-[#2A1D17]">{w.label}</div>
                      <div className="text-[11px] text-[#7A6256]">{w.serves}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Dietary / Eggless Option */}
            <div className="mt-6">
              <label className="block text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                2. Eggless / Dietary Preference
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {DIETARY_OPTIONS.map((opt) => {
                  const active = dietary === opt.label;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setDietary(opt.label)}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                        active
                          ? 'border-[#3C5037] bg-[#3C5037] text-white'
                          : 'border-[#E3D6C9] bg-[#FBF7F2] text-[#5A4338] hover:border-[#3C5037]'
                      }`}
                    >
                      {opt.label} {opt.surcharge > 0 ? `(+$${opt.surcharge})` : ''}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Flavour & Filling */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="pdp-flavour" className="block text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                  3. Select Flavour
                </label>
                <select
                  id="pdp-flavour"
                  value={flavourId}
                  onChange={(e) => setFlavourId(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#DFD2C5] bg-[#FBF7F2] px-3.5 py-2.5 text-sm text-[#2A1D17] outline-none focus:border-[#B56357]"
                >
                  {SPONGE_FLAVOURS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} {f.surcharge > 0 ? `(+$${Math.round(f.surcharge * 0.75)})` : '(Included)'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="pdp-filling" className="block text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                  4. Select Frosting / Filling
                </label>
                <select
                  id="pdp-filling"
                  value={fillingId}
                  onChange={(e) => setFillingId(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#DFD2C5] bg-[#FBF7F2] px-3.5 py-2.5 text-sm text-[#2A1D17] outline-none focus:border-[#B56357]"
                >
                  {FILLINGS.map((fil) => (
                    <option key={fil.id} value={fil.id}>
                      {fil.name} {fil.surcharge > 0 ? `(+$${Math.round(fil.surcharge * 0.5)})` : '(Included)'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 4. Piping Border Colour */}
            <div className="mt-6">
              <label className="block text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                5. Piping &amp; Frosting Colour
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {COLOR_PALETTES.map((pal) => {
                  const active = paletteId === pal.id;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() => {
                        setPaletteId(pal.id);
                        setPreviewTab('live');
                      }}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                        active
                          ? 'border-[#B56357] bg-[#FDF6F4] text-[#2A1D17] ring-1 ring-[#B56357]'
                          : 'border-[#E3D6C9] bg-[#FBF7F2] text-[#5A4338]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: pal.secondaryHex }}
                      />
                      {pal.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Message on Cake & Gift Card Message */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="pdp-inscription" className="block text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                  Message on Cake
                </label>
                <input
                  id="pdp-inscription"
                  type="text"
                  maxLength={32}
                  value={inscription}
                  onChange={(e) => setInscription(e.target.value)}
                  placeholder="e.g., Future Mrs. Kaur"
                  className="mt-2 w-full rounded-xl border border-[#DFD2C5] bg-[#FBF7F2] px-3.5 py-2.5 text-sm text-[#2A1D17] outline-none focus:border-[#B56357]"
                />
              </div>

              <div>
                <label htmlFor="pdp-gift" className="flex items-center gap-1 text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                  <Gift className="h-3.5 w-3.5 text-[#B56357]" />
                  Gift Card Message (Optional)
                </label>
                <input
                  id="pdp-gift"
                  type="text"
                  maxLength={200}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Handwritten note on gift card..."
                  className="mt-2 w-full rounded-xl border border-[#DFD2C5] bg-[#FBF7F2] px-3.5 py-2.5 text-sm text-[#2A1D17] outline-none focus:border-[#B56357]"
                />
              </div>
            </div>

            {/* 6. Finishing Touches & Make It A Feast (Creme Castle Screenshot 2) */}
            <div className="mt-6 border-t border-[#F0E6DC] pt-5">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold tracking-wider text-[#B56357] uppercase">
                    Finishing Touches
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#2A1D17]">
                    Add more fun to celebration
                  </h3>
                  <p className="text-xs text-[#7A6256]">Candles, toppers &amp; decor — packed in the same box</p>
                </div>
                <button
                  type="button"
                  onClick={() => setAddOnsModalOpen(true)}
                  className="shrink-0 text-xs font-semibold text-[#D95C3A] underline hover:text-[#2A1D17]"
                >
                  View All ({CELEBRATION_ADDONS.length})
                </button>
              </div>

              <div className="mt-3 space-y-2">
                {CELEBRATION_ADDONS.slice(0, 2).map((addon) => {
                  const isAdded = !!selectedAddOns[addon.id];
                  return (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between rounded-2xl border border-[#EAE0D5] bg-[#FBF7F2] px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <img src={addon.image} alt={addon.name} className="h-10 w-10 rounded-xl object-cover" />
                        <div>
                          <div className="text-xs font-semibold text-[#2A1D17]">{addon.name}</div>
                          <div className="text-[11px] font-bold text-[#B56357]">
                            ${addon.price} {addon.unitLabel ?? ''}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => (addon.requiresDigit && !isAdded ? setAddOnsModalOpen(true) : toggleAddOn(addon.id))}
                        className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                          isAdded
                            ? 'bg-[#2A1D17] text-white'
                            : 'border border-[#DFCFC0] bg-white text-[#B56357] hover:border-[#B56357]'
                        }`}
                      >
                        {isAdded ? 'Added ✓' : 'Add'}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Make It a Feast Dessert Box Strip */}
              <div className="mt-5">
                <div className="text-[11px] font-bold tracking-wider text-[#B56357] uppercase">Make It A Feast</div>
                <div className="text-sm font-semibold text-[#2A1D17]">Add a dessert to the box</div>
                <div className="mt-2.5 flex gap-3 overflow-x-auto pb-1">
                  {CELEBRATION_ADDONS.filter((a) => a.category === 'Desserts').map((des) => {
                    const isAdded = !!selectedAddOns[des.id];
                    return (
                      <div
                        key={des.id}
                        className="flex w-44 shrink-0 flex-col justify-between rounded-2xl border border-[#EAE0D5] bg-white p-2.5"
                      >
                        <img src={des.image} alt={des.name} className="h-24 w-full rounded-xl object-cover" />
                        <div className="mt-2 text-xs font-semibold text-[#2A1D17]">{des.name}</div>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-xs font-bold text-[#B56357]">${des.price}</span>
                          <button
                            type="button"
                            onClick={() => toggleAddOn(des.id)}
                            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                              isAdded
                                ? 'bg-[#2A1D17] text-white'
                                : 'border border-[#DFCFC0] text-[#B56357] hover:border-[#B56357]'
                            }`}
                          >
                            {isAdded ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                            <span>{isAdded ? 'Added' : 'Add'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 7. Delivery Suburb & Date Checker (Melbourne West) */}
            <div className="mt-6 rounded-2xl border border-[#EAE0D5] bg-[#FBF7F2] p-4">
              <div className="flex items-center justify-between text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#B56357]" />
                  Melbourne West Delivery Check
                </span>
                <span className="text-[#3C5037]">Est. +${suburbObj.fee} AUD</span>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <select
                  value={deliverySuburb}
                  onChange={(e) => setDeliverySuburb(e.target.value)}
                  className="w-full rounded-xl border border-[#DFD2C5] bg-white px-3 py-2 text-xs text-[#2A1D17] outline-none focus:border-[#B56357]"
                >
                  {MELBOURNE_WEST_SUBURBS.map((sub) => (
                    <option key={sub.name} value={sub.name}>
                      {sub.name} (+${sub.fee})
                    </option>
                  ))}
                </select>

                <div className="relative">
                  <Calendar className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-[#8C7062]" />
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full rounded-xl border border-[#DFD2C5] bg-white py-2 pr-3 pl-8 text-xs text-[#2A1D17] outline-none focus:border-[#B56357]"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons: Pay via Razorpay (Checkout) + Direct WhatsApp + Direct Insta */}
            <div className="mt-6 space-y-2.5">
              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleSubmit(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#072654] px-5 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#0D3878]"
                >
                  <CreditCard className="h-4 w-4 text-[#62B5FF]" />
                  <span>Pay Online (Razorpay)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSubmit(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2A1D17] bg-white px-5 py-3.5 text-sm font-semibold text-[#2A1D17] transition hover:bg-[#FBF7F2]"
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4 text-[#3C5037]" />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>Add to Order Bag</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleDirectWhatsApp}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#19994A] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#147F3D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Order Directly on WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleDirectInstagram}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C13584] to-[#E1306C] px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Order Directly on Instagram DM</span>
                </button>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-[#7A6256]">
              <Sparkles className="h-3.5 w-3.5 text-[#C89B54]" />
              <span>{BAKERY_CONFIG.noticeLeadTime} · Pickup available at {BAKERY_CONFIG.pickupHub}</span>
            </div>
          </div>
        </div>
      </div>

      <AddOnsModal
        open={addOnsModalOpen}
        selectedAddOns={selectedAddOns}
        onToggleAddOn={toggleAddOn}
        onClose={() => setAddOnsModalOpen(false)}
      />
    </section>
  );
}
