"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CashFlowDataPoint } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

interface CashFlowChartProps {
  data: CashFlowDataPoint[];
}

export function CashFlowChart({ data }: CashFlowChartProps) {
  return (
    <Card className="col-span-2">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle>Cash Flow</CardTitle>
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-blue-500" />
              <span className="text-zinc-500">Inflows</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-zinc-400" />
              <span className="text-zinc-500">Outflows</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e4e4e7"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#71717a" }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#71717a" }}
                tickFormatter={(value) =>
                  value >= 1000 ? `$${value / 1000}K` : `$${value}`
                }
                width={60}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-lg p-3">
                        <p className="font-medium text-sm mb-2">{label}</p>
                        {payload.map((entry, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between gap-4 text-sm"
                          >
                            <span className="text-zinc-500">{entry.name}</span>
                            <span className="font-medium tabular-nums">
                              {formatCurrency(entry.value as number)}
                            </span>
                          </div>
                        ))}
                        {payload.length >= 2 && (
                          <div className="flex items-center justify-between gap-4 text-sm mt-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                            <span className="text-zinc-500">Net</span>
                            <span
                              className={`font-medium tabular-nums ${
                                (payload[0].value as number) -
                                  (payload[1].value as number) >=
                                0
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {formatCurrency(
                                (payload[0].value as number) -
                                  (payload[1].value as number)
                              )}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar
                dataKey="inflows"
                name="Inflows"
                fill="#3b82f6"
                radius={[2, 2, 0, 0]}
              />
              <Bar
                dataKey="outflows"
                name="Outflows"
                fill="#a1a1aa"
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <div className="text-sm">
            <span className="text-zinc-500">6-month total: </span>
            <span className="font-medium text-green-600 tabular-nums">
              +{formatCurrency(
                data.reduce((sum, d) => sum + d.net, 0)
              )}
            </span>
          </div>
          <div className="text-sm">
            <span className="text-zinc-500">Avg monthly net: </span>
            <span className="font-medium tabular-nums">
              {formatCurrency(
                data.reduce((sum, d) => sum + d.net, 0) / data.length
              )}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
