// "use client";

// import { useEffect, useState } from "react";

// type Exam = {
//   id: string;
//   name: string;
// };

// type Copy = {
//   id: string;
//   studentRollNo: string;
//   examId: string;
//   fileUrl: string;
//   status: string;
//   createdAt: string;
// };

// export default function CopiesPage() {
//   const [exams, setExams] = useState<Exam[]>([]);
//   const [copies, setCopies] = useState<Copy[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   // form state
//   const [studentRollNo, setStudentRollNo] = useState("");
//   const [examId, setExamId] = useState("");
//   const [fileUrl, setFileUrl] = useState("");
//   const [creating, setCreating] = useState(false);

//   async function loadData() {
//     try {
//       setLoading(true);

//       const [examsRes, copiesRes] = await Promise.all([
//         fetch("/api/exams", { credentials: "include" }),
//         fetch("/api/copies", { credentials: "include" }),
//       ]);

//       if (!examsRes.ok || !copiesRes.ok) throw new Error();

//       setExams(await examsRes.json());
//       setCopies(await copiesRes.json());
//     } catch {
//       setError("Failed to load copies");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadData();
//   }, []);

//   async function handleCreateCopy() {
//     if (!studentRollNo || !examId || !fileUrl) return;

//     try {
//       setCreating(true);

//       const res = await fetch("/api/copies", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include",
//         body: JSON.stringify({
//           studentRollNo,
//           examId,
//           fileUrl,
//         }),
//       });

//       if (!res.ok) throw new Error();

//       setStudentRollNo("");
//       setExamId("");
//       setFileUrl("");
//       loadData();
//     } catch {
//       setError("Failed to upload copy");
//     } finally {
//       setCreating(false);
//     }
//   }

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-2xl font-semibold">Answer Copies</h1>
//         <p className="text-muted-foreground">
//           Upload and manage answer copies.
//         </p>
//       </div>

//       {error && (
//         <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
//           {error}
//         </div>
//       )}

//       {/* Upload Copy */}
//       <div className="border rounded-lg p-4 space-y-4 bg-background">
//         <h2 className="font-medium">Upload Copy</h2>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
//           <input
//             placeholder="Student Roll No"
//             value={studentRollNo}
//             onChange={(e) => setStudentRollNo(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />

//           <select
//             value={examId}
//             onChange={(e) => setExamId(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           >
//             <option value="">Select Exam</option>
//             {exams.map((e) => (
//               <option key={e.id} value={e.id}>
//                 {e.name}
//               </option>
//             ))}
//           </select>

//           <input
//             placeholder="File URL"
//             value={fileUrl}
//             onChange={(e) => setFileUrl(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />

//           <button
//             onClick={handleCreateCopy}
//             disabled={creating}
//             className="bg-black text-white rounded px-4 py-2 text-sm disabled:opacity-50"
//           >
//             {creating ? "Uploading..." : "Upload"}
//           </button>
//         </div>
//       </div>

//       {/* Copies Table */}
//       <div className="border rounded-lg overflow-hidden bg-background">
//         <table className="w-full text-sm">
//           <thead className="bg-muted/40 border-b">
//             <tr>
//               <th className="px-4 py-2 text-left">Roll No</th>
//               <th className="px-4 py-2 text-left">Exam</th>
//               <th className="px-4 py-2 text-left">Status</th>
//               <th className="px-4 py-2 text-left">File</th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading && (
//               <tr>
//                 <td colSpan={4} className="text-center py-4">
//                   Loading...
//                 </td>
//               </tr>
//             )}

//             {!loading && copies.length === 0 && (
//               <tr>
//                 <td colSpan={4} className="text-center py-4 text-muted-foreground">
//                   No copies uploaded
//                 </td>
//               </tr>
//             )}

//             {copies.map((c) => (
//               <tr key={c.id} className="border-b">
//                 <td className="px-4 py-2">{c.studentRollNo}</td>
//                 <td className="px-4 py-2">
//                   {exams.find((e) => e.id === c.examId)?.name || "-"}
//                 </td>
//                 <td className="px-4 py-2">{c.status}</td>
//                 <td className="px-4 py-2">
//                   <a
//                     href={c.fileUrl}
//                     target="_blank"
//                     className="text-blue-600 underline"
//                   >
//                     View
//                   </a>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }






// "use client";

