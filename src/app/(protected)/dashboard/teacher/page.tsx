export default function TeacherDashboard() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Teacher Dashboard</h1>
      <p className="text-muted-foreground">
        View assigned copies and submit marks.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Assigned Copies" desc="Copies waiting for evaluation" />
        <Card title="Checked Copies" desc="View evaluated copies" />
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