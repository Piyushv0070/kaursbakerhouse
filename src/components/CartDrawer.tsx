import { useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Eye,
  Instagram,
  Lock,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { BAKERY_CONFIG, MELBOURNE_WEST_SUBURBS } from '../config/bakery';
import type { CartItem, CheckoutInfo } from '../types/bakery';
import { hasLiveRazorpayKey, launchRazorpayCheckout, type RazorpaySuccessResult } from '../utils/razorpay';
import {
  buildWhatsAppOrderMessage,
  generateOrderReference,
  type OrderPaymentMeta,
} from '../utils/whatsapp';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkout, setCheckout] = useState<CheckoutInfo>({
    customerName: '',
    customerPhone: '',
    fulfilment: 'delivery',
    suburb: MELBOURNE_WEST_SUBURBS[0].name,
    streetAddress: '',
    eventDate: '',
    timeSlot: 'Morning (9am–12pm)',
    occasion: 'Birthday Celebration',
    specialNotes: '',
  });
  const [orderRef] = useState(() => generateOrderReference());
  const [paymentMode, setPaymentMode] = useState<'razorpay-full' | 'razorpay-deposit' | 'direct-order'>('razorpay-full');
  const [paidResult, setPaidResult] = useState<RazorpaySuccessResult | null>(null);
  const [paidAmount, setPaidAmount] = useState<number>(0);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [demoMethod, setDemoMethod] = useState<'UPI / Google Pay' | 'Credit / Debit Card' | 'Apple Pay'>('UPI / Google Pay');
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);
  const [igCopied, setIgCopied] = useState(false);
  const [sentTicket, setSentTicket] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const paymentMeta: OrderPaymentMeta = paidResult
    ? {
        mode: paymentMode === 'direct-order' ? 'razorpay-full' : paymentMode,
        status: 'PAID',
        paymentId: paidResult.razorpay_payment_id,
        paidAmount,
      }
    : {
        mode: paymentMode,
        status: 'PENDING',
      };

  const payload = useMemo(
    () => buildWhatsAppOrderMessage(items, checkout, orderRef, paymentMeta),
    [items, checkout, orderRef, paymentMeta]
  );

  if (!open) return null;

  const depositAmount = Math.ceil(payload.grandTotal * 0.5);
  const amountDueNow = paymentMode === 'razorpay-deposit' ? depositAmount : payload.grandTotal;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(payload.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setShowPreview(true);
    }
  };

  const handleOrderInstagram = async () => {
    try {
      await navigator.clipboard.writeText(payload.message);
      setIgCopied(true);
      setTimeout(() => setIgCopied(false), 4000);
    } catch {
      setShowPreview(true);
    }
    window.open(BAKERY_CONFIG.instagramDmUrl, '_blank', 'noopener,noreferrer');
  };

  const handlePaymentSuccess = (result: RazorpaySuccessResult, amount: number) => {
    setPaidResult(result);
    setPaidAmount(amount);
    setShowDemoModal(false);
    setPaymentError(null);

    const paidPayload = buildWhatsAppOrderMessage(items, checkout, orderRef, {
      mode: paymentMode === 'direct-order' ? 'razorpay-full' : paymentMode,
      status: 'PAID',
      paymentId: result.razorpay_payment_id,
      paidAmount: amount,
    });
    window.open(paidPayload.url, '_blank', 'noopener,noreferrer');
    setSentTicket(true);
  };

  const handlePayWithRazorpay = () => {
    setPaymentError(null);
    launchRazorpayCheckout({
      amountInMajorUnits: amountDueNow,
      orderRef,
      customerName: checkout.customerName,
      customerPhone: checkout.customerPhone,
      description: `Custom Cake Order (${items.length} item${items.length > 1 ? 's' : ''})`,
      onSuccess: (res) => handlePaymentSuccess(res, amountDueNow),
      onError: (msg) => setPaymentError(msg),
      onFallbackDemo: () => setShowDemoModal(true),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs" onClick={onClose}>
      <aside
        className="relative flex h-full w-full max-w-lg flex-col bg-[#FBF7F2] text-[#2A1D17] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current !== null && e.changedTouches[0].clientX - touchStartX.current > 75) {
            onClose();
          }
          touchStartX.current = null;
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E7DBD0] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#B56357]" />
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#2A1D17]">Order Bag &amp; Checkout</h2>
              <p className="text-[11px] font-medium text-[#7A6256]">
                Ref: <span className="font-semibold text-[#2A1D17]">{orderRef}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[#5A4338] hover:bg-[#F3EAE0]"
            aria-label="Close Order Bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EFE4D8] text-[#B56357]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="font-display mt-4 text-2xl font-semibold text-[#2A1D17]">Your order bag is empty</h3>
              <p className="mt-2 max-w-xs text-sm text-[#7A6256]">
                Add a designer cake from our menu or craft your own bespoke cake in the Cake Studio.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-[#2A1D17] px-6 py-3 text-xs font-semibold text-[#FBF7F2]"
              >
                Browse Designer Cakes
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Confirmed Razorpay Payment Receipt */}
              {paidResult && (
                <div className="rounded-2xl border border-[#A5D6A7] bg-[#E8F5E9] p-4 text-[#1B5E20]">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <CheckCircle2 className="h-5 w-5 text-[#2E7D32]" />
                    <span>Payment Confirmed via Razorpay!</span>
                  </div>
                  <p className="mt-1 text-xs">
                    Paid <strong>${paidAmount} AUD</strong> · Payment ID:{' '}
                    <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-[11px]">
                      {paidResult.razorpay_payment_id}
                    </code>
                  </p>
                  <p className="mt-1.5 text-[11px]">
                    Your paid order ticket has been prepared for WhatsApp &amp; Instagram DM below.
                  </p>
                </div>
              )}

              {/* Items List */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3.5 rounded-2xl border border-[#E7DBD0] bg-white p-3.5 shadow-2xs"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-20 w-20 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#2A1D17]">{item.title}</h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="text-[#9E8271] hover:text-[#B56357]"
                          aria-label={`Remove ${item.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <span className="mt-1 inline-block rounded-full bg-[#3C5037]/10 px-2 py-0.5 text-[10px] font-semibold text-[#3C5037]">
                        {item.dietary}
                      </span>

                      <ul className="mt-1.5 space-y-0.5 text-[11px] text-[#6B5449]">
                        {item.summaryLines.slice(0, 4).map((line) => (
                          <li key={line} className="truncate">
                            • {line}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#E2D5C8] bg-[#FBF7F2] px-2 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="p-1 text-[#5A4338] hover:text-[#2A1D17]"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="p-1 text-[#5A4338] hover:text-[#2A1D17]"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="text-sm font-bold text-[#B56357]">
                          ${item.unitPrice * item.quantity} AUD
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery / Pickup & Customer Details */}
              <div className="rounded-2xl border border-[#E7DBD0] bg-white p-4">
                <h3 className="text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                  Delivery &amp; Customer Details
                </h3>

                <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-[#F5ECE2] p-1">
                  <button
                    type="button"
                    onClick={() => setCheckout({ ...checkout, fulfilment: 'delivery' })}
                    className={`rounded-lg py-2 text-xs font-semibold transition ${
                      checkout.fulfilment === 'delivery' ? 'bg-[#2A1D17] text-[#FBF7F2]' : 'text-[#5A4338]'
                    }`}
                  >
                    Melbourne West Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setCheckout({ ...checkout, fulfilment: 'pickup' })}
                    className={`rounded-lg py-2 text-xs font-semibold transition ${
                      checkout.fulfilment === 'pickup' ? 'bg-[#2A1D17] text-[#FBF7F2]' : 'text-[#5A4338]'
                    }`}
                  >
                    Aintree Pickup (Free)
                  </button>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Your Full Name *"
                      value={checkout.customerName}
                      onChange={(e) => setCheckout({ ...checkout, customerName: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD2C5] bg-[#FBF7F2] px-3 py-2 text-xs outline-none focus:border-[#B56357]"
                    />
                    <input
                      type="tel"
                      placeholder="Mobile Number *"
                      value={checkout.customerPhone}
                      onChange={(e) => setCheckout({ ...checkout, customerPhone: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD2C5] bg-[#FBF7F2] px-3 py-2 text-xs outline-none focus:border-[#B56357]"
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="date"
                      value={checkout.eventDate}
                      onChange={(e) => setCheckout({ ...checkout, eventDate: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD2C5] bg-[#FBF7F2] px-3 py-2 text-xs outline-none focus:border-[#B56357]"
                    />
                    <select
                      value={checkout.timeSlot}
                      onChange={(e) => setCheckout({ ...checkout, timeSlot: e.target.value })}
                      className="w-full rounded-xl border border-[#DFD2C5] bg-[#FBF7F2] px-3 py-2 text-xs outline-none focus:border-[#B56357]"
                    >
                      <option>Morning (9am–12pm)</option>
                      <option>Afternoon (12pm–4pm)</option>
                      <option>Evening (4pm–7pm)</option>
                    </select>
                  </div>

                  {checkout.fulfilment === 'delivery' && (
                    <>
                      <select
                        value={checkout.suburb}
                        onChange={(e) => setCheckout({ ...checkout, suburb: e.target.value })}
                        className="w-full rounded-xl border border-[#DFD2C5] bg-[#FBF7F2] px-3 py-2 text-xs outline-none focus:border-[#B56357]"
                      >
                        {MELBOURNE_WEST_SUBURBS.map((sub) => (
                          <option key={sub.name} value={sub.name}>
                            {sub.name} (+${sub.fee} delivery)
                          </option>
                        ))}
                      </select>

                      <input
                        type="text"
                        placeholder="Delivery Street Address"
                        value={checkout.streetAddress}
                        onChange={(e) => setCheckout({ ...checkout, streetAddress: e.target.value })}
                        className="w-full rounded-xl border border-[#DFD2C5] bg-[#FBF7F2] px-3 py-2 text-xs outline-none focus:border-[#B56357]"
                      />
                    </>
                  )}

                  <input
                    type="text"
                    placeholder="Occasion (e.g., Bridal Shower, 50th Birthday)"
                    value={checkout.occasion}
                    onChange={(e) => setCheckout({ ...checkout, occasion: e.target.value })}
                    className="w-full rounded-xl border border-[#DFD2C5] bg-[#FBF7F2] px-3 py-2 text-xs outline-none focus:border-[#B56357]"
                  />

                  <textarea
                    rows={2}
                    placeholder="Allergies or extra notes for the baker..."
                    value={checkout.specialNotes}
                    onChange={(e) => setCheckout({ ...checkout, specialNotes: e.target.value })}
                    className="w-full rounded-xl border border-[#DFD2C5] bg-[#FBF7F2] px-3 py-2 text-xs outline-none focus:border-[#B56357]"
                  />
                </div>
              </div>

              {/* Payment Options: Razorpay Online OR Direct WhatsApp/Insta */}
              <div className="rounded-2xl border border-[#E7DBD0] bg-white p-4">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#8C7062] uppercase">
                    <CreditCard className="h-3.5 w-3.5 text-[#B56357]" />
                    Payment &amp; Order Method
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#156E39]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Razorpay Secured
                  </span>
                </div>

                <div className="mt-3 space-y-2">
                  {[
                    {
                      id: 'razorpay-full' as const,
                      title: `Pay Full Online via Razorpay ($${payload.grandTotal} AUD)`,
                      sub: 'Cards, UPI, Apple Pay — auto-sends PAID receipt to WhatsApp',
                    },
                    {
                      id: 'razorpay-deposit' as const,
                      title: `Pay 50% Booking Deposit via Razorpay ($${depositAmount} AUD)`,
                      sub: `Reserve baking slot now · $${payload.grandTotal - depositAmount} balance on delivery`,
                    },
                    {
                      id: 'direct-order' as const,
                      title: 'Direct Order on WhatsApp / Instagram DM',
                      sub: 'Send cake specs first — pay via PayID / Cash after confirmation',
                    },
                  ].map((opt) => {
                    const active = paymentMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={!!paidResult}
                        onClick={() => setPaymentMode(opt.id)}
                        className={`w-full rounded-xl border p-3 text-left transition ${
                          active
                            ? 'border-[#2A1D17] bg-[#FBF7F2] ring-1 ring-[#2A1D17]'
                            : 'border-[#EAE0D5] bg-white hover:border-[#C9B3A1]'
                        }`}
                      >
                        <div className="text-xs font-semibold text-[#2A1D17]">{opt.title}</div>
                        <div className="mt-0.5 text-[11px] text-[#7A6256]">{opt.sub}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Automated Ticket Preview */}
              <div className="rounded-2xl border border-[#D8E7DC] bg-[#F3FAF5] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#156E39]">
                    Order Ticket Ready for WhatsApp &amp; Instagram
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPreview((p) => !p)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#156E39] underline"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{showPreview ? 'Hide Ticket' : 'Preview Ticket'}</span>
                  </button>
                </div>

                {showPreview && (
                  <pre className="mt-3 max-h-48 overflow-y-auto rounded-xl border border-[#D8E7DC] bg-white p-3 font-sans text-[11px] leading-relaxed whitespace-pre-wrap text-[#2A1D17]">
                    {payload.message}
                  </pre>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Totals & Multi-Channel Checkout Actions */}
        {items.length > 0 && (
          <div className="border-t border-[#E7DBD0] bg-white px-5 py-4">
            <div className="space-y-1 text-xs text-[#6B5449]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-[#2A1D17]">${payload.subtotal} AUD</span>
              </div>
              <div className="flex justify-between">
                <span>{checkout.fulfilment === 'delivery' ? `Delivery (${checkout.suburb})` : 'Aintree Studio Pickup'}</span>
                <span className="font-semibold text-[#2A1D17]">
                  {payload.deliveryFee > 0 ? `$${payload.deliveryFee} AUD` : 'Free'}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#F0E6DC] pt-2 text-base font-bold text-[#2A1D17]">
                <span>{paymentMode === 'razorpay-deposit' ? 'Due Now (50% Deposit)' : 'Order Total'}</span>
                <span className="text-[#B56357]">
                  ${paymentMode === 'razorpay-deposit' ? depositAmount : payload.grandTotal} AUD
                </span>
              </div>
            </div>

            {paymentError && (
              <div className="mt-2.5 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">{paymentError}</div>
            )}

            {igCopied && (
              <div className="mt-2.5 rounded-xl bg-[#FDF2F6] px-3 py-2 text-xs text-[#9C2453]">
                Order ticket copied! Paste it directly in your <strong>@kaur_bakehouse</strong> Instagram DM.
              </div>
            )}

            {sentTicket && (
              <div className="mt-2.5 rounded-xl bg-[#F3FAF5] px-3 py-2 text-xs text-[#156E39]">
                WhatsApp ticket opened for <strong>{orderRef}</strong>!
                <button type="button" onClick={onClearCart} className="ml-2 font-bold underline">
                  Clear Bag
                </button>
              </div>
            )}

            <div className="mt-3 space-y-2">
              {paymentMode !== 'direct-order' && !paidResult && (
                <button
                  type="button"
                  onClick={handlePayWithRazorpay}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#072654] px-5 py-3 text-xs font-semibold text-white shadow-md transition hover:bg-[#0D3878]"
                >
                  <Lock className="h-3.5 w-3.5 text-[#62B5FF]" />
                  <span>Pay ${amountDueNow} AUD with Razorpay &amp; Send to WhatsApp</span>
                </button>
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-1 rounded-full border border-[#DFD1C3] bg-[#FBF7F2] px-3.5 py-2.5 text-xs font-semibold text-[#2A1D17] transition hover:border-[#2A1D17]"
                  title="Copy order ticket"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#156E39]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>

                <a
                  href={payload.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setSentTicket(true)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#19994A] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#147F3D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{paidResult ? 'Send Paid Ticket on WhatsApp' : 'Order via WhatsApp'}</span>
                </a>

                <button
                  type="button"
                  onClick={handleOrderInstagram}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#C13584] to-[#E1306C] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
                  title="Copy order details & open Instagram DM"
                >
                  <Instagram className="h-4 w-4" />
                  <span>Insta DM</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Razorpay Interactive Test / Sandbox Checkout Modal (when live Razorpay Key ID is not yet set) */}
        {showDemoModal && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
            <div className="w-full max-w-sm overflow-hidden rounded-3xl bg-white text-[#2A1D17] shadow-2xl">
              <div className="flex items-center justify-between bg-[#072654] px-5 py-4 text-white">
                <div className="flex items-center gap-2.5">
                  <img
                    src={BAKERY_CONFIG.logoUrl}
                    alt={BAKERY_CONFIG.brandName}
                    className="h-9 w-9 rounded-full border border-white/30 object-cover"
                  />
                  <div>
                    <div className="text-sm font-bold">{BAKERY_CONFIG.brandName}</div>
                    <div className="text-[11px] text-blue-200">Razorpay Checkout · {orderRef}</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDemoModal(false)}
                  className="rounded-full p-1 text-white/75 hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5">
                {!hasLiveRazorpayKey() && (
                  <div className="mb-3 rounded-xl bg-amber-50 px-3 py-2 text-[11px] text-amber-900 border border-amber-200">
                    <strong>Test Simulation Mode:</strong> Add your live Razorpay Key ID (`VITE_RAZORPAY_KEY_ID` or in{' '}
                    <code>src/config/bakery.ts</code>) to process real cards &amp; UPI.
                  </div>
                )}

                <div className="flex items-baseline justify-between border-b border-[#EFE5DB] pb-3">
                  <span className="text-xs font-medium text-[#7A6256]">Amount Payable</span>
                  <span className="font-display text-3xl font-bold text-[#072654]">${amountDueNow} AUD</span>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="text-[11px] font-bold tracking-wider text-[#8C7062] uppercase">
                    Select Payment Method
                  </div>
                  {(['UPI / Google Pay', 'Credit / Debit Card', 'Apple Pay'] as const).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setDemoMethod(method)}
                      className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                        demoMethod === method
                          ? 'border-[#072654] bg-blue-50/60 text-[#072654]'
                          : 'border-[#E6DAD0] text-[#5A4338]'
                      }`}
                    >
                      <span>{method}</span>
                      {demoMethod === method && <CheckCircle2 className="h-4 w-4 text-[#072654]" />}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handlePaymentSuccess(
                      {
                        razorpay_payment_id: `pay_demo_${Math.random().toString(36).substring(2, 10)}`,
                        isDemoMode: true,
                      },
                      amountDueNow
                    )
                  }
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#072654] py-3 text-xs font-semibold text-white shadow-md hover:bg-[#0D3878]"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Complete Razorpay Payment (${amountDueNow})</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
