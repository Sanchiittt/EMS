// "use client";

// import { useState } from "react";

// type Batch = {
//   id: string;
//   name: string;
//   startYear: number;
//   endYear: number;
// };

// export default function BatchesPage() {
//   const [batches, setBatches] = useState<Batch[]>([
//     {
//       id: "1",
//       name: "BCA 2022–2025",
//       startYear: 2022,
//       endYear: 2025,
//     },
//   ]);

//   const [name, setName] = useState("");
//   const [startYear, setStartYear] = useState("");
//   const [endYear, setEndYear] = useState("");

//   function handleAddBatch() {
//     if (!name || !startYear || !endYear) return;

//     const newBatch: Batch = {
//       id: crypto.randomUUID(),
//       name,
//       startYear: Number(startYear),
//       endYear: Number(endYear),
//     };

//     setBatches((prev) => [...prev, newBatch]);

//     // reset form
//     setName("");
//     setStartYear("");
//     setEndYear("");
//   }

//   return (
//     <div className="space-y-6">
//       <h1 className="text-2xl font-semibold">Batches</h1>
//       <p className="text-muted-foreground">
//         Create and manage student batches.
//       </p>

//       {/* Add Batch Form */}
//       <div className="rounded-lg border bg-background p-4 space-y-4">
//         <h2 className="font-medium">Add New Batch</h2>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
//           <input
//             placeholder="Batch name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />

//           <input
//             placeholder="Start year"
//             type="number"
//             value={startYear}
//             onChange={(e) => setStartYear(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />

//           <input
//             placeholder="End year"
//             type="number"
//             value={endYear}
//             onChange={(e) => setEndYear(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />

//           <button
//             onClick={handleAddBatch}
//             className="rounded bg-black text-white text-sm px-4 py-2 hover:opacity-90"
//           >
//             Add Batch
//           </button>
//         </div>
//       </div>

//       {/* Batch Table */}
//       <div className="rounded-lg border bg-background">
//         <table className="w-full text-sm">
//           <thead className="border-b bg-muted/40">
//             <tr>
//               <th className="text-left px-4 py-2">Name</th>
//               <th className="text-left px-4 py-2">Start Year</th>
//               <th className="text-left px-4 py-2">End Year</th>
//             </tr>
//           </thead>
//           <tbody>
//             {batches.map((batch) => (
//               <tr key={batch.id} className="border-b">
//                 <td className="px-4 py-2">{batch.name}</td>
//                 <td className="px-4 py-2">{batch.startYear}</td>
//                 <td className="px-4 py-2">{batch.endYear}</td>
//               </tr>
//             ))}

//             {batches.length === 0 && (
//               <tr>
//                 <td
//                   colSpan={3}
//                   className="px-4 py-6 text-center text-muted-foreground"
//                 >
//                   No batches created yet
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }




// "use client";

// import { useEffect, useState } from "react";
// import { fetchBatches, createBatch, Batch } from "../../../../../lib/api/batches";

// export default function BatchesPage() {
//   const [batches, setBatches] = useState<Batch[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   const [name, setName] = useState("");
//   const [startYear, setStartYear] = useState("");
//   const [endYear, setEndYear] = useState("");
//   const [creating, setCreating] = useState(false);

//   // Load batches
//   async function loadBatches() {
//     try {
//       setLoading(true);
//       const data = await fetchBatches();
//       setBatches(data);
//     } catch (err) {
//       setError("Failed to load batches");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadBatches();
//   }, []);

//   // Create batch
//   async function handleCreateBatch() {
//     if (!name || !startYear || !endYear) return;

//     try {
//       setCreating(true);
//       await createBatch({
//         name,
//         startYear: Number(startYear),
//         endYear: Number(endYear),
//       });

//       setName("");
//       setStartYear("");
//       setEndYear("");
//       await loadBatches();
//     } catch (err) {
//       setError("Failed to create batch");
//     } finally {
//       setCreating(false);
//     }
//   }

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-2xl font-semibold">Batches</h1>
//         <p className="text-muted-foreground">
//           Create and manage student batches.
//         </p>
//       </div>

//       {/* Error */}
//       {error && (
//         <div className="rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
//           {error}
//         </div>
//       )}

//       {/* Add Batch */}
//       <div className="rounded-lg border bg-background p-4 space-y-4">
//         <h2 className="font-medium">Add New Batch</h2>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
//           <input
//             placeholder="Batch name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />

//           <input
//             placeholder="Start year"
//             type="number"
//             value={startYear}
//             onChange={(e) => setStartYear(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />

//           <input
//             placeholder="End year"
//             type="number"
//             value={endYear}
//             onChange={(e) => setEndYear(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />

//           <button
//             onClick={handleCreateBatch}
//             disabled={creating}
//             className="rounded bg-black text-white text-sm px-4 py-2 hover:opacity-90 disabled:opacity-50"
//           >
//             {creating ? "Creating..." : "Add Batch"}
//           </button>
//         </div>
//       </div>

//       {/* Table */}
//       <div className="rounded-lg border bg-background overflow-hidden">
//         <table className="w-full text-sm">
//           <thead className="border-b bg-muted/40">
//             <tr>
//               <th className="text-left px-4 py-2">Name</th>
//               <th className="text-left px-4 py-2">Start Year</th>
//               <th className="text-left px-4 py-2">End Year</th>
//             </tr>
//           </thead>

