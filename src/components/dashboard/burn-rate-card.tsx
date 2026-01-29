"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface BurnRateCardProps {
  burnRate: number;
  percentChange?: number;
}

export function BurnRateCard({ burnRate, percentChange = -5.2 }: BurnRateCardProps) {
  // For burn rate, lower is better, so we invert the color logic
  const isPositive = percentChange <= 0;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Monthly Burn Rate</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-semibold tabular-nums tracking-tight">
            {formatCurrency(burnRate)}
          </span>
          <span
            className={`flex items-center text-xs font-medium ${
              isPositive ? "text-green-600" : "text-red-600"
            }`}
          >
            {percentChange <= 0 ? (
              <TrendingDown className="h-3 w-3 mr-0.5" />
            ) : (
              <TrendingUp className="h-3 w-3 mr-0.5" />
            )}
            {percentChange >= 0 ? "+" : ""}
            {percentChange.toFixed(1)}%
          </span>
        </div>
        <p className="text-xs text-zinc-500 mt-1">Average of last 3 months</p>

        <div className="mt-4 h-8 flex items-end gap-1">
          {[65, 72, 68, 75, 82, 78].map((value, i) => (
            <div
              key={i}
              className="flex-1 bg-zinc-200 dark:bg-zinc-700 transition-all hover:bg-zinc-300 dark:hover:bg-zinc-600"
              style={{ height: `${value}%` }}
              title={`Month ${i + 1}`}
            />
          ))}
        </div>
        <div className="flex justify-between mt-1 text-xs text-zinc-400">
          <span>6 mo ago</span>
          <span>This month</span>
        </div>
      </CardContent>
    </Card>
  );
}
