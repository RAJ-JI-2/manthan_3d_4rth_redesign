/** Shared content types for the Saatvik Jyotish chamber. */

export interface Copy {
  year: string;
  email: string;
  address: string;
  eyebrow: string;
  whatsapp: string;
  hero_title: string;
  hero_byline: string;
  hero_italic: string;
  footer_blurb: string;
  skeptic_body: string;
  chamber_intro: string;
  consult_intro: string;
  google_rating: string;
  lineage_quote: string;
  phone_display: string;
  whatsapp_text: string;
  skeptic_kicker: string;
  credentials_title: string;
  credentials_kicker: string;
  google_review_count: string;
}

export interface Faq {
  id: number;
  sort: number;
  question: string;
  answer: string;
}

export interface Hub {
  id: number;
  sort: number;
  x: number;
  y: number;
  kind: string;
  name: string;
  kicker: string;
  address: string;
  note: string;
  days: string;
}

export interface Stat {
  id: number;
  sort: number;
  mark: string | null;
  label: string;
  value: string;
  detail: string;
  numeral: string;
}

export interface Region {
  id: number;
  sort: number;
  label: string;
}

export interface Episode {
  id: number;
  sort: number;
  forum: string;
  image: string;
  title: string;
  summary: string;
  duration: string;
  transcript: string;
}

export interface Assurance {
  id: number;
  sort: number;
  line1: string;
  line2: string;
  percent: string;
}

export interface Milestone {
  id: number;
  sort: number;
  year: number;
  nadi_label: string;
  nadi_body: string;
  palm_label: string;
  palm_body: string;
  numero_label: string;
  numero_body: string;
  result_title: string;
  result_note: string;
}

export interface Comparison {
  id: number;
  sort: number;
  side: "trap" | "method" | string;
  title: string;
  body: string;
}

export interface TrustPoint {
  id: number;
  sort: number;
  numeral: string;
  title: string;
  detail: string;
}

export interface LineageFact {
  id: number;
  sort: number;
  text: string;
}

export interface SpecSection {
  id: number;
  sort: number;
  numeral: string;
  title: string;
  body: string;
}

export interface ConsultingPackage {
  id: number;
  sort: number;
  slug: string;
  name: string;
  duration_label: string;
  duration_mins: number;
  tagline: string;
  price_inr: number;
  price_usd: number;
  audience: string;
  includes: string[];
  flagship: boolean;
  /** Optional eyebrow line rendered above the flagship tag. */
  kicker?: string;
  /** Optional line rendered under the price instead of the refund note. */
  note?: string;
}

export interface LedgerEntry {
  public_label: string;
  status: string;
  mode: string;
  preferred_date: string;
}

/** The full payload of `/api/site.json`, handed to pages through the router outlet. */
export interface SiteContext {
  copy: Copy;
  faqs: Faq[];
  hubs: Hub[];
  stats: Stat[];
  regions: Region[];
  episodes: Episode[];
  assurances: Assurance[];
  milestones: Milestone[];
  comparisons: Comparison[];
  trust_points: TrustPoint[];
  lineage_facts: LineageFact[];
  spec_sections: SpecSection[];
  packages: ConsultingPackage[];
  ledger: LedgerEntry[];
  ledger_count: number;
}

/** One card of the method archive at `/assets`. */
export interface Asset {
  id: number;
  code: string;
  title: string;
  category: "Nadi" | "Numerology" | "Palmistry" | "Method" | string;
  summary: string;
  body: string;
  image: string;
  featured: boolean;
  sort: number;
}

export interface Review {
  id: number;
  author: string;
  initials: string;
  rating: number;
  relative_time: string;
  body: string;
  sort: number;
}

export interface ReviewsFeed {
  rating: string;
  count: string;
  reviews: Review[];
}

/** A reserved sitting as returned by `/api/bookings`. */
export interface Sitting {
  reference: string;
  email: string;
  full_name: string;
  package_name: string;
  amount: number;
  currency: string;
  status: string;
  birth_date: string;
  birth_place: string;
  birth_time: string;
  palm_url: string;
  preferred_date: string;
  phone: string;
  focus: string;
  notes: string;
}
