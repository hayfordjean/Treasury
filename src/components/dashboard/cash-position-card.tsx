"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { AccountSummary, ACCOUNT_TYPE_LABELS } from "@/lib/types";
import { TrendingUp, TrendingDown } from "lucide-react";

interface CashPositionCardProps {
  totalCash: number;
  accounts: AccountSummary[];
  percentChange?: number;
}

export function CashPositionCard({
  totalCash,
  accounts,
  percentChange = 2.4,
}: CashPositionCardProps) {
  const isPositive = percentChange >= 0;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Cash Position</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-semibold tabular-nums tracking-tight">
            {formatCurrency(totalCash)}
          </span>
          <span
            className={`flex items-center text-xs font-medium ${
              isPositive ? "text-green-600" : "text-red-600"
            }`}
          >
            {isPositive ? (
              <TrendingUp className="h-3 w-3 mr-0.5" />
            ) : (
              <TrendingDown className="h-3 w-3 mr-0.5" />
            )}
            {isPositive ? "+" : ""}
            {percentChange.toFixed(1)}%
          </span>
        </div>
        <p className="text-xs text-zinc-500 mt-1">Across {accounts.length} accounts</p>

        <div className="mt-4 space-y-2">
          {accounts.slice(0, 4).map((account) => (
            <div
              key={account.id}
              className="flex items-center justify-between text-sm"
            >
              <div className="flex items-center gap-2">
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    account.type === "CHECKING"
                      ? "bg-blue-500"
                      : account.type === "SAVINGS"
                      ? "bg-green-500"
                      : account.type === "CREDIT"
                      ? "bg-red-500"
                      : "bg-purple-500"
                  }`}
                />
                <span className="text-zinc-600 dark:text-zinc-400 truncate max-w-[120px]">
                  {account.name}
                </span>
              </div>
              <span
                className={`font-medium tabular-nums ${
                  account.balance < 0 ? "text-red-600" : ""
                }`}
              >
                {formatCurrency(account.balance, { compact: true })}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500">Account Types</span>
            <div className="flex gap-3">
              {["CHECKING", "SAVINGS", "CREDIT", "INVESTMENT"].map((type) => {
                const count = accounts.filter((a) => a.type === type).length;
                if (count === 0) return null;
                return (
                  <span key={type} className="text-zinc-600 dark:text-zinc-400">
                    {count} {ACCOUNT_TYPE_LABELS[type as keyof typeof ACCOUNT_TYPE_LABELS].toLowerCase()}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
