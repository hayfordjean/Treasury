"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CategoryBreakdown as CategoryBreakdownType, CATEGORY_LABELS } from "@/lib/types";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface CategoryBreakdownProps {
  data: CategoryBreakdownType[];
}

const categoryColors: Record<string, string> = {
  PAYROLL: "bg-blue-500",
  SOFTWARE: "bg-purple-500",
  MARKETING: "bg-pink-500",
  RENT: "bg-orange-500",
  TRAVEL: "bg-cyan-500",
  PROFESSIONAL_SERVICES: "bg-indigo-500",
  UTILITIES: "bg-slate-500",
  EQUIPMENT: "bg-amber-500",
  INSURANCE: "bg-teal-500",
  TAXES: "bg-red-500",
  OTHER: "bg-zinc-500",
};

export function CategoryBreakdown({ data }: CategoryBreakdownProps) {
  const totalExpense = data.reduce((sum, cat) => sum + cat.amount, 0);

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Expense by Category</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Stacked bar visualization */}
        <div className="h-4 flex overflow-hidden mb-4">
          {data.slice(0, 6).map((cat) => (
            <div
              key={cat.category}
              className={`${categoryColors[cat.category] || "bg-zinc-400"}`}
              style={{ width: `${cat.percentage}%` }}
              title={`${CATEGORY_LABELS[cat.category]}: ${formatPercent(cat.percentage)}`}
            />
          ))}
        </div>

        {/* Category list */}
        <div className="space-y-3">
          {data.slice(0, 8).map((cat) => (
            <div
              key={cat.category}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2 min-w-0">
                <div
                  className={`w-2.5 h-2.5 shrink-0 ${
                    categoryColors[cat.category] || "bg-zinc-400"
                  }`}
                />
                <span className="text-sm truncate">
                  {CATEGORY_LABELS[cat.category]}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium tabular-nums">
                  {formatCurrency(cat.amount, { compact: true })}
                </span>
                <div
                  className={`flex items-center gap-0.5 text-xs w-16 justify-end ${
                    cat.trend > 5
                      ? "text-red-600"
                      : cat.trend < -5
                      ? "text-green-600"
                      : "text-zinc-500"
                  }`}
                >
                  {Math.abs(cat.trend) < 2 ? (
                    <Minus className="h-3 w-3" />
                  ) : cat.trend > 0 ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  <span>{formatPercent(Math.abs(cat.trend))}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-500">Total (last 3 months)</span>
            <span className="font-medium tabular-nums">
              {formatCurrency(totalExpense)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
