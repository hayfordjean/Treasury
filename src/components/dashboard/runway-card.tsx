"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface RunwayCardProps {
  runway: number;
  cashPosition: number;
  burnRate: number;
}

export function RunwayCard({ runway, cashPosition, burnRate }: RunwayCardProps) {
  const getRunwayColor = (months: number) => {
    if (months >= 18) return "text-green-600";
    if (months >= 12) return "text-yellow-600";
    if (months >= 6) return "text-orange-600";
    return "text-red-600";
  };

  const getRunwayBgColor = (months: number) => {
    if (months >= 18) return "bg-green-500";
    if (months >= 12) return "bg-yellow-500";
    if (months >= 6) return "bg-orange-500";
    return "bg-red-500";
  };

  const progressPercent = Math.min(100, (runway / 24) * 100);

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Runway</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <span className={`text-2xl font-semibold tabular-nums tracking-tight ${getRunwayColor(runway)}`}>
            {runway >= 99 ? "∞" : runway}
          </span>
          <span className="text-sm text-zinc-500">
            {runway >= 99 ? "" : "months"}
          </span>
        </div>
        <p className="text-xs text-zinc-500 mt-1">At current burn rate</p>

        <div className="mt-4">
          <div className="h-2 bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
            <div
              className={`h-full transition-all ${getRunwayBgColor(runway)}`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between mt-1 text-xs text-zinc-400">
            <span>0 mo</span>
            <span>12 mo</span>
            <span>24+ mo</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-zinc-500">If burn +20%</span>
            <span className="font-medium tabular-nums">
              {Math.round(cashPosition / (burnRate * 1.2))} months
            </span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-zinc-500">If burn -20%</span>
            <span className="font-medium tabular-nums">
              {Math.round(cashPosition / (burnRate * 0.8))} months
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
