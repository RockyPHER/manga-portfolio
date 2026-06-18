export type MangaFrameVariant =
  | "default"
  | "softIrregular"
  | "tiltedLeft"
  | "tiltedRight"
  | "wideLandscape"
  | "verticalSide"
  | "card";

export const mangaFramePaths: Record<MangaFrameVariant, [string, string]> = {
  default: [
    "M0.7 1.2 L99.2 0.4 L99.6 98.8 L0.3 99.3 Z",
    "M0.2 0.7 L99.5 1.1 L99.1 99.4 L0.8 98.7 Z",
  ],

  softIrregular: [
    "M0.5 0.8 L99.3 0.7 L99.1 99.2 L0.7 98.9 Z",
    "M0.9 0.4 L98.9 1.1 L99.5 98.7 L0.3 99.4 Z",
  ],

  tiltedLeft: [
    "M1.1 0.3 L99.4 1.2 L98.8 99.1 L0.4 98.5 Z",
    "M0.5 1.1 L98.9 0.6 L99.5 98.4 L1 99.3 Z",
  ],

  tiltedRight: [
    "M0.3 1 L98.7 0.4 L99.6 99.2 L0.8 98.6 Z",
    "M1 0.4 L99.2 1.1 L98.8 98.7 L0.2 99.4 Z",
  ],

  wideLandscape: [
    "M0.2 2 L99.6 0.5 L99.1 98.4 L0.5 99.1 Z",
    "M0.8 1.1 L99 1.6 L99.7 97.9 L0.1 98.7 Z",
  ],

  verticalSide: [
    "M1.3 0.4 L98.8 0.9 L99.2 99.4 L0.6 98.9 Z",
    "M0.4 1.2 L99.5 0.3 L98.6 98.6 L1.1 99.5 Z",
  ],

  card: ["M0.8 0.6 L99.1 0.9 L98.9 99.3 L0.5 98.8 Z", "M0.2 1.1 L99.5 0.4 L99.2 98.6 L1.1 99.5 Z"],
};
