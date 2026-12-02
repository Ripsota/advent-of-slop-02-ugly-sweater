export type MovieThemeId =
  | 'home-alone'
  | 'die-hard'
  | 'grinch'
  | 'the-holiday'
  | 'love-actually';

export type BandSlotId = 'yoke' | 'chest' | 'waist' | 'sleeves';

export interface YarnPalette {
  id: string;
  name: string;
  base: string;
  trim: string;
  stripe: string;
  accent: string;
  light: string;
}

export interface CharacterPattern {
  id: string;
  name: string;
  subtitle: string;
  /** Each string is a row of characters; '.' means transparent (uses sweater base color). */
  grid: string[];
  /** Maps grid characters (e.g. '1', '2', '3', '4') to hex yarn colors. */
  colors: Record<string, string>;
  /** Snappy comment from the guide when this pattern is added. */
  quip: string;
}

export interface DecorationDef {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  defaultScale: number;
  /** Snappy comment from the guide when this decoration is placed. */
  quip: string;
}

export interface PlacedDecoration {
  uid: string;
  defId: string;
  /** Normalized coordinates relative to the sweater canvas (0..1). */
  x: number;
  y: number;
  scale: number;
  rotation: number;
  /** Optional variant index (e.g. cycling cue card messages). */
  variant: number;
}

export interface GuideProfile {
  characterName: string;
  roleTitle: string;
  intro: string;
  instructions: {
    needPattern: string;
    needDecoration: string;
    readyToShine: string;
  };
  onLightsOn: string;
  onLightsOff: string;
  onPomPomsOn: string;
  onTinselOn: string;
  onRandomize: string;
  onExport: string;
  roasts: string[];
}

export interface MovieTheme {
  id: MovieThemeId;
  title: string;
  year: number;
  tagline: string;
  badgeColor: string;
  palettes: YarnPalette[];
  patterns: CharacterPattern[];
  decorations: DecorationDef[];
  guide: GuideProfile;
}

export interface SweaterState {
  themeId: MovieThemeId | null;
  paletteIndex: number;
  bands: Record<BandSlotId, string | null>;
  decorations: PlacedDecoration[];
  selectedUid: string | null;
  lightsOn: boolean;
  pomPomsOn: boolean;
  tinselOn: boolean;
  snowOn: boolean;
  uglyTitle: string;
}
