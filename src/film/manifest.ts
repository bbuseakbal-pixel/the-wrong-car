// OTOMATİK ÜRETİLİR — scripts/film-manifest.mjs (npm run film:manifest)
export const IMAGE_FILES: Record<string, string> = {
  "s3_lot_wide": "film/s3_lot_wide.jpg"
};
export const CLIP_FILES: Record<string, string> = {
  "s1_aerial": "film/clips/s1_aerial.mp4",
  "s2_harry_enters": "film/clips/s2_harry_enters.mp4",
  "s3_spill": "film/clips/s3_spill.mp4"
};
export const CLIP_DURS: Record<string, number> = {
  "s1_aerial": 8,
  "s2_harry_enters": 8,
  "s3_spill": 8
};
export const VO_FILES: Record<string, string> = {};
