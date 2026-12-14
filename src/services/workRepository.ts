import {
  mockCreators,
  mockWorkCategories,
  mockWorkCreators,
  mockWorks,
} from "../data/mockContent";
import type {
  AssetSource,
  Creator,
  Work,
  WorkAsset,
  WorkAssetFormat,
  WorkAssetRole,
  WorkCategoryId,
  WorkCreator,
} from "../types";

export type WorkCategoryOption = {
  id: WorkCategoryId;
  label: string;
};

export type WorkAssetWriteInput = {
  id?: string;
  roles: WorkAssetRole[];
  format: WorkAssetFormat;
  title?: string;
  source: AssetSource;
  order: number;
};

export type WorkCreatorWriteInput = {
  creatorId: string;
  contribution?: string;
};

export type WorkWriteInput = Pick<
  Work,
  "title" | "description" | "createdAt" | "categoryIds"
> & {
  assets: WorkAssetWriteInput[];
  creators: WorkCreatorWriteInput[];
};

export type CreatorWriteInput = Omit<Creator, "id">;

export interface WorkRepository {
  getCreators(): readonly Creator[];
  getWorks(): readonly Work[];
  getWorkCreators(): readonly WorkCreator[];
  getCategories(): readonly WorkCategoryOption[];
  createCreator(input: CreatorWriteInput): Creator;
  updateCreator(creatorId: string, input: CreatorWriteInput): Creator | undefined;
  deleteCreator(creatorId: string): boolean;
  createWork(input: WorkWriteInput): Work;
  updateWork(workId: string, input: WorkWriteInput): Work | undefined;
  deleteWork(workId: string): boolean;
}

function cloneCreator(creator: Creator): Creator {
  return {
    ...creator,
    interests: creator.interests ? [...creator.interests] : undefined,
  };
}

const creators = mockCreators.map(cloneCreator);
const works = mockWorks.map(cloneWork);
const workCreators = mockWorkCreators.map((relation) => ({ ...relation }));
const categories = mockWorkCategories.map((category) => ({ ...category }));
let generatedIdSequence = 0;

function cloneWork(work: Work): Work {
  return {
    ...work,
    categoryIds: [...work.categoryIds],
    assets: work.assets.map((asset) => ({
      ...asset,
      roles: [...asset.roles],
    })),
  };
}

function createUniqueId(prefix: string, existingIds: Iterable<string>): string {
  const usedIds = new Set(existingIds);
  let id = "";

  do {
    generatedIdSequence += 1;
    id = `${prefix}-${Date.now().toString(36)}-${generatedIdSequence.toString(36)}`;
  } while (usedIds.has(id));

  return id;
}

function allAssetIds(): string[] {
  return works.flatMap((work) => work.assets.map((asset) => asset.id));
}

function assertWorkReferences(input: WorkWriteInput, currentWorkId?: string) {
  if (!input.title.trim()) {
    throw new Error("Judul Work wajib diisi.");
  }
  if (input.categoryIds.length < 1 || input.categoryIds.length > 3) {
    throw new Error("Work harus memiliki satu sampai tiga kategori.");
  }
  if (new Set(input.categoryIds).size !== input.categoryIds.length) {
    throw new Error("Kategori Work tidak boleh duplikat.");
  }
  if (input.categoryIds.some((id) => !categories.some((item) => item.id === id))) {
    throw new Error("Kategori Work tidak ditemukan.");
  }
  if (input.creators.length < 1) {
    throw new Error("Pilih minimal satu Creator.");
  }
  if (new Set(input.creators.map((creator) => creator.creatorId)).size !== input.creators.length) {
    throw new Error("Creator Work tidak boleh duplikat.");
  }
  if (
    input.creators.some(
      ({ creatorId }) => !creators.some((creator) => creator.id === creatorId),
    )
  ) {
    throw new Error("Creator Work tidak ditemukan.");
  }
  if (input.assets.length < 1) {
    throw new Error("Work harus memiliki minimal satu WorkAsset.");
  }
  if (
    input.assets.reduce(
      (count, asset) => count + Number(asset.roles.includes("cover")),
      0,
    ) > 1
  ) {
    throw new Error("Work hanya boleh memiliki satu aset dengan role cover.");
  }

  const currentAssetIds = new Set(
    works
      .find((work) => work.id === currentWorkId)
      ?.assets.map((asset) => asset.id) ?? [],
  );
  const assetIds = new Set<string>();
  const existingAssetIds = new Set(allAssetIds());
  for (const asset of input.assets) {
    if (asset.id && assetIds.has(asset.id)) {
      throw new Error(`WorkAsset ID duplikat: ${asset.id}`);
    }
    if (
      asset.id &&
      existingAssetIds.has(asset.id) &&
      !currentAssetIds.has(asset.id)
    ) {
      throw new Error(`WorkAsset sudah digunakan Work lain: ${asset.id}`);
    }
    if (asset.id) {
      assetIds.add(asset.id);
    }
  }
}

