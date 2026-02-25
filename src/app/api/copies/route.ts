// app/api/copies/route.ts
import { NextRequest, NextResponse } from "next/server";

import { eq } from "drizzle-orm";
import { assertRole, getSessionUser, isSuperAdmin } from "@/auth-helpers";
import { db } from "@/db";
import { CopiesTable, ExamsTable, SubjectsTable } from "@/db/schema";

// GET /api/copies
// SUPER_ADMIN: all
// ADMIN: copies for exams in their department
// TEACHER: copies assigned to them (handled in /api/assignments)
export async function GET(req: NextRequest) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  if (isSuperAdmin(user)) {
    const copies = await db.select().from(CopiesTable);
    return NextResponse.json(copies);
  }

  // ADMIN: copies whose exam's subject belongs to their department
  const copies = await db
    .select({
      id: CopiesTable.id,
      studentRollNo: CopiesTable.studentRollNo,
      examId: CopiesTable.examId,
      uploadedBy: CopiesTable.uploadedBy,
      fileUrl: CopiesTable.fileUrl,
      status: CopiesTable.status,
      createdAt: CopiesTable.createdAt,
    })
    .from(CopiesTable)
    .innerJoin(ExamsTable, eq(CopiesTable.examId, ExamsTable.id))
    .innerJoin(SubjectsTable, eq(ExamsTable.subjectId, SubjectsTable.id))
    .where(eq(SubjectsTable.departmentId, user.departmentId!));

  return NextResponse.json(copies);
}

// POST /api/copies — SUPER_ADMIN and ADMIN (upload a copy)
export async function POST(req: NextRequest) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const body = await req.json();
  const { studentRollNo, examId, fileUrl } = body;

  if (!studentRollNo || !examId || !fileUrl)
    return NextResponse.json(
      { error: "studentRollNo, examId, fileUrl are required" },
      { status: 400 }
    );

  // ADMIN: verify exam belongs to their department
  if (!isSuperAdmin(user)) {
    const [result] = await db
      .select({ deptId: SubjectsTable.departmentId })
      .from(ExamsTable)
      .innerJoin(SubjectsTable, eq(ExamsTable.subjectId, SubjectsTable.id))
      .where(eq(ExamsTable.id, examId));

    if (!result || result.deptId !== user.departmentId)
      return NextResponse.json(
        { error: "Exam not found in your department" },
        { status: 403 }
      );
  }

  const [created] = await db
    .insert(CopiesTable)
    .values({
      studentRollNo,
      examId,
      fileUrl,
      uploadedBy: user.id,
      status: "UPLOADED",
    })
    .returning();

  return NextResponse.json(created, { status: 201 });
}