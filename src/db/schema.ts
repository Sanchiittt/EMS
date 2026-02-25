import {
  index,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  integer,
  date,
} from "drizzle-orm/pg-core";

/* ======================================================
   ENUMS
====================================================== */

export const UserRole = pgEnum("user_role", [
  "SUPER_ADMIN",
  "ADMIN",
  "TEACHER",
]);

export const CopyStatus = pgEnum("copy_status", [
  "UPLOADED",
  "ASSIGNED",
  "CHECKED",
]);

export const AssignmentStatus = pgEnum("assignment_status", [
  "PENDING",
  "CHECKED",
]);

/* ======================================================
   DEPARTMENTS
====================================================== */

export const DepartmentsTable = pgTable(
  "departments",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    name: text("name").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("departments_name_unique").on(table.name),
  ]
);

/* ======================================================
   USERS
====================================================== */

export const UsersTable = pgTable(
  "users",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    password: text("password").notNull(),
    mobile: text("mobile"),

    role: UserRole("role").notNull(),

    departmentId: uuid("department_id").references(
      () => DepartmentsTable.id,
      { onDelete: "set null" }
    ),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    uniqueIndex("users_email_unique").on(table.email),
    index("users_department_idx").on(table.departmentId),
  ]
);

/* ======================================================
   EMAIL VERIFICATION TOKENS
====================================================== */

export const EmailVerificationTokenTable = pgTable(
  "email_verification_tokens",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    email: text("email").notNull(),
    token: uuid("token").notNull(),
    expiresAt: timestamp("expires_at", { mode: "date" }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("email_verification_token_unique")
      .on(table.email, table.token),
    uniqueIndex("email_verification_token_only_unique")
      .on(table.token),
    index("email_verification_email_idx").on(table.email),
  ]
);

/* ======================================================
   PASSWORD RESET TOKENS
====================================================== */

export const PasswordResetTokenTable = pgTable(
  "password_reset_tokens",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    email: text("email").notNull(),
    token: uuid("token").notNull(),
    expiresAt: timestamp("expires_at", { mode: "date" }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("password_reset_token_unique")
      .on(table.email, table.token),
    uniqueIndex("password_reset_token_only_unique")
      .on(table.token),
    index("password_reset_email_idx").on(table.email),
  ]
);

/* ======================================================
   BATCHES
====================================================== */

export const BatchesTable = pgTable(
  "batches",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    name: text("name").notNull(),
    departmentId: uuid("department_id")
      .notNull()
      .references(() => DepartmentsTable.id, { onDelete: "cascade" }),
    startYear: integer("start_year").notNull(),
    endYear: integer("end_year").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("batches_department_idx").on(table.departmentId),
    uniqueIndex("batches_unique_per_department")
      .on(table.name, table.departmentId),
  ]
);

/* ======================================================
   SUBJECTS
====================================================== */

export const SubjectsTable = pgTable(
  "subjects",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    name: text("name").notNull(),
    departmentId: uuid("department_id")
      .notNull()
      .references(() => DepartmentsTable.id, { onDelete: "cascade" }),
    semester: integer("semester").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("subjects_department_idx").on(table.departmentId),
    uniqueIndex("subjects_unique_per_dept_sem")
      .on(table.name, table.departmentId, table.semester),
  ]
);

/* ======================================================
   EXAMS
====================================================== */

export const ExamsTable = pgTable(
  "exams",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    name: text("name").notNull(),
    subjectId: uuid("subject_id")
      .notNull()
      .references(() => SubjectsTable.id, { onDelete: "cascade" }),
    batchId: uuid("batch_id")
      .references(() => BatchesTable.id, { onDelete: "set null" }),
    examDate: date("exam_date").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("exams_subject_idx").on(table.subjectId),
    index("exams_batch_idx").on(table.batchId),
  ]
);

/* ======================================================
   COPIES
====================================================== */

export const CopiesTable = pgTable(
  "copies",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    studentRollNo: text("student_roll_no").notNull(),
    examId: uuid("exam_id")
      .notNull()
      .references(() => ExamsTable.id, { onDelete: "cascade" }),
    uploadedBy: uuid("uploaded_by")
      .notNull()
      .references(() => UsersTable.id, { onDelete: "cascade" }),
    fileUrl: text("file_url").notNull(),
    status: CopyStatus("status").default("UPLOADED").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("copies_exam_idx").on(table.examId),
    index("copies_status_idx").on(table.status),
    uniqueIndex("copies_roll_exam_unique")
      .on(table.studentRollNo, table.examId),
  ]
);

/* ======================================================
   ASSIGNMENTS
====================================================== */

export const AssignmentsTable = pgTable(
  "assignments",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    copyId: uuid("copy_id")
      .notNull()
      .references(() => CopiesTable.id, { onDelete: "cascade" }),
    teacherId: uuid("teacher_id")
      .notNull()
      .references(() => UsersTable.id, { onDelete: "cascade" }),
    assignedBy: uuid("assigned_by")
      .notNull()
      .references(() => UsersTable.id, { onDelete: "cascade" }),
    marksGiven: integer("marks_given"),
    status: AssignmentStatus("status").default("PENDING").notNull(),
    checkedAt: timestamp("checked_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("assignments_teacher_idx").on(table.teacherId),
    index("assignments_copy_idx").on(table.copyId),
    uniqueIndex("assignments_copy_unique").on(table.copyId),
  ]
);