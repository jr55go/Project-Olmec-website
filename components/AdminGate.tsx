import { notFound } from "next/navigation";
import { viewerIsAdmin } from "@/lib/auth";

export async function AdminGate({ children }: { children: React.ReactNode }) {
  if (!(await viewerIsAdmin())) notFound();
  return children;
}
