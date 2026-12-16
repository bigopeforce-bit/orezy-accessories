"use client";

import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";

export function LogoutButton() {
  const router = useRouter();
  return (
    <button onClick={async () => { await fetch("/api/auth/logout", { method: "POST" }); router.push("/admin/login"); router.refresh(); }} className="admin-link !px-2 w-full">
      <Icon name="logout" size={16} /> Sign out
    </button>
  );
}
