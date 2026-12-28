# Images – inventory and to-do

Every photo the site uses. Alt texts (en + zh) and the `todoReplace` flag live in
`src/data/photos.ts`; the gallery order is in `src/data/gallery.ts`.

All eleven photos added on 2026-11-21 (`67ab8bd`) are WeChat re-compressions: 72 dpi and soft,
and most are only ~1000 px on the long side. They are used anyway; the pipeline never generates widths above the
original, and the photos are kept small on screen. The same goes for the 16 WeChat files of Shi Yanpeng (2026-12-04/05,
~1280 px). **Please send the originals (camera or phone files, not forwarded through WeChat) for every row marked
"replace".**

| File (`src/assets/photos/…`) | Size | Shows | Used in | Status |
|---|---|---|---|---|
| `gallery/shi-yantao-guandao-temple.jpg` | 2411×1280, 809 KB | 释延涛 with guandao before a temple hall | Gallery | **replace**: soft |
| `gallery/shi-yansong-sword-bamboo.jpg` | 1921×1080, 1.0 MB | 释延淞 with two swords, bamboo | /master portrait (4:5 crop), gallery | **replace**: soft. A vertical original would crop better. |
| `gallery/shi-yansong-blue-robe.jpg` | 1080×1921, 1.0 MB | 释延淞 in a blue robe under indigo banners | Gallery | **replace**: softest of the master photos (shown small only) |
| `gallery/shi-yansong-guandao-hall.jpg` | 1888×4096, 2.0 MB | 释延淞 kneeling with guandao, 武 calligraphy | Gallery | **replace**: soft despite the pixel count (upscaled before sending) |
| `gallery/school-forecourt.jpg` | 981×755, 75 KB | Forecourt and building with arched glass front | Gallery | **replace**: low resolution |
| `gallery/school-flower-beds.jpg` | 1005×526, 106 KB | Red flower beds before white buildings | Gallery | **replace**: low resolution. Trimmed: 6 px white edge removed left and bottom; untouched file in `gallery/originals/` |
| `gallery/school-lake.jpg` | 1019×718, 93 KB | Buildings reflected in the lake | Gallery | **replace**: low resolution. Would make a good hero if an original exists. |
| `gallery/lounge.jpg` | 1002×709, 88 KB | Lounge behind a glass wall | Gallery | **replace**: low resolution |
| `gallery/dining-hall.jpg` | 1080×690, 183 KB | Dining hall with buffet | Gallery | **replace**: low resolution |
| `gallery/guest-room.jpg` | 1080×748, 115 KB | Room with double bed | Gallery | **replace**: low resolution |
| `gallery/banquet-room.jpg` | 1080×728, 183 KB | Private dining room, round table | Nowhere (the school group shows six photos) | **replace**: low resolution |
| `header/kungfu_landscape_4x.jpg` | 6336×2688 | Ink landscape, figure on a stone bridge | Nowhere (previous design) | keep or delete |

### Shi Yanpeng (`gallery/shi_yanpeng/`, Dec 2026)

Ids in `src/data/photos.ts`. All in the gallery on /gallery unless noted.

