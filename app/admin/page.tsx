import { Suspense } from "react";
import { Studio } from "@/components/admin/Studio";

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="admin-shell site-wrap py-20">Opening the studio…</div>}>
      <Studio />
    </Suspense>
  );
}
