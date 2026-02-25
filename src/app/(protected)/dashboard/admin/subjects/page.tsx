"use client";

import { useEffect, useState } from "react";

type Subject = {
  id: string;
  name: string;
  semester: number;
};

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [semester, setSemester] = useState("");
  const [creating, setCreating] = useState(false);

  async function loadSubjects() {
    try {
      setLoading(true);
      const res = await fetch("/api/subjects", { credentials: "include" });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setSubjects(data);
    } catch {
      setError("Failed to load subjects");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSubjects();
  }, []);

  async function handleCreateSubject() {
    if (!name || !semester) return;

    try {
      setCreating(true);
      const res = await fetch("/api/subjects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          name,
          semester: Number(semester),
        }),
      });

      if (!res.ok) throw new Error();

      setName("");
      setSemester("");
      loadSubjects();
    } catch {
      setError("Failed to create subject");
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Subjects</h1>
        <p className="text-muted-foreground">
          Manage subjects for your department.
        </p>
      </div>

      {error && (
        <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Add Subject */}
      <div className="border rounded-lg p-4 space-y-4 bg-background">
        <h2 className="font-medium">Add Subject</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input
            placeholder="Subject name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />

          <input
            placeholder="Semester"
            type="number"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />

          <button
            onClick={handleCreateSubject}
            disabled={creating}
            className="bg-black text-white rounded px-4 py-2 text-sm disabled:opacity-50"
          >
            {creating ? "Creating..." : "Add Subject"}
          </button>
        </div>
      </div>

      {/* Subjects Table */}
      <div className="border rounded-lg overflow-hidden bg-background">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 border-b">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Semester</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={2} className="text-center py-4">
                  Loading...
                </td>
              </tr>
            )}

            {!loading && subjects.length === 0 && (
              <tr>
                <td colSpan={2} className="text-center py-4 text-muted-foreground">
                  No subjects found
                </td>
              </tr>
            )}

            {subjects.map((s) => (
              <tr key={s.id} className="border-b">
                <td className="px-4 py-2">{s.name}</td>
                <td className="px-4 py-2">{s.semester}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}