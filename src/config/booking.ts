/**
 * Booking configuration – the ONLY place where prices and Stripe Payment Links live.
 *
 * There is one program – all the branches of kung fu, and neigong. What a visitor chooses is only how long they
 * stay, and so the price: one Stripe Payment Link per length of stay. The registration fee is paid separately.
 *
 * Prices are fixed in three currencies (visitors switch between them on /training and /apply): euro first – the
 * longer the stay, the less a week costs, down to €1,200 a month for three months – and dollar and yuan set from it
 * at roughly $1.08 and ¥7.5 to the euro (Dec 2026), rounded. They are not converted at the day's rate: change all
 * three together. The single-room supplement and private lessons are the school's yuan prices, converted the same
 * way.
 *
 * How to go live with a payment:
 *   1. In Stripe: Product catalogue → create a product + price (with the same three amounts as currency options)
 *      → "Create payment link".
 *   2. Paste the link (https://buy.stripe.com/...) into `paymentLink` below.
 *
 * Links containing "PLACEHOLDER" are rendered as "not open yet" and are never clickable.
 */
import type { Lang } from '../i18n/utils';

export const currencies = ['EUR', 'USD', 'CNY'] as const;
export type Currency = (typeof currencies)[number];

/** An amount in each currency. */
export type Money = Record<Currency, number>;

/** The currency a page shows until the visitor picks another: euro on English pages, yuan on Chinese ones. */
export const defaultCurrency: Record<Lang, Currency> = { en: 'EUR', zh: 'CNY' };

export interface Stay {
  /** stable id, used as anchor on /apply, e.g. "stay-1m" */
  id: string;
  /** the length of stay: so many weeks or months */
  length: { unit: 'week' | 'month'; count: number };
  /** the number of days, where the school states it */
  days?: number;
  /** total price; null = not decided */
  price: Money | null;
  /** Stripe Payment Link */
  paymentLink: string;
}

// per week (perWeek below, shown beside each price): €450 · €400 · €367 · €327 · €303 · €280
export const stays: Stay[] = [
  { id: 'stay-1w', length: { unit: 'week', count: 1 }, days: 7, price: { EUR: 450, USD: 500, CNY: 3400 }, paymentLink: 'https://buy.stripe.com/PLACEHOLDER-1w' },
  { id: 'stay-2w', length: { unit: 'week', count: 2 }, days: 14, price: { EUR: 800, USD: 850, CNY: 6000 }, paymentLink: 'https://buy.stripe.com/PLACEHOLDER-2w' },
  { id: 'stay-3w', length: { unit: 'week', count: 3 }, days: 21, price: { EUR: 1100, USD: 1200, CNY: 8300 }, paymentLink: 'https://buy.stripe.com/PLACEHOLDER-3w' },
  { id: 'stay-1m', length: { unit: 'month', count: 1 }, days: 30, price: { EUR: 1400, USD: 1500, CNY: 10500 }, paymentLink: 'https://buy.stripe.com/PLACEHOLDER-1m' },
  { id: 'stay-2m', length: { unit: 'month', count: 2 }, price: { EUR: 2600, USD: 2800, CNY: 19500 }, paymentLink: 'https://buy.stripe.com/PLACEHOLDER-2m' },
  { id: 'stay-3m', length: { unit: 'month', count: 3 }, price: { EUR: 3600, USD: 3900, CNY: 27000 }, paymentLink: 'https://buy.stripe.com/PLACEHOLDER-3m' },
];

/** false while lengths of stay and prices are drafts – the site then shows a placeholder notice */
export const PRICES_CONFIRMED = true;

/**
 * Registration fee: paid separately, not part of the price of the stay. Covers training clothes, study materials
 * and the paperwork for the letter of invitation.
 */
export const registration = {
  price: { EUR: 200, USD: 220, CNY: 1500 } satisfies Money,
  paymentLink: 'https://buy.stripe.com/PLACEHOLDER-registration',
};

/** Extras: a single room instead of the shared double room (a month), private lessons (an hour). */
export const singleRoomPerMonth: Money = { EUR: 800, USD: 850, CNY: 6000 };
export const privateLessonPerHour: Money = { EUR: 40, USD: 45, CNY: 300 };

/** false until the school says how it takes payment (card? WeChat Pay? Alipay?) – /apply shows a placeholder note */
export const PAYMENT_METHODS_CONFIRMED = false;

export const isLiveLink = (url: string): boolean =>
  url.startsWith('https://buy.stripe.com/') && !url.includes('PLACEHOLDER');

/** "€1,400", "$1,500", "¥10,500" – always the sign, never the code. */
export const formatPrice = (price: number, locale: string, currency: Currency): string =>
  new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }).format(
    price,
  );

/** What a week of a stay costs, in each currency, to the whole unit – a month counted as 30 days, as the school does. */
export const perWeek = (stay: Stay): Money | null => {
  if (!stay.price) return null;
  const days = stay.days ?? stay.length.count * (stay.length.unit === 'week' ? 7 : 30);
  const week = (amount: number) => Math.round((amount * 7) / days);
  return { EUR: week(stay.price.EUR), USD: week(stay.price.USD), CNY: week(stay.price.CNY) };
};
