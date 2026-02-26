// "use client";

// import { useEffect, useState } from "react";

// type Subject = {
//   id: string;
//   name: string;
// };

// type Batch = {
//   id: string;
//   name: string;
// };

// type Exam = {
//   id: string;
//   name: string;
//   subjectId: string;
//   batchId: string | null;
//   examDate: string;
// };

// export default function ExamsPage() {
//   const [subjects, setSubjects] = useState<Subject[]>([]);
//   const [batches, setBatches] = useState<Batch[]>([]);
//   const [exams, setExams] = useState<Exam[]>([]);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   // form state
//   const [name, setName] = useState("");
//   const [subjectId, setSubjectId] = useState("");
//   const [batchId, setBatchId] = useState("");
//   const [examDate, setExamDate] = useState("");
//   const [creating, setCreating] = useState(false);

//   async function loadData() {
//     try {
//       setLoading(true);

//       const [subjectsRes, batchesRes, examsRes] = await Promise.all([
//         fetch("/api/subjects", { credentials: "include" }),
//         fetch("/api/batches", { credentials: "include" }),
//         fetch("/api/exams", { credentials: "include" }),
//       ]);

//       if (!subjectsRes.ok || !batchesRes.ok || !examsRes.ok) {
//         throw new Error();
//       }

//       setSubjects(await subjectsRes.json());
//       setBatches(await batchesRes.json());
//       setExams(await examsRes.json());
//     } catch {
//       setError("Failed to load exams data");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadData();
//   }, []);

//   async function handleCreateExam() {
//     if (!name || !subjectId || !examDate) return;

//     try {
//       setCreating(true);

//       const res = await fetch("/api/exams", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include",
//         body: JSON.stringify({
//           name,
//           subjectId,
//           batchId: batchId || null,
//           examDate,
//         }),
//       });

//       if (!res.ok) throw new Error();

//       setName("");
//       setSubjectId("");
//       setBatchId("");
//       setExamDate("");
//       loadData();
//     } catch {
//       setError("Failed to create exam");
//     } finally {
//       setCreating(false);
//     }
//   }

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-2xl font-semibold">Exams</h1>
//         <p className="text-muted-foreground">
//           Create and manage exams for your department.
//         </p>
//       </div>

//       {error && (
//         <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
//           {error}
//         </div>
//       )}

//       {/* Create Exam */}
//       <div className="border rounded-lg p-4 space-y-4 bg-background">
//         <h2 className="font-medium">Create Exam</h2>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
//           <input
//             placeholder="Exam name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />

//           <select
//             value={subjectId}
//             onChange={(e) => setSubjectId(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           >
//             <option value="">Select Subject</option>
//             {subjects.map((s) => (
//               <option key={s.id} value={s.id}>
//                 {s.name}
//               </option>
//             ))}
//           </select>

//           <select
//             value={batchId}
//             onChange={(e) => setBatchId(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           >
//             <option value="">Select Batch (optional)</option>
//             {batches.map((b) => (
//               <option key={b.id} value={b.id}>
//                 {b.name}
//               </option>
//             ))}
//           </select>

//           <input
//             type="date"
//             value={examDate}
//             onChange={(e) => setExamDate(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />
//         </div>

//         <button
//           onClick={handleCreateExam}
//           disabled={creating}
//           className="bg-black text-white rounded px-4 py-2 text-sm disabled:opacity-50"
//         >
//           {creating ? "Creating..." : "Add Exam"}
//         </button>
//       </div>

//       {/* Exams Table */}
//       <div className="border rounded-lg overflow-hidden bg-background">
//         <table className="w-full text-sm">
//           <thead className="bg-muted/40 border-b">
//             <tr>
//               <th className="px-4 py-2 text-left">Name</th>
//               <th className="px-4 py-2 text-left">Subject</th>
//               <th className="px-4 py-2 text-left">Exam Date</th>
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

//             {!loading && exams.length === 0 && (
//               <tr>
//                 <td colSpan={3} className="text-center py-4 text-muted-foreground">
//                   No exams found
//                 </td>
//               </tr>
//             )}

//             {exams.map((e) => (
//               <tr key={e.id} className="border-b">
//                 <td className="px-4 py-2">{e.name}</td>
//                 <td className="px-4 py-2">
//                   {subjects.find((s) => s.id === e.subjectId)?.name || "-"}
//                 </td>
//                 <td className="px-4 py-2">
//                   {new Date(e.examDate).toLocaleDateString()}
//                 </td>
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
import { Pencil, Trash2, CalendarDays } from "lucide-react";

type Subject = {
  id: string;
  name: string;
};

type Batch = {
  id: string;
  name: string;
};

type Exam = {
  id: string;
  name: string;
  subjectId: string;
  batchId: string | null;
  examDate: string;
};

