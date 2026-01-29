"use client";

import { useEffect, useState, useMemo } from "react";
import { Header } from "@/components/layout/header";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import {
  CashFlowBreakdown,
  CategoryBreakdown,
  ForecastChart,
  ScenarioToggle,
} from "@/components/cashflow";
import {
  computeMonthlyData,
  computeCategoryBreakdown,
  generateForecast,
  computeScenarioForecast,
  mockAccounts,
} from "@/lib/mock-data";
import { MonthlySummary, CategoryBreakdown as CategoryBreakdownType, ForecastDataPoint } from "@/lib/types";

export default function CashFlowPage() {
  const [monthlyData, setMonthlyData] = useState<MonthlySummary[]>([]);
  const [categoryData, setCategoryData] = useState<CategoryBreakdownType[]>([]);
  const [forecastData, setForecastData] = useState<ForecastDataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [scenario, setScenario] = useState("baseline");

  const currentCash = useMemo(
    () => mockAccounts.reduce((sum, acc) => sum + acc.balance, 0),
    []
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setMonthlyData(computeMonthlyData());
      setCategoryData(computeCategoryBreakdown());
      setForecastData(generateForecast(90));
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  // Update forecast when scenario changes
  useEffect(() => {
    if (isLoading) return;

    switch (scenario) {
      case "revenue-down-10":
        setForecastData(computeScenarioForecast(-10));
        break;
      case "revenue-down-20":
        setForecastData(computeScenarioForecast(-20));
        break;
      case "revenue-down-50":
        setForecastData(computeScenarioForecast(-50));
        break;
      case "revenue-up-20":
        setForecastData(computeScenarioForecast(20));
        break;
      default:
        setForecastData(generateForecast(90));
    }
  }, [scenario, isLoading]);

  const getScenarioLabel = () => {
    switch (scenario) {
      case "revenue-down-10":
        return "Revenue -10%";
      case "revenue-down-20":
        return "Revenue -20%";
      case "revenue-down-50":
        return "Revenue -50%";
      case "revenue-up-20":
        return "Revenue +20%";
      default:
        return undefined;
    }
  };

  if (isLoading) {
    return (
      <>
        <Header title="Cash Flow" />
        <div className="flex-1 overflow-auto p-6">
          <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
            <Card className="col-span-2 p-4">
              <Skeleton className="h-4 w-32 mb-4" />
              <Skeleton className="h-72 w-full" />
            </Card>
            <Card className="p-4">
              <Skeleton className="h-4 w-32 mb-4" />
              <Skeleton className="h-8 w-full mb-4" />
              <Skeleton className="h-24 w-full" />
            </Card>
            <Card className="p-4">
              <Skeleton className="h-4 w-32 mb-4" />
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            </Card>
            <Card className="p-4">
              <Skeleton className="h-4 w-32 mb-4" />
              <Skeleton className="h-4 w-full mb-2" />
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-6 w-full" />
                ))}
              </div>
            </Card>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        title="Cash Flow"
        description="Monthly trends and forecasting"
      />
      <div className="flex-1 overflow-auto p-6">
        <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
          <ForecastChart
            data={forecastData}
            currentCash={currentCash}
            scenario={getScenarioLabel()}
          />
          <ScenarioToggle value={scenario} onChange={setScenario} />
          <CashFlowBreakdown data={monthlyData} />
          <CategoryBreakdown data={categoryData} />
        </div>
      </div>
    </>
  );
}
