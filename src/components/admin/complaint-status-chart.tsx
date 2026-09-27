"use client";

import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import type { ComplaintStatusData } from "@/data/admin-complaint-chart";

interface ComplaintStatusChartProps {
  data: ComplaintStatusData[];
}

const COLORS = [
  "#ef4444",
  "#f59e0b",
  "#22c55e",
  "#64748b",
];

export function ComplaintStatusChart({
  data,
}: ComplaintStatusChartProps) {
  return (
    <div className="rounded-xl border bg-card p-4 sm:p-6">
      <div className="mb-6">
        <h2 className="font-semibold">
          Complaint Status Overview
        </h2>

        <p className="text-sm text-muted-foreground">
          Distribution of complaints by status.
        </p>
      </div>

      <div className="h-[320px] w-full">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="status"
              cx="50%"
              cy="50%"
              outerRadius={110}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.status}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}