"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { PaymentCollectionData } from "@/data/admin-chart";

interface PaymentCollectionChartProps {
  data: PaymentCollectionData[];
}

export function PaymentCollectionChart({
  data,
}: PaymentCollectionChartProps) {
  return (
    <div className="rounded-xl border bg-card p-4 sm:p-6">
      <div className="mb-6">
        <h2 className="font-semibold">
          Payment Collection Overview
        </h2>

        <p className="text-sm text-muted-foreground">
          Monthly customer payment collection.
        </p>
      </div>

      <div className="h-[320px] w-full">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <BarChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) =>
                `৳${value / 1000}k`
              }
            />

            <Tooltip
              formatter={(value) =>
                `৳${Number(value).toLocaleString()}`
              }
            />

            <Bar
              dataKey="collection"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}