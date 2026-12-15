// The portal's data model. Phase 0 fills it from sample data; Phase 3 will
// load the same shapes from Supabase. See docs/ORGANIZATION_SPACES_PLAN.md.

export type ReviewStatus = "new" | "approved" | "featured" | "hidden";

/** Chosen by the contributor when they submit. */
export type Sharing = "community" | "archive" | "private";

export type Theme =
  | "Small businesses"
  | "Family & home"
  | "Displacement & change"
  | "Food"
  | "Festivals & community"
  | "School & youth"
  | "Work & labor";

export type Era = "1950s" | "1960s" | "1970s" | "1980s" | "1990s" | "2000s" | "2010s" | "2020s";

export type Language = "Cantonese" | "Toishanese" | "Mandarin" | "English";

export interface Organization {
  name: string;
  shortName: string;
  spaceName: string;
  plan: string;
  accessUntil: string;
  staff: Array<{ name: string; email: string; role: "Owner" | "Curator" | "Viewer" }>;
}

export interface Place {
  id: string;
  name: string;
  nameZh: string;
  lat: number;
  lng: number;
  note: string;
}

export interface Contributor {
  id: string;
  name: string;
  nameZh?: string;
  ageRange: string;
  language: Language;
  joinedVia: "Join code" | "QR code" | "Recorded by volunteer";
  joinedAt: string;
  /** Who recorded with them, when someone else held the phone. */
  recordedBy?: string;
}

export interface Campaign {
  id: string;
  title: string;
  titleZh: string;
  description: string;
  startsAt: string;
  endsAt: string;
  joinCode: string;
  prompts: string[];
  goal: number;
}

export interface Story {
  id: string;
  title: string;
  titleZh: string;
  /** One or two sentences, for lists, search and export. */
  summary: string;
  summaryZh: string;
  /** The full story in the contributor's voice, one string per paragraph. */
  body: string[];
  bodyZh: string[];
  /** A short excerpt of the original-language transcript. */
  excerpt: string;
  language: Language;
  contributorId: string;
  placeId: string;
  era: Era;
  themes: Theme[];
  campaignId: string;
  recordedAt: string;
  durationSeconds: number;
  sharing: Sharing;
  review: ReviewStatus;
  /** URL of the story's photo. Sample stories use placeholder illustrations. */
  photo: string;
}