//           <tbody>
//             {loading && (
//               <tr>
//                 <td colSpan={3} className="px-4 py-6 text-center">
//                   Loading batches...
//                 </td>
//               </tr>
//             )}

//             {!loading && batches.length === 0 && (
//               <tr>
//                 <td
//                   colSpan={3}
//                   className="px-4 py-6 text-center text-muted-foreground"
//                 >
//                   No batches found
//                 </td>
//               </tr>
//             )}

//             {batches.map((batch) => (
//               <tr key={batch.id} className="border-b">
//                 <td className="px-4 py-2">{batch.name}</td>
//                 <td className="px-4 py-2">{batch.startYear}</td>
//                 <td className="px-4 py-2">{batch.endYear}</td>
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
import {
  fetchBatches,
  createBatch,
  updateBatch,
  deleteBatch,
  Batch,
} from "../../../../../lib/api/batches";
import { Pencil, Trash2, Layers } from "lucide-react";

export default function BatchesPage() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [filtered, setFiltered] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");
  const [creating, setCreating] = useState(false);

  const [editing, setEditing] = useState<Batch | null>(null);
  const [editName, setEditName] = useState("");
  const [editStart, setEditStart] = useState("");
  const [editEnd, setEditEnd] = useState("");

  async function loadBatches() {
    setLoading(true);
    const data = await fetchBatches();
    setBatches(data);
    setFiltered(data);
    setLoading(false);
  }

  useEffect(() => {
    loadBatches();
  }, []);

  useEffect(() => {
    if (!search) {
      setFiltered(batches);
    } else {
      setFiltered(
        batches.filter((b) =>
          b.name.toLowerCase().includes(search.toLowerCase())
        )
      );
    }
  }, [search, batches]);

  async function handleCreateBatch() {
    if (!name || !startYear || !endYear) return;

    setCreating(true);
    await createBatch({
      name,
      startYear: Number(startYear),
      endYear: Number(endYear),
    });

    setName("");
    setStartYear("");
    setEndYear("");
    await loadBatches();
    setCreating(false);
  }

  async function handleUpdate() {
    if (!editing) return;

    await updateBatch(editing.id, {
      name: editName,
      startYear: Number(editStart),
      endYear: Number(editEnd),
    });

    setEditing(null);
    await loadBatches();
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this batch?")) return;
    await deleteBatch(id);
    await loadBatches();
  }

  function openEdit(batch: Batch) {
    setEditing(batch);
    setEditName(batch.name);
    setEditStart(String(batch.startYear));
    setEditEnd(String(batch.endYear));
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Batches</h1>
        <p className="text-muted-foreground">
          Manage academic batches professionally.
        </p>
      </div>

      {/* Stats */}
      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 text-white p-6 shadow-lg flex items-center justify-between">
        <div>
          <div className="text-sm opacity-80">Total Batches</div>
          <div className="text-3xl font-bold mt-1">{batches.length}</div>
        </div>
        <Layers size={28} />
      </div>

      {/* Add Batch */}
      <div className="rounded-2xl border bg-background p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold">Add New Batch</h2>

        <div className="grid md:grid-cols-4 gap-4">
          <input
            placeholder="Batch name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm"
          />
          <input
            type="number"
            placeholder="Start year"
            value={startYear}
            onChange={(e) => setStartYear(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm"
          />
          <input
            type="number"
            placeholder="End year"
            value={endYear}
            onChange={(e) => setEndYear(e.target.value)}
            className="border rounded-xl px-3 py-2 text-sm"
          />
          <button
            onClick={handleCreateBatch}
            disabled={creating}
            className="rounded-xl bg-indigo-600 text-white text-sm px-4 py-2 hover:bg-indigo-700 transition"
          >
            {creating ? "Creating..." : "Add Batch"}
          </button>
        </div>
      </div>

      {/* Search */}
      <input
        placeholder="Search batch..."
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
              <th className="px-6 py-3 text-left">Duration</th>
              <th className="px-6 py-3 text-left">Years</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={4} className="text-center py-6">
                  Loading...
                </td>
              </tr>
            )}

            {!loading &&
              filtered.map((batch) => (
                <tr
                  key={batch.id}
                  className="border-b hover:bg-muted/30 transition"
                >
                  <td className="px-6 py-3 font-medium">
                    {batch.name}
                  </td>

                  <td className="px-6 py-3">
                    {batch.startYear} - {batch.endYear}
                  </td>

                  <td className="px-6 py-3">
                    <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 text-indigo-700">
                      {batch.endYear - batch.startYear} Years
                    </span>
                  </td>

                  <td className="px-6 py-3 space-x-3">
                    <button
                      onClick={() => openEdit(batch)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      <Pencil size={14} className="inline mr-1" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(batch.id)}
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
            <h2 className="text-lg font-semibold">Edit Batch</h2>

            <input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="border rounded-xl px-3 py-2 text-sm w-full"
            />
            <input
              type="number"
              value={editStart}
              onChange={(e) => setEditStart(e.target.value)}
              className="border rounded-xl px-3 py-2 text-sm w-full"
            />
            <input
              type="number"
              value={editEnd}
              onChange={(e) => setEditEnd(e.target.value)}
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