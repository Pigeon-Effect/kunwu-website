/**
 * Every photo the site uses, with alt texts in both languages.
 *
 * `todoReplace: true` = low-resolution copy (WeChat re-compression, ~1000 px on the long side for
 * most). Used anyway, never shown larger than its own size – replace with originals when available.
 * The full list with dimensions and places of use is in images.todo.md.
 *
 * Alt texts describe what is visible; they make no claims about places or events.
 */
import type { ImageMetadata } from 'astro';

import yantaoGuandaoTemple from '../assets/photos/gallery/shi-yantao-guandao-temple.jpg';
import yansongSwordBamboo from '../assets/photos/gallery/shi-yansong-sword-bamboo.jpg';
import yansongBlueRobe from '../assets/photos/gallery/shi-yansong-blue-robe.jpg';
import yansongGuandaoHall from '../assets/photos/gallery/shi-yansong-guandao-hall.jpg';
import schoolForecourt from '../assets/photos/gallery/school-forecourt.jpg';
import schoolFlowerBeds from '../assets/photos/gallery/school-flower-beds.jpg';
import schoolLake from '../assets/photos/gallery/school-lake.jpg';
import guestRoom from '../assets/photos/gallery/guest-room.jpg';
import diningHall from '../assets/photos/gallery/dining-hall.jpg';
import lounge from '../assets/photos/gallery/lounge.jpg';
import banquetRoom from '../assets/photos/gallery/banquet-room.jpg';
// Shi Yanpeng (Dec 2026). Two WeChat files are copies of HD originals and are not used:
// Weixin Image_20261204152603_2295_4.jpg = meditation_hd.jpg, Weixin Image_20261204152616_2298_4.jpg = shi_yanpeng_004.jpg
import ypMeditation from '../assets/photos/gallery/shi_yanpeng/meditation_hd.jpg';
import ypTempleWall from '../assets/photos/gallery/shi_yanpeng/shi_yanpeng_001.jpg';
import ypBambooStep from '../assets/photos/gallery/shi_yanpeng/shi_yanpeng_002.jpg';
import ypBambooStance from '../assets/photos/gallery/shi_yanpeng/shi_yanpeng_003.jpg';
import ypHilltopPalms from '../assets/photos/gallery/shi_yanpeng/shi_yanpeng_004.jpg';
import ypHillBow1 from '../assets/photos/gallery/shi_yanpeng/shi_yanpeng_005.jpg';
import ypHillBow2 from '../assets/photos/gallery/shi_yanpeng/shi_yanpeng_006.jpg';
import ypHillBow3 from '../assets/photos/gallery/shi_yanpeng/Weixin Image_20261204152610_2296_4.jpg';
import ypHillSun1 from '../assets/photos/gallery/shi_yanpeng/Weixin Image_20261204152613_2297_4.jpg';
import ypBlueDoors from '../assets/photos/gallery/shi_yanpeng/Weixin Image_20261204152619_2299_4.jpg';
import ypRedDoorsHigh from '../assets/photos/gallery/shi_yanpeng/Weixin Image_20261204152623_2300_4.jpg';
import ypTerraceCrane from '../assets/photos/gallery/shi_yanpeng/Weixin Image_20261204152625_2301_4.jpg';
import ypRedDoorsLow from '../assets/photos/gallery/shi_yanpeng/Weixin Image_20261204152628_2302_4.jpg';
import ypStepsWings from '../assets/photos/gallery/shi_yanpeng/Weixin Image_20261205132117_2042_4.jpg';
import ypStepsTilted from '../assets/photos/gallery/shi_yanpeng/Weixin Image_20261205132119_2043_4.jpg';
import ypStepsKnee1 from '../assets/photos/gallery/shi_yanpeng/Weixin Image_20261205132120_2044_4.jpg';
import ypStepsKnee2 from '../assets/photos/gallery/shi_yanpeng/Weixin Image_20261205132122_2045_4.jpg';
import ypHillSunSitting from '../assets/photos/gallery/shi_yanpeng/Weixin Image_20261205132124_2047_4.jpg';
import ypHillSitting from '../assets/photos/gallery/shi_yanpeng/Weixin Image_20261205132126_2048_4.jpg';
import ypHillSun2 from '../assets/photos/gallery/shi_yanpeng/Weixin Image_20261205132127_2049_4.jpg';
import ypHilltopArms from '../assets/photos/gallery/shi_yanpeng/Weixin Image_20261205132128_2050_4.jpg';
// in a training hall and before a red wall (Dec 2026, 1128×636), file names as received
import ypHallPunch from '../assets/photos/gallery/shi_yanpeng/Every movement, every breath carries the heritage of traditional Chinese martial arts.Feel the c.jpg';
import ypHallStance from '../assets/photos/gallery/shi_yanpeng/Every movement, every breath carries the heritage of traditional Chinese martial arts.Feel the c (1).jpg';
import ypRedWallFist from '../assets/photos/gallery/shi_yanpeng/Every movement, every breath carries the heritage of traditional Chinese martial arts.Feel the c (2).jpg';
// Students in partner drills (Dec 2026, square, 1080/1440 px), file names as received.
import stShavedHead from '../assets/photos/gallery/students/Are you ready.jpg';
import stTattooArm from '../assets/photos/gallery/students/Are you ready (1).jpg';
import stArmRaised from '../assets/photos/gallery/students/Are you ready (2).jpg';
import stGuard from '../assets/photos/gallery/students/Are you ready (3).jpg';
import stGlasses from '../assets/photos/gallery/students/Are you ready (4).jpg';
import stTemple from '../assets/photos/gallery/students/Are you ready (5).jpg';
// Training together and group photos (Dec 2026, WeChat copies), file names as received.
import grpTempleSteps from '../assets/photos/gallery/others/Weixin Image_20261206004646_2362_4.jpg';
import grpBlueRobePalms from '../assets/photos/gallery/others/Weixin Image_20261206004646_2363_4.png';
import grpPadsHillside from '../assets/photos/gallery/others/Weixin Image_20261206004648_2364_4.jpg';
import grpTempleGateStance from '../assets/photos/gallery/others/Weixin Image_20261206004651_2365_4.jpg';
import grpBlackRobeCourtyard from '../assets/photos/gallery/others/Weixin Image_20261206004652_2366_4.jpg';
import grpCourtyardRows from '../assets/photos/gallery/others/Weixin Image_20261206004653_2367_4.jpg';
import grpArmDrill from '../assets/photos/gallery/others/Weixin Image_20261206004653_2368_4.jpg';
import grpMountainGroup from '../assets/photos/gallery/others/Weixin Image_20261206004654_2369_4.jpg';
import grpWelcomeHall from '../assets/photos/gallery/others/Weixin Image_20261206004655_2370_4.jpg';
import grpBrooms from '../assets/photos/gallery/others/Weixin Image_20261206004656_2371_4.jpg';
import grpStaffStance from '../assets/photos/gallery/others/Weixin Image_20261206004657_2372_4.jpg';
import grpKneelingCorrection from '../assets/photos/gallery/others/Weixin Image_20261206004658_2373_4.jpg';
import grpBendingDrill from '../assets/photos/gallery/others/Weixin Image_20261206004700_2374_4.jpg';
import grpOrangeRobeWatching from '../assets/photos/gallery/others/Weixin Image_20261206004706_2375_4.jpg';
import grpPouringDrinks from '../assets/photos/gallery/others/Weixin Image_20261206004707_2376_4.jpg';
import grpGreyGownCollage from '../assets/photos/gallery/others/Weixin Image_20261206004853_2377_4.jpg';
// grpGrandHall: 2401 is the same photo as 2378 without the "QQ+AI修复" watermark (sent 2026-12-06 04:56); 2378 is not used
import grpGrandHall from '../assets/photos/gallery/others/Weixin Image_20261206045630_2401_4.jpg';
import grpSwordKick from '../assets/photos/gallery/others/Weixin Image_20261206004855_2379_4.jpg';
import grpYellowWall from '../assets/photos/gallery/others/Weixin Image_20261206004856_2380_4.jpg';
// More of the same (Dec 2026, WeChat copies). Not registered: Weixin Image_20261206045632_2405_4.jpg, a byte-identical
// copy of 2364 (grpPadsHillside).
import grpStatueSteps from '../assets/photos/gallery/others/Weixin Image_20261206010838_2381_4.jpg';
import grpCostumeHall from '../assets/photos/gallery/others/Weixin Image_20261206010839_2382_4.jpg';
import grpMonoStances from '../assets/photos/gallery/others/Weixin Image_20261206010843_2384_4.jpg';
import grpTentHall from '../assets/photos/gallery/others/Weixin Image_20261206010843_2385_4.jpg';
import grpSelfie from '../assets/photos/gallery/others/Weixin Image_20261206010844_2386_4.jpg';
import grpRedFans from '../assets/photos/gallery/others/Weixin Image_20261206010845_2387_4.jpg';
import grpPondForm from '../assets/photos/gallery/others/Weixin Image_20261206010845_2388_4.jpg';
import grpPunchingBags from '../assets/photos/gallery/others/Weixin Image_20261206010846_2389_4.jpg';
import grpCourtForm from '../assets/photos/gallery/others/Weixin Image_20261206010847_2390_4.jpg';
import grpWillowPalms from '../assets/photos/gallery/others/Weixin Image_20261206010848_2391_4.jpg';
import grpStudioGuard from '../assets/photos/gallery/others/Weixin Image_20261206045631_2402_4.jpg';
import grpProcession from '../assets/photos/gallery/others/Weixin Image_20261206045631_2403_4.jpg';
import grpMistCourtyard from '../assets/photos/gallery/others/Weixin Image_20261206045632_2404_4.jpg';
import grpRainSteps from '../assets/photos/gallery/others/Weixin Image_20261206045633_2406_4.jpg';
import grpSpearDoors from '../assets/photos/gallery/others/Weixin Image_20261206045634_2407_4.jpg';
// Dec 18, 2026 (WeChat copies), file names as received.
import grpCypressCrouch from '../assets/photos/gallery/others/Weixin Image_20261218051534_2487_4.jpg';
import grpRedJacketDoors from '../assets/photos/gallery/others/Weixin Image_20261218051536_2488_4.jpg';
import grpRedJacketHall from '../assets/photos/gallery/others/Weixin Image_20261218051538_2489_4.jpg';
import grpBlackRobeTemple from '../assets/photos/gallery/others/Weixin Image_20261218051539_2490_4.jpg';
import grpCypressKnee from '../assets/photos/gallery/others/Weixin Image_20261218051541_2491_4.jpg';
import grpVisitorsHall from '../assets/photos/gallery/others/Weixin Image_20261218051542_2492_4.jpg';
import grpWuDoor from '../assets/photos/gallery/others/Weixin Image_20261218051543_2493_4.jpg';
// "Wu Shifu" (Dec 28, 2026): three are the camera's own full-size JPEGs taken out of the RAW files (.ARW, kept beside
// them but not in git), 3000 px on the long side
import wuArchery from '../assets/photos/gallery/Wu Shifu/bogenschiessen.jpg';
import wuMeditation from '../assets/photos/gallery/Wu Shifu/meditation.jpg';
import wuSword from '../assets/photos/gallery/Wu Shifu/schwert.jpg';
import wuAcupuncture from '../assets/photos/gallery/Wu Shifu/akupunktur.jpg';
import wuPoles from '../assets/photos/gallery/Wu Shifu/bambus.jpg';
import wuPlumBlossom from '../assets/photos/gallery/Wu Shifu/pflaumenblueten.jpg';
import wuSunset from '../assets/photos/gallery/Wu Shifu/sonnenuntergang.jpg';
import wuTempleTalk from '../assets/photos/gallery/Wu Shifu/tempel.jpg';
// The portraits on /master (the school's choice, Dec 28, 2026)
import yansongPortrait from '../assets/photos/gallery/master/shiyansong.jpg';
import yantaoPortrait from '../assets/photos/gallery/master/shiyantao.jpg';

