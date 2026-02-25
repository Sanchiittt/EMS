export type Batch = {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
  departmentId: string;
};

export async function fetchBatches(): Promise<Batch[]> {
  const res = await fetch("/api/batches", {
    credentials: "include",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch batches");
  }

  return res.json();
}

export async function createBatch(data: {
  name: string;
  startYear: number;
  endYear: number;
  departmentId?: string;
}) {
  const res = await fetch("/api/batches", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Failed to create batch");
  }

  return res.json();
}