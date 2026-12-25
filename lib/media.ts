import { randomUUID } from "node:crypto";
import { io } from "next/cache";
import { sql } from "@/lib/db";
import { ensureSeeded } from "@/lib/content/store";

export const MAX_IMAGE_BYTES = 6 * 1024 * 1024;

const allowed = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

function sniff(bytes: Uint8Array) {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return "image/png";
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "image/webp";
  }
  return null;
}

export async function saveMedia(file: File) {
  if (file.size <= 0 || file.size > MAX_IMAGE_BYTES) {
    throw new Error("Images must be between 1 byte and 6 MB.");
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  const contentType = sniff(buffer);
  if (!contentType || !allowed.has(contentType)) {
    throw new Error("Upload a JPG, PNG, or WebP image.");
  }
  await ensureSeeded();
  const id = randomUUID();
  const filename = file.name.replace(/[^\w.\-]+/g, "-").slice(0, 120) || `image.${allowed.get(contentType)}`;
  await sql(
    "insert into media_assets (id, filename, content_type, byte_size, bytes) values ($1, $2, $3, $4, $5)",
    [id, filename, contentType, buffer.byteLength, buffer],
  );
  return { id, url: `/api/media/${id}`, filename, contentType, byteSize: buffer.byteLength };
}

export async function listMedia() {
  await ensureSeeded();
  return sql<{ id: string; filename: string; content_type: string; byte_size: number; created_at: string }>(
    "select id, filename, content_type, byte_size, created_at from media_assets order by created_at desc limit 80",
  );
}

export async function readMedia(id: string) {
  await io();
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const rows = await sql<{ content_type: string; bytes: Buffer | Uint8Array }>(
    "select content_type, bytes from media_assets where id = $1",
    [id],
  );
  const row = rows[0];
  if (!row) return null;
  const bytes = row.bytes instanceof Uint8Array ? row.bytes : new Uint8Array(row.bytes);
  return { contentType: row.content_type, bytes };
}