// import { useEffect, useState } from "react";
// import { FileText, Trash2 } from "lucide-react";

// type Exam = {
//   id: string;
//   name: string;
// };

// type Copy = {
//   id: string;
//   studentRollNo: string;
//   examId: string;
//   fileUrl: string;
//   status: string;
//   createdAt: string;
// };

// export default function CopiesPage() {
//   const [exams, setExams] = useState<Exam[]>([]);
//   const [copies, setCopies] = useState<Copy[]>([]);
//   const [filtered, setFiltered] = useState<Copy[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [search, setSearch] = useState("");
//   const [filterExam, setFilterExam] = useState("");

//   const [studentRollNo, setStudentRollNo] = useState("");
//   const [examId, setExamId] = useState("");
//   const [fileUrl, setFileUrl] = useState("");
//   const [creating, setCreating] = useState(false);

//   async function loadData() {
//     setLoading(true);

//     const [examsRes, copiesRes] = await Promise.all([
//       fetch("/api/exams", { credentials: "include" }),
//       fetch("/api/copies", { credentials: "include" }),
//     ]);

//     const examsData = examsRes.ok ? await examsRes.json() : [];
//     const copiesData = copiesRes.ok ? await copiesRes.json() : [];

//     setExams(examsData);
//     setCopies(copiesData);
//     setFiltered(copiesData);
//     setLoading(false);
//   }

//   useEffect(() => {
//     loadData();
//   }, []);

//   useEffect(() => {
//     let data = copies;

//     if (search) {
//       data = data.filter((c) =>
//         c.studentRollNo.toLowerCase().includes(search.toLowerCase())
//       );
//     }

//     if (filterExam) {
//       data = data.filter((c) => c.examId === filterExam);
//     }

//     setFiltered(data);
//   }, [search, filterExam, copies]);

//   async function handleCreateCopy() {
//     if (!studentRollNo || !examId || !fileUrl) return;

//     // Prevent duplicate (frontend level)
//     const exists = copies.find(
//       (c) =>
//         c.studentRollNo === studentRollNo &&
//         c.examId === examId
//     );

//     if (exists) {
//       alert("Copy already exists for this student & exam");
//       return;
//     }

//     setCreating(true);

//     await fetch("/api/copies", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       credentials: "include",
//       body: JSON.stringify({
//         studentRollNo,
//         examId,
//         fileUrl,
//       }),
//     });

//     setStudentRollNo("");
//     setExamId("");
//     setFileUrl("");
//     await loadData();
//     setCreating(false);
//   }

//   async function handleDelete(id: string) {
//     if (!confirm("Delete this copy?")) return;

//     await fetch(`/api/copies/${id}`, {
//       method: "DELETE",
//       credentials: "include",
//     });

//     await loadData();
//   }

//   function getExamName(id: string) {
//     return exams.find((e) => e.id === id)?.name || "-";
//   }

//   function statusBadge(status: string) {
//     const styles: Record<string, string> = {
//       UPLOADED: "bg-yellow-100 text-yellow-700",
//       ASSIGNED: "bg-blue-100 text-blue-700",
//       CHECKED: "bg-green-100 text-green-700",
//     };

//     return (
//       <span className={`px-2 py-1 text-xs rounded-full ${styles[status]}`}>
//         {status}
//       </span>
//     );
//   }

//   const uploaded = copies.filter((c) => c.status === "UPLOADED").length;
//   const assigned = copies.filter((c) => c.status === "ASSIGNED").length;
//   const checked = copies.filter((c) => c.status === "CHECKED").length;

//   return (
//     <div className="space-y-10">
//       {/* Header */}
//       <div>
//         <h1 className="text-3xl font-bold tracking-tight">
//           Answer Copies
//         </h1>
//         <p className="text-muted-foreground">
//           Upload and manage answer sheets.
//         </p>
//       </div>

//       {/* Stats */}
//       <div className="rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 text-white p-6 shadow-lg flex items-center justify-between">
//         <div>
//           <div className="text-sm opacity-80">Total Copies</div>
//           <div className="text-3xl font-bold mt-1">{copies.length}</div>
//         </div>
//         <FileText size={28} />
//       </div>

//       {/* Status Overview */}
//       <div className="grid md:grid-cols-3 gap-4">
//         <Stat label="Uploaded" value={uploaded} color="yellow" />
//         <Stat label="Assigned" value={assigned} color="blue" />
//         <Stat label="Checked" value={checked} color="green" />
//       </div>

