// "use client"

// import React from 'react';
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover";
// import { signOut } from "next-auth/react";
// import { BookOpen, Home, Settings, Users, BarChart3, LogOut } from 'lucide-react';

// export default function AdminDashboard() {
//   const handleLogout = async () => {
//     await signOut({ redirectTo: "/auth/login" });
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Top Navigation Bar */}
//       <nav className="bg-white shadow-sm border-b px-6 py-3">
//         <div className="flex items-center justify-between">
//           <h1 className="text-2xl font-semibold text-gray-800">Admin Dashboard</h1>
          
//           <Popover>
//             <PopoverTrigger asChild>
//               <button className="flex items-center gap-2 hover:bg-gray-50 rounded-lg p-2 transition-colors">
//                 <Avatar className="h-8 w-8">
//                   <AvatarImage src="/images/user_alt_icon.png" alt="Admin" />
//                   <AvatarFallback>AD</AvatarFallback>
//                 </Avatar>
//                 <span className="text-sm font-medium text-gray-700">Admin User</span>
//               </button>
//             </PopoverTrigger>
//             <PopoverContent className="w-56" align="end">
//               <div className="space-y-1">
//                 <button className="w-full flex items-center gap-2 rounded-lg p-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
//                   <Settings className="h-4 w-4" />
//                   Profile Settings
//                 </button>
//                 <button 
//                   onClick={handleLogout}
//                   className="w-full flex items-center gap-2 rounded-lg p-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
//                 >
//                   <LogOut className="h-4 w-4" />
//                   Logout
//                 </button>
//               </div>
//             </PopoverContent>
//           </Popover>
//         </div>
//       </nav>

//       <div className="flex">
//         {/* Sidebar */}
//         <aside className="w-64 bg-white border-r min-h-[calc(100vh-64px)] p-4">
//           <nav className="space-y-2">
//             <button className="w-full flex items-center gap-2 rounded-lg p-2 text-gray-700 hover:bg-gray-100 transition-colors">
//               <Home className="h-4 w-4" />
//               <span className="text-sm">Dashboard</span>
//             </button>
//             <button className="w-full flex items-center gap-2 rounded-lg p-2 text-gray-700 hover:bg-gray-100 transition-colors">
//               <Users className="h-4 w-4" />
//               <span className="text-sm">Users</span>
//             </button>
//             <button className="w-full flex items-center gap-2 rounded-lg p-2 text-gray-700 hover:bg-gray-100 transition-colors">
//               <BookOpen className="h-4 w-4" />
//               <span className="text-sm">Content</span>
//             </button>
//             <button className="w-full flex items-center gap-2 rounded-lg p-2 text-gray-700 hover:bg-gray-100 transition-colors">
//               <BarChart3 className="h-4 w-4" />
//               <span className="text-sm">Analytics</span>
//             </button>
//           </nav>
//         </aside>

//         {/* Main Content */}
//         <main className="flex-1 p-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {/* Dashboard Cards */}
//             <div className="bg-white rounded-lg shadow p-6">
//               <h3 className="text-lg font-medium text-gray-800">Total Users</h3>
//               <p className="text-3xl font-bold text-gray-900 mt-2">1,234</p>
//               <p className="text-sm text-green-600 mt-2">↑ 12% from last month</p>
//             </div>
            
//             <div className="bg-white rounded-lg shadow p-6">
//               <h3 className="text-lg font-medium text-gray-800">Active Sessions</h3>
//               <p className="text-3xl font-bold text-gray-900 mt-2">567</p>
//               <p className="text-sm text-green-600 mt-2">↑ 8% from last week</p>
//             </div>
            
//             <div className="bg-white rounded-lg shadow p-6">
//               <h3 className="text-lg font-medium text-gray-800">Total Revenue</h3>
//               <p className="text-3xl font-bold text-gray-900 mt-2">$12,345</p>
//               <p className="text-sm text-red-600 mt-2">↓ 3% from last month</p>
//             </div>
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }




