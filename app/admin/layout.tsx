import { Suspense } from "react";
import { AdminGate } from "@/components/AdminGate";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="admin-shell site-wrap py-20">Opening the studio…</div>}>
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}
