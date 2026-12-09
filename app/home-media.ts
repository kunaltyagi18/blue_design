import { innerPageMedia } from "./inner-page-media";

export const homePhotos = {
  living: "/media/home/about-living.webp",
  kitchen: innerPageMedia.kitchen.src,
  wardrobe: "/media/home/wardrobe.webp",
  crockery: "/media/home/crockery.webp",
  bathroom: "/media/home/nerul-bathroom.webp",
  balcony: "/media/home/balcony.webp",
  samples: innerPageMedia.studio.src,
  mediaWall: "/media/home/testimonial-living.webp",
} as const;

export const homeServiceImages: Partial<Record<string, string>> = {
  "modular-kitchen": homePhotos.kitchen,
  wardrobe: homePhotos.wardrobe,
  "crockery-unit": homePhotos.crockery,
};

export const homeProjectImages: Partial<Record<string, string>> = {
  "thane-family-residence": "/media/home/thane-living.webp",
  "powai-modern-apartment": "/media/home/powai-apartment.webp",
  "mulund-smart-kitchen": homePhotos.kitchen,
  "vasant-vihar-residence": "/media/home/vasant-vihar.webp",
  "navi-mumbai-bathroom-refresh": homePhotos.bathroom,
  "ghodbunder-premium-living": "/media/home/ghodbunder-living.webp",
  "kolshet-road-living-room": "/media/home/kolshet-living.webp",
};
