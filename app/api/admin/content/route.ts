import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { loadContent, reorderBuilds, savePageFields, upsertArchive, upsertBuild, upsertResearch } from "@/lib/content/store";
import type { ArchiveEntry, Build, ResearchEntry } from "@/content/types";

function refreshSite() {
  revalidatePath("/", "layout");
}

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  const content = await loadContent({ includeDrafts: true });
  return Response.json(content, { headers: { "cache-control": "private, no-store" } });
}

export async function POST(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;

  let body: {
    fields?: Record<string, string>;
    builds?: Build[];
    research?: ResearchEntry[];
    archive?: ArchiveEntry[];
    order?: string[];
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return Response.json({ error: "The changes could not be read." }, { status: 400 });
  }

  if (body.fields) await savePageFields(body.fields);
  if (body.builds) {
    for (const build of body.builds) {
      if (!build?.slug) continue;
      await upsertBuild(build);
    }
  }
  if (body.research) {
    for (const entry of body.research) {
      if (!entry?.slug) continue;
      await upsertResearch(entry);
    }
  }
  if (body.archive) {
    for (const entry of body.archive) {
      if (!entry?.slug) continue;
      await upsertArchive(entry);
    }
  }
  if (body.order?.length) await reorderBuilds(body.order);

  refreshSite();
  const content = await loadContent({ includeDrafts: true });
  return Response.json({ ok: true, content }, { headers: { "cache-control": "private, no-store" } });
}