export interface SitePhoto {
  src: ImageMetadata;
  alt: { en: string; zh: string };
  /** where to crop when the photo is shown in a frame of another shape (CSS object-position); centre by default */
  position?: string;
  /** low quality – replace when a better original exists */
  todoReplace: boolean;
}

export const photos = {
  ypMeditation: {
    src: ypMeditation,
    alt: {
      en: 'Shi Yanpeng in a dark blue robe sits in meditation on a grassy hillside, eyes closed, palms pressed together before his chest; wooded hills and tall grass behind him.',
      zh: '释延朋身着深蓝色长袍，在草坡上闭目静坐，双手合十于胸前；身后是长满树木的山丘与高高的野草。',
    },
    todoReplace: false,
  },
  ypTempleWall: {
    src: ypTempleWall,
    alt: {
      en: 'Shi Yanpeng in a saffron robe stands quietly beside the red lattice wall of a temple hall, next to a black board with gold calligraphy; a bamboo grove behind him.',
      zh: '释延朋身着橙黄色僧袍，静立于殿堂红色花格墙边，旁边是一块金字黑匾；身后是竹林。',
    },
    todoReplace: false,
  },
  ypBambooStep: {
    src: ypBambooStep,
    alt: {
      en: 'Shi Yanpeng in a saffron robe steps forward in a bamboo grove, one palm raised; fallen leaves on the ground and a red wall behind.',
      zh: '释延朋身着橙黄色僧袍，在竹林中上步，一掌上扬；地上落叶，身后是红墙。',
    },
    todoReplace: false,
  },
  ypBambooStance: {
    src: ypBambooStance,
    alt: {
      en: 'Shi Yanpeng in a saffron robe in a deep horse stance among bamboo, both palms raised to the sides; the ground covered with fallen leaves.',
      zh: '释延朋身着橙黄色僧袍，在竹林中沉身马步，双掌向两侧推出；地上铺满落叶。',
    },
    todoReplace: false,
  },
  ypHilltopPalms: {
    src: ypHilltopPalms,
    alt: {
      en: 'Shi Yanpeng in a long dark blue robe stands upright on a grassy hilltop, palms together, under a deep blue sky.',
      zh: '释延朋身着深蓝色长袍，双手合十，直立于草坡顶上，头顶是深蓝的天空。',
    },
    todoReplace: false,
  },
  ypHillBow1: {
    src: ypHillBow1,
    alt: {
      en: 'Shi Yanpeng in a dark blue robe and ochre leggings in a deep bow stance on a hillside, one fist forward and one drawn back, against a blue sky.',
      zh: '释延朋身着深蓝色长袍、土黄色绑腿，在山坡上沉身弓步，一拳前出、一拳后收，背景是蓝天。',
    },
    todoReplace: false,
  },
  ypHillBow2: {
    src: ypHillBow2,
    alt: {
      en: 'Shi Yanpeng low in a bow stance on a grassy slope, arms stretched forward and back, a clear blue sky above.',
      zh: '释延朋在草坡上低身弓步，双臂前后展开，头顶是晴朗的蓝天。',
    },
    todoReplace: false,
  },
  ypHillBow3: {
    src: ypHillBow3,
    alt: {
      en: 'Shi Yanpeng in a dark blue robe in a deep bow stance on a grassy slope, one fist raised beside his head and one held forward.',
      zh: '释延朋身着深蓝色长袍，在草坡上沉身弓步，一拳举于头侧，一拳向前。',
    },
    todoReplace: true,
  },
  ypHillSun1: {
    src: ypHillSun1,
    alt: {
      en: 'A small figure on a wide grassy hillside, arms spread wide, the sun bright above the distant mountains.',
      zh: '辽阔的草坡上，一人张开双臂，远山之上阳光明亮。',
    },
    todoReplace: true,
  },
  ypBlueDoors: {
    src: ypBlueDoors,
    alt: {
      en: 'Shi Yanpeng in a long black robe in a stance before dark blue temple doors with gold ornaments, both hands raised in guard.',
      zh: '释延朋身着黑色长衫，在饰有金色纹样的深蓝色殿门前站桩，双手护于身前。',
    },
    todoReplace: true,
  },
  ypRedDoorsHigh: {
    src: ypRedDoorsHigh,
    alt: {
      en: 'Shi Yanpeng in a white robe and black trousers in a wide bow stance before red lattice doors, one fist raised high and one held forward.',
      zh: '释延朋身着白色长衫、黑色长裤，在红色花格门前大弓步，一拳高举、一拳前冲。',
    },
    todoReplace: true,
  },
  ypTerraceCrane: {
    src: ypTerraceCrane,
    alt: {
      en: 'Shi Yanpeng in a black robe balances on one leg on a temple terrace, fists raised; painted eaves and a stone balustrade behind him.',
      zh: '释延朋身着黑色长衫，在寺院平台上独立提膝，双拳上举；身后是彩绘屋檐与石栏杆。',
    },
    todoReplace: true,
  },
  ypRedDoorsLow: {
    src: ypRedDoorsLow,
    alt: {
      en: 'Shi Yanpeng in a white robe sinks into a low stance before red lattice doors, one arm stretched out; a red lantern and a calligraphy couplet at the side.',
      zh: '释延朋身着白色长衫，在红色花格门前沉身下势，一臂伸出；一旁挂着红灯笼与对联。',
    },
    todoReplace: true,
  },
  ypStepsWings: {
    src: ypStepsWings,
    alt: {
      en: 'Shi Yanpeng in a dark blue robe bends low on one leg at the foot of stone steps, arms spread wide; a red temple hall with lanterns above.',
      zh: '释延朋身着深蓝色长袍，在石阶下单腿屈膝俯身，双臂展开；上方是挂着灯笼的红色殿堂。',
    },
    todoReplace: true,
  },
  ypStepsTilted: {
    src: ypStepsTilted,
    alt: {
      en: 'A tilted view: Shi Yanpeng in a dark blue robe crouches on temple steps, one arm raised high, the red hall and a deep blue sky behind.',
      zh: '倾斜的视角：释延朋身着深蓝色长袍，在寺院台阶上蹲身，一臂高举，身后是红色殿堂与深蓝天空。',
    },
    todoReplace: true,
  },
  ypStepsKnee1: {
    src: ypStepsKnee1,
    alt: {
      en: 'Shi Yanpeng in a dark blue robe stands on one leg with the other knee raised, palms together before his chest, at the foot of the steps of a red temple hall.',
      zh: '释延朋身着深蓝色长袍，在红色殿堂的台阶前独立提膝，双手合于胸前。',
    },
    todoReplace: true,
  },
  ypStepsKnee2: {
    src: ypStepsKnee2,
    alt: {
      en: 'Shi Yanpeng on one leg, knee raised and hands before his chest, at the foot of temple steps under a blue sky.',
      zh: '释延朋在寺院台阶前独立提膝，双手护于胸前，头顶是蓝天。',
    },
    todoReplace: true,
  },
  ypHillSunSitting: {
    src: ypHillSunSitting,
    alt: {
      en: 'Shi Yanpeng sits in the shadow of a hillside with his palms together, the sun bright above the hills.',
      zh: '释延朋坐在山坡的阴影里，双手合十，山丘上方阳光明亮。',
    },
    todoReplace: true,
  },
  ypHillSitting: {
    src: ypHillSitting,
    alt: {
      en: 'Shi Yanpeng sits cross-legged in meditation on a grassy hillside in a dark blue robe, eyes closed, in the morning light.',
      zh: '晨光中，释延朋身着深蓝色长袍，在草坡上盘腿静坐，双目微闭。',
    },
    todoReplace: true,
  },
  ypHillSun2: {
    src: ypHillSun2,
    alt: {
      en: 'A figure in a long robe on a hillside, arms spread wide, the sun shining above the hills.',
      zh: '山坡上，一位身着长袍的人张开双臂，山丘上方阳光照耀。',
    },
    todoReplace: true,
  },
  ypHilltopArms: {
    src: ypHilltopArms,
    alt: {
      en: 'Shi Yanpeng in a dark blue robe in a wide stance on a grassy hilltop, both arms stretched out to the sides, under a deep blue sky.',
      zh: '释延朋身着深蓝色长袍，在草坡顶上开步站立，双臂向两侧伸展，头顶是深蓝的天空。',
    },
    todoReplace: true,
  },
  yantaoGuandaoTemple: {
    src: yantaoGuandaoTemple,
    alt: {
      en: 'Shi Yantao in a white uniform with red embroidery, in a low stance with a guandao raised behind his head, in front of a wide temple hall with red pillars.',
      zh: '释延涛身着绣有红色花纹的白色练功服，于红柱大殿前沉身下势，大刀举过头顶。',
    },
    todoReplace: true,
  },
  yansongSwordBamboo: {
    src: yansongSwordBamboo,
    alt: {
      en: 'Shi Yansong holding two swords with green and red tassels, one raised behind his head and one across his body, in front of bamboo.',
      zh: '释延淞手持双剑，一剑举过头顶、一剑横于身前，剑穗一绿一红，身后是竹林。',
    },
    todoReplace: true,
  },
  yansongBlueRobe: {
    src: yansongBlueRobe,
    alt: {
      en: 'Shi Yansong in a long blue robe and prayer beads, low in a stance with one hand raised, under indigo-dyed cloth banners in a paved lane.',
      zh: '释延淞身着蓝色长衫、佩戴念珠，在蓝染布幔下的石板小巷中沉身下势，一手上扬。',
    },
    todoReplace: true,
  },
  yansongGuandaoHall: {
    src: yansongGuandaoHall,
    alt: {
      en: 'Shi Yansong kneeling on one knee with a guandao raised, in a bright hall with a calligraphy of the character 武 on the wall behind him.',
      zh: '释延淞单膝跪地，举起大刀，身后墙上挂着“武”字书法。',
    },
    todoReplace: true,
  },
  schoolForecourt: {
    src: schoolForecourt,
    alt: {
      en: 'A wide forecourt with a large stone in front of white low buildings with an arched glass front, under a blue sky.',
      zh: '蓝天下宽阔的广场，一块大石立在白色低层建筑前，建筑带有拱形玻璃立面。',
    },
    todoReplace: true,
  },
  schoolFlowerBeds: {
    src: schoolFlowerBeds,
    alt: {
      en: 'Beds of red flowers in bloom in front of white buildings and trees, under an overcast sky.',
      zh: '阴天下，白色建筑与树木前盛开着成片的红色花朵。',
    },
    todoReplace: true,
  },
  schoolLake: {
    src: schoolLake,
    alt: {
      en: 'White buildings reflected in a still lake in the evening light.',
      zh: '傍晚的光线中，白色建筑倒映在平静的湖面上。',
    },
    todoReplace: true,
  },
  guestRoom: {
    src: guestRoom,
    alt: {
      en: 'A bright room with a double bed, a desk, two wooden armchairs and a balcony door.',
      zh: '明亮的房间：一张双人床、书桌、两把木扶手椅和通往阳台的门。',
    },
    todoReplace: true,
  },
  diningHall: {
    src: diningHall,
    alt: {
      en: 'A large dining hall with round tables, upholstered chairs and a long buffet counter.',
      zh: '宽敞的餐厅：圆桌、软垫椅和长长的自助餐台。',
    },
    todoReplace: true,
  },
  lounge: {
    src: lounge,
    alt: {
      en: 'A lounge with wooden armchairs behind a glass wall, looking out onto water and white buildings.',
      zh: '玻璃墙后摆着木扶手椅的休息区，窗外是水面和白色建筑。',
    },
    todoReplace: true,
  },
  banquetRoom: {
    src: banquetRoom,
    alt: {
      en: 'A private dining room with a large carved round table, gilded chairs and a calligraphy scroll on the wall.',
      zh: '包间：雕花大圆桌、金色座椅，墙上挂着书法长卷。',
    },
    todoReplace: true,
  },
  ypHallPunch: {
    src: ypHallPunch,
    alt: {
      en: 'Shi Yanpeng in a black jacket with white cuffs punches towards the camera, his fist large and blurred in the foreground; red characters and a Chinese flag on the white wall of a training hall behind him.',
      zh: '释延朋身着白袖口的黑色上衣朝镜头出拳，拳头在前景中放大而模糊；身后训练馆的白墙上有红色大字和一面国旗。',
    },
    position: '60% 50%',
    todoReplace: true,
  },
  ypHallStance: {
    src: ypHallStance,
    alt: {
      en: 'Shi Yanpeng sinks into a low stance on the blue floor of a training hall, one hand reaching towards the camera, the other drawn back; red characters on the wall behind him.',
      zh: '释延朋在铺着蓝色地垫的训练馆里沉身下势，一手伸向镜头，另一手后引；身后墙上有红色大字。',
    },
    position: '55% 50%',
    todoReplace: true,
  },
  ypRedWallFist: {
    src: ypRedWallFist,
    alt: {
      en: 'Close up: Shi Yanpeng holds a fist before his chest and raises an open hand beside his face, outdoors before a red wall.',
      zh: '近景：释延朋在一面红墙前一手握拳于胸前，一手立掌于脸侧。',
    },
    todoReplace: true,
  },
  stShavedHead: {
    src: stShavedHead,
    alt: {
      en: 'Someone with a shaved head and a nose ring, in a black T-shirt, holds a forearm against a partner’s tattooed arm in a partner drill; trees behind.',
      zh: '一位剃光头、戴鼻环、身穿黑色T恤的练习者在对练中以前臂抵住同伴带文身的手臂；身后是树木。',
    },
    todoReplace: false,
  },
  stTattooArm: {
    src: stTattooArm,
    alt: {
      en: 'A man with short dark hair in a black T-shirt watches closely as a partner’s tattooed forearm presses against his raised hand; white houses and green hills behind him.',
      zh: '一位深色短发、身穿黑色T恤的男子专注地看着同伴带文身的前臂抵在他竖起的手掌上；身后是白色房屋和青山。',
    },
    todoReplace: true,
  },
  stArmRaised: {
    src: stArmRaised,
    alt: {
      en: 'A woman with her dark hair tied back raises her forearm against a partner’s fist, her other hand open before her chest; tall trees behind her.',
      zh: '一位把深色头发束在脑后的女子抬起前臂挡住同伴的拳头，另一只手张开护在胸前；身后是高大的树木。',
    },
    todoReplace: false,
  },
  stGuard: {
    src: stGuard,
    alt: {
      en: 'A young woman with red-tinted hair guards her head with both fists raised as a partner’s arm comes down from above; green trees behind her.',
      zh: '一位发梢染红的年轻女子双拳上举护住头部，同伴的手臂从上方压下；身后是绿树。',
    },
    todoReplace: false,
  },
  stGlasses: {
    src: stGlasses,
    alt: {
      en: 'A young man with glasses and curly hair, in black wristbands, meets a partner’s raised fist with his own in a partner drill.',
      zh: '一位戴眼镜、卷发、戴黑色护腕的年轻男子在对练中出拳迎向同伴举起的拳头。',
    },
    todoReplace: false,
  },
  stTemple: {
    src: stTemple,
    alt: {
      en: 'A man with a shaved head in a black jacket with a stand-up collar points a finger at his temple, facing a partner in a white T-shirt; a town on a hillside behind him.',
      zh: '一位剃光头、身穿立领黑色上衣的男子用手指点着自己的太阳穴，面对一位穿白色T恤的同伴；身后是山坡上的城镇。',
    },
    todoReplace: true,
  },
  grpTempleSteps: {
    src: grpTempleSteps,
    alt: {
      en: 'A monk in an ochre robe sits in a wide stance at the foot of the steps of a temple hall; around him some twenty students in grey training clothes and black T-shirts pose with fists raised and arms crossed, one in the splits.',
      zh: '一位身穿土黄色僧袍的僧人在殿前台阶下摆出宽大的坐姿；周围约二十名身穿灰色练功服和黑色T恤的学员握拳、抱臂摆出姿势，其中一人劈叉。',
    },
    todoReplace: false,
  },
  grpBlueRobePalms: {
    src: grpBlueRobePalms,
    alt: {
      en: 'A monk in a long dark-blue robe stands with his palms forward; behind him students in black T-shirts and grey trousers copy the movement in a temple courtyard.',
      zh: '一位身穿深蓝色长袍的僧人双掌向前；身后穿黑色T恤和灰色练功裤的学员在寺院庭院中跟着做同样的动作。',
    },
    position: '35% 50%',
    todoReplace: true,
  },
  grpPadsHillside: {
    src: grpPadsHillside,
    alt: {
      en: 'A large group in grey training clothes, some with boxing gloves, headguards and red striking pads, crouch in fighting stances around a monk in an ochre robe on a dirt yard below wooded hills.',
      zh: '一大群身穿灰色练功服的人，有的戴着拳套、护头，拿着红色手靶，在树木葱郁的山下土场上围着一位身穿土黄色僧袍的僧人摆出格斗架势。',
    },
    todoReplace: true,
  },
  grpTempleGateStance: {
    src: grpTempleGateStance,
    alt: {
      en: 'A man in a long grey gown sinks into a low, wide stance with his arms spread, in front of a red temple gate with round windows and lanterns.',
      zh: '一位身穿灰色长衫的男子双臂张开，压低身体成宽大的步型；身后是带圆窗和灯笼的红色寺门。',
    },
    position: '55% 50%',
    todoReplace: false,
  },
  grpBlackRobeCourtyard: {
    src: grpBlackRobeCourtyard,
    alt: {
      en: 'A man in a black robe stands in a stance with one palm raised; around him students in grey training clothes practise the same form on a paved square before a red wall.',
      zh: '一位身穿黑色长袍的男子站成步型、单掌立起；周围身穿灰色练功服的学员在红墙前的石板广场上练习同一个套路。',
    },
    position: '35% 50%',
    todoReplace: false,
  },
  grpCourtyardRows: {
    src: grpCourtyardRows,
    alt: {
      en: 'Students in grey training clothes stand spread out across a sunny temple courtyard, holding their hands in front of them; a woman stands in front.',
      zh: '身穿灰色练功服的学员分散站在阳光下的寺院庭院中，双手置于身前；一位女学员站在最前面。',
    },
    position: '33% 50%',
    todoReplace: false,
  },
  grpArmDrill: {
    src: grpArmDrill,
    alt: {
      en: 'A man in a dark-blue jacket holds the forearm of a woman in a black T-shirt and guides her arm in a partner drill; others practise behind them.',
      zh: '一位身穿深蓝色上衣的男子握住一位穿黑色T恤的女学员的前臂，引导她做对练动作；后面还有其他人在练习。',
    },
    todoReplace: false,
  },
  grpMountainGroup: {
    src: grpMountainGroup,
    alt: {
      en: 'A group of about thirty students, most in grey training clothes with yellow sashes and some holding certificates, poses on a square in front of wooded mountains.',
      zh: '约三十名学员合影，大多身穿系黄色腰带的灰色练功服，有人手持证书，身后是树木覆盖的群山。',
    },
    todoReplace: false,
  },
  grpWelcomeHall: {
    src: grpWelcomeHall,
    alt: {
      en: 'Children in yellow monk outfits crouch in a row in front of adults in grey training clothes with yellow sashes, who stand with their palms together under a banner reading 欢迎莅临 ("welcome").',
      zh: '身穿黄色武僧服的孩子们在前排蹲成一行，后面身穿系黄色腰带灰色练功服的大人们双手合十站立，上方横幅写着“欢迎莅临”。',
    },
    todoReplace: false,
  },
  grpBrooms: {
    src: grpBrooms,
    alt: {
      en: 'In a temple courtyard a young man in a black T-shirt stands on one leg holding a long bamboo broom upright; a monk in an ochre robe does the same further back, and a student in grey watches.',
      zh: '寺院庭院中，一位穿黑色T恤的年轻人单腿站立，竖握一把长竹扫帚；后方一位身穿土黄色僧袍的僧人做同样的动作，一位穿灰衣的学员在旁观看。',
    },
    position: '40% 50%',
    todoReplace: false,
  },
  grpStaffStance: {
    src: grpStaffStance,
    alt: {
      en: 'Students in black T-shirts and a monk in orange trousers hold long wooden staffs in deep horse stances on a red mat before a richly painted temple hall.',
      zh: '身穿黑色T恤的学员和一位穿橙色裤子的僧人在彩绘华丽的殿堂前的红色垫子上，扎着低马步手持长棍。',
    },
    position: '45% 50%',
    todoReplace: true,
  },
  grpKneelingCorrection: {
    src: grpKneelingCorrection,
    alt: {
      en: 'A monk in an ochre robe kneels behind a student in a dark-blue top and corrects his low stance, one hand on his back.',
      zh: '一位身穿土黄色僧袍的僧人跪在一位穿深蓝色上衣的学员身后，一手扶着他的后背，纠正他的低步型。',
    },
    position: '55% 50%',
    todoReplace: false,
  },
  grpBendingDrill: {
    src: grpBendingDrill,
    alt: {
      en: 'A monk in an orange robe bends forward beside a student in grey who leans back with one arm raised high; students in black T-shirts practise the same move on a red mat.',
      zh: '一位身穿橙色僧袍的僧人俯身在一位身穿灰衣、后仰并高举一臂的学员旁边；穿黑色T恤的学员在红色垫子上练习同一个动作。',
    },
    todoReplace: true,
  },
  grpOrangeRobeWatching: {
    src: grpOrangeRobeWatching,
    alt: {
      en: 'A monk in an orange robe watches students in grey and black punch forward among green trees.',
      zh: '一位身穿橙色僧袍的僧人看着身穿灰衣和黑衣的学员在绿树间向前出拳。',
    },
    position: '42% 50%',
    todoReplace: true,
  },
  grpPouringDrinks: {
    src: grpPouringDrinks,
    alt: {
      en: 'A monk in an ochre robe pours a drink from a large steel pot into a cup held by a man in a grey jacket with a red armband; another man in grey stands in front, both wearing face masks.',
      zh: '一位身穿土黄色僧袍的僧人从大钢桶里把饮品倒进一位戴红袖章、穿灰色外衣的男子手中的杯子；前面还站着一位穿灰衣的男子，两人都戴着口罩。',
    },
    todoReplace: false,
  },
  grpGreyGownCollage: {
    src: grpGreyGownCollage,
    alt: {
      en: 'Two photos one above the other: a smiling man in a long grey gown, and the same man standing among students in a courtyard with autumn trees.',
      zh: '上下两张照片：一位微笑的、身穿灰色长衫的男子；以及同一位男子站在秋树环绕的庭院中的学员之间。',
    },
    todoReplace: false,
  },
  grpGrandHall: {
    src: grpGrandHall,
    alt: {
      en: 'A large group of students in black T-shirts and grey trousers poses at the foot of the wide stone stairs of a grand three-storey hall.',
      zh: '一大群身穿黑色T恤和灰色裤子的学员在一座宏伟的三层殿宇宽阔的石阶下合影。',
    },
    position: '45% 70%',
    todoReplace: false,
  },
  grpSwordKick: {
    src: grpSwordKick,
    alt: {
      en: 'A man in grey holds a sword out in a low stance while a student in a white T-shirt balances on one leg with the other kicked high behind him, on a dirt yard below wooded hills.',
      zh: '一位身穿灰衣的男子压低步型向前举剑，一位穿白色T恤的学员单腿站立、另一条腿向后高高踢起，背景是树木葱郁的山坡和土场。',
    },
    position: '55% 50%',
    todoReplace: true,
  },
  grpYellowWall: {
    src: grpYellowWall,
    alt: {
      en: 'A group of students and monks, some holding certificates, stands in front of a yellow building with blue window frames and red lanterns.',
      zh: '一群学员和僧人站在一座有蓝色窗框和红灯笼的黄色建筑前合影，有人手持证书。',
    },
    position: '50% 60%',
    todoReplace: false,
  },
  grpStatueSteps: {
    src: grpStatueSteps,
    alt: {
      en: 'At the foot of a long stone stairway five people stand with their palms together – a man in a crimson robe in the middle, the others in pale-blue and cream training robes – and a boy sits in the splits in front of them; at the top of the stairs a white statue and a temple hall.',
      zh: '长长的石阶下，五人双手合十而立——中间一位身穿绛红色长袍，其余几人身穿浅蓝色和米白色练功袍——前面一个男孩劈叉坐地；石阶顶端是一尊白色雕像和一座殿宇。',
    },
    position: '48% 50%',
    todoReplace: true,
  },
  grpCostumeHall: {
    src: grpCostumeHall,
    alt: {
      en: 'Before a great hall with red pillars and lanterns, a man in a pale-grey robe sinks into a low stance with a broadsword; behind him a long row of people in white and red costumes stand with spears and flags.',
      zh: '在红柱林立、挂满灯笼的大殿前，一位身穿浅灰色长袍的男子持刀压低身形；身后一长排身穿白红服装的人手持长枪和旗帜站立。',
    },
    todoReplace: true,
  },
  grpMonoStances: {
    src: grpMonoStances,
    alt: {
      en: 'Black and white: a student in a black T-shirt and a man in a padded robe and cap sink into low stances side by side, hands raised like claws, on a paved square among bare trees.',
      zh: '黑白照片：一位身穿黑色T恤的学员和一位身穿棉袍、头戴帽子的男子并排压低身形，双手成爪，站在光秃树木间的铺石广场上。',
    },
    todoReplace: true,
  },
  grpTentHall: {
    src: grpTentHall,
    alt: {
      en: 'Students in black T-shirts sit in a long row on the shining floor of a large hall, tents pitched behind them, and listen to a man sitting opposite them.',
      zh: '身穿黑色T恤的学员在一间宽敞大厅光亮的地面上坐成一长排，身后搭着帐篷，正听坐在对面的一位男子讲话。',
    },
    // the tile shows the row of students and the tents; the man they listen to sits at the far left (in the viewer)
    position: '85% 50%',
    todoReplace: false,
  },
  grpSelfie: {
    src: grpSelfie,
    alt: {
      en: 'A selfie: smiling students in black T-shirts sit on training mats around a man in black who gives two thumbs up; a large ink painting covers the wall behind them.',
      zh: '一张自拍：几位面带笑容、身穿黑色T恤的学员坐在练功垫上，围着一位竖起两个大拇指的黑衣男子；身后整面墙是一幅水墨画。',
    },
    todoReplace: false,
  },
  grpRedFans: {
    src: grpRedFans,
    alt: {
      en: 'A monk with one shoulder bare and a woman in a grey training robe kneel on a dirt yard, each holding up an open red fan with a yin-yang sign; behind them a tower with sweeping roofs rises from the trees.',
      zh: '一位袒露一肩的僧人和一位身穿灰色练功袍的女子在土场上单膝跪地，各举起一把印有太极图的红色折扇；身后的树丛中露出一座飞檐楼阁。',
    },
    todoReplace: true,
  },
  grpPondForm: {
    src: grpPondForm,
    alt: {
      en: 'A man in a long black robe and students in black T-shirts practise the same form beside a pond, palms raised, under willow branches.',
      zh: '一位身穿黑色长袍的男子和身穿黑色T恤的学员在池塘边的柳枝下抬掌，练习同一套动作。',
    },
    todoReplace: true,
  },
  grpPunchingBags: {
    src: grpPunchingBags,
    alt: {
      en: 'Among red punching bags hanging from a blue frame, a monk in an ochre robe holds the wrist of a student in a black T-shirt and shows him a hold; other students practise behind them.',
      zh: '在蓝色架子上挂着的一排红色沙袋之间，一位身穿土黄色僧袍的僧人握住一位黑色T恤学员的手腕，向他示范一个手法；其他学员在后面练习。',
    },
    position: '70% 50%',
    todoReplace: true,
  },
  grpCourtForm: {
    src: grpCourtForm,
    alt: {
      en: 'A man in a long dark-blue robe sinks into a stance with his arms spread on an asphalt court; behind him students follow the movement, palm trees beyond.',
      zh: '一位身穿深蓝色长袍的男子在柏油场地上双臂展开、沉身成步；身后的学员跟着做同样的动作，远处是棕榈树。',
    },
    position: '50% 40%',
    todoReplace: false,
  },
  grpWillowPalms: {
    src: grpWillowPalms,
    alt: {
      en: 'A young woman in a black T-shirt and grey training trousers and a monk in an ochre robe stand side by side with their palms together, under willow branches beside a stone stairway.',
      zh: '一位身穿黑色T恤和灰色练功裤的年轻女子与一位身穿土黄色僧袍的僧人并肩而立，双手合十；旁边是柳枝和石阶。',
    },
    todoReplace: true,
  },
  grpStudioGuard: {
    src: grpStudioGuard,
    alt: {
      en: 'Before a white background, a man with a shaved head in a grey Chinese jacket with white cuffs holds up a fist, his other hand guarding beneath the elbow.',
      zh: '白色背景前，一位光头男子身穿白色袖口的灰色中式上衣，一手握拳竖起，另一手护在肘下。',
    },
    position: '72% 50%',
    todoReplace: false,
  },
  grpProcession: {
    src: grpProcession,
    alt: {
      en: 'Monks in dark-red robes with yellow sashes walk in a procession past a red gate post; beside them a monk in an ochre robe and students in grey stand with their palms together.',
      zh: '身穿深红色僧袍、肩搭黄色披带的僧人列队从红色门柱旁走过；旁边一位身穿土黄色僧服的僧人和身穿灰衣的学员双手合十而立。',
    },
    position: '50% 90%',
    todoReplace: true,
  },
  grpMistCourtyard: {
    src: grpMistCourtyard,
    alt: {
      en: 'Mist over a temple courtyard: students in grey training clothes stand spread out and practise, a man in a long grey robe among them; tiled halls and tall trees behind.',
      zh: '薄雾笼罩寺院庭院：身穿灰色练功服的学员分散站立练功，其中有一位身穿灰色长袍的男子；后面是瓦顶殿宇和高大的树木。',
    },
    position: '60% 50%',
    todoReplace: false,
  },
  grpRainSteps: {
    src: grpRainSteps,
    alt: {
      en: 'About twenty-five people in jackets and T-shirts pose for a group photo on the wet steps before a temple hall, a monk in ochre trousers in the middle of the front row.',
      zh: '约二十五人身穿外套和T恤，在一座殿宇前湿漉漉的台阶上合影，前排中间是一位穿土黄色裤子的僧人。',
    },
    todoReplace: false,
  },
  grpSpearDoors: {
    src: grpSpearDoors,
    alt: {
      en: 'A monk in an ochre robe sinks into a low stance before tall black lattice doors, with red-tasselled spears: one raised high, one held across his body.',
      zh: '一位身穿土黄色僧袍的僧人在高大的黑色格扇门前压低身形，手持系着红缨的枪：一支高举，一支横于身前。',
    },
    position: '66% 50%',
    todoReplace: false,
  },
  grpCypressCrouch: {
    src: grpCypressCrouch,
    alt: {
      en: 'A young man in a long black robe with prayer beads crouches low among cypress trees, one hand raised before his face, the other held low, looking to the side.',
      zh: '一位身穿黑色长袍、佩戴念珠的年轻人在柏树间压低身形，一手立掌于面前，一手置于身下，目视一侧。',
    },
    position: '75% 50%',
    todoReplace: false,
  },
  grpRedJacketDoors: {
    src: grpRedJacketDoors,
    alt: {
      en: 'A young man in a red padded jacket and grey scarf stands with his palms together before a row of red wooden lattice doors.',
      zh: '一位身穿红色棉袄、围着灰色围巾的年轻人站在一排红色木格门前，双手合十。',
    },
    position: '21% 50%',
    todoReplace: false,
  },
  grpRedJacketHall: {
    src: grpRedJacketHall,
    alt: {
      en: 'Before the open doors of a temple hall with a golden statue inside, a young man in a red padded jacket sinks into a low stance, one arm raised high, the other reaching out.',
      zh: '在一座殿门敞开、内有金色塑像的殿堂前，一位身穿红色棉袄的年轻人压低身形，一臂高举，一臂前伸。',
    },
    position: '58% 50%',
    todoReplace: false,
  },
  grpBlackRobeTemple: {
    src: grpBlackRobeTemple,
    alt: {
      en: 'Close up: a young man in a black robe with prayer beads holds a stance with one arm raised high and the other stretched out, before a great red hall and a bronze incense burner.',
      zh: '近景：一位身穿黑色长袍、佩戴念珠的年轻人一臂高举、一臂平伸定势，身后是红色大殿和青铜香炉。',
    },
    position: '45% 50%',
    todoReplace: false,
  },
  grpCypressKnee: {
    src: grpCypressKnee,
    alt: {
      en: 'A young man in a black robe with prayer beads stands on one leg among cypress trees, the other knee drawn up, both arms bent at shoulder height.',
      zh: '一位身穿黑色长袍、佩戴念珠的年轻人在柏树间单腿独立，另一膝提起，两臂屈于肩高。',
    },
    position: '57% 50%',
    todoReplace: false,
  },
  grpVisitorsHall: {
    src: grpVisitorsHall,
    alt: {
      en: 'Nine people stand in a row in a hall with red wooden shelves of vases and carvings: in the middle a man with a shaved head in black, around him visitors in T-shirts and shorts.',
      zh: '九个人在一间摆满花瓶与雕刻的红木博古架前站成一排：中间是一位身穿黑衣的光头男子，周围是穿T恤和短裤的访客。',
    },
    position: '48% 50%',
    todoReplace: false,
  },
  grpWuDoor: {
    src: grpWuDoor,
    alt: {
      en: 'Two men stand side by side before a white building with a grey tiled roof and red lanterns; above the door the character 武 in gold on red, beside it a plum-blossom taiji sign and a China Intangible Cultural Heritage sign.',
      zh: '两位男子并肩站在一座灰瓦白墙、挂着红灯笼的建筑前；门上是红底金字的“武”，两旁是梅花太极标志和“中国非物质文化遗产”标志。',
    },
    position: '50% 62%',
    todoReplace: false,
  },
  wuArchery: {
    src: wuArchery,
    alt: {
      en: 'A smiling man with a shaved head, in a black jacket and a pale skirt, holds a round target of red, blue and yellow rope with arrows in it and raises one hand; a white wall with grey tiles behind him.',
      zh: '一位面带笑容的光头男子身穿黑色上衣和浅色下装，手扶插着箭的红蓝黄三色圆形绳靶，一手抬起；身后是灰瓦白墙。',
    },
    position: '50% 30%',
    todoReplace: false,
  },
  wuMeditation: {
    src: wuMeditation,
    alt: {
      en: 'A man with a shaved head, in a black jacket, sits in meditation before a great weathered rock, eyes closed, his hands resting on his knees.',
      zh: '一位身穿黑色上衣的光头男子在一块饱经风霜的巨石前静坐，双目微闭，双手置于膝上。',
    },
    position: '51% 50%',
    todoReplace: false,
  },
  wuSword: {
    src: wuSword,
    alt: {
      en: 'A man with a shaved head, in a black jacket and blue trousers, points a sword with a red tassel out over still green water, one knee raised.',
      zh: '一位身穿黑色上衣、蓝色长裤的光头男子提膝持剑，剑系红穗，指向平静的碧水。',
    },
    position: '100% 50%',
    todoReplace: false,
  },
  wuAcupuncture: {
    src: wuAcupuncture,
    alt: {
      en: 'An acupuncture figure covered with meridians and points stands on a table; behind it a man with a shaved head sits with his fingers at his temples, calligraphy on the wall.',
      zh: '桌上立着一尊标满经络与穴位的针灸人偶；后面坐着一位光头男子，手指按着太阳穴，墙上挂着书法。',
    },
    position: '50% 25%',
    todoReplace: false,
  },
  wuPoles: {
    src: wuPoles,
    alt: {
      en: 'A person in black leaps with arms spread above a field of upright wooden posts; a man with a shaved head in a long pale robe stands among the posts and watches.',
      zh: '一位黑衣人在一片木桩之上展臂腾跃；一位身穿浅色长袍的光头男子站在木桩间观看。',
    },
    todoReplace: false,
  },
  wuPlumBlossom: {
    src: wuPlumBlossom,
    alt: {
      en: 'Pink plum blossoms and buds on the bare branches of an old tree, in soft light.',
      zh: '柔和的光线中，老树的枯枝上绽放着粉红色的梅花与花苞。',
    },
    todoReplace: false,
  },
  wuSunset: {
    src: wuSunset,
    alt: {
      en: 'A man with a shaved head, in an ochre robe, leans towards a bush with red buds on a hillside, the sun low in a hazy sky.',
      zh: '山坡上，一位身穿土黄色僧袍的光头男子俯身靠近一丛缀满红色花苞的灌木，朦胧的天空中太阳低垂。',
    },
    position: '50% 95%',
    todoReplace: false,
  },
  wuTempleTalk: {
    src: wuTempleTalk,
    alt: {
      en: 'A young woman with a braid, a book open in her lap, and a man with a shaved head in an ochre robe sit facing each other in conversation, yellow curtains behind them.',
      zh: '一位梳着辫子、膝上摊开一本书的年轻女子与一位身穿土黄色僧袍的光头男子相对而坐交谈，身后是黄色的帷幔。',
    },
    position: '50% 100%',
    todoReplace: false,
  },
  yansongPortrait: {
    src: yansongPortrait,
    alt: {
      en: 'Shi Yansong in a black robe with prayer beads holds a stance, one arm raised high and the other stretched out, before a great red temple hall.',
      zh: '释延淞身穿黑色长袍、佩戴念珠，一臂高举、一臂平伸定势，身后是红色大殿。',
    },
    todoReplace: false,
  },
  yantaoPortrait: {
    src: yantaoPortrait,
    alt: {
      en: 'Shi Yantao and another man stand side by side before a white building with a grey tiled roof and red lanterns; above the door the character 武 in gold on red.',
      zh: '释延涛与另一位男子并肩站在一座灰瓦白墙、挂着红灯笼的建筑前；门上是红底金字的“武”。',
    },
    todoReplace: false,
  },
} satisfies Record<string, SitePhoto>;

export type PhotoId = keyof typeof photos;
