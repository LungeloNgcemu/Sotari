/* ============================================================
   Sotari Foundation — Shared site content & data
   ============================================================ */

export const SITE = {
  name: 'Sotari Foundation',
  tagline: "Empowering Africa's Youth Through the Arts",
  founded: 2024,
  founder: 'Mbali Kubheka',
  email: 'info@kubhekalaw.co.za',
  phone: '083 288 2194',
  location: 'Nkandla, KwaZulu-Natal',
}

/**
 * Web3Forms access key — powers the Contact form's email delivery.
 *
 * SETUP (one-time, ~30 seconds, no account needed):
 *   1. Go to https://web3forms.com
 *   2. Enter the destination email: info@kubhekalaw.co.za
 *   3. Check that inbox and copy the "Access Key" they email you
 *   4. Paste it below in place of the placeholder (or set VITE_WEB3FORMS_KEY)
 *
 * Submissions are then emailed to info@kubhekalaw.co.za. Free up to 250/month.
 */
export const CONTACT_FORM_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || 'e2181b46-dfb4-4fb0-9e0e-dc5e64d50608'

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Films & Productions', to: '/films' },
  { label: 'Events', to: '/events' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
]

export const SOCIALS = [
  { label: 'Facebook', href: '#', icon: 'facebook' },
  { label: 'Instagram', href: '#', icon: 'instagram' },
  { label: 'YouTube', href: '#', icon: 'youtube' },
  { label: 'LinkedIn', href: '#', icon: 'linkedin' },
]

export interface Leader {
  name: string
  title: string
  bio: string
  initials: string
}

export const LEADERSHIP: Leader[] = [
  {
    name: 'Mbali Kubheka',
    title: 'Founder & Director',
    initials: 'MK',
    bio: 'Mbali founded Sotari Foundation in 2024 to turn raw youth talent into sustainable creative careers, growing it from KwaZulu-Natal into a movement reaching across Africa.',
  },
]

export interface Service {
  title: string
  blurb: string
  icon: string
}

export const SERVICES: Service[] = [
  {
    title: 'Skills Development',
    blurb:
      'Hands-on training in music, drama, performing arts and technical skills that turn raw talent into industry-ready craft.',
    icon: 'spark',
  },
  {
    title: 'Film Production',
    blurb:
      'Creating and producing films for television that showcase local talent, authentic stories and African heritage.',
    icon: 'film',
  },
  {
    title: 'Job Creation',
    blurb:
      'Partnering with broadcasters and local authorities to create hundreds of sustainable jobs across the arts sector.',
    icon: 'briefcase',
  },
  {
    title: 'Youth Empowerment Programs',
    blurb:
      'Workshops and mentorship programs that nurture confidence, leadership and lasting creative careers.',
    icon: 'users',
  },
]

export interface Film {
  title: string
  status: string
  logline: string
}

export const FILMS: Film[] = [
  {
    title: 'Echoes of Justice',
    status: 'Award-Winning',
    logline:
      'A gripping drama that follows a young community as it confronts injustice and finds its voice — produced entirely with emerging local talent.',
  },
  {
    title: 'Rhythm of the Street',
    status: 'Soon to Air on TV',
    logline:
      'A vibrant celebration of township music and dance, telling the story of dreamers who turn the streets into a stage.',
  },
]

export interface Stat {
  value: string
  label: string
}

export const STATS: Stat[] = [
  { value: '70+', label: 'Young talents in our database' },
  { value: '5', label: 'African countries reached' },
  { value: '2', label: 'Award-winning productions' },
  { value: '2024', label: 'Empowering youth since' },
]

export const COUNTRIES = [
  'South Africa',
  'Swaziland (Eswatini)',
  'Zimbabwe',
  'Mozambique',
  'Lesotho',
]

export const VISION =
  'To be a leading foundation in youth skills development through arts and entertainment, empowering young people across Africa to embrace their talents, celebrate their cultural heritage, and build sustainable careers.'

export const MISSION =
  'To equip young people with artistic and practical skills, nurture their creativity, and open doors to the film and television industries.'
