import { archive as seedArchive } from "@/content/archive";
import { builds as seedBuilds } from "@/content/builds";
import { research as seedResearch } from "@/content/research";
import type { ArchiveEntry, Build, ResearchEntry } from "@/content/types";
import { io } from "next/cache";
import { sql } from "@/lib/db";
import { mergeFields, pageDefaults } from "./defaults";

export type ContentSnapshot = {
  fields: Record<string, string>;
  builds: Build[];
  research: ResearchEntry[];
  archive: ArchiveEntry[];
  source: "database" | "fallback";
};

type BuildRow = {
  slug: string;
  sort_order: number;
  published: boolean;
  featured: boolean;
  document: Build;
};

type EntryRow<T> = {
  slug: string;
  sort_order: number;
  published: boolean;
  document: T;
};

const seedState = globalThis as unknown as { contentSeed?: Promise<void> };

function parseDocument<T>(document: T | string): T {
  return typeof document === "string" ? (JSON.parse(document) as T) : document;
}

function asBuild(document: Build, row?: Partial<BuildRow>): Build {
  const parsed = parseDocument(document);
  return {
    ...parsed,
    featured: row?.featured ?? parsed.featured ?? false,
    published: row?.published ?? parsed.published ?? true,
    sortOrder: row?.sort_order ?? parsed.sortOrder ?? 0,
  };
}

function asResearch(document: ResearchEntry, row?: Partial<EntryRow<ResearchEntry>>): ResearchEntry {
  const parsed = parseDocument(document);
  return {
    ...parsed,
    published: row?.published ?? parsed.published ?? true,
    sortOrder: row?.sort_order ?? parsed.sortOrder ?? 0,
  };
}

function asArchive(document: ArchiveEntry, row?: Partial<EntryRow<ArchiveEntry>>): ArchiveEntry {
  const parsed = parseDocument(document);
  return {
    ...parsed,
    published: row?.published ?? parsed.published ?? true,
    sortOrder: row?.sort_order ?? parsed.sortOrder ?? 0,
  };
}

export function fallbackSnapshot(): ContentSnapshot {
  return {
    fields: { ...pageDefaults },
    builds: seedBuilds.map((build, index) => asBuild(build, { sort_order: index, published: true, featured: build.featured })),
    research: seedResearch.map((entry, index) => asResearch(entry, { sort_order: index, published: true })),
    archive: seedArchive.map((entry, index) => asArchive(entry, { sort_order: index, published: true })),
    source: "fallback",
  };
}

async function seedIfNeeded() {
  const marker = await sql<{ value: string }>("select value from content_meta where key = $1", ["seeded"]);
  if (marker[0]?.value === "1") return;

  for (const [key, value] of Object.entries(pageDefaults)) {
    await sql(
      "insert into page_fields (field_key, value) values ($1, $2) on conflict (field_key) do nothing",
      [key, value],
    );
    if (key.startsWith("site.")) {
      await sql(
        "insert into site_settings (key, value) values ($1, $2) on conflict (key) do nothing",
        [key, value],
      );
    }
  }

  for (const [index, build] of seedBuilds.entries()) {
    const document = asBuild(build, { sort_order: index, published: true, featured: build.featured });
    await sql(
      `insert into builds (slug, sort_order, published, featured, document)
       values ($1, $2, $3, $4, $5::jsonb)
       on conflict (slug) do nothing`,
      [build.slug, index, true, build.featured, JSON.stringify(document)],
    );
  }

  for (const [index, entry] of seedResearch.entries()) {
    const document = asResearch(entry, { sort_order: index, published: true });
    await sql(
      `insert into research_entries (slug, sort_order, published, document)
       values ($1, $2, $3, $4::jsonb)
       on conflict (slug) do nothing`,
      [entry.slug, index, true, JSON.stringify(document)],
    );
  }

  for (const [index, entry] of seedArchive.entries()) {
    const document = asArchive(entry, { sort_order: index, published: true });
    await sql(
      `insert into archive_entries (slug, sort_order, published, document)
       values ($1, $2, $3, $4::jsonb)
       on conflict (slug) do nothing`,
      [entry.slug, index, true, JSON.stringify(document)],
    );
  }

  await sql(
    `insert into content_meta (key, value) values ($1, $2)
     on conflict (key) do update set value = excluded.value, updated_at = now()`,
    ["seeded", "1"],
  );
}

export async function ensureSeeded() {
  seedState.contentSeed ??= seedIfNeeded().catch((error: unknown) => {
    seedState.contentSeed = undefined;
    throw error;
  });
  await seedState.contentSeed;
}

