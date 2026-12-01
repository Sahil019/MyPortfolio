export interface ImageAssetMeta {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectRatio: number;
  format: 'png';
  hasAlpha: boolean;
  notes: string;
}

export type ImageAssetKey =
  | 'HERO_SCENE'
  | 'FLOATING_WORKSPACE'
  | 'FLOATING_WORKSPACE_TRANSPARENT'
  | 'PORTFOLIO_REFERENCE'
  | 'MOUNTAIN_BACKGROUND'
  | 'STARLIT_MOUNTAIN_DREAMSCAPE';

export type ImageRegistry = Record<ImageAssetKey, ImageAssetMeta>;

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface SectionMeta {
  id: string;
  title: string;
  subtitle?: string;
}

