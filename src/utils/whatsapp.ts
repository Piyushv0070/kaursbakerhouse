import {
  BAKERY_CONFIG,
  CAKE_STYLES,
  COLOR_PALETTES,
  DIETARY_OPTIONS,
  FILLINGS,
  MELBOURNE_WEST_SUBURBS,
  SPONGE_FLAVOURS,
  TOPPING_EXTRAS,
} from '../config/bakery';
import type { CartItem, CheckoutInfo, CustomCakeConfig } from '../types/bakery';

export function calculateCustomCakePrice(config: CustomCakeConfig): {
  base: number;
  dietaryFee: number;
  flavourFee: number;
  fillingFee: number;
  finishFee: number;
  toppingsFee: number;
  total: number;
} {
  const style = CAKE_STYLES.find((s) => s.id === config.styleId) ?? CAKE_STYLES[1];
  const dietary = DIETARY_OPTIONS.find((d) => d.label === config.dietary);
  const flavour = SPONGE_FLAVOURS.find((f) => f.id === config.flavourId);
  const filling = FILLINGS.find((f) => f.id === config.fillingId);

  const tierMultiplier = style.tiers === 2 ? 1.5 : 1;
  const base = style.basePrice;
  const dietaryFee = dietary?.surcharge ?? 0;
  const flavourFee = Math.round((flavour?.surcharge ?? 0) * (style.isBento ? 0.6 : tierMultiplier));
  const fillingFee = Math.round((filling?.surcharge ?? 0) * (style.isBento ? 0.6 : tierMultiplier));
  const finishFee = config.finish === 'Piped Vintage Lambeth' ? 18 : config.finish === 'Belgian Ganache Drip' ? 10 : 0;

  const toppingsFee = config.toppings.reduce((sum, id) => {
    const extra = TOPPING_EXTRAS.find((t) => t.id === id);
    return sum + (extra?.price ?? 0);
  }, 0);

  return {
    base,
    dietaryFee,
    flavourFee,
    fillingFee,
    finishFee,
    toppingsFee,
    total: base + dietaryFee + flavourFee + fillingFee + finishFee + toppingsFee,
  };
}

export function describeCustomCake(config: CustomCakeConfig): {
  title: string;
  summaryLines: string[];
} {
  const style = CAKE_STYLES.find((s) => s.id === config.styleId) ?? CAKE_STYLES[1];
  const flavour = SPONGE_FLAVOURS.find((f) => f.id === config.flavourId) ?? SPONGE_FLAVOURS[0];
  const filling = FILLINGS.find((f) => f.id === config.fillingId) ?? FILLINGS[0];
  const palette = COLOR_PALETTES.find((p) => p.id === config.paletteId) ?? COLOR_PALETTES[0];
  const toppingNames = config.toppings
    .map((id) => TOPPING_EXTRAS.find((t) => t.id === id)?.name)
    .filter(Boolean) as string[];

  const lines = [
    `Size: ${style.label} (${style.serves})`,
    `Dietary: ${config.dietary}`,
    `Sponge: ${flavour.name}`,
    `Filling/Frosting: ${filling.name}`,
    `Palette & Finish: ${palette.name} · ${config.finish}`,
    `Sweetness: ${config.sweetness}`,
    `Toppings: ${toppingNames.length > 0 ? toppingNames.join(', ') : 'Minimalist (no extras)'}`,
  ];

  if (config.inscription.trim()) {
    lines.push(`Message on Cake: "${config.inscription.trim()}"`);
  }
  if (config.giftMessage?.trim()) {
    lines.push(`Gift Card Message: "${config.giftMessage.trim()}"`);
  }
  if (config.notes.trim()) {
    lines.push(`Custom Design Notes: ${config.notes.trim()}`);
  }

  return {
    title: `Custom ${flavour.name} — ${style.label}`,
    summaryLines: lines,
  };
}

export function generateOrderReference(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `KB-${yy}${mm}${dd}-${rand}`;
}

