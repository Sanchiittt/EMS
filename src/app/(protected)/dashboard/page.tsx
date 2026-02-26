"use client";

import { useCurrentRole } from "@/hooks/auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Dashboard() {
  const router = useRouter();
  const role = useCurrentRole();

  useEffect(() => {
    if (!role) return;
    switch (role) {
      case "SUPER_ADMIN":
        router.replace("/dashboard/super-admin");
        break;
      case "ADMIN":
        router.replace("/dashboard/admin");
        break;
      case "TEACHER":
        router.replace("/dashboard/teacher");
        break;
      case "USER":
        router.replace("/dashboard/user");
        break;
      default:
        router.replace("/auth/login");
    }
  }, [role, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="flex flex-col items-center gap-3">
        <div className="animate-spin h-9 w-9 rounded-full border-4 border-gray-200 border-t-gray-700" />
        <p className="text-sm text-gray-500">Redirecting to your dashboard…</p>
      </div>
    </div>
  );
}