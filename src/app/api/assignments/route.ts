// app/api/assignments/route.ts
import { NextRequest, NextResponse } from "next/server";

import { eq } from "drizzle-orm";
import { assertRole, getSessionUser, isSuperAdmin } from "@/auth-helpers";
import { db } from "@/db";
import { AssignmentsTable, CopiesTable, ExamsTable, SubjectsTable } from "@/db/schema";

// GET /api/assignments
// SUPER_ADMIN: all assignments
// ADMIN: assignments for copies in their department
// TEACHER: only their own assignments
export async function GET(req: NextRequest) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN", "TEACHER"]);
  if (roleError) return roleError;

  if (isSuperAdmin(user)) {
    const assignments = await db.select().from(AssignmentsTable);
    return NextResponse.json(assignments);
  }

  if (user.role === "TEACHER") {
    // Teacher sees only their own assignments with copy file URL
    const assignments = await db
      .select({
        id: AssignmentsTable.id,
        copyId: AssignmentsTable.copyId,
        teacherId: AssignmentsTable.teacherId,
        assignedBy: AssignmentsTable.assignedBy,
        marksGiven: AssignmentsTable.marksGiven,
        status: AssignmentsTable.status,
        checkedAt: AssignmentsTable.checkedAt,
        createdAt: AssignmentsTable.createdAt,
        // Enriched copy info for the teacher
        studentRollNo: CopiesTable.studentRollNo,
        fileUrl: CopiesTable.fileUrl,
        examId: CopiesTable.examId,
      })
      .from(AssignmentsTable)
      .innerJoin(CopiesTable, eq(AssignmentsTable.copyId, CopiesTable.id))
      .where(eq(AssignmentsTable.teacherId, user.id));

    return NextResponse.json(assignments);
  }

  // ADMIN: assignments for their department's copies
  const assignments = await db
    .select({
      id: AssignmentsTable.id,
      copyId: AssignmentsTable.copyId,
      teacherId: AssignmentsTable.teacherId,
      assignedBy: AssignmentsTable.assignedBy,
      marksGiven: AssignmentsTable.marksGiven,
      status: AssignmentsTable.status,
      checkedAt: AssignmentsTable.checkedAt,
      createdAt: AssignmentsTable.createdAt,
    })
    .from(AssignmentsTable)
    .innerJoin(CopiesTable, eq(AssignmentsTable.copyId, CopiesTable.id))
    .innerJoin(ExamsTable, eq(CopiesTable.examId, ExamsTable.id))
    .innerJoin(SubjectsTable, eq(ExamsTable.subjectId, SubjectsTable.id))
    .where(eq(SubjectsTable.departmentId, user.departmentId!));

  return NextResponse.json(assignments);
}

// POST /api/assignments — SUPER_ADMIN and ADMIN assign a copy to a teacher
export async function POST(req: NextRequest) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const body = await req.json();
  const { copyId, teacherId } = body;

  if (!copyId || !teacherId)
    return NextResponse.json(
      { error: "copyId and teacherId are required" },
      { status: 400 }
    );

  // ADMIN: verify the copy belongs to their department
  if (!isSuperAdmin(user)) {
    const [result] = await db
      .select({ deptId: SubjectsTable.departmentId })
      .from(CopiesTable)
      .innerJoin(ExamsTable, eq(CopiesTable.examId, ExamsTable.id))
      .innerJoin(SubjectsTable, eq(ExamsTable.subjectId, SubjectsTable.id))
      .where(eq(CopiesTable.id, copyId));

    if (!result || result.deptId !== user.departmentId)
      return NextResponse.json(
        { error: "Copy not found in your department" },
        { status: 403 }
      );
  }

  const [created] = await db
    .insert(AssignmentsTable)
    .values({
      copyId,
      teacherId,
      assignedBy: user.id,
      status: "PENDING",
    })
    .returning();

  // Update copy status to ASSIGNED
  await db
    .update(CopiesTable)
    .set({ status: "ASSIGNED" })
    .where(eq(CopiesTable.id, copyId));

  return NextResponse.json(created, { status: 201 });
}