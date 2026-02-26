// "use client";

// import { useEffect, useState } from "react";

// type Department = {
//   id: string;
//   name: string;
// };

// export default function SuperAdminDepartmentsPage() {
//   const [departments, setDepartments] = useState<Department[]>([]);
//   const [name, setName] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [creating, setCreating] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   async function loadDepartments() {
//     try {
//       setLoading(true);
//       const res = await fetch("/api/departments", {
//         credentials: "include",
//       });
//       if (!res.ok) throw new Error();

//       setDepartments(await res.json());
//     } catch {
//       setError("Failed to load departments");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadDepartments();
//   }, []);

//   async function createDepartment() {
//     if (!name) return;

//     try {
//       setCreating(true);
//       const res = await fetch("/api/departments", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include",
//         body: JSON.stringify({ name }),
//       });

//       if (!res.ok) throw new Error();

//       setName("");
//       loadDepartments();
//     } catch {
//       setError("Failed to create department");
//     } finally {
//       setCreating(false);
//     }
//   }

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-2xl font-semibold">Departments</h1>
//         <p className="text-muted-foreground">
//           Manage departments across the organization.
//         </p>
//       </div>

//       {error && (
//         <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
//           {error}
//         </div>
//       )}

//       {/* Create Department */}
//       <div className="border rounded-lg p-4 space-y-4 bg-background">
//         <h2 className="font-medium">Create Department</h2>

//         <div className="flex gap-3">
//           <input
//             placeholder="Department name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="border rounded px-3 py-2 text-sm flex-1"
//           />
//           <button
//             onClick={createDepartment}
//             disabled={creating}
//             className="bg-black text-white rounded px-4 py-2 text-sm disabled:opacity-50"
//           >
//             {creating ? "Creating..." : "Add"}
//           </button>
//         </div>
//       </div>

//       {/* Departments List */}
//       <div className="border rounded-lg overflow-hidden bg-background">
//         <table className="w-full text-sm">
//           <thead className="bg-muted/40 border-b">
//             <tr>
//               <th className="px-4 py-2 text-left">Department Name</th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading && (
//               <tr>
//                 <td className="text-center py-4">Loading...</td>
//               </tr>
//             )}

//             {!loading && departments.length === 0 && (
//               <tr>
//                 <td className="text-center py-4 text-muted-foreground">
//                   No departments found
//                 </td>
//               </tr>
//             )}

//             {departments.map((d) => (
//               <tr key={d.id} className="border-b">
//                 <td className="px-4 py-2">{d.name}</td>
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

type Department = {
  id: string;
  name: string;
};

export default function SuperAdminDepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);

  const [editingDept, setEditingDept] = useState<Department | null>(null);
  const [editName, setEditName] = useState("");

  async function loadDepartments() {
    const res = await fetch("/api/departments", {
      credentials: "include",
    });
    if (res.ok) setDepartments(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    loadDepartments();
  }, []);

  async function createDepartment() {
    if (!name) return;
    await fetch("/api/departments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ name }),
    });
    setName("");
    loadDepartments();
  }

  async function updateDepartment() {
    if (!editingDept || !editName) return;

    await fetch(`/api/departments/${editingDept.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ name: editName }),
    });

    setEditingDept(null);
    setEditName("");
    loadDepartments();
  }

  async function deleteDepartment(id: string) {
    const confirmDelete = confirm(
      "Are you sure you want to delete this department?"
    );
    if (!confirmDelete) return;

    await fetch(`/api/departments/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    loadDepartments();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Departments</h1>
        <p className="text-muted-foreground mt-1">
          Manage departments across the organization.
        </p>
      </div>

      {/* Create */}
      <div className="rounded-2xl border bg-background p-6 space-y-4">
        <h2 className="font-semibold text-lg">Add Department</h2>
        <div className="flex gap-4">
          <input
            placeholder="Department name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm flex-1"
          />
          <button
            onClick={createDepartment}
            className="bg-black text-white rounded-lg px-5 py-2 text-sm"
          >
            Add
          </button>
        </div>
      </div>

      {/* List */}
      <div className="rounded-2xl border bg-background p-6 space-y-4">
        {loading && <p>Loading...</p>}

        {!loading &&
          departments.map((d) => (
            <div
              key={d.id}
              className="flex justify-between items-center border-b py-3"
            >
              <span className="font-medium">{d.name}</span>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setEditingDept(d);
                    setEditName(d.name);
                  }}
                  className="text-blue-600 text-sm"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteDepartment(d.id)}
                  className="text-red-600 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* Edit Modal */}
      {editingDept && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 w-[400px] space-y-4">
            <h2 className="text-lg font-semibold">Edit Department</h2>

            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm w-full"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setEditingDept(null)}
                className="text-sm"
              >
                Cancel
              </button>

              <button
                onClick={updateDepartment}
                className="bg-black text-white rounded px-4 py-2 text-sm"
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