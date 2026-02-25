"use client";

import { useEffect, useState } from "react";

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

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // form state
  const [name, setName] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [batchId, setBatchId] = useState("");
  const [examDate, setExamDate] = useState("");
  const [creating, setCreating] = useState(false);

  async function loadData() {
    try {
      setLoading(true);

      const [subjectsRes, batchesRes, examsRes] = await Promise.all([
        fetch("/api/subjects", { credentials: "include" }),
        fetch("/api/batches", { credentials: "include" }),
        fetch("/api/exams", { credentials: "include" }),
      ]);

      if (!subjectsRes.ok || !batchesRes.ok || !examsRes.ok) {
        throw new Error();
      }

      setSubjects(await subjectsRes.json());
      setBatches(await batchesRes.json());
      setExams(await examsRes.json());
    } catch {
      setError("Failed to load exams data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleCreateExam() {
    if (!name || !subjectId || !examDate) return;

    try {
      setCreating(true);

      const res = await fetch("/api/exams", {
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

      if (!res.ok) throw new Error();

      setName("");
      setSubjectId("");
      setBatchId("");
      setExamDate("");
      loadData();
    } catch {
      setError("Failed to create exam");
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Exams</h1>
        <p className="text-muted-foreground">
          Create and manage exams for your department.
        </p>
      </div>

      {error && (
        <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Create Exam */}
      <div className="border rounded-lg p-4 space-y-4 bg-background">
        <h2 className="font-medium">Create Exam</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            placeholder="Exam name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />

          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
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
            className="border rounded px-3 py-2 text-sm"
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
            className="border rounded px-3 py-2 text-sm"
          />
        </div>

        <button
          onClick={handleCreateExam}
          disabled={creating}
          className="bg-black text-white rounded px-4 py-2 text-sm disabled:opacity-50"
        >
          {creating ? "Creating..." : "Add Exam"}
        </button>
      </div>

      {/* Exams Table */}
      <div className="border rounded-lg overflow-hidden bg-background">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 border-b">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Subject</th>
              <th className="px-4 py-2 text-left">Exam Date</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={3} className="text-center py-4">
                  Loading...
                </td>
              </tr>
            )}

            {!loading && exams.length === 0 && (
              <tr>
                <td colSpan={3} className="text-center py-4 text-muted-foreground">
                  No exams found
                </td>
              </tr>
            )}

            {exams.map((e) => (
              <tr key={e.id} className="border-b">
                <td className="px-4 py-2">{e.name}</td>
                <td className="px-4 py-2">
                  {subjects.find((s) => s.id === e.subjectId)?.name || "-"}
                </td>
                <td className="px-4 py-2">
                  {new Date(e.examDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}