| File | Size | Id – shows | Status |
|---|---|---|---|
| `meditation_hd.jpg` | 3024×4032 | `ypMeditation` – meditation on a hillside, palms together. **Also on the home page (middle) and the social image** | keep (sharp) |
| `shi_yanpeng_001.jpg` | 4284×5712 | `ypTempleWall` – saffron robe, red lattice wall | keep |
| `shi_yanpeng_002.jpg` | 4284×5712 | `ypBambooStep` – saffron robe, stepping in bamboo | keep |
| `shi_yanpeng_003.jpg` | 4284×5712 | `ypBambooStance` – saffron robe, horse stance in bamboo | keep |
| `shi_yanpeng_004.jpg` | 4284×5712 | `ypHilltopPalms` – standing on a hilltop, palms together. **Also on the home page (left)** | keep |
| `shi_yanpeng_005.jpg` | 4284×5712 | `ypHillBow1` – bow stance on a hillside. **Also on the home page (right)** | keep |
| `shi_yanpeng_006.jpg` | 4284×5712 | `ypHillBow2` – low bow stance on a slope | keep |
| `Weixin Image_…2296_4.jpg` | 1280×1707 | `ypHillBow3` – bow stance, fist by the head. **Not shown** since Dec 2026 (room for the hall photos) | **replace** |
| `Weixin Image_…2297_4.jpg` | 1280×1707 | `ypHillSun1` – arms spread, the sun above the hills. **Not shown** since 2026-12-10 (room for the spear and the studio portrait) | **replace** |
| `Weixin Image_…2299_4.jpg` | 1276×1702 | `ypBlueDoors` – black robe before blue temple doors | **replace** |
| `Weixin Image_…2300_4.jpg` | 1276×1702 | `ypRedDoorsHigh` – white robe, bow stance, red doors. **Also his portrait on /master** | **replace** |
| `Weixin Image_…2301_4.jpg` | 1276×1702 | `ypTerraceCrane` – black robe, on one leg on a terrace | **replace** |
| `Weixin Image_…2302_4.jpg` | 1280×1707 | `ypRedDoorsLow` – white robe, low stance, red doors | **replace** |
| `Weixin Image_…2042_4.jpg` | 1276×1702 | `ypStepsWings` – bent low, arms spread, temple steps | **replace** |
| `Weixin Image_…2043_4.jpg` | 1276×1702 | `ypStepsTilted` – tilted view on the temple steps. **Not shown** since Dec 2026 | **replace** |
| `Weixin Image_…2044_4.jpg` | 1276×1702 | `ypStepsKnee1` – knee raised, temple steps | **replace** |
| `Weixin Image_…2045_4.jpg` | 1276×1702 | `ypStepsKnee2` – nearly the same as 2044. **Not shown** | – |
| `Weixin Image_…2047_4.jpg` | 1280×1707 | `ypHillSunSitting` – sitting in shadow, sun above | **replace** |
| `Weixin Image_…2048_4.jpg` | 1280×1707 | `ypHillSitting` – sitting cross-legged on the hill. **Not shown** since Dec 2026 | **replace** |
| `Weixin Image_…2049_4.jpg` | 1280×1707 | `ypHillSun2` – nearly the same as 2297. **Not shown** | – |
| `Weixin Image_…2050_4.jpg` | 1280×1707 | `ypHilltopArms` – arms stretched out on the hilltop. **Not shown** since 2026-12-10 | **replace** |
| `Weixin Image_…2295_4.jpg` | 1276×1702 | the same photo as `meditation_hd.jpg` (WeChat copy). Not registered | can be deleted |
| `Weixin Image_…2298_4.jpg` | 1280×1707 | the same photo as `shi_yanpeng_004.jpg` (WeChat copy). Not registered | can be deleted |
| `Every movement, every breath … Feel the c.jpg` | 1128×636 | `ypHallPunch` – fist towards the camera, training hall | **replace** (small) |
| `Every movement, … (1).jpg` | 1128×636 | `ypHallStance` – low stance, hand reaching out, training hall | **replace** (small) |
| `Every movement, … (2).jpg` | 1128×636 | `ypRedWallFist` – close up, fist and open hand, red wall | **replace** (small) |

### Students (`gallery/students/`, Dec 2026)

Six square photos of partner drills, file names as received. All in the gallery (group "Partner drills"). The students wear
black T-shirts printed with a yin-yang sign and 武当山 (Wudang Mountain).

| File | Size | Id – shows | Status |
|---|---|---|---|
| `Are you ready.jpg` | 1440×1440 | `stShavedHead` – shaved head, nose ring, forearm against a tattooed arm | keep |
| `Are you ready (1).jpg` | 1080×1080 | `stTattooArm` – man, short dark hair, tattooed forearm against his hand | **replace** (1080 px) |
| `Are you ready (2).jpg` | 1440×1440 | `stArmRaised` – woman, hair tied back, forearm raised against a fist | keep |
| `Are you ready (3).jpg` | 1440×1440 | `stGuard` – young woman, red-tinted hair, both fists up | keep |
| `Are you ready (4).jpg` | 1440×1440 | `stGlasses` – young man with glasses, fists meeting | keep |
| `Are you ready (5).jpg` | 1080×1080 | `stTemple` – man with shaved head, black jacket, finger at his temple | **replace** (1080 px) |

### Training together and group photos (`gallery/others/`, Dec 2026)

