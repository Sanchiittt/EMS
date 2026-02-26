// "use client";

// import { useEffect, useState } from "react";

// type Department = {
//   id: string;
//   name: string;
// };

// type Admin = {
//   id: string;
//   name: string;
//   email: string;
// };

// export default function SuperAdminAdminsPage() {
//   const [departments, setDepartments] = useState<Department[]>([]);
//   const [admins, setAdmins] = useState<Admin[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   // form state
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [departmentId, setDepartmentId] = useState("");
//   const [creating, setCreating] = useState(false);

//   async function loadData() {
//     try {
//       setLoading(true);

//       const [deptRes, adminsRes] = await Promise.all([
//         fetch("/api/departments", { credentials: "include" }),
//         fetch("/api/users?role=ADMIN", { credentials: "include" }),
//       ]);

//       if (!deptRes.ok || !adminsRes.ok) throw new Error();

//       setDepartments(await deptRes.json());
//       setAdmins(await adminsRes.json());
//     } catch {
//       setError("Failed to load admin data");
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     loadData();
//   }, []);

//   async function createAdmin() {
//     if (!name || !email || !password || !departmentId) return;

//     try {
//       setCreating(true);

//       const res = await fetch("/api/users", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   credentials: "include",
//   body: JSON.stringify({
//     name,
//     email,
//     password,
//     role: "ADMIN",
//     departmentId,
//   }),
// });

//       if (!res.ok) throw new Error();

//       setName("");
//       setEmail("");
//       setPassword("");
//       setDepartmentId("");
//       loadData();
//     } catch {
//       setError("Failed to create admin");
//     } finally {
//       setCreating(false);
//     }
//   }

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-2xl font-semibold">Admins</h1>
//         <p className="text-muted-foreground">
//           Create and manage department admins.
//         </p>
//       </div>

//       {error && (
//         <div className="border border-red-200 bg-red-50 p-2 text-sm text-red-700 rounded">
//           {error}
//         </div>
//       )}

//       {/* Create Admin */}
//       <div className="border rounded-lg p-4 space-y-4 bg-background">
//         <h2 className="font-medium">Create Admin</h2>

//         <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
//           <input
//             placeholder="Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />

//           <input
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           />

//           <select
//             value={departmentId}
//             onChange={(e) => setDepartmentId(e.target.value)}
//             className="border rounded px-3 py-2 text-sm"
//           >
//             <option value="">Select Department</option>
//             {departments.map((d) => (
//               <option key={d.id} value={d.id}>
//                 {d.name}
//               </option>
//             ))}
//           </select>
//         </div>

//         <button
//           onClick={createAdmin}
//           disabled={creating}
//           className="bg-black text-white rounded px-4 py-2 text-sm disabled:opacity-50"
//         >
//           {creating ? "Creating..." : "Create Admin"}
//         </button>
//       </div>

//       {/* Admins List */}
//       <div className="border rounded-lg overflow-hidden bg-background">
//         <table className="w-full text-sm">
//           <thead className="bg-muted/40 border-b">
//             <tr>
//               <th className="px-4 py-2 text-left">Name</th>
//               <th className="px-4 py-2 text-left">Email</th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading && (
//               <tr>
//                 <td colSpan={2} className="text-center py-4">
//                   Loading...
//                 </td>
//               </tr>
//             )}

//             {!loading && admins.length === 0 && (
//               <tr>
//                 <td colSpan={2} className="text-center py-4 text-muted-foreground">
//                   No admins found
//                 </td>
//               </tr>
//             )}

//             {admins.map((a) => (
//               <tr key={a.id} className="border-b">
//                 <td className="px-4 py-2">{a.name}</td>
//                 <td className="px-4 py-2">{a.email}</td>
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

// type Department = { id: string; name: string };
// type Admin = { id: string; name: string; email: string };

// export default function SuperAdminAdminsPage() {
//   const [departments, setDepartments] = useState<Department[]>([]);
//   const [admins, setAdmins] = useState<Admin[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [departmentId, setDepartmentId] = useState("");
//   const [creating, setCreating] = useState(false);

