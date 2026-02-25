"use client";

import { useEffect, useState } from "react";

type Copy = {
  id: string;
  studentRollNo: string;
  examId: string;
  status: string;
};

type Teacher = {
  id: string;
  name: string;
  email: string;
};

type Assignment = {
  id: string;
  copyId: string;
  teacherId: string;
  status: string;
};

export default function AssignmentsPage() {
  const [copies, setCopies] = useState<Copy[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);

  const [copyId, setCopyId] = useState("");
  const [teacherId, setTeacherId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [assigning, setAssigning] = useState(false);

  async function loadData() {
    try {
      setLoading(true);

      const [copiesRes, teachersRes, assignmentsRes] = await Promise.all([
        fetch("/api/copies", { credentials: "include" }),
        fetch("/api/users?role=TEACHER", { credentials: "include" }),
        fetch("/api/assignments", { credentials: "include" }),
      ]);

      if (!copiesRes.ok || !teachersRes.ok || !assignmentsRes.ok)
        throw new Error();

      const copiesData = await copiesRes.json();
      setCopies(copiesData.filter((c: Copy) => c.status === "UPLOADED"));

      setTeachers(await teachersRes.json());
      setAssignments(await assignmentsRes.json());
    } catch {
      setError("Failed to load assignment data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleAssign() {
    if (!copyId || !teacherId) return;

    try {
      setAssigning(true);

      const res = await fetch("/api/assignments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ copyId, teacherId }),
      });

      if (!res.ok) throw new Error();

      setCopyId("");
      setTeacherId("");
      loadData();
    } catch {
      setError("Failed to assign copy");
    } finally {
      setAssigning(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Assignments</h1>
        <p className="text-muted-foreground">
          Assign uploaded copies to teachers.
        </p>
      </div>

      {error && (
        <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Assign Form */}
      <div className="border rounded-lg p-4 space-y-4 bg-background">
        <h2 className="font-medium">Assign Copy</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <select
            value={copyId}
            onChange={(e) => setCopyId(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          >
            <option value="">Select Copy</option>
            {copies.map((c) => (
              <option key={c.id} value={c.id}>
                Roll No: {c.studentRollNo}
              </option>
            ))}
          </select>

          <select
            value={teacherId}
            onChange={(e) => setTeacherId(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          >
            <option value="">Select Teacher</option>
            {teachers.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.email})
              </option>
            ))}
          </select>

          <button
            onClick={handleAssign}
            disabled={assigning}
            className="bg-black text-white rounded px-4 py-2 text-sm disabled:opacity-50"
          >
            {assigning ? "Assigning..." : "Assign"}
          </button>
        </div>
      </div>

      {/* Assignments Table */}
      <div className="border rounded-lg overflow-hidden bg-background">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 border-b">
            <tr>
              <th className="px-4 py-2 text-left">Copy</th>
              <th className="px-4 py-2 text-left">Teacher</th>
              <th className="px-4 py-2 text-left">Status</th>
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

            {!loading && assignments.length === 0 && (
              <tr>
                <td colSpan={3} className="text-center py-4 text-muted-foreground">
                  No assignments yet
                </td>
              </tr>
            )}

            {assignments.map((a) => (
              <tr key={a.id} className="border-b">
                <td className="px-4 py-2">{a.copyId}</td>
                <td className="px-4 py-2">{a.teacherId}</td>
                <td className="px-4 py-2">{a.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}