//       {/* Upload Form */}
//       <div className="rounded-2xl border bg-background p-6 shadow-sm space-y-4">
//         <h2 className="text-lg font-semibold">Upload Copy</h2>

//         <div className="grid md:grid-cols-4 gap-4">
//           <input
//             placeholder="Student Roll No"
//             value={studentRollNo}
//             onChange={(e) => setStudentRollNo(e.target.value)}
//             className="border rounded-xl px-3 py-2 text-sm"
//           />

//           <select
//             value={examId}
//             onChange={(e) => setExamId(e.target.value)}
//             className="border rounded-xl px-3 py-2 text-sm"
//           >
//             <option value="">Select Exam</option>
//             {exams.map((e) => (
//               <option key={e.id} value={e.id}>
//                 {e.name}
//               </option>
//             ))}
//           </select>

//           <input
//             placeholder="File URL"
//             value={fileUrl}
//             onChange={(e) => setFileUrl(e.target.value)}
//             className="border rounded-xl px-3 py-2 text-sm"
//           />

//           <button
//             onClick={handleCreateCopy}
//             disabled={creating}
//             className="rounded-xl bg-indigo-600 text-white text-sm px-4 py-2 hover:bg-indigo-700 transition"
//           >
//             {creating ? "Uploading..." : "Upload"}
//           </button>
//         </div>
//       </div>

//       {/* Filters */}
//       <div className="grid md:grid-cols-2 gap-4">
//         <input
//           placeholder="Search by Roll No..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="border rounded-xl px-4 py-2 text-sm"
//         />

//         <select
//           value={filterExam}
//           onChange={(e) => setFilterExam(e.target.value)}
//           className="border rounded-xl px-4 py-2 text-sm"
//         >
//           <option value="">Filter by Exam</option>
//           {exams.map((e) => (
//             <option key={e.id} value={e.id}>
//               {e.name}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Table */}
//       <div className="rounded-2xl border bg-background shadow-sm overflow-hidden">
//         <table className="w-full text-sm">
//           <thead className="bg-muted/40 border-b">
//             <tr>
//               <th className="px-6 py-3 text-left">Roll No</th>
//               <th className="px-6 py-3 text-left">Exam</th>
//               <th className="px-6 py-3 text-left">Status</th>
//               <th className="px-6 py-3 text-left">Uploaded On</th>
//               <th className="px-6 py-3 text-left">File</th>
//               <th className="px-6 py-3 text-left">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading && (
//               <tr>
//                 <td colSpan={6} className="text-center py-6">
//                   Loading...
//                 </td>
//               </tr>
//             )}

//             {!loading &&
//               filtered.map((c) => (
//                 <tr key={c.id} className="border-b hover:bg-muted/30">
//                   <td className="px-6 py-3 font-medium">
//                     {c.studentRollNo}
//                   </td>
//                   <td className="px-6 py-3">
//                     {getExamName(c.examId)}
//                   </td>
//                   <td className="px-6 py-3">
//                     {statusBadge(c.status)}
//                   </td>
//                   <td className="px-6 py-3">
//                     {new Date(c.createdAt).toLocaleDateString()}
//                   </td>
//                   <td className="px-6 py-3">
//                     <a
//                       href={c.fileUrl}
//                       target="_blank"
//                       className="text-indigo-600 hover:underline"
//                     >
//                       View
//                     </a>
//                   </td>
//                   <td className="px-6 py-3">
//                     <button
//                       onClick={() => handleDelete(c.id)}
//                       className="text-red-600 hover:underline text-sm"
//                     >
//                       <Trash2 size={14} className="inline mr-1" />
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// function Stat({ label, value, color }: any) {
//   const colors: any = {
//     yellow: "bg-yellow-100 text-yellow-700",
//     blue: "bg-blue-100 text-blue-700",
//     green: "bg-green-100 text-green-700",
//   };

//   return (
//     <div className={`rounded-xl p-4 ${colors[color]} text-center`}>
//       <div className="text-sm">{label}</div>
//       <div className="text-xl font-semibold">{value}</div>
//     </div>
//   );
// }






"use client";

import { useEffect, useState } from "react";
import { FileText, UserPlus, RefreshCcw, Trash2 } from "lucide-react";

