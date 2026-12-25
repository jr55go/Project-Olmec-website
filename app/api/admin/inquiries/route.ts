import { requireAdmin } from "@/lib/auth";
import { sql } from "@/lib/db";

export async function GET(request: Request) {
  const admin = await requireAdmin(request);
  if (admin instanceof Response) return admin;
  const rows = await sql<{
    id: string;
    name: string;
    organization: string | null;
    email: string;
    interest: string;
    message: string;
    created_at: string;
  }>(
    "select id::text, name, organization, email, interest, message, created_at from inquiries order by created_at desc limit 200",
  );
  return Response.json({ inquiries: rows }, { headers: { "cache-control": "private, no-store" } });
}
