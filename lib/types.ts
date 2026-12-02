export type ReleaseType = "film" | "single";

export interface PlatformLink {
  id: string;
  label: string;
  url: string;
  icon: string;
}

export interface Credit {
  id: string;
  role: string;
  name: string;
  initials: string;
  accent?: "primary" | "secondary";
  url?: string;
}

export interface ReleaseSpecs {
  aspectRatio?: string;
  audioMaster?: string;
  tempoOrKey?: string;
  colorSpace?: string;
  lufs?: string;
}

export interface Release {
  id: string;
  slug: string;
  title: string;
  type: ReleaseType;
  date: string;
  duration: string;
  formatSpec: string;
  logline: string;
  coverUrl: string;
  trailerPosterUrl: string;
  trailerEmbedUrl: string;
  audioUrl: string;
  trackTitle: string;
  trackMeta: string;
  platformLinks: PlatformLink[];
  credits: Credit[];
  tools: string[];
  specs: ReleaseSpecs;
  directorNote: string;
  createdAt: string;
  updatedAt: string;
  seed?: boolean;
}
