import { NextRequest, NextResponse } from "next/server";
import { TransactionCategory } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { transactionIds, category } = body as {
      transactionIds: string[];
      category: TransactionCategory;
    };

    if (!transactionIds || !Array.isArray(transactionIds)) {
      return NextResponse.json(
        { error: "transactionIds must be an array" },
        { status: 400 }
      );
    }

    if (!category) {
      return NextResponse.json(
        { error: "category is required" },
        { status: 400 }
      );
    }

    // In production, this would update the database
    // For now, we just return success
    return NextResponse.json({
      success: true,
      updated: transactionIds.length,
      category,
    });
  } catch (error) {
    console.error("Categorize API error:", error);
    return NextResponse.json(
      { error: "Failed to categorize transactions" },
      { status: 500 }
    );
  }
}
