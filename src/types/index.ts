export type UserRole = "admin";

export type AdminAccount = {
  id: string;
  displayName: string;
};

export type Creator = {
  id: string;
  name: string;
  class?: string;
  photo?: string;
  bio?: string;
  interests?: string[];
  portfolioUrl?: string;
};

export type WorkCategoryId = string;

export type WorkAssetFormat =
  | "image"
  | "video"
  | "audio"
  | "document"
  | "text"
  | "link";

export type WorkAssetRole = "cover" | "final" | "process" | "attachment";

export type AssetSource = unknown;

export type WorkAsset = {
  id: string;
  workId: string;
  roles: WorkAssetRole[];
  format: WorkAssetFormat;
  title?: string;
  source: AssetSource;
  order: number;
};

export type WorkCreator = {
  id: string;
  workId: string;
  creatorId: string;
  contribution?: string;
};

export type Work = {
  id: string;
  title: string;
  description?: string;
  createdAt?: string;
  categoryIds: WorkCategoryId[];
  assets: WorkAsset[];
};

export type MadingCategory = "Agenda" | "Kesempatan" | "Prestasi" | "Artikel";

export type MadingStatus = "draft" | "published" | "archived";

export type MadingPost = {
  id: string;
  slug: string;
  title: string;
  category: MadingCategory;
  content: string;
  coverImage?: string;
  status: MadingStatus;
  authorId: string;
  deadline?: string;
  eventDate?: string;
  eventTime?: string;
  location?: string;
  organizer?: string;
  registrationUrl?: string;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
};
