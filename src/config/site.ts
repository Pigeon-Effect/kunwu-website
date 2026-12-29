/**
 * Contact and location data. `null` = not known yet → the site renders a visible placeholder.
 * See CLAUDE.md → open questions.
 */
import type { ImageMetadata } from 'astro';
import map from '../data/map.json';

export interface SiteContact {
  email: string | null;
  phone: string | null;
  wechatId: string | null;
  /** import the QR image from src/assets/contact/ once available */
  wechatQr: ImageMetadata | null;
  /** The school's exact coordinates – [lat, lon]: the pin on the map (re-run `npm run map`) and the OpenStreetMap link */
  coordinates: [number, number] | null;
}

export const contact: SiteContact = {
  // shown on /apply, /contact and to search engines. Set it once someone has confirmed that the school's mailbox exists
  email: null,
  phone: '+86 156 4971 5565',
  wechatId: null,
  wechatQr: null,
  coordinates: null,
};

/** The school's address – the English one as the school gave it with its bank details (2026-12-20). */
export const address = {
  confirmed: true,
  zh: '山东省菏泽市牡丹区尧舜产业园内尧舜牡丹酒店 坤武国际功夫文化中心',
  zhLines: ['坤武国际功夫文化中心', '尧舜牡丹酒店（尧舜产业园内）', '山东省菏泽市牡丹区'],
  enLines: [
    'Kunwu International Shaolin Kung Fu Training Center',
    'Yaoshun Peony Hotel',
    'Yaoshun Peony Industrial Park',
    'Heze, Shandong, China',
  ],
};

export const mapLink = (): string => {
  if (contact.coordinates) {
    const [lat, lon] = contact.coordinates;
    return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=16/${lat}/${lon}`;
  }
  // OpenStreetMap does not know the hotel or the industrial park: Heze, where the map on /contact opens
  const [lat, lon] = map.centre;
  return `https://www.openstreetmap.org/#map=${map.zoom}/${lat}/${lon}`;
};

/** Heze is on China Standard Time (UTC+8, no daylight saving). */
export const SCHOOL_UTC_OFFSET_MINUTES = 8 * 60;