WeChat copies, file names as received. The first is the home photograph (and the social preview). Since 2026-12-10
the gallery sorts them by what they show (`src/data/gallery.ts`): **Practice** (a master alone, with Shi Yanpeng's
photos), **In class** (the masters with students in training), **Together** (group photos and moments).

| File | Size | Id | Status |
|---|---|---|---|
| `Weixin Image_20261206004646_2362_4.jpg` | 2338×1080 | `grpTempleSteps` | home page · keep |
| `Weixin Image_20261206004646_2363_4.png` | 922×653 | `grpBlueRobePalms` | In class · **replace** (922 px) |
| `Weixin Image_20261206004648_2364_4.jpg` | 853×640 | `grpPadsHillside` | In class · **replace** (853 px) |
| `Weixin Image_20261206004651_2365_4.jpg` | 1920×1280 | `grpTempleGateStance` | In class · keep |
| `Weixin Image_20261206004652_2366_4.jpg` | 2275×1280 | `grpBlackRobeCourtyard` | In class · keep |
| `Weixin Image_20261206004653_2367_4.jpg` | 2048×1362 | `grpCourtyardRows` | In class · keep · **watermark QQ+AI修复** (outside the gallery tile, visible in the viewer) |
| `Weixin Image_20261206004653_2368_4.jpg` | 1600×2133 | `grpArmDrill` | In class · keep |
| `Weixin Image_20261206004654_2369_4.jpg` | 2844×1600 | `grpMountainGroup` | Together · keep |
| `Weixin Image_20261206004655_2370_4.jpg` | 2400×1600 | `grpWelcomeHall` | Together · keep |
| `Weixin Image_20261206004656_2371_4.jpg` | 1440×1080 | `grpBrooms` | In class · keep |
| `Weixin Image_20261206004657_2372_4.jpg` | 1000×666 | `grpStaffStance` | In class · **replace** (1000 px) |
| `Weixin Image_20261206004658_2373_4.jpg` | 1440×1080 | `grpKneelingCorrection` | In class · keep |
| `Weixin Image_20261206004700_2374_4.jpg` | 1080×751 | `grpBendingDrill` | In class · **replace** (1080 px) · **watermark 船夫摄影集** (outside the gallery tile, visible in the viewer) |
| `Weixin Image_20261206004706_2375_4.jpg` | 1080×705 | `grpOrangeRobeWatching` | In class · **replace** (1080 px) · **watermark 船夫摄影集** (outside the gallery tile, visible in the viewer) |
| `Weixin Image_20261206004707_2376_4.jpg` | 1440×1080 | `grpPouringDrinks` | Together · keep |
| `Weixin Image_20261206004853_2377_4.jpg` | 972×1446 | `grpGreyGownCollage` | Together · keep |
| `Weixin Image_20261206004854_2378_4.jpg` | 2275×1279 | – (was `grpGrandHall`, with the watermark **QQ+AI修复**) | not used since 2026-12-10: 2401 is the same photo without the watermark · can be deleted |
| `Weixin Image_20261206004855_2379_4.jpg` | 853×640 | `grpSwordKick` | In class · **replace** (853 px) |
| `Weixin Image_20261206004856_2380_4.jpg` | 1440×1080 | `grpYellowWall` | Together · keep |
| `Weixin Image_20261206010838_2381_4.jpg` | 1066×938 | `grpStatueSteps` – five with palms together at the foot of a stairway, a boy in the splits | Together · **replace** (1066 px) · a loudspeaker icon (screenshot of a video) in the bottom right corner, outside the tile |
| `Weixin Image_20261206010839_2382_4.jpg` | 1280×1707 | `grpCostumeHall` – broadsword stance before a row in white and red costumes | Together · **replace** |
| `Weixin Image_20261206010843_2384_4.jpg` | 1059×787 | `grpMonoStances` – black and white, two low stances side by side | In class · **replace** (1059 px) |
| `Weixin Image_20261206010843_2385_4.jpg` | 1920×1080 | `grpTentHall` – students sitting on the floor of a hall with tents | In class · keep |
| `Weixin Image_20261206010844_2386_4.jpg` | 1704×1280 | `grpSelfie` – selfie on the training mats, thumbs up | Together · keep |
| `Weixin Image_20261206010845_2387_4.jpg` | 1706×1280 | `grpRedFans` – monk and woman kneeling with red fans | **not shown**: AI-restored copy with the watermark **QQ+AI修复** in the picture, and two people across the whole width (a 3 : 4 tile cuts them apart). The writing on the fans is blurred by the restoration |
| `Weixin Image_20261206010845_2388_4.jpg` | 1170×1551 | `grpPondForm` – a form by the pond, under willows | In class · **replace** |
| `Weixin Image_20261206010846_2389_4.jpg` | 1105×899 | `grpPunchingBags` – a hold shown among red punching bags | In class · **replace** (1105 px) |
| `Weixin Image_20261206010847_2390_4.jpg` | 1280×2274 | `grpCourtForm` – dark-blue robe, arms spread, students behind | In class · keep |
| `Weixin Image_20261206010848_2391_4.jpg` | 1276×1702 | `grpWillowPalms` – a student and a monk, palms together | Together · **replace** |
| `Weixin Image_20261206045630_2401_4.jpg` | 2275×1279 | `grpGrandHall` – the group below the grand hall (2378 without the watermark) | Together · keep |
| `Weixin Image_20261206045631_2402_4.jpg` | 2400×1600 | `grpStudioGuard` – studio portrait, fist raised, white background | Practice · keep |
| `Weixin Image_20261206045631_2403_4.jpg` | 626×1114 | `grpProcession` – monks in a procession, students with palms together | Together · **replace** (626 px) |
| `Weixin Image_20261206045632_2404_4.jpg` | 2844×1600 | `grpMistCourtyard` – practice in a misty temple courtyard | In class · keep |
| `Weixin Image_20261206045632_2405_4.jpg` | 853×640 | – a byte-identical copy of 2364 (`grpPadsHillside`). Not registered | can be deleted |
| `Weixin Image_20261206045633_2406_4.jpg` | 1440×1080 | `grpRainSteps` – group photo on wet steps before a temple hall | Together · keep |
| `Weixin Image_20261206045634_2407_4.jpg` | 1826×1280 | `grpSpearDoors` – ochre robe, red-tasselled spears, black lattice doors | Practice · keep |