// export default function AdminDashboard() {
//   return (
//     <div className="space-y-4">
//       <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
//       <p className="text-muted-foreground">
//         Manage batches, subjects, exams and copies.
//       </p>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <Card title="Batches" desc="Create and manage batches" />
//         <Card title="Subjects" desc="Assign subjects to departments" />
//         <Card title="Exams" desc="Create and schedule exams" />
//         <Card title="Copies" desc="Upload and assign answer copies" />
//         <Card title="Assignments" desc="Assign copies to teachers" />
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




// "use client";

// import { useEffect, useState } from "react";
// import {
//   Users,
//   BookOpen,
//   Layers,
//   FileText,
//   ClipboardCheck,
//   CheckCircle,
// } from "lucide-react";

// type Copy = { status: string };
// type User = { role: string };

// export default function AdminDashboard() {
//   const [loading, setLoading] = useState(true);
//   const [stats, setStats] = useState({
//     batches: 0,
//     subjects: 0,
//     exams: 0,
//     copies: 0,
//     unassigned: 0,
//     assigned: 0,
//     checked: 0,
//     teachers: 0,
//   });

//   async function loadStats() {
//     setLoading(true);

//     const [
//       batchesRes,
//       subjectsRes,
//       examsRes,
//       copiesRes,
//       usersRes,
//     ] = await Promise.all([
//       fetch("/api/batches", { credentials: "include" }),
//       fetch("/api/subjects", { credentials: "include" }),
//       fetch("/api/exams", { credentials: "include" }),
//       fetch("/api/copies", { credentials: "include" }),
//       fetch("/api/users", { credentials: "include" }),
//     ]);

//     const batches = batchesRes.ok ? await batchesRes.json() : [];
//     const subjects = subjectsRes.ok ? await subjectsRes.json() : [];
//     const exams = examsRes.ok ? await examsRes.json() : [];
//     const copies: Copy[] = copiesRes.ok ? await copiesRes.json() : [];
//     const users: User[] = usersRes.ok ? await usersRes.json() : [];

//     setStats({
//       batches: batches.length,
//       subjects: subjects.length,
//       exams: exams.length,
//       copies: copies.length,
//       unassigned: copies.filter((c) => c.status === "UPLOADED").length,
//       assigned: copies.filter((c) => c.status === "ASSIGNED").length,
//       checked: copies.filter((c) => c.status === "CHECKED").length,
//       teachers: users.filter((u) => u.role === "TEACHER").length,
//     });

//     setLoading(false);
//   }

//   useEffect(() => {
//     loadStats();
//   }, []);

//   const progress =
//     stats.copies === 0
//       ? 0
//       : Math.round((stats.checked / stats.copies) * 100);

//   return (
//     <div className="space-y-8">
//       {/* Header */}
//       <div>
//         <h1 className="text-3xl font-bold tracking-tight">
//           Admin Dashboard
//         </h1>
//         <p className="text-muted-foreground mt-1">
//           Overview of academic setup and evaluation progress.
//         </p>
//       </div>

//       {loading ? (
//         <div className="text-muted-foreground">Loading dashboard...</div>
//       ) : (
//         <>
//           {/* Top Stats */}
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//             <StatCard
//               title="Batches"
//               value={stats.batches}
//               icon={<Layers size={20} />}
//               gradient="from-indigo-500 to-purple-500"
//             />
//             <StatCard
//               title="Subjects"
//               value={stats.subjects}
//               icon={<BookOpen size={20} />}
//               gradient="from-blue-500 to-cyan-500"
//             />
//             <StatCard
//               title="Exams"
//               value={stats.exams}
//               icon={<FileText size={20} />}
//               gradient="from-orange-500 to-red-500"
//             />
//             <StatCard
//               title="Teachers"
//               value={stats.teachers}
//               icon={<Users size={20} />}
//               gradient="from-green-500 to-emerald-500"
//             />
//           </div>

