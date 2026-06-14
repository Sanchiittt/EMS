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





// "use client";

// import { useEffect, useState } from "react";

// type Assignment = {
//   id: string;
//   studentRollNo: string;
//   fileUrl: string;
//   status: string;
//   marksGiven?: number | null;
// };

// export default function TeacherEvaluationPage() {
//   const [assignments, setAssignments] = useState<Assignment[]>([]);
//   const [selected, setSelected] = useState<Assignment | null>(null);
//   const [marks, setMarks] = useState<number | "">("");
//   const [remarks, setRemarks] = useState("");
//   const [submitting, setSubmitting] = useState(false);

//   const MAX_MARKS = 100;

//   async function loadAssignments() {
//     const res = await fetch("/api/assignments", {
//       credentials: "include",
//     });

//     if (res.ok) {
//       const data = await res.json();
//       const pending = data.filter(
//         (a: Assignment) => a.status === "PENDING"
//       );

//       setAssignments(pending);
//       if (pending.length > 0) {
//         setSelected(pending[0]);
//       }
//     }
//   }

//   useEffect(() => {
//     loadAssignments();
//   }, []);

//   async function handleSubmit() {
//     if (!selected) return;

//     if (marks === "" || marks > MAX_MARKS) {
//       alert(`Marks must be between 0 and ${MAX_MARKS}`);
//       return;
//     }

//     setSubmitting(true);

//     await fetch(`/api/assignments/${selected.id}`, {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       credentials: "include",
//       body: JSON.stringify({
//         marksGiven: marks,
//         remarks, // optional (backend can ignore if not stored yet)
//       }),
//     });

//     setMarks("");
//     setRemarks("");
//     setSelected(null);
//     await loadAssignments();
//     setSubmitting(false);
//   }

//   return (
//     <div className="h-[calc(100vh-80px)] flex bg-gray-50">
//       {/* LEFT PANEL — PDF VIEWER */}
//       <div className="w-2/3 bg-black flex items-center justify-center">
//         {selected ? (
//           <iframe
//             src={selected.fileUrl}
//             className="w-full h-full"
//             title="Answer Sheet"
//           />
//         ) : (
//           <div className="text-white text-lg">
//             No copy selected
//           </div>
//         )}
//       </div>

//       {/* RIGHT PANEL — MARKING PANEL */}
//       <div className="w-1/3 bg-white border-l flex flex-col">
//         <div className="p-6 border-b">
//           <h2 className="text-xl font-semibold">
//             Evaluation Panel
//           </h2>
//           {selected && (
//             <p className="text-sm text-muted-foreground mt-1">
//               Roll No: {selected.studentRollNo}
//             </p>
//           )}
//         </div>

//         {selected ? (
//           <div className="flex-1 overflow-y-auto p-6 space-y-6">
//             {/* Marks */}
//             <div>
//               <label className="block text-sm font-medium mb-2">
//                 Marks (Out of {MAX_MARKS})
//               </label>

//               <input
//                 type="number"
//                 value={marks}
//                 onChange={(e) =>
//                   setMarks(
//                     e.target.value === ""
//                       ? ""
//                       : Number(e.target.value)
//                   )
//                 }
//                 className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
//               />

//               {marks !== "" && marks > MAX_MARKS && (
//                 <p className="text-red-600 text-sm mt-1">
//                   Marks cannot exceed {MAX_MARKS}
//                 </p>
//               )}
//             </div>

//             {/* Remarks */}
//             <div>
//               <label className="block text-sm font-medium mb-2">
//                 Remarks (Optional)
//               </label>

//               <textarea
//                 value={remarks}
//                 onChange={(e) => setRemarks(e.target.value)}
//                 rows={4}
//                 className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
//                 placeholder="Add evaluation remarks..."
//               />
//             </div>

//             {/* Submit */}
//             <button
//               onClick={handleSubmit}
//               disabled={submitting}
//               className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition font-medium"
//             >
//               {submitting ? "Submitting..." : "Submit Evaluation"}
//             </button>
//           </div>
//         ) : (
//           <div className="p-6 text-muted-foreground">
//             No pending copies remaining 🎉
//           </div>
//         )}

