// app/api/subjects/route.ts
import { NextRequest, NextResponse } from "next/server";

import { eq } from "drizzle-orm";
import { assertRole, getDepartmentFilter, getSessionUser, isSuperAdmin } from "@/auth-helpers";
import { db } from "@/db";
import { SubjectsTable } from "@/db/schema";

// GET /api/subjects
// SUPER_ADMIN: all | ADMIN + TEACHER: own dept
export async function GET(req: NextRequest) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN", "TEACHER"]);
  if (roleError) return roleError;

  const deptFilter = getDepartmentFilter(user);

  const subjects = await db
    .select()
    .from(SubjectsTable)
    .where(deptFilter ? eq(SubjectsTable.departmentId, deptFilter) : undefined);

  return NextResponse.json(subjects);
}

// POST /api/subjects — SUPER_ADMIN and ADMIN
export async function POST(req: NextRequest) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const body = await req.json();
  const { name, departmentId, semester } = body;

  if (!name || !semester)
    return NextResponse.json(
      { error: "name and semester are required" },
      { status: 400 }
    );

  const effectiveDeptId = isSuperAdmin(user) ? departmentId : user.departmentId;

  if (!effectiveDeptId)
    return NextResponse.json({ error: "departmentId is required" }, { status: 400 });

  const [created] = await db
    .insert(SubjectsTable)
    .values({ name, departmentId: effectiveDeptId, semester })
    .returning();

  return NextResponse.json(created, { status: 201 });
}