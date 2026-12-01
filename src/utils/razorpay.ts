import { BAKERY_CONFIG } from '../config/bakery';

export interface RazorpaySuccessResult {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
  isDemoMode?: boolean;
}

interface RazorpayWindow extends Window {
  Razorpay?: new (options: Record<string, unknown>) => {
    open: () => void;
    on: (event: string, cb: (resp: { error?: { description?: string } }) => void) => void;
  };
}

export function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    const win = window as RazorpayWindow;
    if (win.Razorpay) {
      resolve(true);
      return;
    }

    const existing = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => resolve(false));
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function hasLiveRazorpayKey(): boolean {
  const key = BAKERY_CONFIG.razorpayKeyId.trim();
  return key.startsWith('rzp_test_') || key.startsWith('rzp_live_');
}

export async function launchRazorpayCheckout(params: {
  amountInMajorUnits: number;
  orderRef: string;
  customerName: string;
  customerPhone: string;
  description: string;
  onSuccess: (result: RazorpaySuccessResult) => void;
  onError: (message: string) => void;
  onFallbackDemo: () => void;
}): Promise<void> {
  if (!hasLiveRazorpayKey()) {
    params.onFallbackDemo();
    return;
  }

  const loaded = await loadRazorpayScript();
  const win = window as RazorpayWindow;
  if (!loaded || !win.Razorpay) {
    params.onError('Could not load Razorpay Checkout. Please check your connection or use WhatsApp / Instagram DM.');
    return;
  }

  const options: Record<string, unknown> = {
    key: BAKERY_CONFIG.razorpayKeyId.trim(),
    amount: Math.round(params.amountInMajorUnits * 100),
    currency: BAKERY_CONFIG.razorpayCurrency,
    name: BAKERY_CONFIG.brandName,
    description: `${params.description} (Ref: ${params.orderRef})`,
    image: `${window.location.origin}${BAKERY_CONFIG.logoUrl}`,
    prefill: {
      name: params.customerName || 'Valued Customer',
      contact: params.customerPhone || '',
    },
    notes: {
      order_ref: params.orderRef,
      bakery: BAKERY_CONFIG.brandName,
      instagram: BAKERY_CONFIG.instagramHandle,
    },
    theme: {
      color: '#2A1D17',
    },
    handler: (response: RazorpaySuccessResult) => {
      params.onSuccess(response);
    },
  };

  const instance = new win.Razorpay(options);
  instance.on('payment.failed', (resp) => {
    params.onError(resp.error?.description || 'Razorpay payment failed. You can retry or order via WhatsApp.');
  });
  instance.open();
}
