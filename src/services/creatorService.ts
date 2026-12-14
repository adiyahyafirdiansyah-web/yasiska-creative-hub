import type { Creator, Work } from "../types";
import {
  inMemoryWorkRepository,
  type CreatorWriteInput,
  type WorkRepository,
} from "./workRepository";

export type CreatorValidationIssue = {
  field: "name" | "portfolioUrl";
  message: string;
};

export type CreatorWorkReference = Pick<Work, "id" | "title">;

export class CreatorValidationError extends Error {
  constructor(readonly issues: CreatorValidationIssue[]) {
    super(issues.map((issue) => issue.message).join(" "));
    this.name = "CreatorValidationError";
  }
}

export class CreatorHasWorksError extends Error {
  constructor(readonly works: CreatorWorkReference[]) {
    super("Creator masih terhubung dengan Work dan tidak dapat dihapus.");
    this.name = "CreatorHasWorksError";
  }
}

function isValidHttpUrl(value: string): boolean {
  if (!/^https?:\/\//i.test(value)) {
    return false;
  }

  try {
    const url = new URL(value);
    return (
      (url.protocol === "http:" || url.protocol === "https:") &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

export function getCreators(
  repository: WorkRepository = inMemoryWorkRepository,
): Creator[] {
  return repository.getCreators().map((creator) => ({
    ...creator,
    interests: creator.interests ? [...creator.interests] : undefined,
  }));
}

export function getCreatorById(
  creatorId: string,
  repository: WorkRepository = inMemoryWorkRepository,
): Creator | undefined {
  const creator = repository
    .getCreators()
    .find((item) => item.id === creatorId);
  return creator
    ? {
        ...creator,
        interests: creator.interests ? [...creator.interests] : undefined,
      }
    : undefined;
}

export function getCreatorWorkReferences(
  creatorId: string,
  repository: WorkRepository = inMemoryWorkRepository,
): CreatorWorkReference[] {
  const worksById = new Map(
    repository.getWorks().map((work) => [work.id, work]),
  );

  return repository
    .getWorkCreators()
    .filter((relation) => relation.creatorId === creatorId)
    .map((relation) => {
      const work = worksById.get(relation.workId);
      if (!work) {
        throw new Error(
          `Missing Work for Creator relationship: ${relation.id}`,
        );
      }
      return { id: work.id, title: work.title };
    });
}

export function getCreatorValidationIssues(
  input: CreatorWriteInput,
): CreatorValidationIssue[] {
  const issues: CreatorValidationIssue[] = [];

  if (!input.name.trim()) {
    issues.push({
      field: "name",
      message: "Nama Creator wajib diisi.",
    });
  }

  const portfolioUrl = input.portfolioUrl?.trim();
  if (portfolioUrl && !isValidHttpUrl(portfolioUrl)) {
    issues.push({
      field: "portfolioUrl",
      message: "Tautan portofolio harus berupa URL HTTP atau HTTPS yang valid.",
    });
  }

  return issues;
}

function normalizeCreatorInput(input: CreatorWriteInput): CreatorWriteInput {
  const interests = input.interests
    ?.map((interest) => interest.trim())
    .filter(Boolean);

  return {
    name: input.name.trim(),
    class: input.class?.trim() || undefined,
    photo: input.photo?.trim() || undefined,
    bio: input.bio?.trim() || undefined,
    interests: interests?.length ? interests : undefined,
    portfolioUrl: input.portfolioUrl?.trim() || undefined,
  };
}

function assertValidCreatorInput(input: CreatorWriteInput): CreatorWriteInput {
  const issues = getCreatorValidationIssues(input);
  if (issues.length > 0) {
    throw new CreatorValidationError(issues);
  }
  return normalizeCreatorInput(input);
}

export function createCreator(
  input: CreatorWriteInput,
  repository: WorkRepository = inMemoryWorkRepository,
): Creator {
  return repository.createCreator(assertValidCreatorInput(input));
}

export function updateCreator(
  creatorId: string,
  input: CreatorWriteInput,
  repository: WorkRepository = inMemoryWorkRepository,
): Creator {
  if (!getCreatorById(creatorId, repository)) {
    throw new Error(`Creator tidak ditemukan: ${creatorId}`);
  }

  const creator = repository.updateCreator(
    creatorId,
    assertValidCreatorInput(input),
  );
  if (!creator) {
    throw new Error(`Creator tidak ditemukan: ${creatorId}`);
  }
  return creator;
}

export function deleteCreator(
  creatorId: string,
  repository: WorkRepository = inMemoryWorkRepository,
): void {
  if (!getCreatorById(creatorId, repository)) {
    throw new Error(`Creator tidak ditemukan: ${creatorId}`);
  }

  const works = getCreatorWorkReferences(creatorId, repository);
  if (works.length > 0) {
    throw new CreatorHasWorksError(works);
  }
  if (!repository.deleteCreator(creatorId)) {
    throw new Error(`Creator tidak ditemukan: ${creatorId}`);
  }
}
