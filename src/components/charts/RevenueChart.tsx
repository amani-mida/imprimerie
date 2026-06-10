"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", ca: 1200000 },
  { month: "Fév", ca: 1450000 },
  { month: "Mar", ca: 1320000 },
  { month: "Avr", ca: 1680000 },
  { month: "Mai", ca: 1890000 },
  { month: "Juin", ca: 2100000 },
];

export function RevenueChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis
          tick={{ fontSize: 12 }}
          tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`}
        />
        <Tooltip
          formatter={(value) =>
            `${new Intl.NumberFormat("fr-FR").format(Number(value))} FCFA`
          }
        />
        <Line
          type="monotone"
          dataKey="ca"
          stroke="#1e3a5f"
          strokeWidth={2}
          dot={{ fill: "#1e3a5f", r: 4 }}
          name="Chiffre d'affaires"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
