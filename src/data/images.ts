/* ============================================================
   Sotari Foundation — Curated image assignments
   All paths are served from /public. Edit here to re-assign
   imagery site-wide without touching component markup.
   ============================================================ */

const G = '/gallery'

/** Full-width page hero banners */
export const HERO = {
  home: `${G}/event-one/DSC_4524.jpg`,
  about: `${G}/event-one/DSC_4485.jpg`,
  services: `${G}/event-one/DSC_4604.jpg`,
  films: `${G}/event-one/DSC_4744.jpg`,
  gallery: `${G}/event-one/DSC_4568.jpg`,
  contact: `${G}/event-one/DSC_4631.jpg`,
}

/** Founder / leadership portraits */
export const FOUNDERS = {
  mbali: '/founder/mbali-portrait.jpeg',
  mbaliFull: '/founder/mbali-full.jpeg',
  // No photo supplied yet for the co-founder — rendered as a monogram placeholder.
  sphakamiso: '',
}

/** Home page */
export const HOME = {
  aboutSnapshot: `${G}/event-two/DSC_4452.jpg`,
  ctaBackground: `${G}/event-one/DSC_4811.jpg`,
  galleryPreview: [
    `${G}/event-two/DSC_4400.jpg`,
    `${G}/event-two/DSC_4429.jpg`,
    `${G}/event-two/DSC_4500.jpg`,
    `${G}/event-two/DSC_4542.jpg`,
    `${G}/event-one/DSC_4654.jpg`,
    `${G}/event-one/DSC_4695.jpg`,
    `${G}/event-three/2025111309392891.jpg`,
    `${G}/event-three/2025111310154685.jpg`,
    `${G}/event-two/DSC_4675.jpg`,
  ],
}

/** Service imagery — keyed by service title for stable matching */
export const SERVICE_IMAGES: Record<string, string> = {
  'Skills Development': `${G}/event-two/DSC_4439.jpg`,
  'Film Production': `${G}/event-one/DSC_4757.jpg`,
  'Job Creation': `${G}/event-two/DSC_4611.jpg`,
  'Youth Empowerment Programs': `${G}/event-two/DSC_4666.jpg`,
}

/** Film stills — keyed by film title */
export const FILM_IMAGES: Record<string, string> = {
  'Echoes of Justice': `${G}/event-one/DSC_4794.jpg`,
  'Rhythm of the Street': `${G}/event-one/DSC_4766.jpg`,
}

/** Behind-the-scenes grid on the Films page */
export const BEHIND_SCENES = [
  `${G}/event-two/DSC_4628.jpg`,
  `${G}/event-one/DSC_4705.jpg`,
  `${G}/event-three/2025111310200072.jpg`,
]

/** About page */
export const ABOUT = {
  story: `${G}/event-two/DSC_4500.jpg`,
  impact: `${G}/event-one/DSC_4729.jpg`,
}

/** Region imagery — keyed by country label */
export const REGION_IMAGES: Record<string, string> = {
  'South Africa': `${G}/event-two/DSC_4414.jpg`,
  'Swaziland (Eswatini)': `${G}/event-two/DSC_4447.jpg`,
  Zimbabwe: `${G}/event-two/DSC_4506.jpg`,
  Mozambique: `${G}/event-two/DSC_4573.jpg`,
  Lesotho: `${G}/event-two/DSC_4624.jpg`,
}

/** Contact page */
export const CONTACT = {
  beside: `${G}/event-two/DSC_4486.jpg`,
}
