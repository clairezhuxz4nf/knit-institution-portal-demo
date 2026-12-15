import type { Campaign, ReviewStatus, Sharing, Theme } from "./types";

export const THEMES: Theme[] = [
  "Small businesses",
  "Family & home",
  "Displacement & change",
  "Food",
  "Festivals & community",
  "School & youth",
  "Work & labor",
];

/** One color per theme, used on tags, charts and map pins. */
export const THEME_COLORS: Record<Theme, string> = {
  "Small businesses": "#C08686",
  "Family & home": "#94B097",
  "Displacement & change": "#B8744F",
  Food: "#E3C27C",
  "Festivals & community": "#769FA3",
  "School & youth": "#8E7CB0",
  "Work & labor": "#8C6F5D",
};

export const REVIEW_LABELS: Record<ReviewStatus, string> = {
  new: "New",
  approved: "Approved",
  featured: "Featured",
  hidden: "Hidden",
};

export const SHARING_LABELS: Record<Sharing, string> = {
  community: "Shared with community",
  archive: "Archive only",
  private: "Private",
};

export const SHARING_HELP: Record<Sharing, string> = {
  community: "The contributor agreed to share it with the community and on public pages once approved.",
  archive: "The contributor shared it with your staff only. It never appears to other members or the public.",
  private: "Kept by the contributor. Not visible to your organization.",
};

export function duration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(seconds % 60).padStart(2, "0")}`;
}

export function hours(seconds: number): string {
  return (seconds / 3600).toFixed(1);
}

export function shortDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export type CampaignStatus = "Active" | "Upcoming" | "Ended";

export function campaignStatus(campaign: Campaign, today = new Date()): CampaignStatus {
  const day = today.toISOString().slice(0, 10);
  if (day < campaign.startsAt) return "Upcoming";
  if (day > campaign.endsAt) return "Ended";
  return "Active";
}

/** The link a QR code opens: the Knit app's join screen with the code filled in. */
export function joinLink(code: string): string {
  return `https://knitfamily.me/join/${code}`;
}

export function formatCode(code: string): string {
  return `${code.slice(0, 3)} ${code.slice(3)}`;
}
