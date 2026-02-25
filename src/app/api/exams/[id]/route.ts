// app/api/exams/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { ExamsTable, SubjectsTable } from "@/db/schema";
import { assertRole, getSessionUser, isSuperAdmin } from "@/auth-helpers";

async function getExamWithSubject(examId: string) {
  const [result] = await db
    .select({
      exam: ExamsTable,
      subject: SubjectsTable,
    })
    .from(ExamsTable)
    .innerJoin(SubjectsTable, eq(ExamsTable.subjectId, SubjectsTable.id))
    .where(eq(ExamsTable.id, examId));
  return result;
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const result = await getExamWithSubject(params.id);
  if (!result) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (!isSuperAdmin(user) && result.subject.departmentId !== user.departmentId)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { name, examDate, batchId } = await req.json();

  const [updated] = await db
    .update(ExamsTable)
    .set({
      ...(name && { name }),
      ...(examDate && { examDate }),
      ...(batchId && { batchId }),
    })
    .where(eq(ExamsTable.id, params.id))
    .returning();

  return NextResponse.json(updated);
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const result = await getExamWithSubject(params.id);
  if (!result) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (!isSuperAdmin(user) && result.subject.departmentId !== user.departmentId)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await db.delete(ExamsTable).where(eq(ExamsTable.id, params.id));
  return NextResponse.json({ success: true });
}