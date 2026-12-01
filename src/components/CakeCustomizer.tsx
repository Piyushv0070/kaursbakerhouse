import { useState } from 'react';
import { Check, MessageCircle, RotateCcw, ShoppingBag, Sparkles } from 'lucide-react';
import {
  CAKE_STYLES,
  COLOR_PALETTES,
  DEFAULT_CUSTOM_CAKE,
  DIETARY_OPTIONS,
  FILLINGS,
  FROSTING_FINISHES,
  SPONGE_FLAVOURS,
  TOPPING_EXTRAS,
} from '../config/bakery';
import type { CustomCakeConfig } from '../types/bakery';
import { calculateCustomCakePrice, describeCustomCake } from '../utils/whatsapp';
import { CakeVisualizerSVG } from './CakeVisualizerSVG';

interface CakeCustomizerProps {
  config: CustomCakeConfig;
  onChange: (next: CustomCakeConfig) => void;
  onAddCustomToCart: (config: CustomCakeConfig, openDrawer?: boolean) => void;
}

const STEPS = [
  { id: 1, label: '1. Size & Dietary' },
  { id: 2, label: '2. Flavours & Filling' },
  { id: 3, label: '3. Design & Inscription' },
] as const;

export function CakeCustomizer({ config, onChange, onAddCustomToCart }: CakeCustomizerProps) {
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1);
  const [justAdded, setJustAdded] = useState(false);

  const pricing = calculateCustomCakePrice(config);
  const description = describeCustomCake(config);

  const toggleTopping = (id: string) => {
    const exists = config.toppings.includes(id);
    const nextToppings = exists ? config.toppings.filter((t) => t !== id) : [...config.toppings, id];
    onChange({ ...config, toppings: nextToppings });
  };

  const handleAdd = (openDrawer: boolean) => {
    onAddCustomToCart(config, openDrawer);
    if (!openDrawer) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2200);
    }
  };

  return (
    <section id="customizer" className="border-y border-[#EADFD4] bg-[#F5ECE2]/60 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] text-[#B56357] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Custom Cake Studio
            </span>
            <h2 className="font-display mt-2 text-3xl font-semibold text-[#2A1D17] sm:text-4xl lg:text-5xl">
              Craft Your Cake to Every Detail
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#5A4338] sm:text-base">
              Pick your size, dietary preference (including 100% eggless &amp; vegan), sponge, palette, and custom
              piped message — watch your cake preview update live and send straight to WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChange(DEFAULT_CUSTOM_CAKE)}
            className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#DBCBC0] bg-white px-4 py-2 text-xs font-semibold text-[#5A4338] transition hover:border-[#2A1D17] hover:text-[#2A1D17]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Studio</span>
          </button>
        </div>

        {/* Main 2-Column Studio */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* LEFT: Live Visualizer + Price Summary */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-3xl border border-[#E4D7CA] bg-white p-5 shadow-lg sm:p-6">
              <CakeVisualizerSVG config={config} />

              <div className="mt-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#2A1D17]">{description.title}</h3>
                    <p className="mt-0.5 text-xs text-[#7A6256]">Estimated studio quote (confirmed on WhatsApp)</p>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-3xl font-semibold text-[#B56357]">${pricing.total}</div>
                    <div className="text-[11px] font-medium text-[#7A6256]">AUD</div>
                  </div>
                </div>

                {/* Spec Pills */}
                <ul className="mt-4 space-y-1.5 rounded-2xl bg-[#FBF7F2] p-3.5 text-xs text-[#5A4338]">
                  {description.summaryLines.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7A8B74]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                {/* Price Breakdown */}
                <div className="mt-4 space-y-1 border-t border-[#EFE5DB] pt-3 text-xs text-[#7A6256]">
                  <div className="flex justify-between">
                    <span>Base size &amp; style</span>
                    <span className="font-medium text-[#2A1D17]">${pricing.base}</span>
                  </div>
                  {pricing.dietaryFee > 0 && (
                    <div className="flex justify-between">
                      <span>Specialty dietary ({config.dietary})</span>
                      <span className="font-medium text-[#2A1D17]">+${pricing.dietaryFee}</span>
                    </div>
                  )}
                  {pricing.flavourFee + pricing.fillingFee > 0 && (
                    <div className="flex justify-between">
                      <span>Gourmet sponge &amp; filling</span>
                      <span className="font-medium text-[#2A1D17]">+${pricing.flavourFee + pricing.fillingFee}</span>
                    </div>
                  )}
                  {pricing.finishFee > 0 && (
                    <div className="flex justify-between">
                      <span>Artisan finish ({config.finish})</span>
                      <span className="font-medium text-[#2A1D17]">+${pricing.finishFee}</span>
                    </div>
                  )}
                  {pricing.toppingsFee > 0 && (
                    <div className="flex justify-between">
                      <span>Toppings &amp; extras ({config.toppings.length})</span>
                      <span className="font-medium text-[#2A1D17]">+${pricing.toppingsFee}</span>
                    </div>
                  )}
                </div>

                {/* Studio Actions */}
                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleAdd(false)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#2A1D17] bg-white px-4 py-3 text-xs font-semibold text-[#2A1D17] transition hover:bg-[#FBF7F2]"
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4 text-[#3C5037]" />
                        <span>Added to Order Bag!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" />
                        <span>Add to Order Bag</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAdd(true)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2A1D17] px-4 py-3 text-xs font-semibold text-[#FBF7F2] shadow-sm transition hover:bg-[#3F2C23]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" />
                    <span>Order on WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Step-by-Step Controls */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E4D7CA] bg-white p-5 shadow-sm sm:p-7">
              {/* Step Tabs */}
              <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#F6EFE7] p-1.5">
                {STEPS.map((step) => {
                  const active = activeStep === step.id;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStep(step.id)}
                      className={`rounded-xl px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${
                        active ? 'bg-[#2A1D17] text-[#FBF7F2] shadow-xs' : 'text-[#5A4338] hover:text-[#2A1D17]'
                      }`}
                    >
                      {step.label}
                    </button>
                  );
                })}
              </div>

              {/* STEP 1: Size & Dietary */}
              {activeStep === 1 && (
                <div className="mt-6 space-y-7">
                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                      Select Cake Style &amp; Size
                    </h4>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {CAKE_STYLES.map((style) => {
                        const selected = config.styleId === style.id;
                        return (
                          <button
                            key={style.id}
                            type="button"
                            onClick={() => onChange({ ...config, styleId: style.id })}
                            className={`flex items-start justify-between rounded-2xl border p-4 text-left transition ${
                              selected
                                ? 'border-[#B56357] bg-[#FDF6F4] ring-1 ring-[#B56357]'
                                : 'border-[#EAE0D5] bg-[#FBF7F2]/60 hover:border-[#C9B3A1]'
                            }`}
                          >
                            <div>
                              <div className="text-sm font-semibold text-[#2A1D17]">{style.label}</div>
                              <div className="mt-0.5 text-xs text-[#7A6256]">
                                {style.serves} · {style.dimensions}
                              </div>
                            </div>
                            <div className="text-sm font-bold text-[#B56357]">${style.basePrice}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                      Dietary Preference
                    </h4>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {DIETARY_OPTIONS.map((opt) => {
                        const selected = config.dietary === opt.label;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => onChange({ ...config, dietary: opt.label })}
                            className={`rounded-2xl border p-4 text-left transition ${
                              selected
                                ? 'border-[#7A8B74] bg-[#F4F8F2] ring-1 ring-[#7A8B74]'
                                : 'border-[#EAE0D5] bg-[#FBF7F2]/60 hover:border-[#C9B3A1]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-[#2A1D17]">{opt.label}</span>
                              <span className="text-xs font-semibold text-[#5A4338]">
                                {opt.surcharge === 0 ? 'Included' : `+$${opt.surcharge}`}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-[#7A6256]">{opt.desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveStep(2)}
                      className="rounded-full bg-[#2A1D17] px-6 py-2.5 text-xs font-semibold text-[#FBF7F2] transition hover:bg-[#3F2C23]"
                    >
                      Next: Flavours &amp; Filling →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Flavours & Filling */}
              {activeStep === 2 && (
                <div className="mt-6 space-y-7">
                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                      Artisan Sponge Flavour
                    </h4>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {SPONGE_FLAVOURS.map((flavour) => {
                        const selected = config.flavourId === flavour.id;
                        return (
                          <button
                            key={flavour.id}
                            type="button"
                            onClick={() => onChange({ ...config, flavourId: flavour.id })}
                            className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                              selected
                                ? 'border-[#B56357] bg-[#FDF6F4] ring-1 ring-[#B56357]'
                                : 'border-[#EAE0D5] bg-[#FBF7F2]/60 hover:border-[#C9B3A1]'
                            }`}
                          >
                            <span
                              className="mt-0.5 h-6 w-6 shrink-0 rounded-full border border-black/10 shadow-2xs"
                              style={{ backgroundColor: flavour.spongeColor }}
                            />
                            <div className="flex-1">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-sm font-semibold text-[#2A1D17]">{flavour.name}</span>
                                <span className="text-xs font-semibold text-[#B56357]">
                                  {flavour.surcharge === 0 ? 'Included' : `+$${flavour.surcharge}`}
                                </span>
                              </div>
                              <p className="mt-0.5 text-xs text-[#7A6256]">{flavour.note}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                      Filling &amp; Frosting
                    </h4>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {FILLINGS.map((filling) => {
                        const selected = config.fillingId === filling.id;
                        return (
                          <button
                            key={filling.id}
                            type="button"
                            onClick={() => onChange({ ...config, fillingId: filling.id })}
                            className={`rounded-2xl border p-3.5 text-left transition ${
                              selected
                                ? 'border-[#B56357] bg-[#FDF6F4] ring-1 ring-[#B56357]'
                                : 'border-[#EAE0D5] bg-[#FBF7F2]/60 hover:border-[#C9B3A1]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-semibold text-[#2A1D17]">{filling.name}</span>
                              <span className="text-xs font-semibold text-[#B56357]">
                                {filling.surcharge === 0 ? 'Included' : `+$${filling.surcharge}`}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-[#7A6256]">{filling.note}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-[#8C7062] uppercase">Sweetness Level</h4>
                    <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                      {(['Less Sweet', 'Balanced', 'Indulgent'] as const).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => onChange({ ...config, sweetness: lvl })}
                          className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                            config.sweetness === lvl
                              ? 'border-[#2A1D17] bg-[#2A1D17] text-[#FBF7F2]'
                              : 'border-[#EAE0D5] bg-[#FBF7F2] text-[#5A4338] hover:border-[#B56357]'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveStep(1)}
                      className="text-xs font-semibold text-[#7A6256] hover:text-[#2A1D17]"
                    >
                      ← Back to Size
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveStep(3)}
                      className="rounded-full bg-[#2A1D17] px-6 py-2.5 text-xs font-semibold text-[#FBF7F2] transition hover:bg-[#3F2C23]"
                    >
                      Next: Design &amp; Inscription →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Design, Toppings & Inscription */}
              {activeStep === 3 && (
                <div className="mt-6 space-y-7">
                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                      Buttercream Colour Palette
                    </h4>
                    <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                      {COLOR_PALETTES.map((pal) => {
                        const selected = config.paletteId === pal.id;
                        return (
                          <button
                            key={pal.id}
                            type="button"
                            onClick={() => onChange({ ...config, paletteId: pal.id })}
                            className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left transition ${
                              selected
                                ? 'border-[#B56357] bg-[#FDF6F4] ring-1 ring-[#B56357]'
                                : 'border-[#EAE0D5] bg-[#FBF7F2]/60 hover:border-[#C9B3A1]'
                            }`}
                          >
                            <div className="flex -space-x-1.5">
                              <span
                                className="h-5 w-5 rounded-full border border-black/10"
                                style={{ backgroundColor: pal.primaryHex }}
                              />
                              <span
                                className="h-5 w-5 rounded-full border border-black/10"
                                style={{ backgroundColor: pal.secondaryHex }}
                              />
                            </div>
                            <span className="text-xs font-semibold text-[#2A1D17]">{pal.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-[#8C7062] uppercase">Frosting Finish</h4>
                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {FROSTING_FINISHES.map((fin) => {
                        const selected = config.finish === fin;
                        const fee = fin === 'Piped Vintage Lambeth' ? '+$18' : fin === 'Belgian Ganache Drip' ? '+$10' : 'Included';
                        return (
                          <button
                            key={fin}
                            type="button"
                            onClick={() => onChange({ ...config, finish: fin })}
                            className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-xs font-semibold transition ${
                              selected
                                ? 'border-[#B56357] bg-[#FDF6F4] text-[#2A1D17] ring-1 ring-[#B56357]'
                                : 'border-[#EAE0D5] bg-[#FBF7F2]/60 text-[#5A4338] hover:border-[#C9B3A1]'
                            }`}
                          >
                            <span>{fin}</span>
                            <span className="text-[#B56357]">{fee}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                      Artisan Toppings &amp; Add-ons
                    </h4>
                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {TOPPING_EXTRAS.map((extra) => {
                        const active = config.toppings.includes(extra.id);
                        return (
                          <button
                            key={extra.id}
                            type="button"
                            onClick={() => toggleTopping(extra.id)}
                            className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-xs transition ${
                              active
                                ? 'border-[#2A1D17] bg-[#2A1D17] text-[#FBF7F2]'
                                : 'border-[#EAE0D5] bg-[#FBF7F2]/60 text-[#5A4338] hover:border-[#B56357]'
                            }`}
                          >
                            <span className="font-semibold">{extra.name}</span>
                            <span className={active ? 'text-[#E8C5BD]' : 'font-semibold text-[#B56357]'}>
                              +${extra.price}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cake-inscription" className="block text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                        Custom Piped Message
                      </label>
                      <input
                        id="cake-inscription"
                        type="text"
                        maxLength={32}
                        value={config.inscription}
                        onChange={(e) => onChange({ ...config, inscription: e.target.value })}
                        placeholder="e.g., Happy 25th Priya!"
                        className="mt-2 w-full rounded-xl border border-[#DFD2C5] bg-[#FBF7F2] px-3.5 py-2.5 text-sm text-[#2A1D17] outline-none focus:border-[#B56357]"
                      />
                    </div>
                    <div>
                      <label htmlFor="cake-notes" className="block text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                        Theme / Reference Notes
                      </label>
                      <input
                        id="cake-notes"
                        type="text"
                        value={config.notes}
                        onChange={(e) => onChange({ ...config, notes: e.target.value })}
                        placeholder="e.g., Baby shower, sage & pearl theme"
                        className="mt-2 w-full rounded-xl border border-[#DFD2C5] bg-[#FBF7F2] px-3.5 py-2.5 text-sm text-[#2A1D17] outline-none focus:border-[#B56357]"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveStep(2)}
                      className="text-xs font-semibold text-[#7A6256] hover:text-[#2A1D17]"
                    >
                      ← Back to Flavours
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAdd(true)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#2A1D17] px-6 py-3 text-xs font-semibold text-[#FBF7F2] shadow-sm transition hover:bg-[#3F2C23]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#25D366]" />
                      <span>Proceed to WhatsApp Checkout</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