//         {/* Assignment List Sidebar */}
//         <div className="border-t p-4 bg-gray-50">
//           <h3 className="text-sm font-medium mb-2">
//             Pending Copies
//           </h3>

//           <div className="space-y-2 max-h-40 overflow-y-auto">
//             {assignments.map((a) => (
//               <button
//                 key={a.id}
//                 onClick={() => setSelected(a)}
//                 className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
//                   selected?.id === a.id
//                     ? "bg-indigo-100 text-indigo-700"
//                     : "hover:bg-gray-100"
//                 }`}
//               >
//                 {a.studentRollNo}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }






// "use client";

// import { useEffect, useState, useCallback } from "react";
// import { Document, Page, pdfjs } from "react-pdf";
// import "react-pdf/dist/Page/AnnotationLayer.css";
// import "react-pdf/dist/Page/TextLayer.css";


// pdfjs.GlobalWorkerOptions.workerSrc = new URL(
//   "pdfjs-dist/build/pdf.worker.min.mjs",
//   import.meta.url
// ).toString();
// type Assignment = {
//   id: string;
//   studentRollNo: string;
//   fileUrl: string;
//   status: string;
// };

// export default function TeacherEvaluationPage() {
//   const [assignments, setAssignments] = useState<Assignment[]>([]);
//   const [selected, setSelected] = useState<Assignment | null>(null);

//   const [numPages, setNumPages] = useState<number>();
//   const [pageNumber, setPageNumber] = useState(1);
//   const [scale, setScale] = useState(1.2);

//   const [marks, setMarks] = useState<number | "">("");
//   const [remarks, setRemarks] = useState("");
//   const [submitting, setSubmitting] = useState(false);

//   const MAX_MARKS = 100;

//   async function loadAssignments() {
//     const res = await fetch("/api/assignments", {
//       credentials: "include",
//     });

//     if (res.ok) {
//       const data = await res.json();
//       const pending = data.filter(
//         (a: Assignment) => a.status === "PENDING"
//       );
//       setAssignments(pending);
//       if (pending.length > 0) {
//         setSelected(pending[0]);
//       }
//     }
//   }

//   useEffect(() => {
//     loadAssignments();
//   }, []);

//   function onDocumentLoadSuccess({ numPages }: any) {
//     setNumPages(numPages);
//   }

//   // Keyboard shortcuts
//   const handleKeyDown = useCallback(
//     (e: KeyboardEvent) => {
//       if (!selected) return;

//       if (e.key === "ArrowRight" && pageNumber < (numPages || 1)) {
//         setPageNumber((prev) => prev + 1);
//       }

//       if (e.key === "ArrowLeft" && pageNumber > 1) {
//         setPageNumber((prev) => prev - 1);
//       }

//       if (e.key === "+") {
//         setScale((prev) => prev + 0.1);
//       }

//       if (e.key === "-") {
//         setScale((prev) => Math.max(0.5, prev - 0.1));
//       }
//     },
//     [pageNumber, numPages, selected]
//   );

//   useEffect(() => {
//     window.addEventListener("keydown", handleKeyDown);
//     return () =>
//       window.removeEventListener("keydown", handleKeyDown);
//   }, [handleKeyDown]);

//   async function handleSubmit() {
//     if (!selected) return;

//     if (marks === "" || marks > MAX_MARKS) {
//       alert(`Marks must be between 0 and ${MAX_MARKS}`);
//       return;
//     }

//     setSubmitting(true);

//     await fetch(`/api/assignments/${selected.id}`, {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       credentials: "include",
//       body: JSON.stringify({
//         marksGiven: marks,
//         remarks,
//       }),
//     });

//     setMarks("");
//     setRemarks("");
//     setSelected(null);
//     await loadAssignments();
//     setSubmitting(false);
//   }

//   return (
//     <div className="h-[calc(100vh-80px)] flex bg-gray-100">
//       {/* LEFT — PDF VIEWER */}
//       <div className="w-2/3 bg-gray-200 flex flex-col items-center overflow-auto p-4">
//         {selected ? (
//           <>
//             {/* Controls */}
//             <div className="flex items-center gap-4 mb-4">
//               <button
//                 onClick={() =>
//                   setPageNumber((p) => Math.max(1, p - 1))
//                 }
//                 className="px-3 py-1 bg-white rounded shadow"
//               >
//                 ◀
//               </button>

