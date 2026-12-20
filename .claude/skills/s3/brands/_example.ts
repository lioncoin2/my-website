// One file per brand: copy to brands/<brand-slug>.ts, fill it in, then copy it over
// the template's src/brand.ts when starting a video for that brand.
// Keep only facts the owner confirmed. Claims flags stay false until confirmed.
export const BRAND = {
  name: 'BRAND NAME',          // as it should appear on screen
  handle: '@handle',
  phone: '07XXXXXXXXX',        // shown LTR automatically
  // Confirmed claims only. Each flag turns a scene/line on in the template.
  guarantee: false,
};
// Palette: 2 main tones that alternate per scene + 1 accent for highlight boxes.
export const C = {
  wine: '#5a0f22', wineDark: '#3a0714', wineLight: '#7e1a33',
  cream: '#efe5d6', beige: '#e4d8c6', ink: '#5a0f22',
};
// Not read by code; notes for whoever writes the script and picks assets.
export const NOTES = {
  fonts: 'Lalezar (headlines), Cairo (body) via @fontsource',
  logo: 'public/brand/logo.png (transparent PNG) — ask the owner for it',
  voice: 'ElevenLabs voice name/id the owner approved, dialect, speed',
  audience: 'who buys, city/country, dialect',
  tone: 'e.g. confident, warm, no exaggeration',
  never: 'words, claims or visuals the owner does not want',
};
