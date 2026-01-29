import { NextResponse } from "next/server";
import { computeDashboardData } from "@/lib/mock-data";

export async function GET() {
  try {
    const data = computeDashboardData();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Dashboard API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