export async function loadContent(options?: { includeDrafts?: boolean }): Promise<ContentSnapshot> {
  try {
    await io();
    await ensureSeeded();
    const [fieldRows, buildRows, researchRows, archiveRows] = await Promise.all([
      sql<{ field_key: string; value: string }>("select field_key, value from page_fields"),
      sql<BuildRow>("select slug, sort_order, published, featured, document from builds order by sort_order, slug"),
      sql<EntryRow<ResearchEntry>>(
        "select slug, sort_order, published, document from research_entries order by sort_order, slug",
      ),
      sql<EntryRow<ArchiveEntry>>(
        "select slug, sort_order, published, document from archive_entries order by sort_order, slug",
      ),
    ]);

    const stored = Object.fromEntries(fieldRows.map((row) => [row.field_key, row.value]));
    const includeDrafts = options?.includeDrafts === true;
    return {
      fields: mergeFields(stored),
      builds: buildRows
        .map((row) => asBuild(row.document, row))
        .filter((build) => includeDrafts || build.published),
      research: researchRows
        .map((row) => asResearch(row.document, row))
        .filter((entry) => includeDrafts || entry.published),
      archive: archiveRows
        .map((row) => asArchive(row.document, row))
        .filter((entry) => includeDrafts || entry.published),
      source: "database",
    };
  } catch {
    return fallbackSnapshot();
  }
}

export async function getBuildRecord(slug: string, includeDrafts = false) {
  const content = await loadContent({ includeDrafts });
  return content.builds.find((build) => build.slug === slug) ?? null;
}

export async function getResearchRecord(slug: string, includeDrafts = false) {
  const content = await loadContent({ includeDrafts });
  return content.research.find((entry) => entry.slug === slug) ?? null;
}

export async function getArchiveRecord(slug: string, includeDrafts = false) {
  const content = await loadContent({ includeDrafts });
  return content.archive.find((entry) => entry.slug === slug) ?? null;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export async function savePageFields(fields: Record<string, string>) {
  await ensureSeeded();
  for (const [key, value] of Object.entries(fields)) {
    if (!(key in pageDefaults) && !key.startsWith("site.")) continue;
    const clean = value.slice(0, 8000);
    await sql(
      `insert into page_fields (field_key, value, updated_at) values ($1, $2, now())
       on conflict (field_key) do update set value = excluded.value, updated_at = now()`,
      [key, clean],
    );
    if (key.startsWith("site.")) {
      await sql(
        `insert into site_settings (key, value, updated_at) values ($1, $2, now())
         on conflict (key) do update set value = excluded.value, updated_at = now()`,
        [key, clean],
      );
    }
  }
}

export async function upsertBuild(build: Build) {
  await ensureSeeded();
  const document = asBuild(build);
  await sql(
    `insert into builds (slug, sort_order, published, featured, document, updated_at)
     values ($1, $2, $3, $4, $5::jsonb, now())
     on conflict (slug) do update set
       sort_order = excluded.sort_order,
       published = excluded.published,
       featured = excluded.featured,
       document = excluded.document,
       updated_at = now()`,
    [document.slug, document.sortOrder, document.published, document.featured, JSON.stringify(document)],
  );
}

export async function deleteBuild(slug: string) {
  await ensureSeeded();
  await sql("delete from builds where slug = $1", [slug]);
}

export async function reorderBuilds(slugs: string[]) {
  await ensureSeeded();
  for (const [index, slug] of slugs.entries()) {
    await sql("update builds set sort_order = $2, updated_at = now() where slug = $1", [slug, index]);
    await sql(
      `update builds set document = jsonb_set(document, '{sortOrder}', to_jsonb($2::int), true) where slug = $1`,
      [slug, index],
    );
  }
}

export async function upsertResearch(entry: ResearchEntry) {
  await ensureSeeded();
  const document = asResearch(entry);
  await sql(
    `insert into research_entries (slug, sort_order, published, document, updated_at)
     values ($1, $2, $3, $4::jsonb, now())
     on conflict (slug) do update set
       sort_order = excluded.sort_order,
       published = excluded.published,
       document = excluded.document,
       updated_at = now()`,
    [document.slug, document.sortOrder, document.published, JSON.stringify(document)],
  );
}

export async function deleteResearch(slug: string) {
  await ensureSeeded();
  await sql("delete from research_entries where slug = $1", [slug]);
}

export async function upsertArchive(entry: ArchiveEntry) {
  await ensureSeeded();
  const document = asArchive(entry);
  await sql(
    `insert into archive_entries (slug, sort_order, published, document, updated_at)
     values ($1, $2, $3, $4::jsonb, now())
     on conflict (slug) do update set
       sort_order = excluded.sort_order,
       published = excluded.published,
       document = excluded.document,
       updated_at = now()`,
    [document.slug, document.sortOrder, document.published, JSON.stringify(document)],
  );
}

export async function deleteArchive(slug: string) {
  await ensureSeeded();
  await sql("delete from archive_entries where slug = $1", [slug]);
}

export async function nextSortOrder(table: "builds" | "research_entries" | "archive_entries") {
  await ensureSeeded();
  const rows = await sql<{ max: number | null }>(`select max(sort_order) as max from ${table}`);
  return (rows[0]?.max ?? -1) + 1;
}
