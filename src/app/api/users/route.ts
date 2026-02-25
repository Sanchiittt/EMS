// app/api/users/route.ts

import { assertRole, getDepartmentFilter, getSessionUser, isSuperAdmin } from "@/auth-helpers";
import { db } from "@/db";
import { UsersTable } from "@/db/schema";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

// GET /api/users
// SUPER_ADMIN: all users
// ADMIN: users in their department
export async function GET(req: NextRequest) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const deptFilter = getDepartmentFilter(user);

  const users = await db
    .select({
      id: UsersTable.id,
      name: UsersTable.name,
      email: UsersTable.email,
      role: UsersTable.role,
      mobile: UsersTable.mobile,
      departmentId: UsersTable.departmentId,
      createdAt: UsersTable.createdAt,
    })
    .from(UsersTable)
    .where(
      deptFilter ? eq(UsersTable.departmentId, deptFilter) : undefined
    );

  return NextResponse.json(users);
}

// POST /api/users
// SUPER_ADMIN: can create any role
// ADMIN: can only create TEACHER or USER in their department
export async function POST(req: NextRequest) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const body = await req.json();
  const { name, email, password, mobile, role, departmentId } = body;

  if (!name || !email || !password) {
    return NextResponse.json(
      { error: "name, email and password are required" },
      { status: 400 }
    );
  }

  // ADMIN cannot create SUPER_ADMIN or another ADMIN
  if (!isSuperAdmin(user) && (role === "SUPER_ADMIN" || role === "ADMIN")) {
    return NextResponse.json(
      { error: "Admins can only create TEACHER or USER roles" },
      { status: 403 }
    );
  }

  // ADMIN can only create users in their own department
  const effectiveDeptId = isSuperAdmin(user)
    ? departmentId
    : user.departmentId;

  const hashedPassword = await bcrypt.hash(password, 10);

  const [created] = await db
    .insert(UsersTable)
    .values({
      name,
      email,
      password: hashedPassword,
      mobile,
      role: role ?? "USER",
      departmentId: effectiveDeptId,
    })
    .returning({
      id: UsersTable.id,
      name: UsersTable.name,
      email: UsersTable.email,
      role: UsersTable.role,
    });

  return NextResponse.json(created, { status: 201 });
}