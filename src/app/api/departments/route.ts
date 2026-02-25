// app/api/departments/route.ts
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { assertRole, getSessionUser, isSuperAdmin } from "@/auth-helpers";
import { DepartmentsTable } from "@/db/schema";
import { db } from "@/db";

// GET /api/departments
// SUPER_ADMIN: all departments
// ADMIN: only their own department
export async function GET(req: NextRequest) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  if (isSuperAdmin(user)) {
    const departments = await db.select().from(DepartmentsTable);
    return NextResponse.json(departments);
  }

  // ADMIN — return only their department
  const [dept] = await db
    .select()
    .from(DepartmentsTable)
    .where(eq(DepartmentsTable.id, user.departmentId!));

  return NextResponse.json(dept ? [dept] : []);
}

// POST /api/departments — SUPER_ADMIN only
export async function POST(req: NextRequest) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN"]);
  if (roleError) return roleError;

  const { name } = await req.json();
  if (!name)
    return NextResponse.json({ error: "name is required" }, { status: 400 });

  const [created] = await db
    .insert(DepartmentsTable)
    .values({ name })
    .returning();

  return NextResponse.json(created, { status: 201 });
}