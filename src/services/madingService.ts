import { mockMadingPosts } from "../data/mockContent";
import type { MadingCategory, MadingPost } from "../types";

const MADING_CATEGORIES = [
  "Agenda",
  "Kesempatan",
  "Prestasi",
  "Artikel",
] as const satisfies readonly MadingCategory[];

const CATEGORY_SLUGS: Record<MadingCategory, string> = {
  Agenda: "agenda",
  Kesempatan: "kesempatan",
  Prestasi: "prestasi",
  Artikel: "artikel",
};

const DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

const madingDateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

const jakartaDateKeyFormatter = new Intl.DateTimeFormat("en-US", {
  day: "2-digit",
  month: "2-digit",
  timeZone: "Asia/Jakarta",
  year: "numeric",
});

function parseDateOnly(value: string): Date {
  const match = DATE_ONLY_PATTERN.exec(value);
  if (!match) {
    throw new RangeError(`Invalid Mading date: ${value}`);
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const validationDate = new Date(Date.UTC(year, month - 1, day));
  if (
    validationDate.getUTCFullYear() !== year ||
    validationDate.getUTCMonth() !== month - 1 ||
    validationDate.getUTCDate() !== day
  ) {
    throw new RangeError(`Invalid Mading date: ${value}`);
  }

  return new Date(`${value}T00:00:00+07:00`);
}

function getJakartaDateKey(date: Date): string {
  if (Number.isNaN(date.getTime())) {
    throw new RangeError("Invalid date supplied for Mading deadline check.");
  }

  const parts: Record<string, string> = {};
  for (const part of jakartaDateKeyFormatter.formatToParts(date)) {
    parts[part.type] = part.value;
  }

  return `${parts.year}-${parts.month}-${parts.day}`;
}

function compareNewestFirst(left: MadingPost, right: MadingPost): number {
  const leftTime = Date.parse(left.publishedAt ?? left.createdAt);
  const rightTime = Date.parse(right.publishedAt ?? right.createdAt);
  if (!Number.isFinite(leftTime) || !Number.isFinite(rightTime)) {
    throw new RangeError("Mading posts must have valid publication timestamps.");
  }

  return rightTime - leftTime || left.id.localeCompare(right.id);
}

export function getMadingCategories(): MadingCategory[] {
  return [...MADING_CATEGORIES];
}

export function getMadingCategorySlug(category: MadingCategory): string {
  return CATEGORY_SLUGS[category];
}

export function getMadingCategoryFromSlug(
  slug: string,
): MadingCategory | undefined {
  return MADING_CATEGORIES.find(
    (category) => CATEGORY_SLUGS[category] === slug,
  );
}

export function getPublishedMadingPosts(): MadingPost[] {
  return mockMadingPosts
    .filter((post) => post.status === "published")
    .sort(compareNewestFirst);
}

export function getMadingPostsByCategory(
  category: MadingCategory,
): MadingPost[] {
  return getPublishedMadingPosts().filter(
    (post) => post.category === category,
  );
}

export function getMadingPostBySlug(
  slug: string,
): MadingPost | undefined {
  return getPublishedMadingPosts().find((post) => post.slug === slug);
}

export function getLatestMadingPostsPerCategory(
  limit = 3,
): { category: MadingCategory; posts: MadingPost[] }[] {
  const safeLimit = Math.max(0, Math.floor(limit));

  return getMadingCategories().map((category) => ({
    category,
    posts: getMadingPostsByCategory(category).slice(0, safeLimit),
  }));
}

export function formatMadingDate(value: string): string {
  const date = DATE_ONLY_PATTERN.test(value)
    ? parseDateOnly(value)
    : new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new RangeError(`Invalid Mading date: ${value}`);
  }

  return madingDateFormatter.format(date);
}

export function isMadingDeadlineExpired(
  deadline: string | undefined,
  now = new Date(),
): boolean {
  if (!deadline) {
    return false;
  }

  parseDateOnly(deadline);
  return getJakartaDateKey(now) > deadline;
}
