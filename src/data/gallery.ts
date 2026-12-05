/**
 * The photos on the Daily life page – ids from src/data/photos.ts, in display order, in two groups.
 * To add a photo: put it in src/assets/photos/gallery/, register it (with both alt texts) in
 * photos.ts, then list its id here.
 */
import type { PhotoId } from './photos';

export interface GalleryGroup {
  key: 'practice' | 'school';
  photos: PhotoId[];
}

export const gallery: GalleryGroup[] = [
  {
    key: 'practice',
    // ordered so that neighbours differ – in place, colour and pose (rows of three on wide screens, two on
    // phones). Not shown, as near-copies of their neighbours: ypHillSun2 (≈ ypHillSun1), ypStepsKnee2 (≈ ypStepsKnee1)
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
      'ypStepsTilted',
      'ypHillBow3',
      'ypHillSun1',
      'ypHillSitting',
      'ypStepsKnee1',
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
    key: 'school',
    // six, so the rows close (banquetRoom is registered in photos.ts but not shown)
    photos: ['schoolLake', 'schoolForecourt', 'schoolFlowerBeds', 'lounge', 'diningHall', 'guestRoom'],
  },
];
