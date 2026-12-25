import { requireAdmin } from "@/lib/auth";
import { listMedia, saveMedia } from "@/lib/media";

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  const items = await listMedia();
  return Response.json(
    {
      items: items.map((item) => ({
        id: item.id,
        url: `/api/media/${item.id}`,
        filename: item.filename,
        contentType: item.content_type,
        byteSize: item.byte_size,
      })),
    },
    { headers: { "cache-control": "private, no-store" } },
  );
}

export async function POST(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return Response.json({ error: "Choose an image to upload." }, { status: 400 });
  }
  try {
    const saved = await saveMedia(file);
    return Response.json(saved, { headers: { "cache-control": "private, no-store" } });
  } catch (error) {
    const message = error instanceof Error ? error.message : "The image could not be saved.";
    return Response.json({ error: message }, { status: 400 });
  }
}
