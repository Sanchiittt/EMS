export default function SuperAdminDashboard() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Super Admin Dashboard</h1>
      <p className="text-muted-foreground">
        Manage departments and department admins.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Departments" desc="Create and manage departments" />
        <Card title="Admins" desc="Manage department admins" />
        <Card title="Overview" desc="System-wide overview" />
      </div>
    </div>
  );
}

function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-lg border bg-background p-4">
      <h2 className="font-medium">{title}</h2>
      <p className="text-sm text-muted-foreground mt-1">{desc}</p>
    </div>
  );
}