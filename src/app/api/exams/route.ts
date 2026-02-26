// app/api/exams/route.ts
import { NextRequest, NextResponse } from "next/server";

import { eq } from "drizzle-orm";
import { assertRole, getSessionUser, isSuperAdmin } from "@/auth-helpers";
import { db } from "@/db";
import { ExamsTable, SubjectsTable } from "@/db/schema";

// GET /api/exams
// SUPER_ADMIN: all | ADMIN + TEACHER: only exams whose subject belongs to their dept
export async function GET(req: NextRequest) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN", "TEACHER"]);
  if (roleError) return roleError;

  if (isSuperAdmin(user)) {
    const exams = await db.select().from(ExamsTable);
    return NextResponse.json(exams);
  }

  // Join with subjects to filter by department
  const exams = await db
    .select({
      id: ExamsTable.id,
      name: ExamsTable.name,
      subjectId: ExamsTable.subjectId,
      batchId: ExamsTable.batchId,
      examDate: ExamsTable.examDate,
      createdAt: ExamsTable.createdAt,
    })
    .from(ExamsTable)
    .innerJoin(SubjectsTable, eq(ExamsTable.subjectId, SubjectsTable.id))
    .where(eq(SubjectsTable.departmentId, user.departmentId!));

  return NextResponse.json(exams);
}

// POST /api/exams — SUPER_ADMIN and ADMIN
export async function POST(req: NextRequest) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const body = await req.json();
  const { name, subjectId, batchId, examDate } = body;

  if (!name || !subjectId || !examDate)
    return NextResponse.json(
      { error: "name, subjectId, examDate are required" },
      { status: 400 }
    );

  // ADMIN: verify the subject belongs to their department
  if (!isSuperAdmin(user)) {
    const [subject] = await db
      .select()
      .from(SubjectsTable)
      .where(eq(SubjectsTable.id, subjectId));

    if (!subject || subject.departmentId !== user.departmentId)
      return NextResponse.json(
        { error: "Subject not found in your department" },
        { status: 403 }
      );
  }

  const [created] = await db
    .insert(ExamsTable)
    .values({ name, subjectId, batchId, examDate })
    .returning();

  return NextResponse.json(created, { status: 201 });
}