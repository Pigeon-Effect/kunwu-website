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
  key: 'practice' | 'class' | 'drills' | 'together' | 'school';
  photos: PhotoId[];
}

// The school's choice of 2026-12-28 (by number, from all photos): what is not listed below stays registered in
// photos.ts but is not shown.
// prettier-ignore -- one line, one row of four
export const gallery: GalleryGroup[] = [
  {
    key: 'practice',
    photos: [
      'wuSword', 'yansongBlueRobe', 'ypTempleWall',
      'ypRedDoorsHigh', 'wuArchery', 'grpBlackRobeTemple',
      'grpCypressKnee', 'ypHillBow1', 'ypTerraceCrane',
      'ypBambooStep', 'ypHillSun1', 'wuMeditation',
      'yantaoGuandaoTemple', 'ypStepsWings', 'ypHillSitting',
      'ypRedDoorsLow', 'ypHilltopPalms', 'grpSpearDoors',
      'grpCypressCrouch', 'ypStepsKnee1', 'ypHillBow2',
      'ypMeditation', 'ypStepsTilted', 'grpRedJacketHall',
      'ypRedWallFist', 'ypHillSunSitting', 'ypStepsKnee2',
    ],
  },
  {
    key: 'class',
    photos: [
      'grpMistCourtyard', 'grpBlackRobeCourtyard',
      'wuTempleTalk', 'stArmRaised', 'wuPoles',
      'grpPunchingBags', 'grpBendingDrill',
      'grpSwordKick', 'grpCourtyardRows',
    ],
  },
  {
    key: 'together',
    // grpTempleSteps was the home photograph until 2026-12-28; here it also fills the last row
    photos: [
      'grpTempleSteps', 'grpWuDoor', 'wuAcupuncture',
      'wuPlumBlossom', 'wuSunset', 'grpMountainGroup',
      'grpStatueSteps', 'banquetRoom',
    ],
  },
  {
    key: 'school',
    photos: [
      'schoolLake', 'schoolForecourt',
      'schoolFlowerBeds', 'lounge',
      'diningHall', 'guestRoom',
    ],
  },
];
