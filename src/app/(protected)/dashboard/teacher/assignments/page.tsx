// "use client";

// import { useEffect, useState } from "react";

// type Assignment = {
//   id: string;
//   studentRollNo: string;
//   fileUrl: string;
//   marksGiven: number | null;
//   status: string;
// };

// export default function TeacherAssignedCopiesPage() {
//   const [assignments, setAssignments] = useState<Assignment[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [submittingId, setSubmittingId] = useState<string | null>(null);

//   async function loadAssignments() {
//     try {
//       setLoading(true);
//       const res = await fetch("/api/assignments", {
//         credentials: "include",
//       });

//       if (!res.ok) throw new Error();

//       const data = await res.json();

//       // Only PENDING for this page
//       setAssignments(data.filter((a: Assignment) => a.status === "PENDING"));
//     } catch {
//       setError("Failed to load assigned copies");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadAssignments();
//   }, []);

//   async function submitMarks(id: string, marks: number) {
//     try {
//       setSubmittingId(id);

//       const res = await fetch(`/api/assignments/${id}`, {
//         method: "PATCH",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include",
//         body: JSON.stringify({ marksGiven: marks }),
//       });

//       if (!res.ok) throw new Error();

//       loadAssignments();
//     } catch {
//       setError("Failed to submit marks");
//     } finally {
//       setSubmittingId(null);
//     }
//   }

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-2xl font-semibold">Assigned Copies</h1>
//         <p className="text-muted-foreground">
//           Evaluate copies and submit marks.
//         </p>
//       </div>

//       {error && (
//         <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
//           {error}
//         </div>
//       )}

//       <div className="border rounded-lg overflow-hidden bg-background">
//         <table className="w-full text-sm">
//           <thead className="bg-muted/40 border-b">
//             <tr>
//               <th className="px-4 py-2 text-left">Roll No</th>
//               <th className="px-4 py-2 text-left">Copy</th>
//               <th className="px-4 py-2 text-left">Marks</th>
//               <th className="px-4 py-2 text-left">Action</th>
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

//             {!loading && assignments.length === 0 && (
//               <tr>
//                 <td colSpan={4} className="text-center py-4 text-muted-foreground">
//                   No assigned copies
//                 </td>
//               </tr>
//             )}

//             {assignments.map((a) => (
//               <tr key={a.id} className="border-b">
//                 <td className="px-4 py-2">{a.studentRollNo}</td>

//                 <td className="px-4 py-2">
//                   <a
//                     href={a.fileUrl}
//                     target="_blank"
//                     className="text-blue-600 underline"
//                   >
//                     View
//                   </a>
//                 </td>

//                 <td className="px-4 py-2">
//                   <input
//                     type="number"
//                     placeholder="Marks"
//                     className="border rounded px-2 py-1 w-20"
//                     onBlur={(e) =>
//                       submitMarks(a.id, Number(e.target.value))
//                     }
//                     disabled={submittingId === a.id}
//                   />
//                 </td>

//                 <td className="px-4 py-2">
//                   {submittingId === a.id ? "Submitting..." : "Pending"}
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

type Assignment = {
  id: string;
  studentRollNo: string;
  fileUrl: string;
  status: string;
  marksGiven?: number | null;
};

export default function TeacherEvaluationPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selected, setSelected] = useState<Assignment | null>(null);
  const [marks, setMarks] = useState<number | "">("");
  const [remarks, setRemarks] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const MAX_MARKS = 100;

  async function loadAssignments() {
    const res = await fetch("/api/assignments", {
      credentials: "include",
    });

    if (res.ok) {
      const data = await res.json();
      const pending = data.filter(
        (a: Assignment) => a.status === "PENDING"
      );

      setAssignments(pending);
      if (pending.length > 0) {
        setSelected(pending[0]);
      }
    }
  }

  useEffect(() => {
    loadAssignments();
  }, []);

  async function handleSubmit() {
    if (!selected) return;

    if (marks === "" || marks > MAX_MARKS) {
      alert(`Marks must be between 0 and ${MAX_MARKS}`);
      return;
    }

    setSubmitting(true);

    await fetch(`/api/assignments/${selected.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        marksGiven: marks,
        remarks, // optional (backend can ignore if not stored yet)
      }),
    });

    setMarks("");
    setRemarks("");
    setSelected(null);
    await loadAssignments();
    setSubmitting(false);
  }

  return (
    <div className="h-[calc(100vh-80px)] flex bg-gray-50">
      {/* LEFT PANEL — PDF VIEWER */}
      <div className="w-2/3 bg-black flex items-center justify-center">
        {selected ? (
          <iframe
            src={selected.fileUrl}
            className="w-full h-full"
            title="Answer Sheet"
          />
        ) : (
          <div className="text-white text-lg">
            No copy selected
          </div>
        )}
      </div>

      {/* RIGHT PANEL — MARKING PANEL */}
      <div className="w-1/3 bg-white border-l flex flex-col">
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">
            Evaluation Panel
          </h2>
          {selected && (
            <p className="text-sm text-muted-foreground mt-1">
              Roll No: {selected.studentRollNo}
            </p>
          )}
        </div>

        {selected ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Marks */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Marks (Out of {MAX_MARKS})
              </label>

              <input
                type="number"
                value={marks}
                onChange={(e) =>
                  setMarks(
                    e.target.value === ""
                      ? ""
                      : Number(e.target.value)
                  )
                }
                className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              {marks !== "" && marks > MAX_MARKS && (
                <p className="text-red-600 text-sm mt-1">
                  Marks cannot exceed {MAX_MARKS}
                </p>
              )}
            </div>

            {/* Remarks */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Remarks (Optional)
              </label>

              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                rows={4}
                className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Add evaluation remarks..."
              />
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition font-medium"
            >
              {submitting ? "Submitting..." : "Submit Evaluation"}
            </button>
          </div>
        ) : (
          <div className="p-6 text-muted-foreground">
            No pending copies remaining 🎉
          </div>
        )}

        {/* Assignment List Sidebar */}
        <div className="border-t p-4 bg-gray-50">
          <h3 className="text-sm font-medium mb-2">
            Pending Copies
          </h3>

          <div className="space-y-2 max-h-40 overflow-y-auto">
            {assignments.map((a) => (
              <button
                key={a.id}
                onClick={() => setSelected(a)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                  selected?.id === a.id
                    ? "bg-indigo-100 text-indigo-700"
                    : "hover:bg-gray-100"
                }`}
              >
                {a.studentRollNo}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}