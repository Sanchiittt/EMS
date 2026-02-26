// app/api/copies/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";

import { eq } from "drizzle-orm";
import { db } from "@/db";
import { CopiesTable, ExamsTable, SubjectsTable } from "@/db/schema";
import { assertRole, getSessionUser, isSuperAdmin } from "@/auth-helpers";

async function getCopyWithDept(copyId: string) {
  const [result] = await db
    .select({
      copy: CopiesTable,
      departmentId: SubjectsTable.departmentId,
    })
    .from(CopiesTable)
    .innerJoin(ExamsTable, eq(CopiesTable.examId, ExamsTable.id))
    .innerJoin(SubjectsTable, eq(ExamsTable.subjectId, SubjectsTable.id))
    .where(eq(CopiesTable.id, copyId));
  return result;
}

// PATCH /api/copies/[id] — update status or fileUrl
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const result = await getCopyWithDept(params.id);
  if (!result) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (!isSuperAdmin(user) && result.departmentId !== user.departmentId)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { fileUrl, status } = await req.json();

  const [updated] = await db
    .update(CopiesTable)
    .set({
      ...(fileUrl && { fileUrl }),
      ...(status && { status }),
    })
    .where(eq(CopiesTable.id, params.id))
    .returning();

  return NextResponse.json(updated);
}

// DELETE /api/copies/[id]
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const result = await getCopyWithDept(params.id);
  if (!result) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (!isSuperAdmin(user) && result.departmentId !== user.departmentId)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await db.delete(CopiesTable).where(eq(CopiesTable.id, params.id));
  return NextResponse.json({ success: true });
}