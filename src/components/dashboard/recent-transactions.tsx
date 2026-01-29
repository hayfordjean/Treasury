"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Transaction, CATEGORY_LABELS } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ArrowRight, AlertTriangle } from "lucide-react";

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle>Recent Transactions</CardTitle>
          <Link
            href="/transactions"
            className="flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            View all
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
          {transactions.slice(0, 8).map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between px-4 py-2.5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                {transaction.isAnomaly && (
                  <AlertTriangle className="h-3.5 w-3.5 text-yellow-500 shrink-0" />
                )}
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate max-w-[200px]">
                    {transaction.description}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-zinc-500">
                      {formatDate(transaction.date, { short: true })}
                    </span>
                    <Badge variant="secondary" className="text-[10px] px-1 py-0">
                      {CATEGORY_LABELS[transaction.category]}
                    </Badge>
                  </div>
                </div>
              </div>
              <span
                className={`text-sm font-medium tabular-nums shrink-0 ${
                  transaction.amount >= 0 ? "text-green-600" : ""
                }`}
              >
                {transaction.amount >= 0 ? "+" : ""}
                {formatCurrency(transaction.amount)}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
