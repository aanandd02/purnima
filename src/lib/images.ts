import { withBasePath } from "@/lib/utils";

export interface ImageData {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

const rawImages: ImageData[] = [
  {
    src: "/images/purnima-1.webp",
    alt: "Purnima - A radiant moment",
    caption: "Beauty beyond words.",
    width: 720,
    height: 1280,
  },
  {
    src: "/images/purnima-2.webp",
    alt: "Purnima - A beautiful smile",
    caption: "A smile worth remembering forever.",
    width: 720,
    height: 1280,
  },
  {
    src: "/images/purnima-3.webp",
    alt: "Purnima - Graceful presence",
    caption: "Grace in every frame.",
    width: 720,
    height: 1280,
  },
  {
    src: "/images/purnima-4.webp",
    alt: "Purnima - Pure elegance",
    caption: "The moment that stole my heart.",
    width: 720,
    height: 1280,
  },
  {
    src: "/images/purnima-5.webp",
    alt: "Purnima - Cherished memory",
    caption: "Some memories deserve forever.",
    width: 1080,
    height: 485,
  },
  {
    src: "/images/purnima-6.webp",
    alt: "Purnima - Timeless beauty",
    caption: "Timeless beauty, endless love.",
    width: 810,
    height: 1440,
  },
  {
    src: "/images/purnima-7.webp",
    alt: "Purnima - Joyful moment",
    caption: "Joy looks beautiful on you.",
    width: 810,
    height: 1440,
  },
  {
    src: "/images/purnima-8.webp",
    alt: "Purnima - Serene smile",
    caption: "Serenity in a single glance.",
    width: 719,
    height: 1280,
  },
  {
    src: "/images/purnima-9.webp",
    alt: "Purnima - Captivating look",
    caption: "A look that speaks a thousand words.",
    width: 720,
    height: 1280,
  },
  {
    src: "/images/purnima-10.webp",
    alt: "Purnima - Golden hour",
    caption: "Every light finds its way to you.",
    width: 960,
    height: 1280,
  },
  {
    src: "/images/purnima-11.webp",
    alt: "Purnima - Dreamy portrait",
    caption: "Dreams look just like you.",
    width: 810,
    height: 1440,
  },
  {
    src: "/images/purnima-12.webp",
    alt: "Purnima - Precious moment",
    caption: "A moment I will treasure forever.",
    width: 720,
    height: 1280,
  },
  {
    src: "/images/purnima-13.webp",
    alt: "Purnima - Enchanting beauty",
    caption: "Enchanting in every way.",
    width: 720,
    height: 1280,
  },
  {
    src: "/images/purnima-14.webp",
    alt: "Purnima - Radiant glow",
    caption: "Your glow outshines the stars.",
    width: 810,
    height: 1440,
  },
  {
    src: "/images/purnima-15.webp",
    alt: "Purnima - Heartfelt smile",
    caption: "The smile that lights up my world.",
    width: 720,
    height: 1280,
  },
  {
    src: "/images/purnima-16.webp",
    alt: "Purnima - Elegant moment",
    caption: "Elegance personified.",
    width: 648,
    height: 1440,
  },
  {
    src: "/images/purnima-17.webp",
    alt: "Purnima - Beautiful memory",
    caption: "A memory painted with love.",
    width: 979,
    height: 1440,
  },
  {
    src: "/images/purnima-18.webp",
    alt: "Purnima - Forever beautiful",
    caption: "Forever isn't long enough with you.",
    width: 648,
    height: 1440,
  },
];

export const allImages: ImageData[] = rawImages.map((image) => ({
  ...image,
  src: withBasePath(image.src),
}));

// Images for Hero section (Photo 11 - Saree photo)
export const heroImage = allImages[10];

// Background floating images for Hero section (Photo 17 and Photo 12)
export const heroLeftImage = allImages[16];
export const heroRightImage = allImages[11];

// Images for Timeline section
export const timelineImages = [
  allImages[2],
  allImages[5],
  allImages[8],
  allImages[11],
  allImages[14],
  allImages[17],
  allImages[6],
];
