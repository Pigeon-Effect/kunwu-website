/**
 * The photos on the Gallery page – ids from src/data/photos.ts, in display order, one card per group, sorted by what
 * the photos show (Dec 2026):
 *   practice  – a master alone, at practice
 *   class     – the masters with their students in training: leading a form, correcting a stance, a hand on the arm
 *   together  – group photos and moments off the training floor
 *   school    – the place
 *   (drills   – the six partner drills in black T-shirts, students' photos; taken off the site 2026-12-18)
 * Upright photos fill one cell of the grid, horizontal ones two (Gallery.astro): four cells to a row on wider
 * screens, two on phones. So that the rows close, keep the upright photos in pairs between the horizontal ones,
 * and the cells of a group (upright 1, horizontal 2) a multiple of four – the build says so when they are not.
 * One line below = one row of four on wider screens. Within a group, neighbours differ – in place, colour and pose.
 * To add a photo: put it in src/assets/photos/gallery/, register it (with both alt texts) in photos.ts, then list
 * its id here.
 */
import type { PhotoId } from './photos';

export interface GalleryGroup {
  key: 'practice' | 'class' | 'drills' | 'together' | 'school' | 'more';
  photos: PhotoId[];
}

// prettier-ignore -- one line, one row of four
export const gallery: GalleryGroup[] = [
  {
    key: 'practice',
    // Shi Yanpeng (eight), Shi Yansong and Shi Yantao, and the young man of the Dec 18 photos. Cut on 2026-12-18 (too
    // many of one master): ypRedDoorsHigh, ypBambooStep, ypStepsWings, ypHilltopPalms, ypHillSunSitting, ypRedDoorsLow,
    // ypHallPunch, ypRedWallFist, ypStepsKnee1, ypHillBow2, grpStudioGuard. Earlier: ypHillSun1/2, ypStepsKnee2,
    // ypHillBow3, ypHillSitting, ypStepsTilted, ypHilltopArms
    photos: [
      'ypMeditation', 'yansongBlueRobe', 'grpRedJacketDoors',
      'yansongSwordBamboo', 'grpBlackRobeTemple',
      'ypTempleWall', 'yansongGuandaoHall', 'grpCypressKnee',
      'yantaoGuandaoTemple', 'ypHallStance',
      'grpRedJacketHall', 'ypHillBow1', 'ypBlueDoors',
      'grpSpearDoors', 'grpCypressCrouch',
      'ypBambooStance', 'ypTerraceCrane', 'yantaoSideKick',
    ],
  },
  {
    key: 'class',
    // not shown since 2026-12-20: grpCourtForm (a third upright photo – the upright ones go in pairs)
    photos: [
      'grpPondForm', 'grpArmDrill', 'grpKneelingCorrection',
      'grpMistCourtyard', 'grpPunchingBags',
      'grpBlackRobeCourtyard', 'grpStaffStance',
      'grpMonoStances', 'grpBendingDrill',
      'grpTentHall', 'grpSwordKick',
      'grpBlueRobePalms', 'grpBrooms',
      'grpOrangeRobeWatching', 'grpTempleGateStance',
      'grpCourtyardRows', 'grpPadsHillside',
    ],
  },
  {
    key: 'together',
    // not shown: grpRedFans (an AI-restored copy with the "QQ+AI修复" mark); since 2026-12-18 grpSelfie (students in
    // black T-shirts) and grpGreyGownCollage
    photos: [
      'grpStatueSteps', 'grpVisitorsHall',
      'grpWillowPalms', 'grpProcession', 'grpGrandHall',
      'grpMountainGroup', 'grpPouringDrinks',
      'grpWelcomeHall', 'grpWuDoor', 'grpCostumeHall',
      'grpRainSteps', 'grpYellowWall',
    ],
  },
  {
    key: 'school',
    // banquetRoom is registered in photos.ts but not shown
    photos: [
      'schoolLake', 'schoolForecourt',
      'schoolFlowerBeds', 'lounge',
      'diningHall', 'guestRoom',
    ],
  },
  {
    // TEMPORARY (2026-12-20): every registered photo not shown above, so the school can choose freely by number
    // (Gallery.astro numbers all photos on the page, one count). Not here: grpTempleSteps (the home photograph).
    key: 'more',
    photos: [
      'ypBambooStep', 'ypHilltopPalms', 'ypHillBow2', 'ypHillBow3',
      'ypHallPunch', 'ypRedWallFist',
      'ypHillSun1', 'ypRedDoorsHigh', 'ypRedDoorsLow', 'ypStepsWings',
      'ypStepsTilted', 'ypStepsKnee1', 'ypStepsKnee2', 'ypHillSunSitting',
      'grpStudioGuard', 'grpSelfie',
      'ypHillSitting', 'ypHillSun2', 'ypHilltopArms', 'yanpengEarlyYears',
      'stShavedHead', 'stTattooArm', 'stArmRaised', 'stGuard',
      'grpRedFans', 'banquetRoom',
      'stGlasses', 'stTemple', 'grpGreyGownCollage', 'grpCourtForm',
    ],
  },
];