//   async function loadData() {
//     setLoading(true);
//     const [deptRes, adminsRes] = await Promise.all([
//       fetch("/api/departments", { credentials: "include" }),
//       fetch("/api/users", { credentials: "include" }),
//     ]);

//     if (deptRes.ok) setDepartments(await deptRes.json());
//     if (adminsRes.ok) {
//       const users = await adminsRes.json();
//       setAdmins(users.filter((u: any) => u.role === "ADMIN"));
//     }
//     setLoading(false);
//   }

//   useEffect(() => {
//     loadData();
//   }, []);

//   async function createAdmin() {
//     if (!name || !email || !password || !departmentId) return;
//     setCreating(true);

//     await fetch("/api/users", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       credentials: "include",
//       body: JSON.stringify({
//         name,
//         email,
//         password,
//         role: "ADMIN",
//         departmentId,
//       }),
//     });

//     setName("");
//     setEmail("");
//     setPassword("");
//     setDepartmentId("");
//     setCreating(false);
//     loadData();
//   }

//   return (
//     <div className="space-y-8">
//       <div>
//         <h1 className="text-3xl font-bold">Department Admins</h1>
//         <p className="text-muted-foreground mt-1">
//           Create and manage department-level administrators.
//         </p>
//       </div>

//       {/* Create Card */}
//       <div className="rounded-2xl border bg-background shadow-sm p-6 space-y-4">
//         <h2 className="font-semibold text-lg">Create New Admin</h2>

//         <div className="grid md:grid-cols-4 gap-4">
//           <Input placeholder="Name" value={name} onChange={setName} />
//           <Input placeholder="Email" value={email} onChange={setEmail} />
//           <Input
//             placeholder="Password"
//             value={password}
//             onChange={setPassword}
//             type="password"
//           />
//           <select
//             value={departmentId}
//             onChange={(e) => setDepartmentId(e.target.value)}
//             className="border rounded-lg px-3 py-2 text-sm bg-background"
//           >
//             <option value="">Select Department</option>
//             {departments.map((d) => (
//               <option key={d.id} value={d.id}>
//                 {d.name}
//               </option>
//             ))}
//           </select>
//         </div>

//         <button
//           onClick={createAdmin}
//           disabled={creating}
//           className="bg-primary text-white rounded-lg px-5 py-2 text-sm hover:opacity-90 transition disabled:opacity-50"
//         >
//           {creating ? "Creating..." : "Create Admin"}
//         </button>
//       </div>

//       {/* Admin Table */}
//       <div className="rounded-2xl border bg-background shadow-sm overflow-hidden">
//         <table className="w-full text-sm">
//           <thead className="bg-muted/40 border-b">
//             <tr>
//               <th className="px-6 py-3 text-left">Name</th>
//               <th className="px-6 py-3 text-left">Email</th>
//               <th className="px-6 py-3 text-left">Role</th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading && (
//               <tr>
//                 <td colSpan={3} className="text-center py-6">
//                   Loading...
//                 </td>
//               </tr>
//             )}

//             {!loading &&
//               admins.map((a) => (
//                 <tr
//                   key={a.id}
//                   className="border-b hover:bg-muted/30 transition"
//                 >
//                   <td className="px-6 py-3 font-medium">{a.name}</td>
//                   <td className="px-6 py-3">{a.email}</td>
//                   <td className="px-6 py-3">
//                     <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 text-indigo-700">
//                       ADMIN
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// function Input({
//   placeholder,
//   value,
//   onChange,
//   type = "text",
// }: {
//   placeholder: string;
//   value: string;
//   onChange: (v: string) => void;
//   type?: string;
// }) {
//   return (
//     <input
//       type={type}
//       placeholder={placeholder}
//       value={value}
//       onChange={(e) => onChange(e.target.value)}
//       className="border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-primary"
//     />
//   );
// }





// "use client";

// import { useEffect, useState } from "react";