//           {/* Evaluation Status */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <SimpleCard
//               title="Total Copies"
//               value={stats.copies}
//               icon={<ClipboardCheck size={18} />}
//             />
//             <SimpleCard
//               title="Unassigned"
//               value={stats.unassigned}
//               icon={<FileText size={18} />}
//             />
//             <SimpleCard
//               title="Checked"
//               value={stats.checked}
//               icon={<CheckCircle size={18} />}
//             />
//           </div>

//           {/* Progress Section */}
//           <div className="rounded-2xl border bg-background p-6 shadow-sm space-y-4">
//             <h2 className="text-lg font-semibold">
//               Evaluation Progress
//             </h2>

//             <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
//               <div
//                 className="bg-gradient-to-r from-green-400 to-emerald-600 h-3 transition-all duration-500"
//                 style={{ width: `${progress}%` }}
//               />
//             </div>

//             <div className="text-sm text-muted-foreground">
//               {progress}% of answer sheets evaluated
//             </div>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// function StatCard({
//   title,
//   value,
//   icon,
//   gradient,
// }: {
//   title: string;
//   value: number;
//   icon: React.ReactNode;
//   gradient: string;
// }) {
//   return (
//     <div
//       className={`rounded-2xl p-6 text-white shadow-md bg-gradient-to-br ${gradient}`}
//     >
//       <div className="flex justify-between items-center">
//         <div className="text-sm opacity-80">{title}</div>
//         {icon}
//       </div>
//       <div className="text-3xl font-bold mt-3">{value}</div>
//     </div>
//   );
// }

// function SimpleCard({
//   title,
//   value,
//   icon,
// }: {
//   title: string;
//   value: number;
//   icon: React.ReactNode;
// }) {
//   return (
//     <div className="rounded-2xl border bg-background p-6 shadow-sm hover:shadow-md transition">
//       <div className="flex items-center justify-between">
//         <div className="text-sm text-muted-foreground">{title}</div>
//         {icon}
//       </div>
//       <div className="text-2xl font-semibold mt-3">{value}</div>
//     </div>
//   );
// }








"use client";

import { useEffect, useState } from "react";
import {
  Users,
  BookOpen,
  Layers,
  FileText,
  ClipboardCheck,
  CheckCircle,
} from "lucide-react";

type Copy = {
  id: string;
  status: string;
  studentRollNo: string;
  createdAt: string;
};

type Assignment = {
  id: string;
  status: string;
  createdAt: string;
};

