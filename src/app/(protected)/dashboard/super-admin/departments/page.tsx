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
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadDepartments() {
    try {
      setLoading(true);
      const res = await fetch("/api/departments", {
        credentials: "include",
      });
      if (!res.ok) throw new Error();

      setDepartments(await res.json());
    } catch {
      setError("Failed to load departments");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDepartments();
  }, []);

  async function createDepartment() {
    if (!name) return;

    try {
      setCreating(true);
      const res = await fetch("/api/departments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name }),
      });

      if (!res.ok) throw new Error();

      setName("");
      loadDepartments();
    } catch {
      setError("Failed to create department");
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Departments</h1>
        <p className="text-muted-foreground">
          Manage departments across the organization.
        </p>
      </div>

      {error && (
        <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Create Department */}
      <div className="border rounded-lg p-4 space-y-4 bg-background">
        <h2 className="font-medium">Create Department</h2>

        <div className="flex gap-3">
          <input
            placeholder="Department name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded px-3 py-2 text-sm flex-1"
          />
          <button
            onClick={createDepartment}
            disabled={creating}
            className="bg-black text-white rounded px-4 py-2 text-sm disabled:opacity-50"
          >
            {creating ? "Creating..." : "Add"}
          </button>
        </div>
      </div>

      {/* Departments List */}
      <div className="border rounded-lg overflow-hidden bg-background">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 border-b">
            <tr>
              <th className="px-4 py-2 text-left">Department Name</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td className="text-center py-4">Loading...</td>
              </tr>
            )}

            {!loading && departments.length === 0 && (
              <tr>
                <td className="text-center py-4 text-muted-foreground">
                  No departments found
                </td>
              </tr>
            )}

            {departments.map((d) => (
              <tr key={d.id} className="border-b">
                <td className="px-4 py-2">{d.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}