// type Department = { id: string; name: string };
// type User = {
//   id: string;
//   name: string;
//   email: string;
//   role: string;
//   departmentId?: string;
// };

// export default function SuperAdminAdminsPage() {
//   const [departments, setDepartments] = useState<Department[]>([]);
//   const [admins, setAdmins] = useState<User[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [departmentId, setDepartmentId] = useState("");

//   const [editingAdmin, setEditingAdmin] = useState<User | null>(null);
//   const [editName, setEditName] = useState("");
//   const [editEmail, setEditEmail] = useState("");
//   const [editDeptId, setEditDeptId] = useState("");

//   async function loadData() {
//     setLoading(true);

//     const [deptRes, usersRes] = await Promise.all([
//       fetch("/api/departments", { credentials: "include" }),
//       fetch("/api/users", { credentials: "include" }),
//     ]);

//     if (deptRes.ok) setDepartments(await deptRes.json());

//     if (usersRes.ok) {
//       const users = await usersRes.json();
//       setAdmins(users.filter((u: User) => u.role === "ADMIN"));
//     }

//     setLoading(false);
//   }

//   useEffect(() => {
//     loadData();
//   }, []);

//   async function createAdmin() {
//     if (!name || !email || !password || !departmentId) return;

//     await fetch("/api/users", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       credentials: "include",
//       body: JSON.stringify({
//         name,
//         email,
//         password,
//         role: "ADMIN",
//         departmentId,
//       }),
//     });

//     setName("");
//     setEmail("");
//     setPassword("");
//     setDepartmentId("");
//     loadData();
//   }

//   function getDepartmentName(deptId?: string) {
//     const dept = departments.find((d) => d.id === deptId);
//     return dept ? dept.name : "—";
//   }

//   async function deleteAdmin(id: string) {
//     if (!confirm("Delete this admin?")) return;

//     await fetch(`/api/users/${id}`, {
//       method: "DELETE",
//       credentials: "include",
//     });

//     loadData();
//   }

//   function openEditModal(admin: User) {
//     setEditingAdmin(admin);
//     setEditName(admin.name);
//     setEditEmail(admin.email);
//     setEditDeptId(admin.departmentId || "");
//   }

//   async function updateAdmin() {
//     if (!editingAdmin) return;

//     await fetch(`/api/users/${editingAdmin.id}`, {
//       method: "PATCH",
//       headers: { "Content-Type": "application/json" },
//       credentials: "include",
//       body: JSON.stringify({
//         name: editName,
//         email: editEmail,
//         departmentId: editDeptId,
//       }),
//     });

//     setEditingAdmin(null);
//     loadData();
//   }

//   return (
//     <div className="space-y-8">
//       <div>
//         <h1 className="text-3xl font-bold">Department Admins</h1>
//       </div>

//       {/* Create Admin */}
//       <div className="rounded-2xl border bg-background p-6 space-y-4">
//         <h2 className="font-semibold text-lg">Create New Admin</h2>

//         <div className="grid md:grid-cols-4 gap-4">
//           <input
//             placeholder="Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="border rounded-lg px-3 py-2 text-sm"
//           />
//           <input
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="border rounded-lg px-3 py-2 text-sm"
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="border rounded-lg px-3 py-2 text-sm"
//           />
//           <select
//             value={departmentId}
//             onChange={(e) => setDepartmentId(e.target.value)}
//             className="border rounded-lg px-3 py-2 text-sm"
//           >
//             <option value="">Select Department</option>
//             {departments.map((d) => (
//               <option key={d.id} value={d.id}>
//                 {d.name}
//               </option>
//             ))}
//           </select>
//         </div>

//         <button
//           onClick={createAdmin}
//           className="bg-black text-white rounded-lg px-5 py-2 text-sm"
//         >
//           Create Admin
//         </button>
//       </div>

