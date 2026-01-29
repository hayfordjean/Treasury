"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import {
  CashPositionCard,
  BurnRateCard,
  RunwayCard,
  CashFlowChart,
  RecentTransactions,
  AIInsightsCard,
} from "@/components/dashboard";
import { Skeleton } from "@/components/ui/skeleton";
import { computeDashboardData } from "@/lib/mock-data";
import { DashboardData } from "@/lib/types";

function DashboardSkeleton() {
  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
          <Skeleton className="h-4 w-24 mb-4" />
          <Skeleton className="h-8 w-32 mb-2" />
          <Skeleton className="h-3 w-40" />
        </div>
      ))}
      <div className="col-span-2 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
        <Skeleton className="h-4 w-24 mb-4" />
        <Skeleton className="h-64 w-full" />
      </div>
      <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
        <Skeleton className="h-4 w-24 mb-4" />
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setData(computeDashboardData());
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Header
        title="Dashboard"
        description="Overview of your financial position"
      />
      <div className="flex-1 overflow-auto p-6">
        {isLoading || !data ? (
          <DashboardSkeleton />
        ) : (
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            <CashPositionCard
              totalCash={data.cashPosition}
              accounts={data.accountSummary}
            />
            <BurnRateCard burnRate={data.burnRate} />
            <RunwayCard
              runway={data.runway}
              cashPosition={data.cashPosition}
              burnRate={data.burnRate}
            />
            <CashFlowChart data={data.cashFlowData} />
            <AIInsightsCard insights={data.insights} />
            <div className="lg:col-span-2">
              <RecentTransactions transactions={data.recentTransactions} />
            </div>
            <div className="hidden lg:block" />
          </div>
        )}
      </div>
    </>
  );
}
