/**
 * The photos on the Gallery page – ids from src/data/photos.ts, in display order, one card per group, sorted by what
 * the photos show (Dec 2026):
 *   practice  – a master alone, at practice
 *   class     – the masters with their students in training: leading a form, correcting a stance, a hand on the arm
 *   (drills   – the six partner drills in black T-shirts, students' photos; taken off the site 2026-12-18)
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
    // Shi Yanpeng (eight), Shi Yansong and Shi Yantao, and the young man of the Dec 18 photos. Cut on 2026-12-18 (too
    // many of one master): ypRedDoorsHigh, ypBambooStep, ypStepsWings, ypHilltopPalms, ypHillSunSitting, ypRedDoorsLow,
    // ypHallPunch, ypRedWallFist, ypStepsKnee1, ypHillBow2, grpStudioGuard. Earlier: ypHillSun1/2, ypStepsKnee2,
    // ypHillBow3, ypHillSitting, ypStepsTilted, ypHilltopArms
    photos: [
      'ypMeditation',
      'grpRedJacketDoors',
      'yansongSwordBamboo',
      'ypTempleWall',
      'grpBlackRobeTemple',
      'yantaoGuandaoTemple',
      'ypHillBow1',
      'grpRedJacketHall',
      'yansongBlueRobe',
      'ypBlueDoors',
      'grpCypressKnee',
      'yansongGuandaoHall',
      'ypBambooStance',
      'ypHallStance',
      'grpCypressCrouch',
      'grpSpearDoors',
      'ypTerraceCrane',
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
    key: 'together',
    // not shown: grpRedFans (an AI-restored copy with the "QQ+AI修复" mark, and two people across the whole width,
    // whom the 3 : 4 tile would cut apart); since 2026-12-18 also grpSelfie (students in black T-shirts) and
    // grpGreyGownCollage, to keep the rows closed with the two new photos
    photos: [
      'grpStatueSteps',
      'grpVisitorsHall',
      'grpGrandHall',
      'grpWillowPalms',
      'grpMountainGroup',
      'grpProcession',
      'grpWelcomeHall',
      'grpWuDoor',
      'grpCostumeHall',
      'grpPouringDrinks',
      'grpRainSteps',
      'grpYellowWall',
    ],
  },
  {
    key: 'school',
    // six, so the rows close (banquetRoom is registered in photos.ts but not shown)
    photos: ['schoolLake', 'schoolForecourt', 'schoolFlowerBeds', 'lounge', 'diningHall', 'guestRoom'],
  },
];