//       {/* Admin Table */}
//       <div className="rounded-2xl border bg-background overflow-hidden">
//         <table className="w-full text-sm">
//           <thead className="bg-muted/40 border-b">
//             <tr>
//               <th className="px-6 py-3 text-left">Name</th>
//               <th className="px-6 py-3 text-left">Email</th>
//               <th className="px-6 py-3 text-left">Department</th>
//               <th className="px-6 py-3 text-left">Role</th>
//               <th className="px-6 py-3 text-left">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {loading && (
//               <tr>
//                 <td colSpan={5} className="text-center py-6">
//                   Loading...
//                 </td>
//               </tr>
//             )}

//             {admins.map((a) => (
//               <tr key={a.id} className="border-b hover:bg-muted/30">
//                 <td className="px-6 py-3">{a.name}</td>
//                 <td className="px-6 py-3">{a.email}</td>
//                 <td className="px-6 py-3">
//                   {getDepartmentName(a.departmentId)}
//                 </td>
//                 <td className="px-6 py-3">
//                   <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 text-indigo-700">
//                     {a.role}
//                   </span>
//                 </td>
//                 <td className="px-6 py-3 space-x-3">
//                   <button
//                     onClick={() => openEditModal(a)}
//                     className="text-blue-600 text-sm hover:underline"
//                   >
//                     Edit
//                   </button>
//                   <button
//                     onClick={() => deleteAdmin(a.id)}
//                     className="text-red-600 text-sm hover:underline"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Edit Modal */}
//       {editingAdmin && (
//         <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
//           <div className="bg-white rounded-xl p-6 w-[400px] space-y-4">
//             <h2 className="text-lg font-semibold">Edit Admin</h2>
//             <div className="space-y-1">
//             <label className="text-sm font-medium">Name</label>
//             <input
//               value={editName}
//               onChange={(e) => setEditName(e.target.value)}
//               className="border rounded-lg px-3 py-2 text-sm w-full"
//             />
//             </div>
//             <div className="space-y-1">
//             <label className="text-sm font-medium">Email</label>
//             <input
//               value={editEmail}
//               onChange={(e) => setEditEmail(e.target.value)}
//               className="border rounded-lg px-3 py-2 text-sm w-full"
//             />
//             </div>
//             <div className="space-y-1">
//             <label className="text-sm font-medium">Department</label>
//             <select
//               value={editDeptId}
//               onChange={(e) => setEditDeptId(e.target.value)}
//               className="border rounded-lg px-3 py-2 text-sm w-full"
//             >
//               <option value="">Select Department</option>
//               {departments.map((d) => (
//                 <option key={d.id} value={d.id}>
//                   {d.name}
//                 </option>
//               ))}
//             </select>
//             </div>

//             <div className="flex justify-end gap-3">
//               <button
//                 onClick={() => setEditingAdmin(null)}
//                 className="text-sm"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={updateAdmin}
//                 className="bg-black text-white rounded px-4 py-2 text-sm"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }





"use client";

import { useEffect, useState } from "react";

type Department = { id: string; name: string };

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  departmentId?: string;
};

