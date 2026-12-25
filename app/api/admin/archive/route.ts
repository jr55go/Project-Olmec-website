import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { deleteArchive, loadContent, nextSortOrder, slugify, upsertArchive } from "@/lib/content/store";
import type { ArchiveCategory, ArchiveEntry } from "@/content/types";

const categories: ArchiveCategory[] = ["Build", "Research", "Experiment", "Milestone", "Capability", "Finding"];

function lines(value: unknown) {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  if (typeof value === "string") return value.split("\n").map((item) => item.trim()).filter(Boolean);
  return [];
}

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  const content = await loadContent({ includeDrafts: true });
  return Response.json({ archive: content.archive }, { headers: { "cache-control": "private, no-store" } });
}

export async function POST(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  const body = (await request.json()) as Record<string, unknown>;

  if (body.action === "delete" && typeof body.slug === "string") {
    await deleteArchive(body.slug);
    revalidatePath("/", "layout");
    return Response.json({ ok: true });
  }

  const title = String(body.title ?? "").trim();
  const slug = slugify(String(body.slug ?? title));
  if (!title || !slug) return Response.json({ error: "A title and slug are required." }, { status: 400 });

  const existing = (await loadContent({ includeDrafts: true })).archive.find((entry) => entry.slug === slug);
  const category = (categories.includes(body.category as ArchiveCategory) ? body.category : "Milestone") as ArchiveCategory;

  const entry: ArchiveEntry = {
    slug,
    title,
    date: String(body.date ?? existing?.date ?? new Date().toISOString().slice(0, 10)),
    summary: String(body.summary ?? existing?.summary ?? "").trim(),
    category,
    relatedProject: String(body.relatedProject ?? existing?.relatedProject ?? "") || undefined,
    relatedResearch: String(body.relatedResearch ?? existing?.relatedResearch ?? "") || undefined,
    status: String(body.status ?? existing?.status ?? "Active"),
    body: lines(body.details ?? body.body).length ? lines(body.details ?? body.body) : existing?.body ?? [],
    published: body.published !== false,
    sortOrder: existing?.sortOrder ?? (await nextSortOrder("archive_entries")),
  };

  if (typeof body.previousSlug === "string" && body.previousSlug && body.previousSlug !== slug) {
    await deleteArchive(body.previousSlug);
  }

  await upsertArchive(entry);
  revalidatePath("/", "layout");
  return Response.json({ ok: true, entry }, { headers: { "cache-control": "private, no-store" } });
}
