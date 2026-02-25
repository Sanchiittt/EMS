"use client";

import { useCurrentRole } from "@/hooks/auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const role = useCurrentRole();
  const router = useRouter();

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
        // legacy / fallback
        router.replace("/dashboard/user");
        break;

      default:
        router.replace("/auth/login");
    }
  }, [role, router]);

  return (
    <div className="flex h-screen items-center justify-center">
      <p className="text-sm text-muted-foreground">
        Redirecting to dashboard...
      </p>
    </div>
  );
}