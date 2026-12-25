import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

const interests = new Set(["Collaboration", "Applied systems", "Research", "Other"]);

function hashIp(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "The inquiry could not be read." }, { status: 400 });
  }

  if (clean(body.website, 200) !== "") {
    return NextResponse.json({ ok: true });
  }

  const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
  if (!startedAt || Date.now() - startedAt < 1200) {
    return NextResponse.json({ error: "Please wait a moment and try again." }, { status: 400 });
  }

  const name = clean(body.name, 120);
  const organization = clean(body.organization, 160);
  const email = clean(body.email, 160).toLowerCase();
  const interest = clean(body.interest, 40);
  const message = clean(body.message, 4000);

  if (!name || !email || !message || !interests.has(interest)) {
    return NextResponse.json({ error: "Please complete the required fields." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "";
  const ipHash = forwarded ? hashIp(forwarded) : null;

  if (ipHash) {
    const recent = await sql<{ count: string }>(
      "select count(*)::text as count from inquiries where ip_hash = $1 and created_at > now() - interval '15 minutes'",
      [ipHash],
    );
    if (Number(recent[0]?.count ?? 0) >= 5) {
      return NextResponse.json({ error: "Please wait before sending another inquiry." }, { status: 429 });
    }
  }

  await sql(
    "insert into inquiries (name, organization, email, interest, message, ip_hash) values ($1, $2, $3, $4, $5, $6)",
    [name, organization || null, email, interest, message, ipHash],
  );

  return NextResponse.json({ ok: true });
}
