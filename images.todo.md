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
| `master/early-years.jpg` | 502×744 | 释延朋, early photograph | Nowhere | keep |
| `master/side-kick.jpg` | 3000×2250 | 释延涛, side kick before a red wall | /master portrait Shi Yantao (4:5 crop), gallery | keep (sharp) |
| `master/originals/shi-yanpeng-side-kick.jpeg` | 3968×2976 | the side kick (original; the file name predates the attribution to 释延涛) | Nowhere | keep |
| `master/side-kick-portrait.jpg` | 1760×2200 | 4:5 crop of the above | Nowhere | can be deleted |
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
| `Weixin Image_…2297_4.jpg` | 1280×1707 | `ypHillSun1` – arms spread, the sun above the hills | **replace** |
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
| `Weixin Image_…2050_4.jpg` | 1280×1707 | `ypHilltopArms` – arms stretched out on the hilltop | **replace** |
| `Weixin Image_…2295_4.jpg` | 1276×1702 | the same photo as `meditation_hd.jpg` (WeChat copy). Not registered | can be deleted |
| `Weixin Image_…2298_4.jpg` | 1280×1707 | the same photo as `shi_yanpeng_004.jpg` (WeChat copy). Not registered | can be deleted |
| `Every movement, every breath … Feel the c.jpg` | 1128×636 | `ypHallPunch` – fist towards the camera, training hall | **replace** (small) |
| `Every movement, … (1).jpg` | 1128×636 | `ypHallStance` – low stance, hand reaching out, training hall | **replace** (small) |
| `Every movement, … (2).jpg` | 1128×636 | `ypRedWallFist` – close up, fist and open hand, red wall | **replace** (small) |

### Students (`gallery/students/`, Dec 2026)

Six square photos of partner drills, file names as received. All in the gallery (group "Students"). The students wear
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

WeChat copies, file names as received. The first is the home photograph (and the social preview); the other 18 are in
the gallery (group "Students", before the partner drills).

| File | Size | Id | Status |
|---|---|---|---|
| `Weixin Image_20261206004646_2362_4.jpg` | 2338×1080 | `grpTempleSteps` | home page · keep |
| `Weixin Image_20261206004646_2363_4.png` | 922×653 | `grpBlueRobePalms` | gallery · **replace** (922 px) |
| `Weixin Image_20261206004648_2364_4.jpg` | 853×640 | `grpPadsHillside` | gallery · **replace** (853 px) |
| `Weixin Image_20261206004651_2365_4.jpg` | 1920×1280 | `grpTempleGateStance` | gallery · keep |
| `Weixin Image_20261206004652_2366_4.jpg` | 2275×1280 | `grpBlackRobeCourtyard` | gallery · keep |
| `Weixin Image_20261206004653_2367_4.jpg` | 2048×1362 | `grpCourtyardRows` | gallery · keep · **watermark QQ+AI修复** (outside the gallery tile, visible in the viewer) |
| `Weixin Image_20261206004653_2368_4.jpg` | 1600×2133 | `grpArmDrill` | gallery · keep |
| `Weixin Image_20261206004654_2369_4.jpg` | 2844×1600 | `grpMountainGroup` | gallery · keep |
| `Weixin Image_20261206004655_2370_4.jpg` | 2400×1600 | `grpWelcomeHall` | gallery · keep |
| `Weixin Image_20261206004656_2371_4.jpg` | 1440×1080 | `grpBrooms` | gallery · keep |
| `Weixin Image_20261206004657_2372_4.jpg` | 1000×666 | `grpStaffStance` | gallery · **replace** (1000 px) |
| `Weixin Image_20261206004658_2373_4.jpg` | 1440×1080 | `grpKneelingCorrection` | gallery · keep |
| `Weixin Image_20261206004700_2374_4.jpg` | 1080×751 | `grpBendingDrill` | gallery · **replace** (1080 px) · **watermark 船夫摄影集** (outside the gallery tile, visible in the viewer) |
| `Weixin Image_20261206004706_2375_4.jpg` | 1080×705 | `grpOrangeRobeWatching` | gallery · **replace** (1080 px) · **watermark 船夫摄影集** (outside the gallery tile, visible in the viewer) |
| `Weixin Image_20261206004707_2376_4.jpg` | 1440×1080 | `grpPouringDrinks` | gallery · keep |
| `Weixin Image_20261206004853_2377_4.jpg` | 972×1446 | `grpGreyGownCollage` | gallery · keep |
| `Weixin Image_20261206004854_2378_4.jpg` | 2275×1279 | `grpGrandHall` | gallery · keep · **watermark QQ+AI修复** (outside the gallery tile, visible in the viewer) |
| `Weixin Image_20261206004855_2379_4.jpg` | 853×640 | `grpSwordKick` | gallery · **replace** (853 px) |
| `Weixin Image_20261206004856_2380_4.jpg` | 1440×1080 | `grpYellowWall` | gallery · keep |

## Still missing (rendered as marked placeholders)

- WeChat QR code (/contact) → `src/config/site.ts` → `wechatQr`
- Photos for "Where you live", "What you eat", "Rest days" on /daily-life (currently text placeholders only)
- Poster frames for video clips (`src/data/videos.ts`), once there are clips

## Notes

- Who is in which photo was confirmed by the site owner on 2026-11-21: 2011 = Shi Yantao;
  2012, 2013, 2014 = Shi Yansong.
- Alt texts describe only what is visible. They make no claim about where a photo was taken.