export default function SuperAdminUsersPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [selectedDept, setSelectedDept] = useState("");
  const [loading, setLoading] = useState(true);

  // Create form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [role, setRole] = useState("ADMIN");

  // Edit states
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editDeptId, setEditDeptId] = useState("");
  const [editRole, setEditRole] = useState("");
  const [editPassword, setEditPassword] = useState("");

  async function loadData() {
    setLoading(true);

    const [deptRes, userRes] = await Promise.all([
      fetch("/api/departments", { credentials: "include" }),
      fetch("/api/users", { credentials: "include" }),
    ]);

    if (deptRes.ok) setDepartments(await deptRes.json());

    if (userRes.ok) {
      const data = await userRes.json();
      setUsers(data);
      setFilteredUsers(data);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (!selectedDept) {
      setFilteredUsers(users);
    } else {
      setFilteredUsers(
        users.filter((u) => u.departmentId === selectedDept)
      );
    }
  }, [selectedDept, users]);

  function getDepartmentName(deptId?: string) {
    const dept = departments.find((d) => d.id === deptId);
    return dept ? dept.name : "—";
  }

  async function createUser() {
    if (!name || !email || !password) return;

    await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        name,
        email,
        password,
        role,
        departmentId,
      }),
    });

    setName("");
    setEmail("");
    setPassword("");
    setDepartmentId("");
    setRole("ADMIN");

    loadData();
  }

  function openEditModal(user: User) {
    setEditingUser(user);
    setEditName(user.name);
    setEditEmail(user.email);
    setEditDeptId(user.departmentId || "");
    setEditRole(user.role);
    setEditPassword("");
  }

  async function updateUser() {
    if (!editingUser) return;

    await fetch(`/api/users/${editingUser.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        name: editName,
        email: editEmail,
        departmentId: editDeptId,
        role: editRole,
        ...(editPassword && { password: editPassword }),
      }),
    });

    setEditingUser(null);
    loadData();
  }

  async function deleteUser(id: string) {
    if (!confirm("Delete this user?")) return;

    await fetch(`/api/users/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    loadData();
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">User Management</h1>
        <p className="text-muted-foreground">
          Super Admin can manage all roles.
        </p>
      </div>

      {/* Create User */}
      <div className="rounded-2xl border bg-background p-6 space-y-4">
        <h2 className="font-semibold text-lg">Create User</h2>

        <div className="grid md:grid-cols-5 gap-4">
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <select
            value={departmentId}
            onChange={(e) => setDepartmentId(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            <option value="">Select Department</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm"
          >
            <option value="SUPER_ADMIN">SUPER_ADMIN</option>
            <option value="ADMIN">ADMIN</option>
            <option value="TEACHER">TEACHER</option>
            <option value="USER">USER</option>
          </select>
        </div>

        <button
          onClick={createUser}
          className="bg-black text-white rounded-lg px-5 py-2 text-sm"
        >
          Create User
        </button>
      </div>

      {/* Department Filter */}
      <div className="flex gap-4">
        <select
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option value="">All Departments</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      {/* Users Table */}
      <div className="rounded-2xl border bg-background shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 border-b">
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Department</th>
              <th className="px-6 py-3 text-left">Role</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={5} className="text-center py-6">
                  Loading...
                </td>
              </tr>
            )}

            {!loading &&
              filteredUsers.map((u) => (
                <tr key={u.id} className="border-b hover:bg-muted/30">
                  <td className="px-6 py-3">{u.name}</td>
                  <td className="px-6 py-3">{u.email}</td>
                  <td className="px-6 py-3">
                    {getDepartmentName(u.departmentId)}
                  </td>
                  <td className="px-6 py-3">
                    <span className="px-2 py-1 text-xs rounded-full bg-indigo-100 text-indigo-700">
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-3 space-x-3">
                    <button
                      onClick={() => openEditModal(u)}
                      className="text-blue-600 text-sm hover:underline"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteUser(u.id)}
                      className="text-red-600 text-sm hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editingUser && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 w-[400px] space-y-4">
            <h2 className="text-lg font-semibold">Edit User</h2>

            <div className="space-y-1">
              <label className="text-sm font-medium">Name</label>
              <input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm w-full"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Email</label>
              <input
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm w-full"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Department</label>
              <select
                value={editDeptId}
                onChange={(e) => setEditDeptId(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm w-full"
              >
                <option value="">Select Department</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">Role</label>
              <select
                value={editRole}
                onChange={(e) => setEditRole(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm w-full"
              >
                <option value="SUPER_ADMIN">SUPER_ADMIN</option>
                <option value="ADMIN">ADMIN</option>
                <option value="TEACHER">TEACHER</option>
                <option value="USER">USER</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium">
                Reset Password (Optional)
              </label>
              <input
                type="password"
                value={editPassword}
                onChange={(e) => setEditPassword(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm w-full"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setEditingUser(null)}
                className="text-sm"
              >
                Cancel
              </button>
              <button
                onClick={updateUser}
                className="bg-black text-white rounded px-4 py-2 text-sm"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}