// app/api/subjects/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { SubjectsTable } from "@/db/schema";
import { assertRole, getSessionUser, isSuperAdmin } from "@/auth-helpers";

async function getSubject(id: string) {
  const [subject] = await db
    .select()
    .from(SubjectsTable)
    .where(eq(SubjectsTable.id, id));
  return subject;
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const roleError = assertRole(user, ["SUPER_ADMIN", "ADMIN"]);
  if (roleError) return roleError;

  const subject = await getSubject(params.id);
  if (!subject) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (!isSuperAdmin(user) && subject.departmentId !== user.departmentId)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { name, semester } = await req.json();

  const [updated] = await db
    .update(SubjectsTable)
    .set({ ...(name && { name }), ...(semester && { semester }) })
    .where(eq(SubjectsTable.id, params.id))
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

  const subject = await getSubject(params.id);
  if (!subject) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (!isSuperAdmin(user) && subject.departmentId !== user.departmentId)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await db.delete(SubjectsTable).where(eq(SubjectsTable.id, params.id));
  return NextResponse.json({ success: true });
}