import { io } from "next/cache";
import { headers } from "next/headers";
import { getIdentity, requireIdentity, type Identity, type VerifiedIdentity } from "../cursor/identity";

export function isAdminIdentity(identity: Identity): identity is VerifiedIdentity {
  if (!identity.verified || identity.kind !== "person") return false;
  if (identity.appVisibility === "private") return true;
  if (identity.appVisibility === "team") return identity.teamRole === "admin";
  return false;
}

export async function getRequestIdentity(request: Request) {
  return getIdentity(request);
}

export async function requireAdmin(request: Request): Promise<VerifiedIdentity | Response> {
  const identity = await requireIdentity(request);
  if (identity instanceof Response) return identity;
  if (!isAdminIdentity(identity)) {
    return Response.json({ error: "Forbidden" }, { status: 403, headers: { "cache-control": "private, no-store" } });
  }
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return Response.json({ error: "Forbidden" }, { status: 403, headers: { "cache-control": "private, no-store" } });
  }
  return identity;
}

export async function viewerIsAdmin() {
  await io();
  const identity = await getIdentity(await headers());
  return isAdminIdentity(identity);
}