export interface OrderPaymentMeta {
  mode: 'razorpay-full' | 'razorpay-deposit' | 'direct-order';
  status: 'PAID' | 'PENDING';
  paymentId?: string;
  paidAmount?: number;
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  checkout: CheckoutInfo,
  orderRef: string,
  payment?: OrderPaymentMeta
): { message: string; url: string; subtotal: number; deliveryFee: number; grandTotal: number } {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const suburbEntry = MELBOURNE_WEST_SUBURBS.find((s) => s.name === checkout.suburb);
  const deliveryFee = checkout.fulfilment === 'delivery' ? (suburbEntry?.fee ?? 15) : 0;
  const grandTotal = subtotal + deliveryFee;

  const itemBlocks = items
    .map((item, idx) => {
      const specs = item.summaryLines.map((l) => `   • ${l}`).join('\n');
      return `*${idx + 1}. ${item.title}* × ${item.quantity} — *$${item.unitPrice * item.quantity}*\n${specs}`;
    })
    .join('\n\n');

  const fulfilmentBlock =
    checkout.fulfilment === 'delivery'
      ? `🚗 *Delivery Suburb:* ${checkout.suburb || 'To be confirmed'}\n🏠 *Address:* ${checkout.streetAddress || 'To be shared'}\n💵 *Est. Delivery Fee:* $${deliveryFee}`
      : `🏡 *Collection:* Studio Pickup (${BAKERY_CONFIG.pickupHub})`;

  const paymentBlock =
    payment?.status === 'PAID'
      ? [
          `💳 *Payment Method:* Razorpay (${payment.mode === 'razorpay-deposit' ? '50% Booking Deposit' : 'Full Payment'})`,
          `✅ *Payment Status:* PAID ($${payment.paidAmount ?? grandTotal} ${BAKERY_CONFIG.currency})`,
          payment.paymentId ? `🧾 *Razorpay Payment ID:* ${payment.paymentId}` : '',
          payment.mode === 'razorpay-deposit' && payment.paidAmount
            ? `📌 *Balance Due on Delivery/Pickup:* $${grandTotal - payment.paidAmount} ${BAKERY_CONFIG.currency}`
            : '',
        ]
          .filter(Boolean)
          .join('\n')
      : `💳 *Payment:* Direct Order — Confirm via WhatsApp / Instagram DM`;

  const message = [
    `✨ *NEW CAKE ORDER — ${BAKERY_CONFIG.brandName.toUpperCase()}* ✨`,
    `🆔 *Order Ref:* ${orderRef}`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `👤 *Customer:* ${checkout.customerName || 'Guest'}`,
    `📞 *Phone:* ${checkout.customerPhone || 'Provided on chat'}`,
    `🎉 *Occasion:* ${checkout.occasion || 'Celebration'}`,
    `📅 *Event Date:* ${checkout.eventDate || 'Flexible / To confirm'}`,
    `⏰ *Preferred Slot:* ${checkout.timeSlot || 'Morning (9am–12pm)'}`,
    fulfilmentBlock,
    `━━━━━━━━━━━━━━━━━━━━`,
    `🎂 *ORDER ITEMS:*`,
    itemBlocks,
    `━━━━━━━━━━━━━━━━━━━━`,
    `🧾 *Items Subtotal:* $${subtotal} AUD`,
    checkout.fulfilment === 'delivery' ? `🚚 *Delivery:* $${deliveryFee} AUD` : `🏡 *Pickup:* Free`,
    `💰 *ORDER TOTAL: $${grandTotal} AUD*`,
    paymentBlock,
    checkout.specialNotes.trim() ? `\n📝 *Extra Notes:* ${checkout.specialNotes.trim()}` : '',
    `\n_Sent from ${BAKERY_CONFIG.brandName} Web Studio (${BAKERY_CONFIG.instagramHandle})._`,
  ]
    .filter(Boolean)
    .join('\n');

  const url = `https://wa.me/${BAKERY_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

  return { message, url, subtotal, deliveryFee, grandTotal };
}

export function buildQuickConciergeWhatsAppUrl(topic: string, details: string): string {
  const text = [
    `Hi ${BAKERY_CONFIG.shortBrand}! 👋`,
    `I'm enquiring about: *${topic}*`,
    details ? `Details: ${details}` : '',
    `Could you please let me know availability and pricing? Thank you! 🎂`,
  ]
    .filter(Boolean)
    .join('\n');
  return `https://wa.me/${BAKERY_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