//               <span className="text-sm">
//                 Page {pageNumber} of {numPages}
//               </span>

//               <button
//                 onClick={() =>
//                   setPageNumber((p) =>
//                     Math.min(numPages || 1, p + 1)
//                   )
//                 }
//                 className="px-3 py-1 bg-white rounded shadow"
//               >
//                 ▶
//               </button>

//               <button
//                 onClick={() => setScale((s) => s + 0.1)}
//                 className="px-3 py-1 bg-white rounded shadow"
//               >
//                 Zoom +
//               </button>

//               <button
//                 onClick={() =>
//                   setScale((s) => Math.max(0.5, s - 0.1))
//                 }
//                 className="px-3 py-1 bg-white rounded shadow"
//               >
//                 Zoom -
//               </button>
//             </div>

//             <Document
//               file={{
//                 url: selected.fileUrl,
//               }}
//               onLoadSuccess={onDocumentLoadSuccess}
//             >
//               <Page
//                 pageNumber={pageNumber}
//                 scale={scale}
//               />
//             </Document>
//           </>
//         ) : (
//           <div className="text-gray-600">
//             No copy selected
//           </div>
//         )}
//       </div>

//       {/* RIGHT — MARKING PANEL */}
//       <div className="w-1/3 bg-white border-l flex flex-col">
//         <div className="p-6 border-b">
//           <h2 className="text-xl font-semibold">
//             Evaluation Panel
//           </h2>
//           {selected && (
//             <p className="text-sm text-muted-foreground mt-1">
//               Roll No: {selected.studentRollNo}
//             </p>
//           )}
//         </div>

//         {selected ? (
//           <div className="flex-1 p-6 space-y-6 overflow-auto">
//             <div>
//               <label className="block text-sm font-medium mb-2">
//                 Marks (Out of {MAX_MARKS})
//               </label>
//               <input
//                 type="number"
//                 value={marks}
//                 onChange={(e) =>
//                   setMarks(
//                     e.target.value === ""
//                       ? ""
//                       : Number(e.target.value)
//                   )
//                 }
//                 className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium mb-2">
//                 Remarks
//               </label>
//               <textarea
//                 value={remarks}
//                 onChange={(e) => setRemarks(e.target.value)}
//                 rows={4}
//                 className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
//               />
//             </div>

//             <button
//               onClick={handleSubmit}
//               disabled={submitting}
//               className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition font-medium"
//             >
//               {submitting
//                 ? "Submitting..."
//                 : "Submit Evaluation"}
//             </button>
//           </div>
//         ) : (
//           <div className="p-6 text-muted-foreground">
//             No pending copies 🎉
//           </div>
//         )}

//         {/* Copy Selector */}
//         <div className="border-t p-4 bg-gray-50 max-h-48 overflow-auto">
//           <h3 className="text-sm font-medium mb-2">
//             Pending Copies
//           </h3>
//           <div className="space-y-2">
//             {assignments.map((a) => (
//               <button
//                 key={a.id}
//                 onClick={() => {
//                   setSelected(a);
//                   setPageNumber(1);
//                 }}
//                 className={`w-full text-left px-3 py-2 rounded-lg text-sm ${
//                   selected?.id === a.id
//                     ? "bg-indigo-100 text-indigo-700"
//                     : "hover:bg-gray-100"
//                 }`}
//               >
//                 {a.studentRollNo}
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




// "use client";

// import {
//   useEffect,
//   useState,
//   useCallback,
//   useMemo,
// } from "react";
// import { Document, Page, pdfjs } from "react-pdf";
// import "react-pdf/dist/Page/AnnotationLayer.css";
// import "react-pdf/dist/Page/TextLayer.css";

// pdfjs.GlobalWorkerOptions.workerSrc = new URL(
//   "pdfjs-dist/build/pdf.worker.min.mjs",
//   import.meta.url
// ).toString();

