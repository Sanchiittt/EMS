// "use client";

// import { useEffect, useState } from "react";

// type Copy = {
//   id: string;
//   studentRollNo: string;
//   examId: string;
//   status: string;
// };

// type Teacher = {
//   id: string;
//   name: string;
//   email: string;
// };

// type Assignment = {
//   id: string;
//   copyId: string;
//   teacherId: string;
//   status: string;
// };

// export default function AssignmentsPage() {
//   const [copies, setCopies] = useState<Copy[]>([]);
//   const [teachers, setTeachers] = useState<Teacher[]>([]);
//   const [assignments, setAssignments] = useState<Assignment[]>([]);

//   const [copyId, setCopyId] = useState("");
//   const [teacherId, setTeacherId] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [assigning, setAssigning] = useState(false);

//   async function loadData() {
//     try {
//       setLoading(true);

//       const [copiesRes, teachersRes, assignmentsRes] = await Promise.all([
//         fetch("/api/copies", { credentials: "include" }),
//         fetch("/api/users?role=TEACHER", { credentials: "include" }),
//         fetch("/api/assignments", { credentials: "include" }),
//       ]);

//       if (!copiesRes.ok || !teachersRes.ok || !assignmentsRes.ok)
//         throw new Error();

//       const copiesData = await copiesRes.json();
//       setCopies(copiesData.filter((c: Copy) => c.status === "UPLOADED"));

//       setTeachers(await teachersRes.json());
//       setAssignments(await assignmentsRes.json());
//     } catch {
//       setError("Failed to load assignment data");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadData();
//   }, []);

//   async function handleAssign() {
//     if (!copyId || !teacherId) return;

//     try {
//       setAssigning(true);

//       const res = await fetch("/api/assignments", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include",
//         body: JSON.stringify({ copyId, teacherId }),
//       });

//       if (!res.ok) throw new Error();

//       setCopyId("");
//       setTeacherId("");
//       loadData();
//     } catch {
//       setError("Failed to assign copy");
//     } finally {
//       setAssigning(false);
//     }
//   }

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-2xl font-semibold">Assignments</h1>
//         <p className="text-muted-foreground">
//           Assign uploaded copies to teachers.
//         </p>
//       </div>

//       {error && (
//         <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
//           {error}
//         </div>
//       )}

//       {/* Assign Form */}
//       <div className="border rounded-lg p-4 space-y-4 bg-background">
//         <h2 className="font-medium">Assign Copy</h2>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
//           <select
//             value={copyId}
//             onChange={(e) => setCopyId(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           >
//             <option value="">Select Copy</option>
//             {copies.map((c) => (
//               <option key={c.id} value={c.id}>
//                 Roll No: {c.studentRollNo}
//               </option>
//             ))}
//           </select>

//           <select
//             value={teacherId}
//             onChange={(e) => setTeacherId(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           >
//             <option value="">Select Teacher</option>
//             {teachers.map((t) => (
//               <option key={t.id} value={t.id}>
//                 {t.name} ({t.email})
//               </option>
//             ))}
//           </select>

//           <button
//             onClick={handleAssign}
//             disabled={assigning}
//             className="bg-black text-white rounded px-4 py-2 text-sm disabled:opacity-50"
//           >
//             {assigning ? "Assigning..." : "Assign"}
//           </button>
//         </div>
//       </div>

//       {/* Assignments Table */}
//       <div className="border rounded-lg overflow-hidden bg-background">
//         <table className="w-full text-sm">
//           <thead className="bg-muted/40 border-b">
//             <tr>
//               <th className="px-4 py-2 text-left">Copy</th>
//               <th className="px-4 py-2 text-left">Teacher</th>
//               <th className="px-4 py-2 text-left">Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading && (
//               <tr>
//                 <td colSpan={3} className="text-center py-4">
//                   Loading...
//                 </td>
//               </tr>
//             )}

//             {!loading && assignments.length === 0 && (
//               <tr>
//                 <td colSpan={3} className="text-center py-4 text-muted-foreground">
//                   No assignments yet
//                 </td>
//               </tr>
//             )}

