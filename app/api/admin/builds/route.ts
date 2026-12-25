import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { deleteBuild, loadContent, nextSortOrder, reorderBuilds, slugify, upsertBuild } from "@/lib/content/store";
import type { Build, BuildCategory, BuildStatus } from "@/content/types";
import { buildCategories, buildStatuses } from "@/content/builds";

function refreshSite() {
  revalidatePath("/", "layout");
}

function lines(value: unknown) {
  if (Array.isArray(value)) return value.map((item) => String(item).trim()).filter(Boolean);
  if (typeof value === "string") return value.split("\n").map((item) => item.trim()).filter(Boolean);
  return [];
}

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  const content = await loadContent({ includeDrafts: true });
  return Response.json({ builds: content.builds }, { headers: { "cache-control": "private, no-store" } });
}

export async function POST(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  const body = (await request.json()) as Record<string, unknown>;

  if (body.action === "delete" && typeof body.slug === "string") {
    await deleteBuild(body.slug);
    refreshSite();
    return Response.json({ ok: true });
  }

  if (body.action === "reorder" && Array.isArray(body.slugs)) {
    await reorderBuilds(body.slugs.map(String));
    refreshSite();
    return Response.json({ ok: true });
  }

  const title = String(body.title ?? "").trim();
  const slug = slugify(String(body.slug ?? title));
  if (!title || !slug) return Response.json({ error: "A title and slug are required." }, { status: 400 });

  const existing = (await loadContent({ includeDrafts: true })).builds.find((build) => build.slug === slug);
  const category = (buildCategories.includes(body.category as BuildCategory) ? body.category : "Autonomous Systems") as BuildCategory;
  const status = (buildStatuses.includes(body.status as BuildStatus) ? body.status : "Research") as BuildStatus;
  const steps = Array.isArray(body.steps)
    ? body.steps
        .map((step) => {
          const item = step as { name?: string; detail?: string };
          return { name: String(item.name ?? "").trim(), detail: String(item.detail ?? "").trim() };
        })
        .filter((step) => step.name)
    : existing?.architecture.components ?? [];

  const build: Build = {
    slug,
    title,
    summary: String(body.summary ?? existing?.summary ?? "").trim(),
    description: String(body.description ?? existing?.description ?? body.summary ?? "").trim(),
    image: String(body.image ?? existing?.image ?? "/images/hero-olmec-pyramid.jpg"),
    imageAlt: String(body.imageAlt ?? existing?.imageAlt ?? title),
    category,
    categories: Array.isArray(body.categories) && body.categories.length ? (body.categories as BuildCategory[]) : [category],
    status,
    publishedAt: String(body.publishedAt ?? existing?.publishedAt ?? new Date().toISOString().slice(0, 10)),
    featured: Boolean(body.featured),
    published: body.published !== false,
    sortOrder: existing?.sortOrder ?? (await nextSortOrder("builds")),
    overview: lines(body.overview).length ? lines(body.overview) : existing?.overview ?? [String(body.summary ?? "")],
    architecture: {
      summary: String(body.architectureSummary ?? existing?.architecture.summary ?? ""),
      components: steps,
    },
    capabilities: lines(body.capabilities).length ? lines(body.capabilities) : existing?.capabilities ?? [],
    technicalApproach: lines(body.technicalApproach).length
      ? lines(body.technicalApproach)
      : existing?.technicalApproach ?? [],
    development: existing?.development ?? { working: [], testing: [], limitations: [], next: [] },
    relatedBuilds: existing?.relatedBuilds ?? [],
    relatedResearch: existing?.relatedResearch ?? [],
  };

  if (typeof body.previousSlug === "string" && body.previousSlug && body.previousSlug !== slug) {
    await deleteBuild(body.previousSlug);
  }

  await upsertBuild(build);
  refreshSite();
  return Response.json({ ok: true, build }, { headers: { "cache-control": "private, no-store" } });
}
