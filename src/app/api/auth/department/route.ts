import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { DepartmentsTable } from "@/lib/schema";
import { auth } from "@/lib/auth";
import { eq } from "drizzle-orm";

const createDepartmentSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
});

// GET /api/departments - Get all departments (SUPER_ADMIN, ADMIN)
export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!["SUPER_ADMIN", "ADMIN"].includes(session.user.role)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const departments = await db
      .select()
      .from(DepartmentsTable)
      .orderBy(DepartmentsTable.createdAt);

    return NextResponse.json({ data: departments });
  } catch (error) {
    console.error("[GET /api/departments]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// POST /api/departments - Create a department (SUPER_ADMIN only)
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.user.role !== "SUPER_ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const parsed = createDepartmentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const [department] = await db
      .insert(DepartmentsTable)
      .values({ name: parsed.data.name })
      .returning();

    return NextResponse.json({ data: department }, { status: 201 });
  } catch (error: any) {
    if (error?.code === "23505") {
      return NextResponse.json({ error: "Department name already exists" }, { status: 409 });
    }
    console.error("[POST /api/departments]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}