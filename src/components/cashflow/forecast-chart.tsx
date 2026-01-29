"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ForecastDataPoint } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";

interface ForecastChartProps {
  data: ForecastDataPoint[];
  currentCash: number;
  scenario?: string;
}

export function ForecastChart({ data, currentCash, scenario }: ForecastChartProps) {
  const endProjection = data[data.length - 1];
  const changePercent = ((endProjection.projected - currentCash) / currentCash) * 100;

  return (
    <Card className="col-span-2">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Cash Forecast</CardTitle>
            <p className="text-xs text-zinc-500 mt-1">
              90-day projection with confidence bands
              {scenario && ` (${scenario})`}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-zinc-500">Projected in 90 days</p>
            <p className={`text-lg font-semibold tabular-nums ${changePercent >= 0 ? "text-green-600" : "text-red-600"}`}>
              {formatCurrency(endProjection.projected)}
              <span className="text-xs ml-1">
                ({changePercent >= 0 ? "+" : ""}{changePercent.toFixed(1)}%)
              </span>
            </p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
            >
              <defs>
                <linearGradient id="confidenceBand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.1} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e4e4e7"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#71717a" }}
                tickFormatter={(value) => {
                  const date = new Date(value);
                  return `${date.getMonth() + 1}/${date.getDate()}`;
                }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#71717a" }}
                tickFormatter={(value) =>
                  value >= 1000000
                    ? `$${(value / 1000000).toFixed(1)}M`
                    : `$${(value / 1000).toFixed(0)}K`
                }
                width={60}
                domain={["dataMin - 50000", "dataMax + 50000"]}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length && label) {
                    const data = payload[0].payload as ForecastDataPoint;
                    return (
                      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-lg p-3">
                        <p className="font-medium text-sm mb-2">
                          {formatDate(new Date(String(label)))}
                        </p>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between gap-4">
                            <span className="text-zinc-500">Projected</span>
                            <span className="font-medium tabular-nums">
                              {formatCurrency(data.projected)}
                            </span>
                          </div>
                          <div className="flex justify-between gap-4">
                            <span className="text-zinc-500">Range</span>
                            <span className="text-xs tabular-nums text-zinc-400">
                              {formatCurrency(data.lowerBound, { compact: true })} -{" "}
                              {formatCurrency(data.upperBound, { compact: true })}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <ReferenceLine
                y={currentCash}
                stroke="#71717a"
                strokeDasharray="5 5"
                label={{
                  value: "Current",
                  position: "right",
                  fill: "#71717a",
                  fontSize: 11,
                }}
              />
              <Area
                type="monotone"
                dataKey="upperBound"
                stroke="transparent"
                fill="url(#confidenceBand)"
              />
              <Area
                type="monotone"
                dataKey="lowerBound"
                stroke="transparent"
                fill="white"
              />
              <Area
                type="monotone"
                dataKey="projected"
                stroke="#3b82f6"
                strokeWidth={2}
                fill="transparent"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-0.5 bg-blue-500" />
              <span className="text-zinc-500">Projected cash</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 bg-blue-100 dark:bg-blue-900/30" />
              <span className="text-zinc-500">Confidence band</span>
            </div>
          </div>
          <span className="text-xs text-zinc-400">
            Based on 3-month average burn rate
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
