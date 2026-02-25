"use client";

import { useEffect, useState } from "react";

type Department = {
  id: string;
  name: string;
};

type Admin = {
  id: string;
  name: string;
  email: string;
};

export default function SuperAdminAdminsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [creating, setCreating] = useState(false);

  async function loadData() {
    try {
      setLoading(true);

      const [deptRes, adminsRes] = await Promise.all([
        fetch("/api/departments", { credentials: "include" }),
        fetch("/api/users?role=ADMIN", { credentials: "include" }),
      ]);

      if (!deptRes.ok || !adminsRes.ok) throw new Error();

      setDepartments(await deptRes.json());
      setAdmins(await adminsRes.json());
    } catch {
      setError("Failed to load admin data");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function createAdmin() {
    if (!name || !email || !password || !departmentId) return;

    try {
      setCreating(true);

      const res = await fetch("/api/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  credentials: "include",
  body: JSON.stringify({
    name,
    email,
    password,
    role: "ADMIN",
    departmentId,
  }),
});

      if (!res.ok) throw new Error();

      setName("");
      setEmail("");
      setPassword("");
      setDepartmentId("");
      loadData();
    } catch {
      setError("Failed to create admin");
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Admins</h1>
        <p className="text-muted-foreground">
          Create and manage department admins.
        </p>
      </div>

      {error && (
        <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Create Admin */}
      <div className="border rounded-lg p-4 space-y-4 bg-background">
        <h2 className="font-medium">Create Admin</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          />

          <select
            value={departmentId}
            onChange={(e) => setDepartmentId(e.target.value)}
            className="border rounded px-3 py-2 text-sm"
          >
            <option value="">Select Department</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={createAdmin}
          disabled={creating}
          className="bg-black text-white rounded px-4 py-2 text-sm disabled:opacity-50"
        >
          {creating ? "Creating..." : "Create Admin"}
        </button>
      </div>

      {/* Admins List */}
      <div className="border rounded-lg overflow-hidden bg-background">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 border-b">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Email</th>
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

            {!loading && admins.length === 0 && (
              <tr>
                <td colSpan={2} className="text-center py-4 text-muted-foreground">
                  No admins found
                </td>
              </tr>
            )}

            {admins.map((a) => (
              <tr key={a.id} className="border-b">
                <td className="px-4 py-2">{a.name}</td>
                <td className="px-4 py-2">{a.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}