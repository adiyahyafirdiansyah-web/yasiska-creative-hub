import type {
  Creator,
  Work,
  WorkAssetRole,
} from "../types";
import {
  inMemoryWorkRepository,
  type WorkCategoryOption,
  type WorkRepository,
  type WorkWriteInput,
} from "./workRepository";

export type PublicWorkCreator = Creator & {
  contribution?: string;
};

export type PublicWorkItem = {
  work: Work;
  creators: PublicWorkCreator[];
};

export type PublicWorkCardItem = PublicWorkItem;

export type PublicCreatorProfile = Pick<
  Creator,
  "id" | "name" | "class" | "photo" | "bio" | "interests" | "portfolioUrl"
>;

export type WorkValidationIssue = {
  field: "title" | "categories" | "creators" | "assets";
  assetIndex?: number;
  message: string;
};

export class WorkValidationError extends Error {
  constructor(readonly issues: WorkValidationIssue[]) {
    super(issues.map((issue) => issue.message).join(" "));
    this.name = "WorkValidationError";
  }
}

const workAssetFormats = new Set([
  "image",
  "video",
  "audio",
  "document",
  "text",
  "link",
]);
const workAssetRoles = new Set(["cover", "final", "process", "attachment"]);

function isValidHttpUrl(value: string): boolean {
  const candidate = value.trim();
  if (!/^https?:\/\//i.test(candidate)) {
    return false;
  }

  try {
    const url = new URL(candidate);
    return (
      (url.protocol === "http:" || url.protocol === "https:") &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

export function validateWorkWriteInput(
  input: WorkWriteInput,
  repository: WorkRepository = inMemoryWorkRepository,
): WorkValidationIssue[] {
  const issues: WorkValidationIssue[] = [];
  const categories = repository.getCategories();
  const creators = repository.getCreators();

  if (!input.title.trim()) {
    issues.push({
      field: "title",
      message: "Judul Work wajib diisi.",
    });
  }
  if (input.categoryIds.length < 1 || input.categoryIds.length > 3) {
    issues.push({
      field: "categories",
      message: "Pilih satu sampai tiga kategori.",
    });
  } else if (new Set(input.categoryIds).size !== input.categoryIds.length) {
    issues.push({
      field: "categories",
      message: "Kategori Work tidak boleh duplikat.",
    });
  } else if (
    input.categoryIds.some(
      (categoryId) => !categories.some((category) => category.id === categoryId),
    )
  ) {
    issues.push({
      field: "categories",
      message: "Kategori yang dipilih tidak ditemukan.",
    });
  }

  if (input.creators.length < 1) {
    issues.push({
      field: "creators",
      message: "Pilih minimal satu Creator.",
    });
  } else if (
    new Set(input.creators.map((creator) => creator.creatorId)).size !==
    input.creators.length
  ) {
    issues.push({
      field: "creators",
      message: "Creator Work tidak boleh duplikat.",
    });
  } else if (
    input.creators.some(
      ({ creatorId }) => !creators.some((creator) => creator.id === creatorId),
    )
  ) {
    issues.push({
      field: "creators",
      message: "Creator yang dipilih tidak ditemukan.",
    });
  }

  if (input.assets.length < 1) {
    issues.push({
      field: "assets",
      message: "Work harus memiliki minimal satu WorkAsset.",
    });
  }

  let coverCount = 0;
  input.assets.forEach((asset, assetIndex) => {
    const assetPrefix = `Aset ${assetIndex + 1}: `;
    if (!workAssetFormats.has(asset.format)) {
      issues.push({
        field: "assets",
        assetIndex,
        message: `${assetPrefix}format tidak didukung.`,
      });
    }

    if (
      new Set(asset.roles).size !== asset.roles.length ||
      asset.roles.some((role) => !workAssetRoles.has(role))
    ) {
      issues.push({
        field: "assets",
        assetIndex,
        message: `${assetPrefix}role tidak valid atau duplikat.`,
      });
    }
    if (asset.roles.includes("cover")) {
      coverCount += 1;
    }

    if (typeof asset.source !== "string" || !asset.source.trim()) {
      issues.push({
        field: "assets",
        assetIndex,
        message:
          asset.format === "text"
            ? `${assetPrefix}isi teks wajib diisi.`
            : `${assetPrefix}URL source wajib diisi.`,
      });
      return;
    }

    if (asset.format === "text") {
      return;
    }
    if (!isValidHttpUrl(asset.source.trim())) {
      issues.push({
        field: "assets",
        assetIndex,
        message: `${assetPrefix}masukkan URL HTTP atau HTTPS yang valid tanpa kredensial.`,
      });
    }
  });

  if (coverCount > 1) {
    issues.push({
      field: "assets",
      message: "Work hanya boleh memiliki satu aset dengan role cover.",
    });
  }

  return issues;
}

function normalizeWorkWriteInput(input: WorkWriteInput): WorkWriteInput {
  return {
    ...input,
    title: input.title.trim(),
    description: input.description?.trim() || undefined,
    categoryIds: [...input.categoryIds],
    creators: input.creators.map((creator) => ({
      creatorId: creator.creatorId,
      contribution: creator.contribution?.trim() || undefined,
    })),
    assets: input.assets.map((asset, order) => ({
      ...asset,
      roles: [...asset.roles],
      title: asset.title?.trim() || undefined,
      source:
        asset.format === "text" || typeof asset.source !== "string"
          ? asset.source
          : asset.source.trim(),
      order: order + 1,
    })),
  };
}

function assertValidWorkInput(
  input: WorkWriteInput,
  repository: WorkRepository,
): WorkWriteInput {
  const issues = validateWorkWriteInput(input, repository);
  if (issues.length > 0) {
    throw new WorkValidationError(issues);
  }
  return normalizeWorkWriteInput(input);
}

function publicCreator(
  creator: Creator,
  contribution?: string,
): PublicWorkCreator {
  return {
    ...creator,
    interests: creator.interests ? [...creator.interests] : undefined,
    contribution,
  };
}

function readPublicWorks(repository: WorkRepository): PublicWorkItem[] {
  const works = repository.getWorks();
  const creators = repository.getCreators();
  const relations = repository.getWorkCreators();
  const worksById = new Map(works.map((work) => [work.id, work]));
  const creatorsById = new Map(creators.map((creator) => [creator.id, creator]));
  const relationIds = new Set<string>();
  const relationPairs = new Set<string>();
  const creatorsByWorkId = new Map<string, PublicWorkCreator[]>();

  if (worksById.size !== works.length) {
    throw new Error("Work IDs must be unique.");
  }
  if (creatorsById.size !== creators.length) {
    throw new Error("Creator IDs must be unique.");
  }

  for (const relation of relations) {
    if (relationIds.has(relation.id)) {
      throw new Error(`Duplicate WorkCreator ID: ${relation.id}`);
    }
    relationIds.add(relation.id);

    if (!worksById.has(relation.workId)) {
      throw new Error(`Missing Work for WorkCreator relation: ${relation.id}`);
    }

    const creator = creatorsById.get(relation.creatorId);
    if (!creator) {
      throw new Error(`Missing Creator for WorkCreator relation: ${relation.id}`);
    }

    const pair = `${relation.workId}\u0000${relation.creatorId}`;
    if (relationPairs.has(pair)) {
      throw new Error(
        `Duplicate Creator relationship for Work: ${relation.workId}`,
      );
    }
    relationPairs.add(pair);

    const workCreators = creatorsByWorkId.get(relation.workId) ?? [];
    workCreators.push(publicCreator(creator, relation.contribution));
    creatorsByWorkId.set(relation.workId, workCreators);
  }

  return works.map((work) => {
    const workCreators = creatorsByWorkId.get(work.id);
    if (!workCreators?.length) {
      throw new Error(`Work has no linked Creator: ${work.id}`);
    }
    return { work, creators: workCreators };
  });
}

function createdTime(work: Work): number {
  if (!work.createdAt) {
    return 0;
  }

  const timestamp = Date.parse(work.createdAt);
  if (!Number.isFinite(timestamp)) {
    throw new RangeError(`Invalid Work creation timestamp: ${work.id}`);
  }
  return timestamp;
}

function newestFirst(left: PublicWorkItem, right: PublicWorkItem): number {
  return (
    createdTime(right.work) - createdTime(left.work) ||
    left.work.id.localeCompare(right.work.id)
  );
}

export function getWorkCategories(
  repository: WorkRepository = inMemoryWorkRepository,
): WorkCategoryOption[] {
  return repository.getCategories().map((category) => ({ ...category }));
}

export function getWorkCategoryLabel(
  categoryId: string,
  repository: WorkRepository = inMemoryWorkRepository,
): string {
  const category = repository
    .getCategories()
    .find((item) => item.id === categoryId);
  if (!category) {
    throw new Error(`Unknown Work category ID: ${categoryId}`);
  }
  return category.label;
}

export function getWorkImageSource(
  work: Work,
  role: WorkAssetRole,
): string | undefined {
  const asset = work.assets.find(
    (item) =>
      item.roles.includes(role) &&
      item.format === "image" &&
      typeof item.source === "string",
  );
  return typeof asset?.source === "string" ? asset.source : undefined;
}

export function getPublicWorks(
  repository: WorkRepository = inMemoryWorkRepository,
): PublicWorkItem[] {
  return readPublicWorks(repository);
}

export function getNewestPublicWorks(
  repository: WorkRepository = inMemoryWorkRepository,
): PublicWorkItem[] {
  return getPublicWorks(repository).sort(newestFirst);
}

export function createWork(
  input: WorkWriteInput,
  repository: WorkRepository = inMemoryWorkRepository,
): PublicWorkItem {
  const normalizedInput = assertValidWorkInput(input, repository);
  const work = repository.createWork({
    ...normalizedInput,
    createdAt: normalizedInput.createdAt ?? new Date().toISOString(),
  });
  const item = getPublicWorkById(work.id, repository);
  if (!item) {
    throw new Error(`Created Work is unavailable: ${work.id}`);
  }
  return item;
}

export function updateWork(
  workId: string,
  input: WorkWriteInput,
  repository: WorkRepository = inMemoryWorkRepository,
): PublicWorkItem {
  if (!repository.getWorks().some((work) => work.id === workId)) {
    throw new Error(`Work not found: ${workId}`);
  }
  const work = repository.updateWork(
    workId,
    assertValidWorkInput(input, repository),
  );
  if (!work) {
    throw new Error(`Work not found: ${workId}`);
  }
  const item = getPublicWorkById(workId, repository);
  if (!item) {
    throw new Error(`Updated Work is unavailable: ${workId}`);
  }
  return item;
}

export function deleteWork(
  workId: string,
  repository: WorkRepository = inMemoryWorkRepository,
): void {
  if (!repository.deleteWork(workId)) {
    throw new Error(`Work not found: ${workId}`);
  }
}

export function getPublicCreators(
  repository: WorkRepository = inMemoryWorkRepository,
): PublicCreatorProfile[] {
  const works = readPublicWorks(repository);
  const creatorsWithPublicWorks = new Set(
    works.flatMap((item) => item.creators.map((creator) => creator.id)),
  );

  return repository
    .getCreators()
    .filter((creator) => creatorsWithPublicWorks.has(creator.id))
    .map((creator) => ({
      id: creator.id,
      name: creator.name,
      class: creator.class,
      photo: creator.photo,
      bio: creator.bio,
      interests: creator.interests ? [...creator.interests] : undefined,
      portfolioUrl: creator.portfolioUrl,
    }));
}

export function getPublicCreatorProfileById(
  creatorId: string,
  repository: WorkRepository = inMemoryWorkRepository,
): PublicCreatorProfile | undefined {
  const workUsesCreator = readPublicWorks(repository).some((item) =>
    item.creators.some((creator) => creator.id === creatorId),
  );
  if (!workUsesCreator) {
    return undefined;
  }

  return getPublicCreators(repository).find(
    (creator) => creator.id === creatorId,
  );
}

export function getPublicWorksByCreator(
  creatorId: string,
  repository: WorkRepository = inMemoryWorkRepository,
): PublicWorkCardItem[] {
  return readPublicWorks(repository).filter((item) =>
    item.creators.some((creator) => creator.id === creatorId),
  );
}

export function getPublicWorkById(
  workId: string,
  repository: WorkRepository = inMemoryWorkRepository,
): PublicWorkItem | undefined {
  return readPublicWorks(repository).find(({ work }) => work.id === workId);
}

export function getRelatedPublicWorks(
  currentWork: PublicWorkItem,
  repository: WorkRepository = inMemoryWorkRepository,
): PublicWorkCardItem[] {
  const currentCategories = new Set(currentWork.work.categoryIds);
  const currentCreatorIds = new Set(
    currentWork.creators.map((creator) => creator.id),
  );

  return readPublicWorks(repository)
    .filter(({ work }) => work.id !== currentWork.work.id)
    .sort((left, right) => {
      const leftCategoryOverlap = left.work.categoryIds.filter((categoryId) =>
        currentCategories.has(categoryId),
      ).length;
      const rightCategoryOverlap = right.work.categoryIds.filter((categoryId) =>
        currentCategories.has(categoryId),
      ).length;
      const leftCreatorOverlap = left.creators.filter((creator) =>
        currentCreatorIds.has(creator.id),
      ).length;
      const rightCreatorOverlap = right.creators.filter((creator) =>
        currentCreatorIds.has(creator.id),
      ).length;

      return (
        rightCategoryOverlap - leftCategoryOverlap ||
        rightCreatorOverlap - leftCreatorOverlap ||
        newestFirst(left, right)
      );
    })
    .slice(0, 3);
}
