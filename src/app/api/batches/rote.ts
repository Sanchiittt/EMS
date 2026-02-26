// app/api/batches/route.ts
import { NextRequest, NextResponse } from "next/server";

import { eq } from "drizzle-orm";
import { assertRole, getDepartmentFilter, getSessionUser, isSuperAdmin } from "@/auth-helpers";
import { db } from "@/db";
import { BatchesTable } from "@/db/schema";

// GET /api/batches
// SUPER_ADMIN: all | ADMIN: own dept | TEACHER: own dept
export async function GET(req: NextRequest) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN", "TEACHER"]);
  if (roleError) return roleError;

  const deptFilter = getDepartmentFilter(user);

  const batches = await db
    .select()
    .from(BatchesTable)
    .where(deptFilter ? eq(BatchesTable.departmentId, deptFilter) : undefined);

  return NextResponse.json(batches);
}

// POST /api/batches — SUPER_ADMIN and ADMIN
export async function POST(req: NextRequest) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const body = await req.json();
  const { name, departmentId, startYear, endYear } = body;

  if (!name || !startYear || !endYear)
    return NextResponse.json(
      { error: "name, startYear, endYear are required" },
      { status: 400 }
    );

  // ADMIN can only create batches in their own department
  const effectiveDeptId = isSuperAdmin(user) ? departmentId : user.departmentId;

  if (!effectiveDeptId)
    return NextResponse.json({ error: "departmentId is required" }, { status: 400 });

  const [created] = await db
    .insert(BatchesTable)
    .values({ name, departmentId: effectiveDeptId, startYear, endYear })
    .returning();

  return NextResponse.json(created, { status: 201 });
}