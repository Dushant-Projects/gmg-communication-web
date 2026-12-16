"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Admin = { id: string; email: string; created_at: string };

export function AdminsManager({ admins, currentUserId }: { admins: Admin[]; currentUserId: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function setAdmin(target: string, makeAdmin: boolean) {
    setBusy(true);
    setMsg(null);
    const { error } = await createClient().rpc("set_admin", { target_email: target, make_admin: makeAdmin });
    setBusy(false);
    if (error) return setMsg({ ok: false, text: error.message });
    setMsg({ ok: true, text: makeAdmin ? `${target} ab admin hai.` : `${target} ko admin se hata diya.` });
    if (makeAdmin) setEmail("");
    router.refresh();
  }

  return (
    <div className="mt-4 space-y-5">
      <form
        onSubmit={(e) => { e.preventDefault(); setAdmin(email.trim(), true); }}
        className="flex flex-wrap gap-2"
      >
        <input
          type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder="User ki email…"
          className="h-11 w-full max-w-sm rounded-full border border-line px-4 text-sm outline-none focus:border-ink"
        />
        <button disabled={busy} className="h-11 rounded-full bg-ink px-5 text-sm font-bold text-white disabled:opacity-50">
          Add admin
        </button>
      </form>

      {msg && <p role="status" className={`text-sm ${msg.ok ? "text-green-700" : "text-sale"}`}>{msg.text}</p>}

      <ul className="rounded-2xl border border-line bg-white">
        {admins.map((a) => (
          <li key={a.id} className="flex items-center justify-between gap-3 border-b border-line p-4 text-sm last:border-0">
            <span className="min-w-0 break-all font-semibold">{a.email}</span>
            {a.id === currentUserId ? (
              <span className="text-xs text-muted">You</span>
            ) : (
              <button
                disabled={busy}
                onClick={() => { if (confirm(`${a.email} ko admin se hatana hai?`)) setAdmin(a.email, false); }}
                className="font-bold text-sale disabled:opacity-50"
              >
                Remove
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
