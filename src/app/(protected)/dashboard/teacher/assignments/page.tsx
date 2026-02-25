"use client";

import { useEffect, useState } from "react";

type Assignment = {
  id: string;
  studentRollNo: string;
  fileUrl: string;
  marksGiven: number | null;
  status: string;
};

export default function TeacherAssignedCopiesPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submittingId, setSubmittingId] = useState<string | null>(null);

  async function loadAssignments() {
    try {
      setLoading(true);
      const res = await fetch("/api/assignments", {
        credentials: "include",
      });

      if (!res.ok) throw new Error();

      const data = await res.json();

      // Only PENDING for this page
      setAssignments(data.filter((a: Assignment) => a.status === "PENDING"));
    } catch {
      setError("Failed to load assigned copies");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAssignments();
  }, []);

  async function submitMarks(id: string, marks: number) {
    try {
      setSubmittingId(id);

      const res = await fetch(`/api/assignments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ marksGiven: marks }),
      });

      if (!res.ok) throw new Error();

      loadAssignments();
    } catch {
      setError("Failed to submit marks");
    } finally {
      setSubmittingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Assigned Copies</h1>
        <p className="text-muted-foreground">
          Evaluate copies and submit marks.
        </p>
      </div>

      {error && (
        <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
          {error}
        </div>
      )}

      <div className="border rounded-lg overflow-hidden bg-background">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 border-b">
            <tr>
              <th className="px-4 py-2 text-left">Roll No</th>
              <th className="px-4 py-2 text-left">Copy</th>
              <th className="px-4 py-2 text-left">Marks</th>
              <th className="px-4 py-2 text-left">Action</th>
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

            {!loading && assignments.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center py-4 text-muted-foreground">
                  No assigned copies
                </td>
              </tr>
            )}

            {assignments.map((a) => (
              <tr key={a.id} className="border-b">
                <td className="px-4 py-2">{a.studentRollNo}</td>

                <td className="px-4 py-2">
                  <a
                    href={a.fileUrl}
                    target="_blank"
                    className="text-blue-600 underline"
                  >
                    View
                  </a>
                </td>

                <td className="px-4 py-2">
                  <input
                    type="number"
                    placeholder="Marks"
                    className="border rounded px-2 py-1 w-20"
                    onBlur={(e) =>
                      submitMarks(a.id, Number(e.target.value))
                    }
                    disabled={submittingId === a.id}
                  />
                </td>

                <td className="px-4 py-2">
                  {submittingId === a.id ? "Submitting..." : "Pending"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}