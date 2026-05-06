"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { supabaseClient } from "@/lib/supabase/client";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabaseClient.auth.getUser().then(({ data }) => {
      setUser(data.user);
    });
  }, []);

  const handleLogout = async () => {
    await supabaseClient.auth.signOut();
    router.push("/login");
  };

  return (
    <div className="flex flex-col h-screen w-full">
      {/* HEADER */}
      <header className="h-14 border-b flex items-center justify-between px-4 bg-background">
        <div className="flex items-center gap-4">
          {/* ✅ Docs link (only if logged in) */}
          {user && (
            <Link
              href="/docs/introduction"
              className="text-blue-600 hover:underline"
            >
              Docs
            </Link>
          )}
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
      </header>

      {/* PAGE CONTENT */}
      <main className="flex-1 overflow-auto p-4 bg-muted/30">{children}</main>
    </div>
  );
}
