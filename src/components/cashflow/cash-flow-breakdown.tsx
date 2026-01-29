"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MonthlySummary } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface CashFlowBreakdownProps {
  data: MonthlySummary[];
}

export function CashFlowBreakdown({ data }: CashFlowBreakdownProps) {
  const currentMonth = data[data.length - 1];
  const prevMonth = data[data.length - 2];

  const getChange = (current: number, previous: number) => {
    if (previous === 0) return 0;
    return ((current - previous) / Math.abs(previous)) * 100;
  };

  const inflowChange = getChange(currentMonth?.inflows || 0, prevMonth?.inflows || 0);
  const outflowChange = getChange(
    Math.abs(currentMonth?.outflows || 0),
    Math.abs(prevMonth?.outflows || 0)
  );
  const netChange = getChange(currentMonth?.net || 0, prevMonth?.net || 0);

  const metrics = [
    {
      label: "Inflows",
      value: currentMonth?.inflows || 0,
      change: inflowChange,
      positive: true,
    },
    {
      label: "Outflows",
      value: Math.abs(currentMonth?.outflows || 0),
      change: outflowChange,
      positive: false,
    },
    {
      label: "Net Cash Flow",
      value: currentMonth?.net || 0,
      change: netChange,
      positive: (currentMonth?.net || 0) >= 0,
    },
  ];

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Monthly Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {metrics.map((metric) => {
            const isUp = metric.change > 0;
            const changeColor =
              metric.label === "Outflows"
                ? isUp
                  ? "text-red-600"
                  : "text-green-600"
                : isUp
                ? "text-green-600"
                : "text-red-600";

            return (
              <div
                key={metric.label}
                className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-800 last:border-0"
              >
                <div>
                  <p className="text-sm text-zinc-500">{metric.label}</p>
                  <p
                    className={`text-lg font-semibold tabular-nums ${
                      metric.label === "Net Cash Flow" && metric.value < 0
                        ? "text-red-600"
                        : metric.label === "Net Cash Flow" && metric.value > 0
                        ? "text-green-600"
                        : ""
                    }`}
                  >
                    {metric.label === "Net Cash Flow" && metric.value > 0 ? "+" : ""}
                    {formatCurrency(metric.value)}
                  </p>
                </div>
                <div className={`flex items-center gap-1 ${changeColor}`}>
                  {Math.abs(metric.change) < 0.5 ? (
                    <Minus className="h-3.5 w-3.5" />
                  ) : isUp ? (
                    <TrendingUp className="h-3.5 w-3.5" />
                  ) : (
                    <TrendingDown className="h-3.5 w-3.5" />
                  )}
                  <span className="text-sm font-medium">
                    {Math.abs(metric.change).toFixed(1)}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <p className="text-xs text-zinc-500 mb-2">Last 6 months trend</p>
          <div className="flex items-end gap-1 h-16">
            {data.slice(-6).map((month, i) => {
              const maxNet = Math.max(...data.slice(-6).map((m) => Math.abs(m.net)));
              const height = maxNet > 0 ? (Math.abs(month.net) / maxNet) * 100 : 0;
              const isPositive = month.net >= 0;

              return (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-1"
                >
                  <div
                    className={`w-full transition-all ${
                      isPositive ? "bg-green-500" : "bg-red-500"
                    }`}
                    style={{ height: `${Math.max(height, 4)}%` }}
                    title={`${month.month}: ${formatCurrency(month.net)}`}
                  />
                  <span className="text-[10px] text-zinc-400">{month.month}</span>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
