/**
 * The photo set — GENERATED from the picks file by the photo pipeline; edit the picks, not this.
 *
 * Every image is from Unsplash under the Unsplash License (free for commercial use, no
 * permission needed). `credit` is the photo's Unsplash page. They are stand-ins until
 * RABBLE's own shoot: replace a file in public/images/ and its entry here, and every
 * page that uses the key updates.
 *
 * kind: 'cutout' = background removed, transparent, cropped to the garment (rack, stages, cards)
 *       'photo'  = a full frame (editorial bands, pieces shot on a model)
 * hanger: the cutout includes its own hanger (the rack hangs it by its own hook)
 * The tee-* cutouts are mockups: RABBLE's own artwork printed onto real blank-tee photos.
 */

export interface Photo {
  src: string;
  width: number;
  height: number;
  kind: "cutout" | "photo";
  alt: string;
  /** the Unsplash page the photo came from */
  credit: string;
  hanger: boolean;
}

export const photos = {
  "crowd-friends": { src: "/images/crowd-friends.webp", width: 1350, height: 1800, kind: "photo", alt: "Three friends laughing under a blue sky", credit: "https://unsplash.com/photos/two-man-facing-one-woman-under-white-and-blue-sky-at-daytime-bik_lIl9Nco", hanger: false },
  "crowd-street": { src: "/images/crowd-street.webp", width: 1200, height: 1800, kind: "photo", alt: "Friends dancing on a city street", credit: "https://unsplash.com/photos/group-of-young-people-in-red-and-blue-outfits-dancing-FLyCcj2mwa0", hanger: false },
  "dress-denim": { src: "/images/dress-denim.webp", width: 1200, height: 1800, kind: "photo", alt: "A light denim off-shoulder dress", credit: "https://unsplash.com/photos/3IAdFazpbHM", hanger: false },
  "dress-green-maxi": { src: "/images/dress-green-maxi.webp", width: 1200, height: 1800, kind: "photo", alt: "A green tiered maxi dress with three-quarter sleeves", credit: "https://unsplash.com/photos/a-woman-in-a-long-green-dress-wxLEHGeZKic", hanger: false },
  "dress-linen": { src: "/images/dress-linen.webp", width: 1200, height: 1800, kind: "photo", alt: "A white linen dress with short sleeves and a rope belt", credit: "https://unsplash.com/photos/qSA-x_pTHqQ", hanger: false },
  "dress-marigold": { src: "/images/dress-marigold.webp", width: 491, height: 1000, kind: "cutout", alt: "Marigold tiered kurta dress with an embroidered yoke", credit: "https://unsplash.com/photos/a-yellow-tiered-dress-with-embroidered-neckline-e_Ha_TxDlG0", hanger: false },
  "dress-polka": { src: "/images/dress-polka.webp", width: 1440, height: 1800, kind: "photo", alt: "A white polka-dot wrap dress", credit: "https://unsplash.com/photos/l93bkSGsScw", hanger: false },
  "dress-red-floral": { src: "/images/dress-red-floral.webp", width: 1200, height: 1800, kind: "photo", alt: "A red floral sundress with thin straps", credit: "https://unsplash.com/photos/woman-standing-in-front-of-white-wall-sg_gRhbYXhc", hanger: false },
  "dress-terracotta": { src: "/images/dress-terracotta.webp", width: 1200, height: 1800, kind: "photo", alt: "A terracotta belted shirt dress with short sleeves", credit: "https://unsplash.com/photos/6_LidIGnJqU", hanger: false },
  "dress-terracotta-back": { src: "/images/dress-terracotta-back.webp", width: 1200, height: 1800, kind: "photo", alt: "The terracotta shirt dress from behind", credit: "https://unsplash.com/photos/LVOJU0oCDFA", hanger: false },
  "hero-her": { src: "/images/hero-her.webp", width: 1020, height: 1500, kind: "cutout", alt: "A woman seen from behind in a tie-dye printed tee", credit: "https://unsplash.com/photos/person-in-tie-dye-shirt-and-black-pants-on-white-background-y8JrDRdwO0M", hanger: false },
  "hero-him": { src: "/images/hero-him.webp", width: 546, height: 1600, kind: "cutout", alt: "A man in a black tee and jeans, standing", credit: "https://unsplash.com/photos/a-man-standing-with-his-hands-in-his-pockets-NgjJZ31c9_I", hanger: false },
  "lb-saree": { src: "/images/lb-saree.webp", width: 1200, height: 1800, kind: "photo", alt: "A woman in a cream and red saree at golden hour", credit: "https://unsplash.com/photos/woman-in-red-and-white-dress-holding-wheat-B8IidBHe2M0", hanger: false },
  "lb-smile": { src: "/images/lb-smile.webp", width: 1200, height: 1800, kind: "photo", alt: "A woman with red curls in a white oversized tee", credit: "https://unsplash.com/photos/FTrGeAy0RW4", hanger: false },
  "lb-street": { src: "/images/lb-street.webp", width: 1450, height: 1800, kind: "photo", alt: "A man in a white tee leaning in a doorway", credit: "https://unsplash.com/photos/young-man-in-white-t-shirt-and-sunglasses-leans-against-wall-PZc5fc_uk-M", hanger: false },
  "men-cover": { src: "/images/men-cover.webp", width: 1200, height: 1800, kind: "photo", alt: "Two friends laughing together outdoors", credit: "https://unsplash.com/photos/a-couple-of-men-sitting-next-to-each-other-mIGMzFXZnOo", hanger: false },
  "printing-heat": { src: "/images/printing-heat.webp", width: 1800, height: 1200, kind: "photo", alt: "A yellow tee in a heat press", credit: "https://unsplash.com/photos/a-yellow-t-shirt-on-a-pressing-machine-EY0BPl2rpME", hanger: false },
  "printing-press": { src: "/images/printing-press.webp", width: 1192, height: 1800, kind: "photo", alt: "A print being heat-cured onto a black tee", credit: "https://unsplash.com/photos/bFhDO1Ii0gI", hanger: false },
  "printing-proof": { src: "/images/printing-proof.webp", width: 1253, height: 1800, kind: "photo", alt: "A printer holding up a freshly printed white tee", credit: "https://unsplash.com/photos/B7_VsO5Wsm8", hanger: false },
  "showcase-men": { src: "/images/showcase-men.webp", width: 1439, height: 1800, kind: "photo", alt: "A man in a white oversized tee against a red wall", credit: "https://unsplash.com/photos/man-in-white-t-shirt-and-black-pants-on-red-background-aQwneBZYkAE", hanger: false },
  "showcase-women": { src: "/images/showcase-women.webp", width: 1200, height: 1800, kind: "photo", alt: "A woman in a red floral co-ord set in a sunlit courtyard", credit: "https://unsplash.com/photos/woman-in-floral-outfit-holding-straw-bag-near-plants-ZkPhuIDswMw", hanger: false },
  "tee-baby-stripe": { src: "/images/tee-baby-stripe.webp", width: 1200, height: 1800, kind: "photo", alt: "A magenta and black striped cropped baby tee", credit: "https://unsplash.com/photos/person-in-striped-crop-top-AtZ-q3gMG9A", hanger: false },
  "tee-burn": { src: "/images/tee-burn.webp", width: 1800, height: 1200, kind: "photo", alt: "A man seen from behind in a white tee printed BURN YOUR PROBLEMS across the back", credit: "https://unsplash.com/photos/man-standing-under-gray-bridge-D1QI9bx8KUM", hanger: false },
  "tee-camera-crew": { src: "/images/tee-camera-crew.webp", width: 1350, height: 1800, kind: "photo", alt: "A woman seen from behind in a black tee printed CAMERA CREW", credit: "https://unsplash.com/photos/woman-in-black-and-white-t-shirt-standing-on-road-during-daytime-jXywvr0Odxg", hanger: false },
  "tee-creative": { src: "/images/tee-creative.webp", width: 1440, height: 1800, kind: "photo", alt: "Close-up of a white tee with CREATIVE printed in an arch", credit: "https://unsplash.com/photos/person-in-white-crew-neck-t-shirt-1ZRWe5L6Ruc", hanger: false },
  "tee-dont-sweat": { src: "/images/tee-dont-sweat.webp", width: 1800, height: 1200, kind: "photo", alt: "A white tee printed DON'T SWEAT IT, IT'S COOL with a cartoon globe, on the grass", credit: "https://unsplash.com/photos/a-white-t-shirt-that-says-dont-sweat-eat-its-cool-EaEMK2xuHdA", hanger: false },
  "tee-doodle": { src: "/images/tee-doodle.webp", width: 1305, height: 1800, kind: "photo", alt: "A man in a white tee covered in a black doodle print", credit: "https://unsplash.com/photos/j9tHCajb1Xc", hanger: false },
  "tee-good-luck": { src: "/images/tee-good-luck.webp", width: 1200, height: 1800, kind: "photo", alt: "A white tee printed I ALWAYS WISH YOU GOOD LUCK AND HAPPINESS, on a hanger by a window", credit: "https://unsplash.com/photos/white-t-shirt-with-blue-text-good-luck-and-happiness-heiY3B5Ib6k", hanger: false },
  "tee-hustle": { src: "/images/tee-hustle.webp", width: 1200, height: 1800, kind: "photo", alt: "A woman seen from behind in a pale blue tee printed HUSTLE GRIND REPEAT", credit: "https://unsplash.com/photos/woman-in-white-and-black-t-shirt-JqcoiHlT7XE", hanger: false },
  "tee-loud-back": { src: "/images/tee-loud-back.webp", width: 514, height: 763, kind: "cutout", alt: "Black tee printed LOUD MINORITY across the back, on a hanger", credit: "https://unsplash.com/photos/black-crew-neck-t-shirt-Cs4GVbMqKGY", hanger: true },
  "tee-loud-front": { src: "/images/tee-loud-front.webp", width: 514, height: 763, kind: "cutout", alt: "Black tee with a small RBL mark on the chest, on a hanger", credit: "https://unsplash.com/photos/black-crew-neck-t-shirt-Cs4GVbMqKGY", hanger: true },
  "tee-low-back": { src: "/images/tee-low-back.webp", width: 581, height: 778, kind: "cutout", alt: "Sky-marl tee printed LOW VOLUME across the back, on a hanger", credit: "https://unsplash.com/photos/hanged-grey-shirt-on-white-wall-AqLIkOzWDAk", hanger: true },
  "tee-low-front": { src: "/images/tee-low-front.webp", width: 581, height: 778, kind: "cutout", alt: "Sky-marl tee with a small RBL mark on the chest, on a hanger", credit: "https://unsplash.com/photos/hanged-grey-shirt-on-white-wall-AqLIkOzWDAk", hanger: true },
  "tee-mandala": { src: "/images/tee-mandala.webp", width: 1440, height: 1800, kind: "photo", alt: "A white tee with a deep red geometric mandala print, laid flat", credit: "https://unsplash.com/photos/white-and-red-crew-neck-shirt-Z3k5Q7V7mUs", hanger: false },
  "tee-outcast": { src: "/images/tee-outcast.webp", width: 1440, height: 1800, kind: "photo", alt: "A man seen from behind in a maroon tee with an OUTCAST horse-and-rider print", credit: "https://unsplash.com/photos/man-standing-beside-white-concrete-monument-0RmYRuqDXpE", hanger: false },
  "tee-oversized-black": { src: "/images/tee-oversized-black.webp", width: 1200, height: 1800, kind: "photo", alt: "A black oversized tee worn long, on a white background", credit: "https://unsplash.com/photos/person-wearing-oversized-black-t-shirt-sKGxVtKAGx0", hanger: false },
  "tee-precision": { src: "/images/tee-precision.webp", width: 1200, height: 1800, kind: "photo", alt: "A woman in a pink oversized tee printed PRECISION", credit: "https://unsplash.com/photos/a-woman-wearing-a-pink-t-shirt-with-text-VAKgOEborN8", hanger: false },
  "tee-precision-back": { src: "/images/tee-precision-back.webp", width: 1200, height: 1800, kind: "photo", alt: "The pink oversized tee from behind", credit: "https://unsplash.com/photos/9ldWUhmhQ98", hanger: false },
  "tee-precision-side": { src: "/images/tee-precision-side.webp", width: 1200, height: 1800, kind: "photo", alt: "The pink PRECISION oversized tee from a three-quarter angle", credit: "https://unsplash.com/photos/a-woman-wearing-a-pink-t-shirt-with-text-ZQqpq882kpk", hanger: false },
  "tee-reprint-back": { src: "/images/tee-reprint-back.webp", width: 777, height: 869, kind: "cutout", alt: "White tee with a large cobalt RBL wordmark across the back, on a hanger", credit: "https://unsplash.com/photos/a-plain-white-t-shirt-hangs-on-a-wooden-hanger-8ACmRoleM24", hanger: true },
  "tee-reprint-front": { src: "/images/tee-reprint-front.webp", width: 777, height: 869, kind: "cutout", alt: "White tee with a cobalt circular stamp on the chest, on a hanger", credit: "https://unsplash.com/photos/a-plain-white-t-shirt-hangs-on-a-wooden-hanger-8ACmRoleM24", hanger: true },
  "tee-static-back": { src: "/images/tee-static-back.webp", width: 623, height: 1000, kind: "cutout", alt: "White tee with terracotta noise bars and NOISE YOU CAN WEAR across the back, on a hanger", credit: "https://unsplash.com/photos/white-crew-neck-t-shirt-acn5ERAeSb4", hanger: true },
  "tee-static-front": { src: "/images/tee-static-front.webp", width: 623, height: 1000, kind: "cutout", alt: "White tee with a strip of noise bars on the chest, on a hanger", credit: "https://unsplash.com/photos/white-crew-neck-t-shirt-acn5ERAeSb4", hanger: true },
  "tee-stay-wild": { src: "/images/tee-stay-wild.webp", width: 1800, height: 1200, kind: "photo", alt: "A man seen from behind in a black tee with a STAY WILD peace-sign print", credit: "https://unsplash.com/photos/person-wearing-white-and-black-shirt-standing-near-wall-FoF0w-d6Z74", hanger: false },
  "women-2": { src: "/images/women-2.webp", width: 1200, height: 1800, kind: "photo", alt: "A woman in a white block-print kurta set", credit: "https://unsplash.com/photos/woman-models-a-white-floral-kurta-pajama-Yci8aYzkjpk", hanger: false },
  "women-3": { src: "/images/women-3.webp", width: 1200, height: 1800, kind: "photo", alt: "A woman in a maroon embroidered kurta, seated on the grass", credit: "https://unsplash.com/photos/a-woman-sitting-on-the-ground-in-a-purple-dress-g6TAHSxHksA", hanger: false },
  "women-cover": { src: "/images/women-cover.webp", width: 1800, height: 1391, kind: "photo", alt: "Two women laughing together outdoors", credit: "https://unsplash.com/photos/woman-in-black-and-white-floral-dress-beside-woman-in-red-dress-k83qsiDlAb8", hanger: false },
  "women-lead": { src: "/images/women-lead.webp", width: 1200, height: 1800, kind: "photo", alt: "A woman in a printed teal and orange co-ord set, seated among flowers", credit: "https://unsplash.com/photos/woman-in-patterned-outfit-smiles-against-floral-background-a5Ow9rAf3ZI", hanger: false },
} as const satisfies Record<string, Photo>;

export type PhotoId = keyof typeof photos;

export function photo(id: PhotoId): Photo {
  return photos[id];
}
