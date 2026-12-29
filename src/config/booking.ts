/**
 * Booking configuration – the ONLY place where prices and the school's bank details live.
 *
 * There is one program – all the branches of kung fu, and neigong. What a visitor chooses is only how long they
 * stay, and so the price. Paid on the site's word is only the registration fee of €200, by bank transfer to the
 * school's account (`bank` below); the school then contacts the student, and the price of the stay is settled with
 * the school afterwards (2026-12-20: no Stripe).
 *
 * Prices are fixed in three currencies (visitors switch between them on /apply): euro first – the
 * longer the stay, the less a week costs, down to €1,200 a month for three months – and dollar and yuan set from it
 * at roughly $1.08 and ¥7.5 to the euro (Dec 2026), rounded. They are not converted at the day's rate: change all
 * three together. The single-room supplement and private lessons are the school's yuan prices, converted the same
 * way.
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
  /** the spring offer's price (springOffer below), while it runs */
  offer?: Money;
}

// per week (perWeek below, shown beside each price): €450 · €400 · €367 · €327 · €303 · €280
// spring offer, per week: €340 · €320 · €300 · €280 · €263 · €245 – lower for every length, and evenly the cheaper the
// longer the stay (2026-12-20; the school's wish: about ¥2,500 for one week, as in its first list)
export const stays: Stay[] = [
  { id: 'stay-1w', length: { unit: 'week', count: 1 }, days: 7, price: { EUR: 450, USD: 500, CNY: 3400 }, offer: { EUR: 340, USD: 370, CNY: 2500 } },
  { id: 'stay-2w', length: { unit: 'week', count: 2 }, days: 14, price: { EUR: 800, USD: 850, CNY: 6000 }, offer: { EUR: 640, USD: 690, CNY: 4800 } },
  { id: 'stay-3w', length: { unit: 'week', count: 3 }, days: 21, price: { EUR: 1100, USD: 1200, CNY: 8300 }, offer: { EUR: 900, USD: 970, CNY: 6800 } },
  { id: 'stay-1m', length: { unit: 'month', count: 1 }, days: 30, price: { EUR: 1400, USD: 1500, CNY: 10500 }, offer: { EUR: 1200, USD: 1300, CNY: 9000 } },
  { id: 'stay-2m', length: { unit: 'month', count: 2 }, price: { EUR: 2600, USD: 2800, CNY: 19500 }, offer: { EUR: 2250, USD: 2450, CNY: 16800 } },
  { id: 'stay-3m', length: { unit: 'month', count: 3 }, price: { EUR: 3600, USD: 3900, CNY: 27000 }, offer: { EUR: 3150, USD: 3400, CNY: 23600 } },
];

/**
 * The spring offer (the school, 2026-12-20): whoever registers before the end of 31 March 2027, China time, pays the
 * `offer` prices of the stays. /apply shows it at the top and in the table (the usual price struck through) as long
 * as the site is built before `until`; rebuild the site on 1 April for it to go away (since the move to
 * Cloudflare nothing does that by itself). Taken off the site on 2026-12-28 (the owner): `active: false` – true brings it back. A new offer: new `until`, new `offer` prices, new words in i18n (`offer`).
 */
export const springOffer = {
  active: false,
  until: new Date('2027-03-31T23:59:59+08:00'),
};
export const offerRuns = (now: Date = new Date()): boolean => springOffer.active && now < springOffer.until;

/** false while lengths of stay and prices are drafts – the site then shows a placeholder notice */
export const PRICES_CONFIRMED = true;

/**
 * Registration fee: paid separately, not part of the price of the stay. Covers training clothes, study materials
 * and the paperwork for the letter of invitation.
 */
export const registration = {
  price: { EUR: 200, USD: 220, CNY: 1500 } satisfies Money,
};

/** The school's account, for the registration fee only (the school, 2026-12-20). Shown on /apply as given. */
export const bank = {
  beneficiary: 'WU YANPENG',
  account: '6217 8580 0016 5930 170',
  bank: 'BANK OF CHINA HENAN BRANCH BANKING DEP.',
  swift: 'BKCHCNBJ530',
  address: 'Yaoshun Peony Hotel, Yaoshun Peony Industrial Park, Heze, Shandong, China',
  phone: '+86 156 4971 5565',
};

/** Extras: a single room instead of the shared double room (a month), private lessons (an hour). */
export const singleRoomPerMonth: Money = { EUR: 800, USD: 850, CNY: 6000 };
export const privateLessonPerHour: Money = { EUR: 40, USD: 45, CNY: 300 };

/** "€1,400", "$1,500", "¥10,500" – always the sign, never the code. */
export const formatPrice = (price: number, locale: string, currency: Currency): string =>
  new Intl.NumberFormat(locale, { style: 'currency', currency, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }).format(
    price,
  );

/** What a week of a stay costs, in each currency, to the whole unit – a month counted as 30 days, as the school does. */
export const perWeek = (stay: Stay, price: Money | null | undefined = stay.price): Money | null => {
  if (!price) return null;
  const days = stay.days ?? stay.length.count * (stay.length.unit === 'week' ? 7 : 30);
  const week = (amount: number) => Math.round((amount * 7) / days);
  return { EUR: week(price.EUR), USD: week(price.USD), CNY: week(price.CNY) };
};