// type Assignment = {
//   id: string;
//   studentRollNo: string;
//   fileUrl: string;
//   status: string;
// };

// type RubricItem = {
//   id: string;
//   title: string;
//   maxMarks: number;
// };

// const RUBRIC: RubricItem[] = [
//   { id: "q1", title: "Question 1", maxMarks: 20 },
//   { id: "q2", title: "Question 2", maxMarks: 20 },
//   { id: "q3", title: "Question 3", maxMarks: 20 },
//   { id: "concept", title: "Concept Clarity", maxMarks: 20 },
//   { id: "presentation", title: "Presentation", maxMarks: 20 },
// ];

// export default function TeacherEvaluationPage() {
//   const [assignments, setAssignments] = useState<Assignment[]>([]);
//   const [selected, setSelected] = useState<Assignment | null>(null);

//   const [numPages, setNumPages] = useState(0);
//   const [pageNumber, setPageNumber] = useState(1);
//   const [scale, setScale] = useState(1.2);

//   const [rubricMarks, setRubricMarks] = useState<
//     Record<string, number>
//   >({});

//   const [remarks, setRemarks] = useState("");
//   const [locked, setLocked] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   const [pdfLoading, setPdfLoading] = useState(false);
//   const [pdfError, setPdfError] = useState(false);

//   /* ================= LOAD ASSIGNMENTS ================= */

//   async function loadAssignments() {
//     const res = await fetch("/api/assignments", {
//       credentials: "include",
//     });

//     if (res.ok) {
//       const data = await res.json();
//       const pending = data.filter(
//         (a: Assignment) => a.status === "PENDING"
//       );
//       setAssignments(pending);
//       if (pending.length > 0 && !selected) {
//         setSelected(pending[0]);
//       }
//     }
//   }

//   useEffect(() => {
//     loadAssignments();
//   }, []);

//   /* ================= FIX PDF RELOAD ================= */

//   const memoizedFile = useMemo(() => {
//     if (!selected) return null;
//     return selected.fileUrl;
//   }, [selected]);

//   /* ================= AUTOSAVE ================= */

//   useEffect(() => {
//     if (!selected) return;

//     const saved = localStorage.getItem(
//       `draft-${selected.id}`
//     );

//     if (saved) {
//       const parsed = JSON.parse(saved);
//       setRubricMarks(parsed.rubricMarks || {});
//       setRemarks(parsed.remarks || "");
//     } else {
//       setRubricMarks({});
//       setRemarks("");
//     }
//   }, [selected]);

//   useEffect(() => {
//     if (!selected) return;

//     localStorage.setItem(
//       `draft-${selected.id}`,
//       JSON.stringify({ rubricMarks, remarks })
//     );
//   }, [rubricMarks, remarks, selected]);

//   /* ================= KEYBOARD ================= */

//   const handleKeyDown = useCallback(
//     (e: KeyboardEvent) => {
//       if (!selected) return;

//       if (e.key === "ArrowRight" && pageNumber < numPages)
//         setPageNumber((p) => p + 1);

//       if (e.key === "ArrowLeft" && pageNumber > 1)
//         setPageNumber((p) => p - 1);

//       if (e.key === "+") setScale((s) => s + 0.1);
//       if (e.key === "-")
//         setScale((s) => Math.max(0.5, s - 0.1));
//     },
//     [pageNumber, numPages, selected]
//   );

//   useEffect(() => {
//     window.addEventListener("keydown", handleKeyDown);
//     return () =>
//       window.removeEventListener("keydown", handleKeyDown);
//   }, [handleKeyDown]);

//   /* ================= PDF EVENTS ================= */

//   function onDocumentLoadSuccess({ numPages }: any) {
//     setNumPages(numPages);
//     setPdfLoading(false);
//     setPdfError(false);
//   }

//   function onDocumentLoadError() {
//     setPdfLoading(false);
//     setPdfError(true);
//   }

//   /* ================= TOTAL CALC ================= */

//   const totalMarks = RUBRIC.reduce(
//     (sum, item) =>
//       sum + (rubricMarks[item.id] || 0),
//     0
//   );

