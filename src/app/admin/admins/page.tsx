import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth/require-admin";
import { AdminsManager } from "@/features/admin/admins-manager";

export const metadata: Metadata = { title: "Admin · Admins" };

export default async function AdminsPage() {
  const user = await requireAdmin();
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("list_admins");

  return (
    <div>
      <h1 className="text-2xl font-extrabold tracking-tight">Admins</h1>
      {error ? (
        <p role="alert" className="mt-4 text-sm text-sale">{error.message}</p>
      ) : (
        <AdminsManager admins={data ?? []} currentUserId={user.id} />
      )}
    </div>
  );
}
