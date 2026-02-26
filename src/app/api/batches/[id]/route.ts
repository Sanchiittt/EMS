// app/api/batches/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { BatchesTable } from "@/db/schema";
import { assertRole, getSessionUser, isSuperAdmin } from "@/auth-helpers";

async function getBatch(id: string) {
  const [batch] = await db
    .select()
    .from(BatchesTable)
    .where(eq(BatchesTable.id, id));
  return batch;
}

// PATCH /api/batches/[id]
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const batch = await getBatch(params.id);
  if (!batch) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // ADMIN can only edit batches in their department
  if (!isSuperAdmin(user) && batch.departmentId !== user.departmentId)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await req.json();
  const { name, startYear, endYear } = body;

  const [updated] = await db
    .update(BatchesTable)
    .set({ ...(name && { name }), ...(startYear && { startYear }), ...(endYear && { endYear }) })
    .where(eq(BatchesTable.id, params.id))
    .returning();

  return NextResponse.json(updated);
}

// DELETE /api/batches/[id]
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const batch = await getBatch(params.id);
  if (!batch) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (!isSuperAdmin(user) && batch.departmentId !== user.departmentId)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await db.delete(BatchesTable).where(eq(BatchesTable.id, params.id));
  return NextResponse.json({ success: true });
}