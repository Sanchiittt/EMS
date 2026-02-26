// app/api/users/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";

import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { db } from "@/db";
import { UsersTable } from "@/db/schema";
import { getSessionUser, isAdmin, isSuperAdmin } from "@/auth-helpers";

async function getUser(id: string) {
  const [found] = await db
    .select()
    .from(UsersTable)
    .where(eq(UsersTable.id, id));
  return found;
}

// GET /api/users/[id]
export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const target = await getUser(params.id);
  if (!target) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // SUPER_ADMIN: any user
  // ADMIN: only users in same department
  // TEACHER/USER: only themselves
  const canAccess =
    isSuperAdmin(user) ||
    (isAdmin(user) && target.departmentId === user.departmentId) ||
    user.id === params.id;

  if (!canAccess)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { password: _, ...safeUser } = target;
  return NextResponse.json(safeUser);
}

// PATCH /api/users/[id]
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  const target = await getUser(params.id);
  if (!target) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const canEdit =
    isSuperAdmin(user) ||
    (isAdmin(user) && target.departmentId === user.departmentId) ||
    user.id === params.id;

  if (!canEdit)
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await req.json();
  const { name, mobile, password, role, departmentId } = body;

  // Only SUPER_ADMIN can change roles or department
  if ((role || departmentId) && !isSuperAdmin(user)) {
    return NextResponse.json(
      { error: "Only SUPER_ADMIN can change role or department" },
      { status: 403 }
    );
  }

  const updateData: Partial<typeof UsersTable.$inferInsert> = {};
  if (name) updateData.name = name;
  if (mobile) updateData.mobile = mobile;
  if (password) updateData.password = await bcrypt.hash(password, 10);
  if (role && isSuperAdmin(user)) updateData.role = role;
  if (departmentId && isSuperAdmin(user)) updateData.departmentId = departmentId;

  const [updated] = await db
    .update(UsersTable)
    .set(updateData)
    .where(eq(UsersTable.id, params.id))
    .returning({
      id: UsersTable.id,
      name: UsersTable.name,
      email: UsersTable.email,
      role: UsersTable.role,
    });

  return NextResponse.json(updated);
}

// DELETE /api/users/[id]
// Only SUPER_ADMIN
export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { user, error } = await getSessionUser();
  if (error) return error;

  if (!isSuperAdmin(user))
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  await db.delete(UsersTable).where(eq(UsersTable.id, params.id));
  return NextResponse.json({ success: true });
}