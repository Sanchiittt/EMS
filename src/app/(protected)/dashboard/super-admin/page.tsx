// export default function SuperAdminDashboard() {
//   return (
//     <div className="space-y-4">
//       <h1 className="text-2xl font-semibold">Super Admin Dashboard</h1>
//       <p className="text-muted-foreground">
//         Manage departments and department admins.
//       </p>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <Card title="Departments" desc="Create and manage departments" />
//         <Card title="Admins" desc="Manage department admins" />
//         <Card title="Overview" desc="System-wide overview" />
//       </div>
//     </div>
//   );
// }

// function Card({ title, desc }: { title: string; desc: string }) {
//   return (
//     <div className="rounded-lg border bg-background p-4">
//       <h2 className="font-medium">{title}</h2>
//       <p className="text-sm text-muted-foreground mt-1">{desc}</p>
//     </div>
//   );
// }




"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Department = { id: string };
type User = { id: string; role: string };

export default function SuperAdminDashboard() {
  const [deptCount, setDeptCount] = useState(0);
  const [adminCount, setAdminCount] = useState(0);

  useEffect(() => {
    async function loadStats() {
      const [deptRes, userRes] = await Promise.all([
        fetch("/api/departments", { credentials: "include" }),
        fetch("/api/users", { credentials: "include" }),
      ]);

      if (deptRes.ok) {
        const depts: Department[] = await deptRes.json();
        setDeptCount(depts.length);
      }

      if (userRes.ok) {
        const users: User[] = await userRes.json();
        const admins = users.filter((u) => u.role === "ADMIN");
        setAdminCount(admins.length);
      }
    }

    loadStats();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Super Admin Dashboard
        </h1>
        <p className="text-muted-foreground mt-2">
          Manage departments and system administrators.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Departments"
          value={deptCount}
          gradient="from-indigo-500 to-purple-600"
        />
        <StatCard
          title="Department Admins"
          value={adminCount}
          gradient="from-emerald-500 to-teal-600"
        />
        <StatCard
          title="System Status"
          value="Active"
          gradient="from-orange-500 to-red-500"
        />
      </div>

      {/* Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <NavCard
          title="Manage Departments"
          desc="Create, edit and organize departments"
          href="/dashboard/super-admin/departments"
        />
        <NavCard
          title="Manage Admins"
          desc="Create and manage department admins"
          href="/dashboard/super-admin/admins"
        />
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  gradient,
}: {
  title: string;
  value: string | number;
  gradient: string;
}) {
  return (
    <div
      className={`rounded-2xl p-6 text-white shadow-lg bg-gradient-to-br ${gradient} transition-transform hover:scale-[1.03] duration-300`}
    >
      <p className="text-sm opacity-80">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
    </div>
  );
}

function NavCard({
  title,
  desc,
  href,
}: {
  title: string;
  desc: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border bg-background p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <h2 className="text-lg font-semibold group-hover:text-primary transition">
        {title}
      </h2>
      <p className="text-sm text-muted-foreground mt-2">{desc}</p>
    </Link>
  );
}