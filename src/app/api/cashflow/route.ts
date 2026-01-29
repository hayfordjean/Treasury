import { NextRequest, NextResponse } from "next/server";
import {
  computeMonthlyData,
  computeCategoryBreakdown,
  generateForecast,
  computeScenarioForecast,
  mockAccounts,
} from "@/lib/mock-data";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const scenario = searchParams.get("scenario");

    const monthlyData = computeMonthlyData();
    const categoryBreakdown = computeCategoryBreakdown();
    const currentCash = mockAccounts.reduce((sum, acc) => sum + acc.balance, 0);

    let forecast;
    switch (scenario) {
      case "revenue-down-10":
        forecast = computeScenarioForecast(-10);
        break;
      case "revenue-down-20":
        forecast = computeScenarioForecast(-20);
        break;
      case "revenue-down-50":
        forecast = computeScenarioForecast(-50);
        break;
      case "revenue-up-20":
        forecast = computeScenarioForecast(20);
        break;
      default:
        forecast = generateForecast(90);
    }

    return NextResponse.json({
      monthlyData,
      categoryBreakdown,
      forecast,
      currentCash,
    });
  } catch (error) {
    console.error("Cash flow API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch cash flow data" },
      { status: 500 }
    );
  }
}
