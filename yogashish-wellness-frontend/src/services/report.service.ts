import { AdminReport, Stats } from "@/types/report";

const API = "http://localhost:5000/api/reports";

export const fetchReports = async () => {
  const res = await fetch("http://localhost:5000/api/reports/reports");

  if (!res.ok) {
    console.error("Fetch failed:", res.status);
    return [];
  }

  const data = await res.json();

  if (!Array.isArray(data)) {
    console.error("Expected array, got:", data);
    return [];
  }

  return data;
};

export const fetchStats = async (): Promise<Stats> => {
  const res = await fetch(`${API}/stats`);
  return res.json();
};
