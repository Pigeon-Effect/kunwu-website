/**
 * The photos on the Gallery page – ids from src/data/photos.ts, in display order, one card per group, sorted by what
 * the photos show (Dec 2026):
 *   practice  – a master alone, at practice
 *   class     – the masters with their students in training: leading a form, correcting a stance, a hand on the arm
 *   drills    – six partner drills, close up (one series: square, the same black T-shirts)
 *   together  – group photos and moments off the training floor
 *   school    – the place
 * Each group holds a multiple of six photos, so the rows close (three to a row on wide screens, two on phones).
 * Within a group, neighbours differ – in place, colour and pose.
 * To add a photo: put it in src/assets/photos/gallery/, register it (with both alt texts) in photos.ts, then list
 * its id here.
 */
import type { PhotoId } from './photos';

export interface GalleryGroup {
  key: 'practice' | 'class' | 'drills' | 'together' | 'school';
  photos: PhotoId[];
}

export const gallery: GalleryGroup[] = [
  {
    key: 'practice',
    // Shi Yanpeng, then Shi Yansong and Shi Yantao. Not shown, as near-copies of their neighbours: ypHillSun2
    // (≈ ypHillSun1), ypStepsKnee2 (≈ ypStepsKnee1); to make room for the three hall photos (Dec 2026): ypHillBow3
    // (a third bow stance on the hill), ypHillSitting (≈ ypHillSunSitting), ypStepsTilted (tilted view); and for the
    // spear and the studio portrait (Dec 2026): ypHillSun1 and ypHilltopArms (two more small figures on the hilltop)
    photos: [
      'ypMeditation',
      'ypTempleWall',
      'ypBlueDoors',
      'ypRedDoorsHigh',
      'ypHillBow1',
      'ypBambooStep',
      'ypTerraceCrane',
      'ypStepsWings',
      'ypHilltopPalms',
      'ypHillSunSitting',
      'ypRedDoorsLow',
      'ypBambooStance',
      'ypHallPunch',
      'grpSpearDoors',
      'ypRedWallFist',
      'ypStepsKnee1',
      'ypHallStance',
      'ypHillBow2',
      'grpStudioGuard',
      'yansongSwordBamboo',
      'yantaoGuandaoTemple',
      'yansongBlueRobe',
      'yansongGuandaoHall',
      'yantaoSideKick',
    ],
  },
  {
    key: 'class',
    photos: [
      'grpPondForm',
      'grpKneelingCorrection',
      'grpMistCourtyard',
      'grpArmDrill',
      'grpPunchingBags',
      'grpBlackRobeCourtyard',
      'grpCourtForm',
      'grpStaffStance',
      'grpMonoStances',
      'grpBendingDrill',
      'grpTentHall',
      'grpSwordKick',
      'grpBlueRobePalms',
      'grpBrooms',
      'grpOrangeRobeWatching',
      'grpTempleGateStance',
      'grpCourtyardRows',
      'grpPadsHillside',
    ],
  },
  {
    key: 'drills',
    photos: ['stShavedHead', 'stTattooArm', 'stArmRaised', 'stGlasses', 'stGuard', 'stTemple'],
  },
  {
    key: 'together',
    // not shown: grpRedFans (an AI-restored copy with the "QQ+AI修复" mark, and two people across the whole width,
    // whom the 3 : 4 tile would cut apart)
    photos: [
      'grpStatueSteps',
      'grpSelfie',
      'grpGrandHall',
      'grpWillowPalms',
      'grpMountainGroup',
      'grpProcession',
      'grpWelcomeHall',
      'grpCostumeHall',
      'grpPouringDrinks',
      'grpRainSteps',
      'grpGreyGownCollage',
      'grpYellowWall',
    ],
  },
  {
    key: 'school',
    // six, so the rows close (banquetRoom is registered in photos.ts but not shown)
    photos: ['schoolLake', 'schoolForecourt', 'schoolFlowerBeds', 'lounge', 'diningHall', 'guestRoom'],
  },
];
