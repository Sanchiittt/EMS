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
  "USER",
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
   USERS TABLE (ORIGINAL STRUCTURE RESTORED)
====================================================== */

export const UsersTable = pgTable(
  "users",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    emailVerified: timestamp("email_verified", { mode: "date" }),
    password: text("password").notNull(),
    mobile: text("mobile"),

    role: UserRole("role").default("USER").notNull(),

    departmentId: uuid("department_id"),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at")
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [
    uniqueIndex("users_email_key").on(table.email),
    index("users_name_email_mobile_idx").on(
      table.name,
      table.email,
      table.mobile
    ),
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
  },
  (table) => [
    uniqueIndex("email_verification_tokens_email_token_key").on(
      table.email,
      table.token
    ),
    uniqueIndex("email_verification_tokens_token_key").on(table.token),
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
  },
  (table) => [
    uniqueIndex("password_reset_tokens_email_token_key").on(
      table.email,
      table.token
    ),
    uniqueIndex("password_reset_tokens_token_key").on(table.token),
  ]
);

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
  (table) => [uniqueIndex("departments_name_key").on(table.name)]
);

/* ======================================================
   BATCHES
====================================================== */

export const BatchesTable = pgTable(
  "batches",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    name: text("name").notNull(),
    departmentId: uuid("department_id").notNull(),
    startYear: integer("start_year").notNull(),
    endYear: integer("end_year").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("batches_department_idx").on(table.departmentId),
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
    departmentId: uuid("department_id").notNull(),
    semester: integer("semester").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("subjects_department_idx").on(table.departmentId),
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
    subjectId: uuid("subject_id").notNull(),
    batchId: uuid("batch_id"),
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
    examId: uuid("exam_id").notNull(),
    uploadedBy: uuid("uploaded_by").notNull(),
    fileUrl: text("file_url").notNull(),
    status: CopyStatus("status").default("UPLOADED").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("copies_exam_idx").on(table.examId),
    index("copies_status_idx").on(table.status),
  ]
);

/* ======================================================
   ASSIGNMENTS
====================================================== */

export const AssignmentsTable = pgTable(
  "assignments",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    copyId: uuid("copy_id").notNull(),
    teacherId: uuid("teacher_id").notNull(),
    assignedBy: uuid("assigned_by").notNull(),
    marksGiven: integer("marks_given"),
    status: AssignmentStatus("status").default("PENDING").notNull(),
    checkedAt: timestamp("checked_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("assignments_teacher_idx").on(table.teacherId),
    index("assignments_copy_idx").on(table.copyId),
  ]
);