import { auth } from "@/auth"; // your NextAuth config
import { NextResponse } from "next/server";

export type UserRole = "SUPER_ADMIN" | "ADMIN" | "TEACHER" | "USER";

export interface SessionUser {
  id: string;
  role: UserRole;
  departmentId: string | null;
}

/**
 * Get the current session user or return a 401 response.
 */
export async function getSessionUser(): Promise<
  { user: SessionUser; error: null } | { user: null; error: NextResponse }
> {
  const session = await auth();

  if (!session?.user) {
    return {
      user: null,
      error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  return {
    user: session.user as SessionUser,
    error: null,
  };
}

/**
 * Assert that the session user has one of the allowed roles.
 */
export function assertRole(
  user: SessionUser,
  allowedRoles: UserRole[]
): NextResponse | null {
  if (!allowedRoles.includes(user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return null;
}

export const isSuperAdmin = (user: SessionUser) =>
  user.role === "SUPER_ADMIN";

export const isAdmin = (user: SessionUser) =>
  user.role === "ADMIN" || user.role === "SUPER_ADMIN";

export const isTeacher = (user: SessionUser) =>
  user.role === "TEACHER" || user.role === "ADMIN" || user.role === "SUPER_ADMIN";

/**
 * Returns the departmentId filter for the current user.
 * SUPER_ADMIN: no filter (null)
 * ADMIN: their own departmentId
 */
export function getDepartmentFilter(
  user: SessionUser,
  requestedDeptId?: string
): string | null {
  if (isSuperAdmin(user)) return requestedDeptId ?? null;
  return user.departmentId;
}