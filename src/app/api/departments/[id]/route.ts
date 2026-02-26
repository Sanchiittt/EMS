// app/api/departments/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { assertRole, getSessionUser } from "@/auth-helpers";
import { db } from "@/db";
import { DepartmentsTable } from "@/db/schema";

// PATCH /api/departments/[id] — SUPER_ADMIN only
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN"]);
  if (roleError) return roleError;

  const { name } = await req.json();

  const [updated] = await db
    .update(DepartmentsTable)
    .set({ name })
    .where(eq(DepartmentsTable.id, params.id))
    .returning();

  if (!updated)
    return NextResponse.json({ error: "Not found" }, { status: 404 });

  return NextResponse.json(updated);
}

// DELETE /api/departments/[id] — SUPER_ADMIN only
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN"]);
  if (roleError) return roleError;

  await db.delete(DepartmentsTable).where(eq(DepartmentsTable.id, params.id));
  return NextResponse.json({ success: true });
}