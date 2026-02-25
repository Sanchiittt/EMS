// app/api/assignments/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";

import { eq } from "drizzle-orm";
import { db } from "@/db";
import { AssignmentsTable, CopiesTable, ExamsTable, SubjectsTable } from "@/db/schema";
import { assertRole, getSessionUser, isSuperAdmin } from "@/auth-helpers";

async function getAssignmentWithDept(assignmentId: string) {
  const [result] = await db
    .select({
      assignment: AssignmentsTable,
      departmentId: SubjectsTable.departmentId,
      copyId: CopiesTable.id,
    })
    .from(AssignmentsTable)
    .innerJoin(CopiesTable, eq(AssignmentsTable.copyId, CopiesTable.id))
    .innerJoin(ExamsTable, eq(CopiesTable.examId, ExamsTable.id))
    .innerJoin(SubjectsTable, eq(ExamsTable.subjectId, SubjectsTable.id))
    .where(eq(AssignmentsTable.id, assignmentId));
  return result;
}

// PATCH /api/assignments/[id]
// TEACHER: can submit marksGiven → marks it as CHECKED
// ADMIN/SUPER_ADMIN: can reassign (change teacherId)
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN", "TEACHER"]);
  if (roleError) return roleError;

  const result = await getAssignmentWithDept(params.id);
  if (!result)
    return NextResponse.json({ error: "Not found" }, { status: 404 });

  const { assignment } = result;

  // TEACHER: can only update their own assignments
  if (user.role === "TEACHER") {
    if (assignment.teacherId !== user.id)
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const { marksGiven } = await req.json();

    if (marksGiven === undefined || marksGiven === null)
      return NextResponse.json({ error: "marksGiven is required" }, { status: 400 });

    const [updated] = await db
      .update(AssignmentsTable)
      .set({
        marksGiven,
        status: "CHECKED",
        checkedAt: new Date(),
      })
      .where(eq(AssignmentsTable.id, params.id))
      .returning();

    // Update copy status to CHECKED
    await db
      .update(CopiesTable)
      .set({ status: "CHECKED" })
      .where(eq(CopiesTable.id, result.copyId));

    return NextResponse.json(updated);
  }

  // ADMIN: can only manage assignments in their department
  if (!isSuperAdmin(user) && result.departmentId !== user.departmentId)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  // ADMIN / SUPER_ADMIN: can reassign teacher
  const { teacherId } = await req.json();

  const [updated] = await db
    .update(AssignmentsTable)
    .set({ ...(teacherId && { teacherId }) })
    .where(eq(AssignmentsTable.id, params.id))
    .returning();

  return NextResponse.json(updated);
}

// DELETE /api/assignments/[id] — SUPER_ADMIN and ADMIN
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const result = await getAssignmentWithDept(params.id);
  if (!result)
    return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (!isSuperAdmin(user) && result.departmentId !== user.departmentId)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await db.delete(AssignmentsTable).where(eq(AssignmentsTable.id, params.id));

  // Revert copy status back to UPLOADED
  await db
    .update(CopiesTable)
    .set({ status: "UPLOADED" })
    .where(eq(CopiesTable.id, result.copyId));

  return NextResponse.json({ success: true });
}