"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileCheck, ClipboardList, TrendingUp } from "lucide-react";

type Assignment = {
  id: string;
  status: string;
};

export default function TeacherDashboard() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadData() {
    const res = await fetch("/api/assignments", {
      credentials: "include",
    });

    if (res.ok) {
      const data = await res.json();
      setAssignments(data);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  const total = assignments.length;
  const pending = assignments.filter(a => a.status === "PENDING").length;
  const checked = assignments.filter(a => a.status === "CHECKED").length;

  const progress = total ? Math.round((checked / total) * 100) : 0;

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor your evaluation progress.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <StatCard
          title="Total Assigned"
          value={total}
          icon={<ClipboardList size={22} />}
          gradient="from-indigo-500 to-indigo-700"
        />

        <StatCard
          title="Pending"
          value={pending}
          icon={<FileCheck size={22} />}
          gradient="from-yellow-500 to-orange-500"
        />

        <StatCard
          title="Checked"
          value={checked}
          icon={<TrendingUp size={22} />}
          gradient="from-green-500 to-emerald-600"
        />
      </div>

      {/* Progress Section */}
      <div className="rounded-2xl border bg-background p-6 shadow-sm">
        <div className="flex justify-between mb-2">
          <span className="font-medium">Evaluation Progress</span>
          <span className="text-sm text-muted-foreground">
            {progress}%
          </span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-indigo-600 h-3 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="grid md:grid-cols-2 gap-6">
        <NavCard
          title="Evaluate Copies"
          desc="Start evaluating pending answer sheets"
          href="/teacher/assignments"
        />
        <NavCard
          title="View History"
          desc="See previously evaluated copies"
          href="/teacher/checked"
        />
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, gradient }: any) {
  return (
    <div className={`rounded-2xl p-6 text-white shadow-lg bg-gradient-to-r ${gradient}`}>
      <div className="flex justify-between items-center">
        <div>
          <div className="text-sm opacity-80">{title}</div>
          <div className="text-3xl font-bold mt-1">{value}</div>
        </div>
        {icon}
      </div>
    </div>
  );
}

function NavCard({ title, desc, href }: any) {
  return (
    <Link
      href={href}
      className="rounded-2xl border bg-background p-6 hover:shadow-md transition"
    >
      <h2 className="font-semibold text-lg">{title}</h2>
      <p className="text-sm text-muted-foreground mt-1">{desc}</p>
    </Link>
  );
}