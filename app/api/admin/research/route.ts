import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { deleteResearch, loadContent, nextSortOrder, slugify, upsertResearch } from "@/lib/content/store";
import { researchCategories } from "@/content/research";
import type { ResearchCategory, ResearchEntry, ResearchStatus } from "@/content/types";

const statuses: ResearchStatus[] = ["Active", "Ongoing", "Published", "Paused"];

function lines(value: unknown) {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  if (typeof value === "string") return value.split("\n").map((item) => item.trim()).filter(Boolean);
  return [];
}

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  const content = await loadContent({ includeDrafts: true });
  return Response.json({ research: content.research }, { headers: { "cache-control": "private, no-store" } });
}

export async function POST(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  const body = (await request.json()) as Record<string, unknown>;

  if (body.action === "delete" && typeof body.slug === "string") {
    await deleteResearch(body.slug);
    revalidatePath("/", "layout");
    return Response.json({ ok: true });
  }

  const title = String(body.title ?? "").trim();
  const slug = slugify(String(body.slug ?? title));
  if (!title || !slug) return Response.json({ error: "A title and slug are required." }, { status: 400 });

  const existing = (await loadContent({ includeDrafts: true })).research.find((entry) => entry.slug === slug);
  const category = (
    researchCategories.includes(body.category as ResearchCategory) ? body.category : "Computational Methods"
  ) as ResearchCategory;
  const status = (statuses.includes(body.status as ResearchStatus) ? body.status : "Active") as ResearchStatus;

  const entry: ResearchEntry = {
    slug,
    title,
    abstract: String(body.abstract ?? body.summary ?? existing?.abstract ?? "").trim(),
    category,
    date: String(body.date ?? existing?.date ?? new Date().toISOString().slice(0, 10)),
    status,
    image: String(body.image ?? existing?.image ?? "/images/olmec-legacy-pyramid.jpg"),
    imageAlt: String(body.imageAlt ?? existing?.imageAlt ?? title),
    objective: String(body.objective ?? existing?.objective ?? ""),
    background: lines(body.background).length ? lines(body.background) : existing?.background ?? [],
    hypothesis: String(body.hypothesis ?? existing?.hypothesis ?? ""),
    methodology: lines(body.methodology).length ? lines(body.methodology) : existing?.methodology ?? [],
    technicalApproach: lines(body.technicalApproach).length
      ? lines(body.technicalApproach)
      : existing?.technicalApproach ?? [],
    observations: lines(body.observations).length ? lines(body.observations) : existing?.observations ?? [],
    results: lines(body.results).length ? lines(body.results) : existing?.results ?? [],
    limitations: lines(body.limitations).length ? lines(body.limitations) : existing?.limitations ?? [],
    futureDirections: lines(body.futureDirections).length
      ? lines(body.futureDirections)
      : existing?.futureDirections ?? [],
    references: lines(body.references).length ? lines(body.references) : existing?.references ?? [],
    relatedBuilds: existing?.relatedBuilds ?? [],
    published: body.published !== false,
    sortOrder: existing?.sortOrder ?? (await nextSortOrder("research_entries")),
  };

  if (typeof body.previousSlug === "string" && body.previousSlug && body.previousSlug !== slug) {
    await deleteResearch(body.previousSlug);
  }

  await upsertResearch(entry);
  revalidatePath("/", "layout");
  return Response.json({ ok: true, entry }, { headers: { "cache-control": "private, no-store" } });
}
