/**
 * The photos on the Gallery page – ids from src/data/photos.ts, in display order, in three groups.
 * To add a photo: put it in src/assets/photos/gallery/, register it (with both alt texts) in
 * photos.ts, then list its id here.
 */
import type { PhotoId } from './photos';

export interface GalleryGroup {
  key: 'practice' | 'students' | 'school';
  photos: PhotoId[];
}

export const gallery: GalleryGroup[] = [
  {
    key: 'practice',
    // ordered so that neighbours differ – in place, colour and pose (rows of three on wide screens, two on
    // phones). Not shown, as near-copies of their neighbours: ypHillSun2 (≈ ypHillSun1), ypStepsKnee2 (≈ ypStepsKnee1);
    // and, to make room for the three hall photos (Dec 2026) and keep the count at a multiple of six: ypHillBow3
    // (a third bow stance on the hill), ypHillSitting (≈ ypHillSunSitting), ypStepsTilted (tilted view)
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
      'ypHillSun1',
      'ypRedWallFist',
      'ypStepsKnee1',
      'ypHallStance',
      'ypHilltopArms',
      'ypHillBow2',
      'yansongSwordBamboo',
      'yantaoGuandaoTemple',
      'yansongBlueRobe',
      'yansongGuandaoHall',
      'yantaoSideKick',
    ],
  },
  {
    key: 'students',
    // training with the masters and group photos (Dec 2026), then six partner drills; 24, so the rows close
    photos: [
      'grpBlueRobePalms',
      'grpPadsHillside',
      'grpTempleGateStance',
      'grpKneelingCorrection',
      'grpMountainGroup',
      'grpArmDrill',
      'grpStaffStance',
      'grpGreyGownCollage',
      'grpBrooms',
      'grpBendingDrill',
      'grpWelcomeHall',
      'grpBlackRobeCourtyard',
      'grpGrandHall',
      'grpSwordKick',
      'grpOrangeRobeWatching',
      'grpCourtyardRows',
      'grpPouringDrinks',
      'grpYellowWall',
      'stShavedHead',
      'stTattooArm',
      'stArmRaised',
      'stGlasses',
      'stGuard',
      'stTemple',
    ],
  },
  {
    key: 'school',
    // six, so the rows close (banquetRoom is registered in photos.ts but not shown)
    photos: ['schoolLake', 'schoolForecourt', 'schoolFlowerBeds', 'lounge', 'diningHall', 'guestRoom'],
  },
];
