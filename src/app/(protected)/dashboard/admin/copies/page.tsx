"use client";

import { useEffect, useState } from "react";

type Exam = {
  id: string;
  name: string;
};

type Copy = {
  id: string;
  studentRollNo: string;
  examId: string;
  fileUrl: string;
  status: string;
  createdAt: string;
};

export default function CopiesPage() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [copies, setCopies] = useState<Copy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // form state
  const [studentRollNo, setStudentRollNo] = useState("");
  const [examId, setExamId] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [creating, setCreating] = useState(false);

  async function loadData() {
    try {
      setLoading(true);

      const [examsRes, copiesRes] = await Promise.all([
        fetch("/api/exams", { credentials: "include" }),
        fetch("/api/copies", { credentials: "include" }),
      ]);

      if (!examsRes.ok || !copiesRes.ok) throw new Error();

      setExams(await examsRes.json());
      setCopies(await copiesRes.json());
    } catch {
      setError("Failed to load copies");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleCreateCopy() {
    if (!studentRollNo || !examId || !fileUrl) return;

    try {
      setCreating(true);

      const res = await fetch("/api/copies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          studentRollNo,
          examId,
          fileUrl,
        }),
      });

      if (!res.ok) throw new Error();

      setStudentRollNo("");
      setExamId("");
      setFileUrl("");
      loadData();
    } catch {
      setError("Failed to upload copy");
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Answer Copies</h1>
        <p className="text-muted-foreground">
          Upload and manage answer copies.
        </p>
      </div>

      {error && (
        <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Upload Copy */}
      <div className="border rounded-lg p-4 space-y-4 bg-background">
        <h2 className="font-medium">Upload Copy</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            placeholder="Student Roll No"
            value={studentRollNo}
            onChange={(e) => setStudentRollNo(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />

          <select
            value={examId}
            onChange={(e) => setExamId(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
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
            className="border rounded px-3 py-2 text-sm"
          />

          <button
            onClick={handleCreateCopy}
            disabled={creating}
            className="bg-black text-white rounded px-4 py-2 text-sm disabled:opacity-50"
          >
            {creating ? "Uploading..." : "Upload"}
          </button>
        </div>
      </div>

      {/* Copies Table */}
      <div className="border rounded-lg overflow-hidden bg-background">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 border-b">
            <tr>
              <th className="px-4 py-2 text-left">Roll No</th>
              <th className="px-4 py-2 text-left">Exam</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">File</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={4} className="text-center py-4">
                  Loading...
                </td>
              </tr>
            )}

            {!loading && copies.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center py-4 text-muted-foreground">
                  No copies uploaded
                </td>
              </tr>
            )}

            {copies.map((c) => (
              <tr key={c.id} className="border-b">
                <td className="px-4 py-2">{c.studentRollNo}</td>
                <td className="px-4 py-2">
                  {exams.find((e) => e.id === c.examId)?.name || "-"}
                </td>
                <td className="px-4 py-2">{c.status}</td>
                <td className="px-4 py-2">
                  <a
                    href={c.fileUrl}
                    target="_blank"
                    className="text-blue-600 underline"
                  >
                    View
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}