//   const maxTotal = RUBRIC.reduce(
//     (sum, item) => sum + item.maxMarks,
//     0
//   );

//   const progress = Math.round(
//     (Object.keys(rubricMarks).length /
//       RUBRIC.length) *
//       100
//   );

//   /* ================= SUBMIT ================= */

//   async function handleSubmit() {
//     if (!selected) return;

//     setSubmitting(true);

//     await fetch(`/api/assignments/${selected.id}`, {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       credentials: "include",
//       body: JSON.stringify({
//         marksGiven: totalMarks,
//       }),
//     });

//     localStorage.removeItem(`draft-${selected.id}`);
//     setLocked(true);
//     setSubmitting(false);
//     await loadAssignments();
//   }

//   /* ================= UI ================= */

//   return (
//     <div className="h-[calc(100vh-80px)] flex bg-gray-100">

//       {/* PDF SIDE */}
//       <div className="w-2/3 bg-gray-200 p-4 overflow-auto flex flex-col items-center">

//         {selected && (
//           <>
//             <div className="flex gap-4 bg-white px-4 py-2 rounded-xl shadow mb-4">
//               <button onClick={() => setPageNumber((p) => Math.max(1, p - 1))}>◀</button>
//               <span>Page {pageNumber} / {numPages}</span>
//               <button onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}>▶</button>
//               <button onClick={() => setScale((s) => s + 0.1)}>Zoom +</button>
//               <button onClick={() => setScale((s) => Math.max(0.5, s - 0.1))}>Zoom -</button>
//             </div>

//             {pdfLoading && (
//               <div className="w-full h-[600px] bg-gray-300 animate-pulse rounded-xl" />
//             )}

//             {pdfError && (
//               <div className="text-red-600">
//                 Failed to load PDF
//               </div>
//             )}

//             {!pdfError && memoizedFile && (
//               <Document
//                 file={memoizedFile}
//                 onLoadSuccess={onDocumentLoadSuccess}
//                 onLoadStart={() => setPdfLoading(true)}
//                 onLoadError={onDocumentLoadError}
//               >
//                 <Page
//                   pageNumber={pageNumber}
//                   scale={scale}
//                 />
//               </Document>
//             )}
//           </>
//         )}
//       </div>

//       {/* EVALUATION PANEL */}
//       <div className="w-1/3 bg-white border-l flex flex-col">

//         <div className="p-6 border-b">
//           <h2 className="text-xl font-semibold">
//             Evaluation Panel
//           </h2>
//           {selected && (
//             <p className="text-sm text-muted-foreground">
//               Roll No: {selected.studentRollNo}
//             </p>
//           )}
//         </div>

//         {selected && (
//           <div className="flex-1 p-6 space-y-6 overflow-auto">

//             {/* RUBRIC SECTION */}
//             <div>
//               <h3 className="text-sm font-semibold mb-3">
//                 Rubric Scoring
//               </h3>

//               {RUBRIC.map((item) => (
//                 <div key={item.id} className="mb-3">
//                   <label className="text-sm">
//                     {item.title} (Max {item.maxMarks})
//                   </label>
//                   <input
//                     type="number"
//                     disabled={locked}
//                     value={rubricMarks[item.id] || ""}
//                     onChange={(e) =>
//                       setRubricMarks({
//                         ...rubricMarks,
//                         [item.id]: Number(e.target.value),
//                       })
//                     }
//                     className="w-full border rounded px-3 py-2 mt-1"
//                   />
//                 </div>
//               ))}
//             </div>

//             {/* TOTAL */}
//             <div className="p-3 bg-gray-100 rounded">
//               <div className="text-sm font-medium">
//                 Total Marks: {totalMarks} / {maxTotal}
//               </div>
//             </div>

//             {/* PROGRESS */}
//             <div>
//               <div className="text-sm">
//                 Evaluation Progress: {progress}%
//               </div>
//               <div className="w-full bg-gray-200 h-2 rounded mt-1">
//                 <div
//                   className="bg-indigo-600 h-2 rounded"
//                   style={{ width: `${progress}%` }}
//                 />
//               </div>
//             </div>

