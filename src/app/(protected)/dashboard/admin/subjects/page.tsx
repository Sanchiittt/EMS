// "use client";

// import { useEffect, useState } from "react";

// type Subject = {
//   id: string;
//   name: string;
//   semester: number;
// };

// export default function SubjectsPage() {
//   const [subjects, setSubjects] = useState<Subject[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const [name, setName] = useState("");
//   const [semester, setSemester] = useState("");
//   const [creating, setCreating] = useState(false);

//   async function loadSubjects() {
//     try {
//       setLoading(true);
//       const res = await fetch("/api/subjects", { credentials: "include" });
//       if (!res.ok) throw new Error();
//       const data = await res.json();
//       setSubjects(data);
//     } catch {
//       setError("Failed to load subjects");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadSubjects();
//   }, []);

//   async function handleCreateSubject() {
//     if (!name || !semester) return;

//     try {
//       setCreating(true);
//       const res = await fetch("/api/subjects", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include",
//         body: JSON.stringify({
//           name,
//           semester: Number(semester),
//         }),
//       });

//       if (!res.ok) throw new Error();

//       setName("");
//       setSemester("");
//       loadSubjects();
//     } catch {
//       setError("Failed to create subject");
//     } finally {
//       setCreating(false);
//     }
//   }

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-2xl font-semibold">Subjects</h1>
//         <p className="text-muted-foreground">
//           Manage subjects for your department.
//         </p>
//       </div>

//       {error && (
//         <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
//           {error}
//         </div>
//       )}

//       {/* Add Subject */}
//       <div className="border rounded-lg p-4 space-y-4 bg-background">
//         <h2 className="font-medium">Add Subject</h2>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
//           <input
//             placeholder="Subject name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />

//           <input
//             placeholder="Semester"
//             type="number"
//             value={semester}
//             onChange={(e) => setSemester(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />

//           <button
//             onClick={handleCreateSubject}
//             disabled={creating}
//             className="bg-black text-white rounded px-4 py-2 text-sm disabled:opacity-50"
//           >
//             {creating ? "Creating..." : "Add Subject"}
//           </button>
//         </div>
//       </div>

//       {/* Subjects Table */}
//       <div className="border rounded-lg overflow-hidden bg-background">
//         <table className="w-full text-sm">
//           <thead className="bg-muted/40 border-b">
//             <tr>
//               <th className="px-4 py-2 text-left">Name</th>
//               <th className="px-4 py-2 text-left">Semester</th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading && (
//               <tr>
//                 <td colSpan={2} className="text-center py-4">
//                   Loading...
//                 </td>
//               </tr>
//             )}

//             {!loading && subjects.length === 0 && (
//               <tr>
//                 <td colSpan={2} className="text-center py-4 text-muted-foreground">
//                   No subjects found
//                 </td>
//               </tr>
//             )}

//             {subjects.map((s) => (
//               <tr key={s.id} className="border-b">
//                 <td className="px-4 py-2">{s.name}</td>
//                 <td className="px-4 py-2">{s.semester}</td>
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
import { Pencil, Trash2, BookOpen } from "lucide-react";

type Subject = {
  id: string;
  name: string;
  semester: number;
};

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [filtered, setFiltered] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [semester, setSemester] = useState("");
  const [creating, setCreating] = useState(false);

  const [editing, setEditing] = useState<Subject | null>(null);
  const [editName, setEditName] = useState("");
  const [editSemester, setEditSemester] = useState("");

  async function loadSubjects() {
    setLoading(true);
    const res = await fetch("/api/subjects", { credentials: "include" });
    const data = res.ok ? await res.json() : [];
    setSubjects(data);
    setFiltered(data);
    setLoading(false);
  }

  useEffect(() => {
    loadSubjects();
  }, []);

  useEffect(() => {
    if (!search) {
      setFiltered(subjects);
    } else {
      setFiltered(
        subjects.filter((s) =>
          s.name.toLowerCase().includes(search.toLowerCase())
        )
      );
    }
  }, [search, subjects]);

  async function handleCreateSubject() {
    if (!name || !semester) return;

    setCreating(true);
    await fetch("/api/subjects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        name,
        semester: Number(semester),
      }),
    });

    setName("");
    setSemester("");
    await loadSubjects();
    setCreating(false);
  }

  async function handleUpdate() {
    if (!editing) return;

    await fetch(`/api/subjects/${editing.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        name: editName,
        semester: Number(editSemester),
      }),
    });

    setEditing(null);
    await loadSubjects();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this subject?")) return;

    await fetch(`/api/subjects/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    await loadSubjects();
  }

  function openEdit(subject: Subject) {
    setEditing(subject);
    setEditName(subject.name);
    setEditSemester(String(subject.semester));
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Subjects</h1>
        <p className="text-muted-foreground">
          Manage department subjects professionally.
        </p>
      </div>

      {/* Stats */}
      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 text-white p-6 shadow-lg flex items-center justify-between">
        <div>
          <div className="text-sm opacity-80">Total Subjects</div>
          <div className="text-3xl font-bold mt-1">{subjects.length}</div>
        </div>
        <BookOpen size={28} />
      </div>

      {/* Add Subject */}
      <div className="rounded-2xl border bg-background p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold">Add New Subject</h2>

        <div className="grid md:grid-cols-3 gap-4">
          <input
            placeholder="Subject name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm"
          />

          <input
            type="number"
            placeholder="Semester"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm"
          />

          <button
            onClick={handleCreateSubject}
            disabled={creating}
            className="rounded-xl bg-indigo-600 text-white text-sm px-4 py-2 hover:bg-indigo-700 transition"
          >
            {creating ? "Creating..." : "Add Subject"}
          </button>
        </div>
      </div>

      {/* Search */}
      <input
        placeholder="Search subject..."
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
              <th className="px-6 py-3 text-left">Semester</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={3} className="text-center py-6">
                  Loading...
                </td>
              </tr>
            )}

            {!loading &&
              filtered.map((subject) => (
                <tr
                  key={subject.id}
                  className="border-b hover:bg-muted/30 transition"
                >
                  <td className="px-6 py-3 font-medium">
                    {subject.name}
                  </td>

                  <td className="px-6 py-3">
                    <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 text-indigo-700">
                      Semester {subject.semester}
                    </span>
                  </td>

                  <td className="px-6 py-3 space-x-3">
                    <button
                      onClick={() => openEdit(subject)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      <Pencil size={14} className="inline mr-1" />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(subject.id)}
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
          <div className="bg-white rounded-2xl p-6 w-[400px] space-y-4 shadow-lg">
            <h2 className="text-lg font-semibold">Edit Subject</h2>

            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="border rounded-xl px-3 py-2 text-sm w-full"
            />

            <input
              type="number"
              value={editSemester}
              onChange={(e) => setEditSemester(e.target.value)}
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