//             {assignments.map((a) => (
//               <tr key={a.id} className="border-b">
//                 <td className="px-4 py-2">{a.copyId}</td>
//                 <td className="px-4 py-2">{a.teacherId}</td>
//                 <td className="px-4 py-2">{a.status}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }





"use client";

import { useEffect, useState } from "react";
import { RefreshCcw } from "lucide-react";

type Copy = {
  id: string;
  studentRollNo: string;
  examId: string;
  status: string;
};

type Teacher = {
  id: string;
  name: string;
  email: string;
  role: string;
};

type Assignment = {
  id: string;
  copyId: string;
  teacherId: string;
  status: string;
  marksGiven: number | null;
  checkedAt: string | null;
};

export default function AssignmentsPage() {
  const [copies, setCopies] = useState<Copy[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selectedCopies, setSelectedCopies] = useState<string[]>([]);
  const [teacherId, setTeacherId] = useState("");

  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [examId, setExamId] = useState("");
const [exams, setExams] = useState<{ id: string; name: string }[]>([]);

  async function loadData() {
    try {
      setLoading(true);

    const [copiesRes, teachersRes, assignmentsRes, examsRes] = await Promise.all([
  fetch("/api/copies", { credentials: "include" }),
  fetch("/api/users", { credentials: "include" }),
  fetch("/api/assignments", { credentials: "include" }),
  fetch("/api/exams", { credentials: "include" }),
]);

setExams(await examsRes.json());
      if (!copiesRes.ok || !teachersRes.ok || !assignmentsRes.ok)
        throw new Error();

      const copiesData = await copiesRes.json();
      const users = await teachersRes.json();
      const assignmentsData = await assignmentsRes.json();

      // Only unassigned copies selectable
      const unassigned = copiesData.filter(
        (c: Copy) => c.status === "UPLOADED"
      );

      setCopies(unassigned);
      setTeachers(users.filter((u: Teacher) => u.role === "TEACHER"));
      setAssignments(assignmentsData);
    } catch {
      setError("Failed to load assignment data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);



  async function handleAssignByExam() {
  if (!examId || !teacherId) return;

  try {
    setAssigning(true);

    const examCopies = copies.filter(
      (c) => c.examId === examId && c.status === "UPLOADED"
    );

    for (const copy of examCopies) {
      await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          copyId: copy.id,
          teacherId,
        }),
      });
    }

    setExamId("");
    setTeacherId("");
    loadData();
  } catch {
    setError("Failed to assign exam copies");
  } finally {
    setAssigning(false);
  }
}
  async function handleBulkAssign() {
    if (selectedCopies.length === 0 || !teacherId) return;

    try {
      setAssigning(true);

      for (const copyId of selectedCopies) {
        await fetch("/api/assignments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ copyId, teacherId }),
        });
      }

      setSelectedCopies([]);
      setTeacherId("");
      loadData();
    } catch {
      setError("Failed to assign copies");
    } finally {
      setAssigning(false);
    }
  }

  function toggleCopy(id: string) {
    setSelectedCopies((prev) =>
      prev.includes(id)
        ? prev.filter((c) => c !== id)
        : [...prev, id]
    );
  }

  function selectAll() {
    if (selectedCopies.length === copies.length) {
      setSelectedCopies([]);
    } else {
      setSelectedCopies(copies.map((c) => c.id));
    }
  }

  function getTeacherName(id: string) {
    return teachers.find((t) => t.id === id)?.name || "-";
  }

  function getCopyRoll(id: string) {
    return (
      copies.find((c) => c.id === id)?.studentRollNo ||
      id
    );
  }

  function badge(status: string) {
    const styles: any = {
      PENDING: "bg-blue-100 text-blue-700",
      CHECKED: "bg-green-100 text-green-700",
    };

    return (
      <span className={`px-2 py-1 text-xs rounded-full ${styles[status]}`}>
        {status}
      </span>
    );
  }

  const total = assignments.length;
  const pending = assignments.filter((a) => a.status === "PENDING").length;
  const checked = assignments.filter((a) => a.status === "CHECKED").length;

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold">Assignments</h1>
        <p className="text-muted-foreground">
          Allocate answer sheets to teachers and monitor progress.
        </p>
      </div>

      {error && (
        <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <Stat label="Total Assigned" value={total} />
        <Stat label="Pending" value={pending} />
        <Stat label="Checked" value={checked} />
      </div>


<div className="border rounded-2xl bg-background p-6 space-y-4 shadow-sm">
  <h2 className="font-semibold">Assign Entire Exam</h2>

  <div className="grid md:grid-cols-3 gap-4">
    <select
      value={examId}
      onChange={(e) => setExamId(e.target.value)}
      className="border rounded-xl px-3 py-2 text-sm"
    >
      <option value="">Select Exam</option>
      {exams.map((e) => (
        <option key={e.id} value={e.id}>
          {e.name}
        </option>
      ))}
    </select>

    <select
      value={teacherId}
      onChange={(e) => setTeacherId(e.target.value)}
      className="border rounded-xl px-3 py-2 text-sm"
    >
      <option value="">Select Teacher</option>
      {teachers.map((t) => (
        <option key={t.id} value={t.id}>
          {t.name}
        </option>
      ))}
    </select>

    <button
      onClick={handleAssignByExam}
      disabled={assigning}
      className="bg-green-600 text-white rounded-xl px-4 py-2 text-sm hover:bg-green-700"
    >
      {assigning ? "Assigning..." : "Assign Entire Exam"}
    </button>
  </div>
</div>


      {/* Bulk Assign */}
      <div className="border rounded-2xl bg-background p-6 space-y-4 shadow-sm">
        <h2 className="font-semibold">Bulk Assign Copies</h2>

        <div className="grid md:grid-cols-3 gap-4">
          <select
            value={teacherId}
            onChange={(e) => setTeacherId(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm"
          >
            <option value="">Select Teacher</option>
            {teachers.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.email})
              </option>
            ))}
          </select>

          <button
            onClick={handleBulkAssign}
            disabled={assigning}
            className="bg-indigo-600 text-white rounded-xl px-4 py-2 text-sm hover:bg-indigo-700"
          >
            {assigning ? "Assigning..." : "Assign Selected"}
          </button>

          <button
            onClick={selectAll}
            className="border rounded-xl px-4 py-2 text-sm"
          >
            {selectedCopies.length === copies.length
              ? "Unselect All"
              : "Select All"}
          </button>
        </div>

        {/* Copy List */}
        <div className="max-h-60 overflow-y-auto border rounded-xl p-4 space-y-2">
          {copies.map((c) => (
            <label key={c.id} className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={selectedCopies.includes(c.id)}
                onChange={() => toggleCopy(c.id)}
              />
              Roll No: {c.studentRollNo}
            </label>
          ))}
        </div>
      </div>

      {/* Assignments Table */}
      <div className="border rounded-2xl overflow-hidden bg-background shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 border-b">
            <tr>
              <th className="px-6 py-3 text-left">Roll No</th>
              <th className="px-6 py-3 text-left">Teacher</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Marks</th>
              <th className="px-6 py-3 text-left">Checked At</th>
              <th className="px-6 py-3 text-left">Reassign</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={6} className="text-center py-6">
                  Loading...
                </td>
              </tr>
            )}

            {!loading &&
              assignments.map((a) => (
                <tr key={a.id} className="border-b hover:bg-muted/30">
                  <td className="px-6 py-3">
                    {getCopyRoll(a.copyId)}
                  </td>
                  <td className="px-6 py-3">
                    {getTeacherName(a.teacherId)}
                  </td>
                  <td className="px-6 py-3">
                    {badge(a.status)}
                  </td>
                  <td className="px-6 py-3">
                    {a.marksGiven ?? "-"}
                  </td>
                  <td className="px-6 py-3">
                    {a.checkedAt
                      ? new Date(a.checkedAt).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="px-6 py-3">
                    <button className="text-indigo-600 hover:underline text-sm">
                      <RefreshCcw size={14} className="inline mr-1" />
                      Reassign
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Stat({ label, value }: any) {
  return (
    <div className="rounded-xl bg-gray-100 p-4 text-center">
      <div className="text-sm text-gray-600">{label}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  );
}