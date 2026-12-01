import { ImageRegistry } from "@/types";

/**
 * Strongly typed registry of local portfolio image assets.
 * All dimensions, formats, and alpha channels were verified directly from the source PNG headers.
 * Note: Dark areas are solid opaque RGB pixels (#000000 / deep tones), NOT an alpha channel.
 */
export const IMAGES: ImageRegistry = {
  HERO_SCENE: {
    src: "/images/hero-scene.png",
    alt: "Neon Developer Portfolio Hero Scene featuring glowing ultrawide monitors and workspace",
    width: 1672,
    height: 941,
    aspectRatio: 1672 / 941,
    format: "png",
    hasAlpha: false,
    notes: "Opaque RGB truecolor; rich dark background suitable for hero backdrop and blending",
  },
  FLOATING_WORKSPACE: {
    src: "/images/floating-workspace.png",
    alt: "Floating Neon Developer Workspace platform with holographic displays and futuristic desk",
    width: 1672,
    height: 941,
    aspectRatio: 1672 / 941,
    format: "png",
    hasAlpha: false,
    notes: "Opaque RGB truecolor; cosmic void background",
  },
  FLOATING_WORKSPACE_TRANSPARENT: {
    src: "/images/floating-workspace-transparent.png",
    alt: "Floating Neon Developer Workspace cutout with transparent background",
    width: 666,
    height: 375,
    aspectRatio: 666 / 375,
    format: "png",
    hasAlpha: true,
    notes: "True alpha channel transparent PNG cutout of the developer workspace house",
  },
  PORTFOLIO_REFERENCE: {
    src: "/images/portfolio-reference.png",
    alt: "Neon Full Stack Developer Portfolio Journey with vertical holographic roadmap",
    width: 1024,
    height: 1536,
    aspectRatio: 1024 / 1536,
    format: "png",
    hasAlpha: false,
    notes: "Opaque RGB truecolor; vertical portrait aspect ratio (~2:3)",
  },
  MOUNTAIN_BACKGROUND: {
    src: "/images/mountain-background.png",
    alt: "Starlit Planetary Mountain Dreamscape with celestial bodies and neon ambient lighting",
    width: 1671,
    height: 941,
    aspectRatio: 1671 / 941,
    format: "png",
    hasAlpha: false,
    notes: "Opaque RGB truecolor; scenic atmospheric backdrop for lower sections",
  },
  STARLIT_MOUNTAIN_DREAMSCAPE: {
    src: "/images/starlit-mountain-dreamscape.png",
    alt: "Starlit Planetary Mountain Dreamscape original background image",
    width: 1671,
    height: 941,
    aspectRatio: 1671 / 941,
    format: "png",
    hasAlpha: false,
    notes: "Original high-res background image for hero section",
  },
} as const;

export type ImageKey = keyof typeof IMAGES;