function prepareWork(
  workId: string,
  input: WorkWriteInput,
  currentWork?: Work,
): Work {
  const existingAssetIds = new Set(allAssetIds());
  const assets: WorkAsset[] = input.assets.map((asset) => {
    const id =
      asset.id ??
      createUniqueId("asset", [
        ...existingAssetIds,
        ...input.assets.flatMap((item) => (item.id ? [item.id] : [])),
      ]);
    existingAssetIds.add(id);

    return {
      id,
      workId,
      roles: [...asset.roles],
      format: asset.format,
      title: asset.title,
      source: asset.source,
      order: asset.order,
    };
  });

  return {
    id: workId,
    title: input.title,
    description: input.description,
    createdAt: input.createdAt ?? currentWork?.createdAt,
    categoryIds: [...input.categoryIds],
    assets,
  };
}

function prepareCreatorRelations(
  workId: string,
  creatorInputs: WorkCreatorWriteInput[],
): WorkCreator[] {
  return creatorInputs.map(({ creatorId, contribution }) => ({
    id: createUniqueId("work-creator", workCreators.map((relation) => relation.id)),
    workId,
    creatorId,
    contribution,
  }));
}

export const inMemoryWorkRepository: WorkRepository = {
  getCreators: () => creators.map(cloneCreator),
  getWorks: () => works.map(cloneWork),
  getWorkCreators: () => workCreators.map((relation) => ({ ...relation })),
  getCategories: () => categories.map((category) => ({ ...category })),
  createCreator: (input) => {
    if (!input.name.trim()) {
      throw new Error("Nama Creator wajib diisi.");
    }

    const creator = {
      ...input,
      id: createUniqueId("creator", creators.map((item) => item.id)),
      interests: input.interests ? [...input.interests] : undefined,
    };
    creators.push(creator);
    return cloneCreator(creator);
  },
  updateCreator: (creatorId, input) => {
    const index = creators.findIndex((creator) => creator.id === creatorId);
    if (index < 0) {
      return undefined;
    }
    if (!input.name.trim()) {
      throw new Error("Nama Creator wajib diisi.");
    }

    const creator = {
      ...input,
      id: creatorId,
      interests: input.interests ? [...input.interests] : undefined,
    };
    creators[index] = creator;
    return cloneCreator(creator);
  },
  deleteCreator: (creatorId) => {
    const index = creators.findIndex((creator) => creator.id === creatorId);
    if (index < 0) {
      return false;
    }
    if (workCreators.some((relation) => relation.creatorId === creatorId)) {
      throw new Error(
        "Creator yang masih terhubung dengan Work tidak dapat dihapus.",
      );
    }

    creators.splice(index, 1);
    return true;
  },
  createWork: (input) => {
    assertWorkReferences(input);
    const id = createUniqueId("work", works.map((work) => work.id));
    const work = prepareWork(id, input);
    const relations = prepareCreatorRelations(id, input.creators);
    works.push(work);
    workCreators.push(...relations);
    return cloneWork(work);
  },
  updateWork: (workId, input) => {
    const index = works.findIndex((work) => work.id === workId);
    if (index < 0) {
      return undefined;
    }

    assertWorkReferences(input, workId);
    const currentWork = works[index];
    const work = prepareWork(workId, input, currentWork);
    const relations = prepareCreatorRelations(workId, input.creators);
    works[index] = work;
    for (let relationIndex = workCreators.length - 1; relationIndex >= 0; relationIndex -= 1) {
      if (workCreators[relationIndex].workId === workId) {
        workCreators.splice(relationIndex, 1);
      }
    }
    workCreators.push(...relations);
    return cloneWork(work);
  },
  deleteWork: (workId) => {
    const index = works.findIndex((work) => work.id === workId);
    if (index < 0) {
      return false;
    }

    works.splice(index, 1);
    for (let relationIndex = workCreators.length - 1; relationIndex >= 0; relationIndex -= 1) {
      if (workCreators[relationIndex].workId === workId) {
        workCreators.splice(relationIndex, 1);
      }
    }
    return true;
  },
};
