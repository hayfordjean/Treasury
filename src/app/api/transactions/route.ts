import { NextRequest, NextResponse } from "next/server";
import { mockTransactions } from "@/lib/mock-data";
import { TransactionCategory } from "@/lib/types";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    let transactions = [...mockTransactions];

    // Filter by search
    const search = searchParams.get("search");
    if (search) {
      const searchLower = search.toLowerCase();
      transactions = transactions.filter(
        (t) =>
          t.description.toLowerCase().includes(searchLower) ||
          t.vendor?.toLowerCase().includes(searchLower)
      );
    }

    // Filter by category
    const category = searchParams.get("category");
    if (category) {
      transactions = transactions.filter(
        (t) => t.category === category
      );
    }

    // Filter by account
    const accountId = searchParams.get("accountId");
    if (accountId) {
      transactions = transactions.filter(
        (t) => t.accountId === accountId
      );
    }

    // Filter by date range
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");
    if (startDate) {
      transactions = transactions.filter(
        (t) => new Date(t.date) >= new Date(startDate)
      );
    }
    if (endDate) {
      transactions = transactions.filter(
        (t) => new Date(t.date) <= new Date(endDate)
      );
    }

    // Filter by amount range
    const minAmount = searchParams.get("minAmount");
    const maxAmount = searchParams.get("maxAmount");
    if (minAmount) {
      transactions = transactions.filter(
        (t) => t.amount >= parseFloat(minAmount)
      );
    }
    if (maxAmount) {
      transactions = transactions.filter(
        (t) => t.amount <= parseFloat(maxAmount)
      );
    }

    // Filter anomalies only
    const anomaliesOnly = searchParams.get("anomaliesOnly");
    if (anomaliesOnly === "true") {
      transactions = transactions.filter((t) => t.isAnomaly);
    }

    // Pagination
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "25");
    const startIndex = (page - 1) * limit;
    const paginatedTransactions = transactions.slice(
      startIndex,
      startIndex + limit
    );

    return NextResponse.json({
      transactions: paginatedTransactions,
      total: transactions.length,
      page,
      limit,
      totalPages: Math.ceil(transactions.length / limit),
    });
  } catch (error) {
    console.error("Transactions API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch transactions" },
      { status: 500 }
    );
  }
}
