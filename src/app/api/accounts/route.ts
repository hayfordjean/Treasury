import { NextResponse } from "next/server";
import { mockAccounts } from "@/lib/mock-data";

export async function GET() {
  try {
    return NextResponse.json({
      accounts: mockAccounts,
      total: mockAccounts.length,
    });
  } catch (error) {
    console.error("Accounts API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch accounts" },
      { status: 500 }
    );
  }
}