export default function ExamsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [exams, setExams] = useState<Exam[]>([]);
  const [filtered, setFiltered] = useState<Exam[]>([]);

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [batchId, setBatchId] = useState("");
  const [examDate, setExamDate] = useState("");
  const [creating, setCreating] = useState(false);

  const [editing, setEditing] = useState<Exam | null>(null);
  const [editName, setEditName] = useState("");
  const [editSubject, setEditSubject] = useState("");
  const [editBatch, setEditBatch] = useState("");
  const [editDate, setEditDate] = useState("");

  async function loadData() {
    setLoading(true);

    const [subjectsRes, batchesRes, examsRes] = await Promise.all([
      fetch("/api/subjects", { credentials: "include" }),
      fetch("/api/batches", { credentials: "include" }),
      fetch("/api/exams", { credentials: "include" }),
    ]);

    const subjectsData = subjectsRes.ok ? await subjectsRes.json() : [];
    const batchesData = batchesRes.ok ? await batchesRes.json() : [];
    const examsData = examsRes.ok ? await examsRes.json() : [];

    setSubjects(subjectsData);
    setBatches(batchesData);
    setExams(examsData);
    setFiltered(examsData);

    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (!search) {
      setFiltered(exams);
    } else {
      setFiltered(
        exams.filter((e) =>
          e.name.toLowerCase().includes(search.toLowerCase())
        )
      );
    }
  }, [search, exams]);

  async function handleCreateExam() {
    if (!name || !subjectId || !examDate) return;

    setCreating(true);

    await fetch("/api/exams", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        name,
        subjectId,
        batchId: batchId || null,
        examDate,
      }),
    });

    setName("");
    setSubjectId("");
    setBatchId("");
    setExamDate("");
    await loadData();
    setCreating(false);
  }

  async function handleUpdate() {
    if (!editing) return;

    await fetch(`/api/exams/${editing.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        name: editName,
        subjectId: editSubject,
        batchId: editBatch || null,
        examDate: editDate,
      }),
    });

    setEditing(null);
    await loadData();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this exam?")) return;

    await fetch(`/api/exams/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    await loadData();
  }

  function openEdit(exam: Exam) {
    setEditing(exam);
    setEditName(exam.name);
    setEditSubject(exam.subjectId);
    setEditBatch(exam.batchId || "");
    setEditDate(exam.examDate.split("T")[0]);
  }

  function getSubjectName(id: string) {
    return subjects.find((s) => s.id === id)?.name || "-";
  }

  function getBatchName(id: string | null) {
    return batches.find((b) => b.id === id)?.name || "-";
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Exams</h1>
        <p className="text-muted-foreground">
          Create and manage department exams.
        </p>
      </div>

      {/* Stats */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 text-white p-6 shadow-lg flex items-center justify-between">
        <div>
          <div className="text-sm opacity-80">Total Exams</div>
          <div className="text-3xl font-bold mt-1">{exams.length}</div>
        </div>
        <CalendarDays size={28} />
      </div>

      {/* Create */}
      <div className="rounded-2xl border bg-background p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold">Create Exam</h2>

        <div className="grid md:grid-cols-4 gap-4">
          <input
            placeholder="Exam name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm"
          />

          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm"
          >
            <option value="">Select Subject</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>

          <select
            value={batchId}
            onChange={(e) => setBatchId(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm"
          >
            <option value="">Select Batch (optional)</option>
            {batches.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm"
          />
        </div>

        <button
          onClick={handleCreateExam}
          disabled={creating}
          className="rounded-xl bg-indigo-600 text-white text-sm px-4 py-2 hover:bg-indigo-700 transition"
        >
          {creating ? "Creating..." : "Add Exam"}
        </button>
      </div>

      {/* Search */}
      <input
        placeholder="Search exam..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border rounded-xl px-4 py-2 text-sm w-full"
      />

      {/* Table */}
      <div className="rounded-2xl border bg-background shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 border-b">
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Subject</th>
              <th className="px-6 py-3 text-left">Batch</th>
              <th className="px-6 py-3 text-left">Date</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={5} className="text-center py-6">
                  Loading...
                </td>
              </tr>
            )}

            {!loading &&
              filtered.map((exam) => (
                <tr key={exam.id} className="border-b hover:bg-muted/30 transition">
                  <td className="px-6 py-3 font-medium">{exam.name}</td>
                  <td className="px-6 py-3">{getSubjectName(exam.subjectId)}</td>
                  <td className="px-6 py-3">{getBatchName(exam.batchId)}</td>
                  <td className="px-6 py-3">
                    <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 text-indigo-700">
                      {new Date(exam.examDate).toLocaleDateString()}
                    </span>
                  </td>
                  <td className="px-6 py-3 space-x-3">
                    <button
                      onClick={() => openEdit(exam)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      <Pencil size={14} className="inline mr-1" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(exam.id)}
                      className="text-red-600 hover:underline text-sm"
                    >
                      <Trash2 size={14} className="inline mr-1" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-6 w-[420px] space-y-4 shadow-lg">
            <h2 className="text-lg font-semibold">Edit Exam</h2>

            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="border rounded-xl px-3 py-2 text-sm w-full"
            />

            <select
              value={editSubject}
              onChange={(e) => setEditSubject(e.target.value)}
              className="border rounded-xl px-3 py-2 text-sm w-full"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>

            <select
              value={editBatch}
              onChange={(e) => setEditBatch(e.target.value)}
              className="border rounded-xl px-3 py-2 text-sm w-full"
            >
              <option value="">No Batch</option>
              {batches.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={editDate}
              onChange={(e) => setEditDate(e.target.value)}
              className="border rounded-xl px-3 py-2 text-sm w-full"
            />

            <div className="flex justify-end gap-3">
              <button onClick={() => setEditing(null)}>Cancel</button>
              <button
                onClick={handleUpdate}
                className="bg-indigo-600 text-white rounded-xl px-4 py-2 text-sm"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}