The photos of 2026-12-06 name nobody: their alt texts say "a monk", "a man". Who is who could be added once the school
says so (several look like Shi Yanpeng).

### Added 2026-12-28

The school chose the gallery anew by number: `src/data/gallery.ts` says what is shown; "Used in" and "Status" above may name
places a photo no longer has.

| File | Size | Id | Used in |
|---|---|---|---|
| `gallery/Wu Shifu/meditation.jpg` | 3000×1689 (from the RAW) | `wuMeditation` | home page, social image, Practice |
| `gallery/Wu Shifu/schwert.jpg` | 3000×1689 (from the RAW) | `wuSword` | Practice |
| `gallery/Wu Shifu/bogenschiessen.jpg` | 1689×3000 (from the RAW) | `wuArchery` | Practice |
| `gallery/Wu Shifu/bambus.jpg` | 1206×667 | `wuPoles` | In class |
| `gallery/Wu Shifu/tempel.jpg` | 1206×2120 | `wuTempleTalk` | In class |
| `gallery/Wu Shifu/akupunktur.jpg` | 1206×2065 | `wuAcupuncture` | Together |
| `gallery/Wu Shifu/pflaumenblueten.jpg` | 1200×1600 | `wuPlumBlossom` | Together |
| `gallery/Wu Shifu/sonnenuntergang.jpg` | 1206×2107 | `wuSunset` | Together |
| `gallery/master/shiyansong.jpg` | 4272×2848 | `yansongPortrait` | /master portrait |
| `gallery/master/shiyantao.jpg` | 1888×4096 | `yantaoPortrait` | /master portrait (two men in the picture) |

## Still missing (rendered as marked placeholders)

- WeChat QR code (/contact) → `src/config/site.ts` → `wechatQr`
- Photos for "Where you live", "What you eat", "Rest days" on /daily-life (currently text placeholders only)
- Poster frames for video clips (`src/data/videos.ts`), once there are clips

## Notes

- Who is in which photo was confirmed by the site owner on 2026-11-21: 2011 = Shi Yantao;
  2012, 2013, 2014 = Shi Yansong.
- Alt texts describe only what is visible. They make no claim about where a photo was taken.