//             {/* REMARKS */}
//             <div>
//               <label className="text-sm font-medium">
//                 Remarks
//               </label>
//               <textarea
//                 disabled={locked}
//                 value={remarks}
//                 onChange={(e) =>
//                   setRemarks(e.target.value)
//                 }
//                 rows={4}
//                 className="w-full border rounded px-3 py-2 mt-1"
//               />
//             </div>

//             <button
//               onClick={handleSubmit}
//               disabled={submitting || locked}
//               className="w-full bg-indigo-600 text-white py-3 rounded-xl"
//             >
//               {locked
//                 ? "Evaluation Submitted"
//                 : submitting
//                 ? "Submitting..."
//                 : "Submit Evaluation"}
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }









"use client";

import {
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

type Assignment = {
  id: string;
  studentRollNo: string;
  fileUrl: string;
  status: string;
};

type RubricItem = {
  id: string;
  title: string;
  maxMarks: number;
};

const RUBRIC: RubricItem[] = [
  { id: "q1", title: "Question 1", maxMarks: 20 },
  { id: "q2", title: "Question 2", maxMarks: 20 },
  { id: "q3", title: "Question 3", maxMarks: 20 },
  { id: "concept", title: "Concept Clarity", maxMarks: 20 },
  { id: "presentation", title: "Presentation", maxMarks: 20 },
];

export default function TeacherEvaluationPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selected, setSelected] = useState<Assignment | null>(null);

  const [numPages, setNumPages] = useState(0);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.2);

  const [rubricMarks, setRubricMarks] =
    useState<Record<string, number>>({});

  const [remarks, setRemarks] = useState("");
  const [locked, setLocked] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState(false);

  /* ================= LOAD ASSIGNMENTS ================= */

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

      if (pending.length > 0 && !selected) {
        setSelected(pending[0]);
      }
    }
  }

  useEffect(() => {
    loadAssignments();
  }, []);

  /* ================= MEMO FILE ================= */

  const memoizedFile = useMemo(() => {
    if (!selected) return null;
    return selected.fileUrl;
  }, [selected]);

  /* ================= AUTOSAVE ================= */

  useEffect(() => {
    if (!selected) return;

    const saved = localStorage.getItem(
      `draft-${selected.id}`
    );

    if (saved) {
      const parsed = JSON.parse(saved);
      setRubricMarks(parsed.rubricMarks || {});
      setRemarks(parsed.remarks || "");
    } else {
      setRubricMarks({});
      setRemarks("");
    }

    setLocked(false);
  }, [selected]);

  useEffect(() => {
    if (!selected) return;

    localStorage.setItem(
      `draft-${selected.id}`,
      JSON.stringify({ rubricMarks, remarks })
    );
  }, [rubricMarks, remarks, selected]);

  /* ================= KEYBOARD ================= */

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!selected) return;

      if (e.key === "ArrowRight" && pageNumber < numPages)
        setPageNumber((p) => p + 1);

      if (e.key === "ArrowLeft" && pageNumber > 1)
        setPageNumber((p) => p - 1);

      if (e.key === "+") setScale((s) => s + 0.1);
      if (e.key === "-")
        setScale((s) => Math.max(0.5, s - 0.1));
    },
    [pageNumber, numPages, selected]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  /* ================= PDF EVENTS ================= */

  function onDocumentLoadSuccess({ numPages }: any) {
    setNumPages(numPages);
    setPdfLoading(false);
    setPdfError(false);
  }

  function onDocumentLoadError() {
    setPdfLoading(false);
    setPdfError(true);
  }

  /* ================= TOTAL CALC ================= */

  const totalMarks = RUBRIC.reduce(
    (sum, item) =>
      sum + (rubricMarks[item.id] || 0),
    0
  );

  const maxTotal = RUBRIC.reduce(
    (sum, item) => sum + item.maxMarks,
    0
  );

  const progress = Math.round(
    (Object.keys(rubricMarks).length /
      RUBRIC.length) *
      100
  );

  /* ================= SUBMIT ================= */

  async function handleSubmit() {
    if (!selected) return;

    setSubmitting(true);

    await fetch(`/api/assignments/${selected.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        marksGiven: totalMarks,
      }),
    });

    localStorage.removeItem(`draft-${selected.id}`);
    setLocked(true);
    setSubmitting(false);
    await loadAssignments();
  }

  /* ================= UI ================= */

  return (
    <div className="h-[calc(100vh-80px)] flex bg-gray-100">

      {/* ================= PDF SIDE ================= */}
      <div className="w-2/3 bg-gray-200 p-4 overflow-auto flex flex-col items-center">

        {selected && (
          <>
            <div className="flex gap-4 bg-white px-4 py-2 rounded-xl shadow mb-4">
              <button onClick={() => setPageNumber((p) => Math.max(1, p - 1))}>◀</button>
              <span>Page {pageNumber} / {numPages}</span>
              <button onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}>▶</button>
              <button onClick={() => setScale((s) => s + 0.1)}>Zoom +</button>
              <button onClick={() => setScale((s) => Math.max(0.5, s - 0.1))}>Zoom -</button>
            </div>

            {pdfLoading && (
              <div className="w-full h-[600px] bg-gray-300 animate-pulse rounded-xl" />
            )}

            {pdfError && (
              <div className="text-red-600">
                Failed to load PDF
              </div>
            )}

            {!pdfError && memoizedFile && (
              <Document
                file={memoizedFile}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadStart={() => setPdfLoading(true)}
                onLoadError={onDocumentLoadError}
              >
                <Page
                  pageNumber={pageNumber}
                  scale={scale}
                />
              </Document>
            )}
          </>
        )}
      </div>

      {/* ================= RIGHT PANEL ================= */}
      <div className="w-1/3 bg-white border-l flex flex-col">

        {/* HEADER */}
        <div className="p-6 border-b">
          <h2 className="text-xl font-semibold">
            Evaluation Panel
          </h2>
          {selected && (
            <p className="text-sm text-muted-foreground">
              Roll No: {selected.studentRollNo}
            </p>
          )}
        </div>

        {/* SCROLLABLE CONTENT */}
        {selected && (
          <div className="flex-1 p-6 space-y-6 overflow-auto">

            <div>
              <h3 className="text-sm font-semibold mb-3">
                Rubric Scoring
              </h3>

              {RUBRIC.map((item) => (
                <div key={item.id} className="mb-3">
                  <label className="text-sm">
                    {item.title} (Max {item.maxMarks})
                  </label>
                  <input
                    type="number"
                    disabled={locked}
                    value={rubricMarks[item.id] || ""}
                    onChange={(e) =>
                      setRubricMarks({
                        ...rubricMarks,
                        [item.id]: Number(e.target.value),
                      })
                    }
                    className="w-full border rounded px-3 py-2 mt-1"
                  />
                </div>
              ))}
            </div>

            <div className="p-3 bg-gray-100 rounded">
              <div className="text-sm font-medium">
                Total Marks: {totalMarks} / {maxTotal}
              </div>
            </div>

            <div>
              <div className="text-sm">
                Evaluation Progress: {progress}%
              </div>
              <div className="w-full bg-gray-200 h-2 rounded mt-1">
                <div
                  className="bg-indigo-600 h-2 rounded"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">
                Remarks
              </label>
              <textarea
                disabled={locked}
                value={remarks}
                onChange={(e) =>
                  setRemarks(e.target.value)
                }
                rows={4}
                className="w-full border rounded px-3 py-2 mt-1"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={submitting || locked}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl"
            >
              {locked
                ? "Evaluation Submitted"
                : submitting
                ? "Submitting..."
                : "Submit Evaluation"}
            </button>
          </div>
        )}

        {/* ================= BOTTOM COPY SELECTOR ================= */}
        <div className="border-t p-4 bg-gray-50 max-h-48 overflow-auto">
          <h3 className="text-sm font-medium mb-2">
            Pending Copies
          </h3>

          <div className="space-y-2">
            {assignments.map((a) => (
              <button
                key={a.id}
                onClick={() => {
                  setSelected(a);
                  setPageNumber(1);
                  setLocked(false);
                }}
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