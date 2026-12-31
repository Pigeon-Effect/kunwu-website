/**
 * FOR THE REVIEW (#14): the words all versions share – 禅武医, each with a classical line of its own.
 * Sources: 六祖坛经, 坐禅品 · 左传, 宣公十二年 · 黄帝内经, 素问 (四气调神大论). English translations: ours.
 */
import type { PhotoId } from '../../data/photos';
type L = { en: string; zh: string };

export const opening: L = {
  en: 'The way of Shaolin is written in three characters.',
  zh: '少林之道，尽在三字。',
};
export const closing: { lead: L; text: L } = {
  lead: { en: 'Three characters, one path.', zh: '三字，一条路。' },
  text: {
    en: 'Stillness is the root of movement. Movement is the strength of stillness. Care lets both endure. At Kunwu, in Heze, three masters teach them together.',
    zh: '静为动之根，动为静之力，养则使二者长久。在菏泽坤武，三位师父一并传授。',
  },
};
export interface Path {
  han: string;
  name: string;
  quote: string[];
  quoteEn: string;
  source: L;
  text: L;
  photo: PhotoId;
}
export const paths: Path[] = [
  {
    han: '禅',
    name: 'Chan',
    quote: ['外离相为禅', '内不乱为定'],
    quoteEn: 'Outwardly, to be free of appearances. Inwardly, to be unstirred.',
    source: { en: 'The Platform Sutra', zh: '《六祖坛经》' },
    text: {
      en: 'Kung fu begins where nothing moves. One sits, one stands, one follows the breath, until the mind is as quiet as the rock.',
      zh: '功夫始于不动之处。或坐，或站，只随一呼一吸，直到心静如石。',
    },
    photo: 'wuMeditation',
  },
  {
    han: '武',
    name: 'Kung fu',
    quote: ['止戈为武'],
    quoteEn: 'To stop the spear: this is 武.',
    source: { en: 'The Zuo Commentary', zh: '《左传》' },
    text: {
      en: 'The old reading finds two signs in the character: 止, to stop, and 戈, the spear. One learns to strike so as not to need it. What remains is balance, patience, respect.',
      zh: '古人拆此字为二：止，与戈。习武，是为了不必动武。留下的，是定力、耐心与敬重。',
    },
    photo: 'ypTerraceCrane',
  },
  {
    han: '医',
    name: 'Healing',
    quote: ['不治已病', '治未病'],
    quoteEn: 'Tend not the illness that has come, but the one that has not.',
    source: { en: 'The Inner Canon of the Yellow Emperor', zh: '《黄帝内经》' },
    text: {
      en: 'Whoever knows where a body can be hurt learns also to care for it. Two of the masters come from a family of martial artists and physicians.',
      zh: '知其何处易伤，方知如何养护。两位师父，便出身武医世家。',
    },
    photo: 'wuAcupuncture',
  },
];