type Exam = { id: string; name: string };
type Teacher = { id: string; name: string; role: string };

type Copy = {
  id: string;
  studentRollNo: string;
  examId: string;
  fileUrl: string;
  status: string;
  createdAt: string;
};

type Assignment = {
  id: string;
  copyId: string;
  teacherId: string;
  marksGiven: number | null;
  status: string;
  checkedAt: string | null;
};

export default function CopiesPage() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [copies, setCopies] = useState<Copy[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [filtered, setFiltered] = useState<Copy[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filterExam, setFilterExam] = useState("");

  const [studentRollNo, setStudentRollNo] = useState("");
  const [examId, setExamId] = useState("");
  const [fileUrl, setFileUrl] = useState("");

  const [selectedCopy, setSelectedCopy] = useState<Copy | null>(null);
  const [selectedTeacher, setSelectedTeacher] = useState("");

  async function loadData() {
    setLoading(true);

    const [examRes, copyRes, assignRes, userRes] = await Promise.all([
      fetch("/api/exams", { credentials: "include" }),
      fetch("/api/copies", { credentials: "include" }),
      fetch("/api/assignments", { credentials: "include" }),
      fetch("/api/users", { credentials: "include" }),
    ]);

    const users = userRes.ok ? await userRes.json() : [];

    const examData = examRes.ok ? await examRes.json() : [];
    const copyData = copyRes.ok ? await copyRes.json() : [];
    const assignData = assignRes.ok ? await assignRes.json() : [];

    setExams(examData);
    setCopies(copyData);
    setAssignments(assignData);
    setTeachers(users.filter((u: Teacher) => u.role === "TEACHER"));
    setFiltered(copyData);

    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    let data = copies;

    if (search) {
      data = data.filter((c) =>
        c.studentRollNo.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filterExam) {
      data = data.filter((c) => c.examId === filterExam);
    }

    setFiltered(data);
  }, [search, filterExam, copies]);

  async function handleUpload() {
    if (!studentRollNo || !examId || !fileUrl) return;

    const exists = copies.find(
      (c) =>
        c.studentRollNo === studentRollNo &&
        c.examId === examId
    );

    if (exists) {
      alert("Copy already exists for this student & exam");
      return;
    }

    await fetch("/api/copies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ studentRollNo, examId, fileUrl }),
    });

    setStudentRollNo("");
    setExamId("");
    setFileUrl("");
    loadData();
  }

  async function handleAssign() {
    if (!selectedCopy || !selectedTeacher) return;

    const existing = assignments.find(
      (a) => a.copyId === selectedCopy.id
    );

    if (existing) {
      await fetch(`/api/assignments/${existing.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ teacherId: selectedTeacher }),
      });
    } else {
      await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          copyId: selectedCopy.id,
          teacherId: selectedTeacher,
        }),
      });
    }

    setSelectedCopy(null);
    setSelectedTeacher("");
    loadData();
  }

  async function handleDelete(copy: Copy) {
    if (copy.status !== "UPLOADED") return;
    if (!confirm("Delete this copy?")) return;

    await fetch(`/api/copies/${copy.id}`, {
      method: "DELETE",
      credentials: "include",
    });

    loadData();
  }

  function getExamName(id: string) {
    return exams.find((e) => e.id === id)?.name || "-";
  }

  function getAssignment(copyId: string) {
    return assignments.find((a) => a.copyId === copyId);
  }

  function getTeacherName(teacherId?: string) {
    return teachers.find((t) => t.id === teacherId)?.name || "-";
  }

  function workflowStatus(copy: Copy) {
    if (copy.status === "UPLOADED")
      return badge("Unallocated", "bg-gray-100 text-gray-700");
    if (copy.status === "ASSIGNED")
      return badge("In Progress", "bg-blue-100 text-blue-700");
    if (copy.status === "CHECKED")
      return badge("Evaluated", "bg-green-100 text-green-700");
  }

  const uploaded = copies.filter((c) => c.status === "UPLOADED").length;
  const assigned = copies.filter((c) => c.status === "ASSIGNED").length;
  const checked = copies.filter((c) => c.status === "CHECKED").length;

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold">Answer Copies</h1>
        <p className="text-muted-foreground">
          Upload, allocate and monitor evaluations.
        </p>
      </div>

      {/* Status Overview */}
      <div className="grid md:grid-cols-3 gap-4">
        <Stat label="Uploaded" value={uploaded} color="yellow" />
        <Stat label="Assigned" value={assigned} color="blue" />
        <Stat label="Checked" value={checked} color="green" />
      </div>

      {/* Upload Section */}
      <div className="rounded-2xl border bg-background p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold">Upload Copy</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <input
            placeholder="Roll No"
            value={studentRollNo}
            onChange={(e) => setStudentRollNo(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm"
          />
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
          <input
            placeholder="File URL"
            value={fileUrl}
            onChange={(e) => setFileUrl(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm"
          />
          <button
            onClick={handleUpload}
            className="bg-indigo-600 text-white rounded-xl px-4 py-2 text-sm hover:bg-indigo-700"
          >
            Upload
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="grid md:grid-cols-2 gap-4">
        <input
          placeholder="Search by Roll No..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-xl px-4 py-2 text-sm"
        />
        <select
          value={filterExam}
          onChange={(e) => setFilterExam(e.target.value)}
          className="border rounded-xl px-4 py-2 text-sm"
        >
          <option value="">Filter by Exam</option>
          {exams.map((e) => (
            <option key={e.id} value={e.id}>
              {e.name}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="rounded-2xl border bg-background shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 border-b">
            <tr>
              <th className="px-6 py-3 text-left">Roll</th>
              <th className="px-6 py-3 text-left">Exam</th>
              <th className="px-6 py-3 text-left">Teacher</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Marks</th>
              <th className="px-6 py-3 text-left">Checked At</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={7} className="text-center py-6">
                  Loading...
                </td>
              </tr>
            )}
            {!loading &&
              filtered.map((copy) => {
                const assignment = getAssignment(copy.id);
                return (
                  <tr key={copy.id} className="border-b hover:bg-muted/30">
                    <td className="px-6 py-3 font-medium">
                      {copy.studentRollNo}
                    </td>
                    <td className="px-6 py-3">
                      {getExamName(copy.examId)}
                    </td>
                    <td className="px-6 py-3">
                      {assignment
                        ? getTeacherName(assignment.teacherId)
                        : "-"}
                    </td>
                    <td className="px-6 py-3">
                      {workflowStatus(copy)}
                    </td>
                    <td className="px-6 py-3">
                      {assignment?.marksGiven ?? "-"}
                    </td>
                    <td className="px-6 py-3">
                      {assignment?.checkedAt
                        ? new Date(
                            assignment.checkedAt
                          ).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="px-6 py-3 space-x-3">
                      <button
                        onClick={() => setSelectedCopy(copy)}
                        className="text-indigo-600 hover:underline text-sm"
                      >
                        {assignment ? (
                          <>
                            <RefreshCcw size={14} className="inline mr-1" />
                            Reassign
                          </>
                        ) : (
                          <>
                            <UserPlus size={14} className="inline mr-1" />
                            Assign
                          </>
                        )}
                      </button>

                      <a
                        href={copy.fileUrl}
                        target="_blank"
                        className="text-blue-600 hover:underline text-sm"
                      >
                        View
                      </a>

                      <button
                        disabled={copy.status !== "UPLOADED"}
                        onClick={() => handleDelete(copy)}
                        className="text-red-600 hover:underline text-sm disabled:opacity-40"
                      >
                        <Trash2 size={14} className="inline mr-1" />
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      {selectedCopy && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 w-[400px] space-y-4">
            <h2 className="text-lg font-semibold">
              Assign Teacher
            </h2>

            <select
              value={selectedTeacher}
              onChange={(e) =>
                setSelectedTeacher(e.target.value)
              }
              className="border rounded-lg px-3 py-2 text-sm w-full"
            >
              <option value="">Select Teacher</option>
              {teachers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setSelectedCopy(null)}
                className="text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleAssign}
                className="bg-indigo-600 text-white rounded px-4 py-2 text-sm"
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

function Stat({ label, value, color }: any) {
  const colors: any = {
    yellow: "bg-yellow-100 text-yellow-700",
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
  };

  return (
    <div className={`rounded-xl p-4 ${colors[color]} text-center`}>
      <div className="text-sm">{label}</div>
      <div className="text-xl font-semibold">{value}</div>
    </div>
  );
}

function badge(label: string, style: string) {
  return (
    <span className={`px-2 py-1 text-xs rounded-full ${style}`}>
      {label}
    </span>
  );
}