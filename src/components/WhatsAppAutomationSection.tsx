import { useState } from 'react';
import { Calendar, CheckCircle2, Instagram, MapPin, MessageCircle, Send, Sparkles } from 'lucide-react';
import { BAKERY_CONFIG, MELBOURNE_WEST_SUBURBS } from '../config/bakery';
import { buildQuickConciergeWhatsAppUrl } from '../utils/whatsapp';

const QUICK_TOPICS = [
  'Custom Birthday Cake Quote',
  '100% Eggless Celebration Cake',
  'Wedding / Engagement Multi-Tier',
  'Dessert Gift Hampers & Bento Box',
  'Urgent Order Availability Check',
];

export function WhatsAppAutomationSection() {
  const [topic, setTopic] = useState(QUICK_TOPICS[0]);
  const [suburb, setSuburb] = useState(MELBOURNE_WEST_SUBURBS[0].name);
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');

  const quickUrl = buildQuickConciergeWhatsAppUrl(
    topic,
    `${suburb}${date ? ` · Needed on ${date}` : ''}${note ? ` · ${note}` : ''}`
  );

  return (
    <section
      id="whatsapp-automation"
      className="border-t border-[#EADFD4] bg-gradient-to-b from-[#2A1D17] to-[#1F140F] py-16 text-[#FBF7F2] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: How WhatsApp Automation Works */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/35 bg-[#25D366]/10 px-3.5 py-1 text-xs font-semibold text-[#5EE78E]">
              <MessageCircle className="h-3.5 w-3.5" />
              Automated WhatsApp Ordering
            </span>

            <h2 className="font-display mt-4 text-3xl font-semibold text-[#FBF7F2] sm:text-4xl lg:text-5xl">
              From Cake Studio to Kitchen in One Tap.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#D8C9BC] sm:text-base">
              No back-and-forth confusion over flavours, servings, or delivery suburbs. Our website automatically
              compiles your custom specifications, generates an Order Reference ID, and opens a ready-to-send WhatsApp
              ticket directly with {BAKERY_CONFIG.brandName}.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  step: '01',
                  title: 'Design or Pick Your Bake',
                  desc: 'Use the Custom Cake Studio or Signature Menu to select eggless/vegan sponge, size, palette, and piped inscription.',
                },
                {
                  step: '02',
                  title: 'Auto-Calculated Suburb & Quote Ticket',
                  desc: 'Select studio pickup or Melbourne West delivery (Tarneit, Truganina, Werribee, Point Cook & more) with instant fee calculation.',
                },
                {
                  step: '03',
                  title: 'One-Tap WhatsApp Confirmation',
                  desc: 'Send your structured order ticket directly to our WhatsApp — receive baking confirmation & PayID deposit details fast.',
                },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C89B54]/50 bg-[#3B2921] font-display text-lg font-semibold text-[#E8C5BD]">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#FBF7F2]">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#C9B7A8] sm:text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Quick WhatsApp Concierge Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/10 bg-[#FBF7F2] p-6 text-[#2A1D17] shadow-2xl sm:p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#2A1D17]">
                      Instant WhatsApp Concierge
                    </h3>
                    <p className="text-xs text-[#7A6256]">Quick quote &amp; date availability check</p>
                  </div>
                </div>
                <span className="hidden items-center gap-1 rounded-full bg-[#3C5037]/10 px-2.5 py-1 text-[11px] font-semibold text-[#3C5037] sm:inline-flex">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Fast Reply
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                    What can we bake for you?
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {QUICK_TOPICS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTopic(t)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                          topic === t
                            ? 'bg-[#2A1D17] text-[#FBF7F2]'
                            : 'border border-[#DFD1C3] bg-white text-[#5A4338] hover:border-[#B56357]'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="concierge-suburb" className="flex items-center gap-1 text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                      <MapPin className="h-3.5 w-3.5" />
                      Suburb
                    </label>
                    <select
                      id="concierge-suburb"
                      value={suburb}
                      onChange={(e) => setSuburb(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#DFD1C3] bg-white px-3 py-2.5 text-sm text-[#2A1D17] outline-none focus:border-[#B56357]"
                    >
                      <option value="Studio Pickup (Melbourne West)">Studio Pickup (Melbourne West)</option>
                      {MELBOURNE_WEST_SUBURBS.map((s) => (
                        <option key={s.name} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="concierge-date" className="flex items-center gap-1 text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                      <Calendar className="h-3.5 w-3.5" />
                      Event Date
                    </label>
                    <input
                      id="concierge-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#DFD1C3] bg-white px-3 py-2.5 text-sm text-[#2A1D17] outline-none focus:border-[#B56357]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="concierge-note" className="flex items-center gap-1 text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    Brief Vision / Servings
                  </label>
                  <input
                    id="concierge-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="e.g., Eggless 20 guests, pastel pink + gold leaf"
                    className="mt-1.5 w-full rounded-xl border border-[#DFD1C3] bg-white px-3.5 py-2.5 text-sm text-[#2A1D17] outline-none focus:border-[#B56357]"
                  />
                </div>

                <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={quickUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#19994A] px-5 py-3.5 text-xs font-semibold text-white shadow-md transition hover:bg-[#147F3D] sm:text-sm"
                  >
                    <Send className="h-4 w-4" />
                    <span>Order on WhatsApp</span>
                  </a>

                  <a
                    href={BAKERY_CONFIG.instagramDmUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C13584] to-[#E1306C] px-5 py-3.5 text-xs font-semibold text-white shadow-md transition hover:opacity-95 sm:text-sm"
                  >
                    <Instagram className="h-4 w-4" />
                    <span>DM {BAKERY_CONFIG.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
