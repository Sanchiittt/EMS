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




"use client";

import { useEffect, useState } from "react";
import { fetchBatches, createBatch, Batch } from "../../../../../lib/api/batches";

export default function BatchesPage() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");
  const [creating, setCreating] = useState(false);

  // Load batches
  async function loadBatches() {
    try {
      setLoading(true);
      const data = await fetchBatches();
      setBatches(data);
    } catch (err) {
      setError("Failed to load batches");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBatches();
  }, []);

  // Create batch
  async function handleCreateBatch() {
    if (!name || !startYear || !endYear) return;

    try {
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
    } catch (err) {
      setError("Failed to create batch");
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Batches</h1>
        <p className="text-muted-foreground">
          Create and manage student batches.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Add Batch */}
      <div className="rounded-lg border bg-background p-4 space-y-4">
        <h2 className="font-medium">Add New Batch</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            placeholder="Batch name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />

          <input
            placeholder="Start year"
            type="number"
            value={startYear}
            onChange={(e) => setStartYear(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />

          <input
            placeholder="End year"
            type="number"
            value={endYear}
            onChange={(e) => setEndYear(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />

          <button
            onClick={handleCreateBatch}
            disabled={creating}
            className="rounded bg-black text-white text-sm px-4 py-2 hover:opacity-90 disabled:opacity-50"
          >
            {creating ? "Creating..." : "Add Batch"}
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-background overflow-hidden">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/40">
            <tr>
              <th className="text-left px-4 py-2">Name</th>
              <th className="text-left px-4 py-2">Start Year</th>
              <th className="text-left px-4 py-2">End Year</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center">
                  Loading batches...
                </td>
              </tr>
            )}

            {!loading && batches.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="px-4 py-6 text-center text-muted-foreground"
                >
                  No batches found
                </td>
              </tr>
            )}

            {batches.map((batch) => (
              <tr key={batch.id} className="border-b">
                <td className="px-4 py-2">{batch.name}</td>
                <td className="px-4 py-2">{batch.startYear}</td>
                <td className="px-4 py-2">{batch.endYear}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}