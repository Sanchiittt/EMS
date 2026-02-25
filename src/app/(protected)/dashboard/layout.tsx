// "use client";

// import { ReactNode } from "react";
// import { useCurrentRole } from "@/hooks/auth";
// import Link from "next/link";

// export default function DashboardLayout({
//   children,
// }: {
//   children: ReactNode;
// }) {
//   const role = useCurrentRole();

//   return (
//     <div className="flex min-h-screen bg-muted/40">
//       {/* Sidebar */}
//       <aside className="w-64 border-r bg-background">
//         <div className="p-4 border-b">
//           <h1 className="text-lg font-semibold">College EMS</h1>
//           <p className="text-xs text-muted-foreground">
//             Role: {role ?? "Loading"}
//           </p>
//         </div>

//         <nav className="p-4 space-y-1 text-sm">
//           {role === "SUPER_ADMIN" && (
//             <>
//               <NavItem href="/dashboard/super-admin" label="Dashboard" />
//               <NavItem href="/dashboard/super-admin/departments" label="Departments" />
//               <NavItem href="/dashboard/super-admin/admins" label="Admins" />
//             </>
//           )}

//           {role === "ADMIN" && (
//             <>
//               <NavItem href="/dashboard/admin" label="Dashboard" />
//               <NavItem href="/dashboard/admin/batches" label="Batches" />
//               <NavItem href="/dashboard/admin/subjects" label="Subjects" />
//               <NavItem href="/dashboard/admin/exams" label="Exams" />
//               <NavItem href="/dashboard/admin/copies" label="Copies" />
//               <NavItem href="/dashboard/admin/assignments" label="Assignments" />
//             </>
//           )}

//           {role === "TEACHER" && (
//             <>
//               <NavItem href="/dashboard/teacher" label="Dashboard" />
//               <NavItem href="/dashboard/teacher/assignments" label="Assigned Copies" />
//               <NavItem href="/dashboard/teacher/checked-copies" label="Checked Copies" />
//             </>
//           )}
//         </nav>
//       </aside>

//       {/* Main content */}
//       <main className="flex-1 p-6 overflow-y-auto">
//         {children}
//       </main>
//     </div>
//   );
// }

// function NavItem({ href, label }: { href: string; label: string }) {
//   return (
//     <Link
//       href={href}
//       className="block rounded-md px-3 py-2 hover:bg-muted transition"
//     >
//       {label}
//     </Link>
//   );
// }





"use client";

import { ReactNode } from "react";
import { useCurrentRole } from "@/hooks/auth";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const role = useCurrentRole();

  return (
    <div className="flex min-h-screen bg-muted/40">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-background flex flex-col">
        {/* Header */}
        <div className="p-4 border-b">
          <h1 className="text-lg font-semibold">College EMS</h1>
          <p className="text-xs text-muted-foreground">
            Role: {role ?? "Loading"}
          </p>
        </div>

        {/* Navigation (scrollable) */}
        <nav className="flex-1 p-4 space-y-1 text-sm overflow-y-auto">
          {role === "SUPER_ADMIN" && (
            <>
              <NavItem href="/dashboard/super-admin" label="Dashboard" />
              <NavItem href="/dashboard/super-admin/departments" label="Departments" />
              <NavItem href="/dashboard/super-admin/admins" label="Admins" />
            </>
          )}

          {role === "ADMIN" && (
            <>
              <NavItem href="/dashboard/admin" label="Dashboard" />
              <NavItem href="/dashboard/admin/batches" label="Batches" />
              <NavItem href="/dashboard/admin/subjects" label="Subjects" />
              <NavItem href="/dashboard/admin/exams" label="Exams" />
              <NavItem href="/dashboard/admin/copies" label="Copies" />
              <NavItem href="/dashboard/admin/assignments" label="Assignments" />
            </>
          )}

          {role === "TEACHER" && (
            <>
              <NavItem href="/dashboard/teacher" label="Dashboard" />
              <NavItem href="/dashboard/teacher/assignments" label="Assigned Copies" />
              <NavItem href="/dashboard/teacher/checked-copies" label="Checked Copies" />
            </>
          )}
        </nav>

        {/* Sticky Logout */}
        <div className="p-4 border-t">
          <button
            onClick={() => signOut({ callbackUrl: "/auth/login" })}
            className="w-full flex items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

function NavItem({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="block rounded-md px-3 py-2 hover:bg-muted transition"
    >
      {label}
    </Link>
  );
}