type User = { role: string };

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    batches: 0,
    subjects: 0,
    exams: 0,
    copies: 0,
    unassigned: 0,
    assigned: 0,
    checked: 0,
    teachers: 0,
  });

  const [recentCopies, setRecentCopies] = useState<Copy[]>([]);
  const [recentAssignments, setRecentAssignments] = useState<Assignment[]>([]);

  async function loadStats() {
    setLoading(true);

    const [
      batchesRes,
      subjectsRes,
      examsRes,
      copiesRes,
      assignmentsRes,
      usersRes,
    ] = await Promise.all([
      fetch("/api/batches", { credentials: "include" }),
      fetch("/api/subjects", { credentials: "include" }),
      fetch("/api/exams", { credentials: "include" }),
      fetch("/api/copies", { credentials: "include" }),
      fetch("/api/assignments", { credentials: "include" }),
      fetch("/api/users", { credentials: "include" }),
    ]);

    const batches = batchesRes.ok ? await batchesRes.json() : [];
    const subjects = subjectsRes.ok ? await subjectsRes.json() : [];
    const exams = examsRes.ok ? await examsRes.json() : [];
    const copies: Copy[] = copiesRes.ok ? await copiesRes.json() : [];
    const assignments: Assignment[] = assignmentsRes.ok
      ? await assignmentsRes.json()
      : [];
    const users: User[] = usersRes.ok ? await usersRes.json() : [];

    setStats({
      batches: batches.length,
      subjects: subjects.length,
      exams: exams.length,
      copies: copies.length,
      unassigned: copies.filter((c) => c.status === "UPLOADED").length,
      assigned: copies.filter((c) => c.status === "ASSIGNED").length,
      checked: copies.filter((c) => c.status === "CHECKED").length,
      teachers: users.filter((u) => u.role === "TEACHER").length,
    });

    setRecentCopies(copies.slice(-5).reverse());
    setRecentAssignments(assignments.slice(-5).reverse());

    setLoading(false);
  }

  useEffect(() => {
    loadStats();
  }, []);

  const progress =
    stats.copies === 0
      ? 0
      : Math.round((stats.checked / stats.copies) * 100);

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground mt-1">
          Overview of academic setup and evaluation progress.
        </p>
      </div>

      {loading ? (
        <div>Loading dashboard...</div>
      ) : (
        <>
          {/* Top Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatCard title="Batches" value={stats.batches} icon={<Layers size={18} />} />
            <StatCard title="Subjects" value={stats.subjects} icon={<BookOpen size={18} />} />
            <StatCard title="Exams" value={stats.exams} icon={<FileText size={18} />} />
            <StatCard title="Teachers" value={stats.teachers} icon={<Users size={18} />} />
          </div>

          {/* Evaluation Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SimpleCard title="Total Copies" value={stats.copies} icon={<ClipboardCheck size={18} />} />
            <SimpleCard title="Unassigned" value={stats.unassigned} icon={<FileText size={18} />} />
            <SimpleCard title="Checked" value={stats.checked} icon={<CheckCircle size={18} />} />
          </div>

          {/* Progress Section */}
          <div className="rounded-2xl border bg-background p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold">Evaluation Progress</h2>

            <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-green-400 to-emerald-600 h-3 transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="text-sm text-muted-foreground">
              {progress}% of answer sheets evaluated
            </div>

            {/* Status Breakdown */}
            <div className="grid grid-cols-3 gap-4 pt-4 text-sm">
              <div>
                <div className="font-semibold">{stats.unassigned}</div>
                <div className="text-muted-foreground">Unassigned</div>
              </div>
              <div>
                <div className="font-semibold">{stats.assigned}</div>
                <div className="text-muted-foreground">Assigned</div>
              </div>
              <div>
                <div className="font-semibold">{stats.checked}</div>
                <div className="text-muted-foreground">Checked</div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Recent Uploads */}
            <div className="rounded-2xl border bg-background p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4">
                Recent Uploads
              </h2>
              {recentCopies.length === 0 ? (
                <div className="text-muted-foreground text-sm">
                  No recent uploads
                </div>
              ) : (
                <ul className="space-y-3 text-sm">
                  {recentCopies.map((c) => (
                    <li key={c.id} className="flex justify-between">
                      <span>{c.studentRollNo}</span>
                      <span className="text-muted-foreground">
                        {c.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Recent Allocations */}
            <div className="rounded-2xl border bg-background p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4">
                Recent Allocations
              </h2>
              {recentAssignments.length === 0 ? (
                <div className="text-muted-foreground text-sm">
                  No recent allocations
                </div>
              ) : (
                <ul className="space-y-3 text-sm">
                  {recentAssignments.map((a) => (
                    <li key={a.id} className="flex justify-between">
                      <span>Assignment #{a.id.slice(0, 6)}</span>
                      <span className="text-muted-foreground">
                        {a.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  const gradients: Record<string, string> = {
    Batches: "from-indigo-500 to-blue-500",
    Subjects: "from-blue-500 to-cyan-500",
    Exams: "from-orange-500 to-red-500",
    Teachers: "from-green-500 to-emerald-500",
  };

  return (
    <div
      className={`rounded-2xl p-6 shadow-md text-white bg-gradient-to-br ${
        gradients[title] || "from-gray-500 to-gray-600"
      }`}
    >
      <div className="flex justify-between items-center text-sm opacity-90">
        <span>{title}</span>
        {icon}
      </div>
      <div className="text-3xl font-bold mt-3">{value}</div>
    </div>
  );
}

function SimpleCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border bg-background p-6 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-center text-sm text-muted-foreground">
        <span>{title}</span>
        {icon}
      </div>
      <div className="text-2xl font-semibold mt-3">{value}</div>
    </div>
  );
}