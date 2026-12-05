/**
 * Booking configuration – the ONLY place where prices and Stripe Payment Links live.
 *
 * There is one program – all the branches of kung fu, and neigong. What a visitor chooses is only how long they
 * stay, and so the price: one Stripe Payment Link per length of stay. The registration fee is paid separately.
 * Prices as given by the school (Dec 2026).
 *
 * How to go live with a payment:
 *   1. In Stripe: Product catalogue → create a product + price → "Create payment link".
 *   2. Paste the link (https://buy.stripe.com/...) into `paymentLink` below.
 *
 * Links containing "PLACEHOLDER" are rendered as "not open yet" and are never clickable.
 */

/** ISO 4217 code of the training prices: Chinese yuan (RMB). */
export const CURRENCY = 'CNY';

export interface Stay {
  /** stable id, used as anchor on /apply, e.g. "stay-1m" */
  id: string;
  /** the length of stay as the school names it: so many weeks or months */
  length: { unit: 'week' | 'month'; count: number };
  /** the number of days, where the school states it */
  days?: number;
  /** total price in CURRENCY; null = not decided */
  price: number | null;
  /** for stays priced by the month: the price of one month */
  perMonth?: number;
  /** Stripe Payment Link */
  paymentLink: string;
}

export const stays: Stay[] = [
  { id: 'stay-1w', length: { unit: 'week', count: 1 }, days: 7, price: 2500, paymentLink: 'https://buy.stripe.com/PLACEHOLDER-1w' },
  { id: 'stay-2w', length: { unit: 'week', count: 2 }, days: 14, price: 5000, paymentLink: 'https://buy.stripe.com/PLACEHOLDER-2w' },
  { id: 'stay-3w', length: { unit: 'week', count: 3 }, days: 21, price: 7500, paymentLink: 'https://buy.stripe.com/PLACEHOLDER-3w' },
  { id: 'stay-1m', length: { unit: 'month', count: 1 }, days: 30, price: 8000, paymentLink: 'https://buy.stripe.com/PLACEHOLDER-1m' },
  // two or three months booked at once: 7,500 a month
  { id: 'stay-2m', length: { unit: 'month', count: 2 }, price: 2 * 7500, perMonth: 7500, paymentLink: 'https://buy.stripe.com/PLACEHOLDER-2m' },
  { id: 'stay-3m', length: { unit: 'month', count: 3 }, price: 3 * 7500, perMonth: 7500, paymentLink: 'https://buy.stripe.com/PLACEHOLDER-3m' },
];

/** false while lengths of stay and prices are drafts – the site then shows a placeholder notice */
export const PRICES_CONFIRMED = true;

/**
 * Registration fee: paid separately, not part of the training price. Covers training clothes, study materials and
 * the paperwork for the letter of invitation.
 */
export const registration = {
  price: 200,
  currency: 'EUR',
  paymentLink: 'https://buy.stripe.com/PLACEHOLDER-registration',
};

/** Extras, in CURRENCY: a single room instead of the shared double room (per month), private lessons (per hour). */
export const singleRoomPerMonth = 6000;
export const privateLessonPerHour = 300;

/** false until the school says how it takes payment (card? WeChat Pay? Alipay?) – /apply shows a placeholder note */
export const PAYMENT_METHODS_CONFIRMED = false;

export const isLiveLink = (url: string): boolean =>
  url.startsWith('https://buy.stripe.com/') && !url.includes('PLACEHOLDER');

/** "¥2,500", "€200" – the plain symbol; the page says once which currency the yuan prices are in. */
export const formatPrice = (price: number, locale: string, currency: string = CURRENCY): string =>
  new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }).format(
    price,
  );
