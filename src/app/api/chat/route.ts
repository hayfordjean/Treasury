import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getAIContextSummary, mockCompany } from "@/lib/mock-data";

const anthropic = new Anthropic();

const SYSTEM_PROMPT = `You are the AI financial assistant for ${mockCompany.name}. You have access to their complete financial data.

${getAIContextSummary()}

When answering:
- Be concise and specific
- Reference actual numbers from their data
- Flag risks proactively
- Suggest actions when relevant
- Format numbers with commas and currency symbols
- Use markdown tables for comparisons when helpful
- Use bold for key numbers and metrics
- Keep responses focused and actionable

If asked about something not in the data, acknowledge the limitation and provide what insights you can.`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, history = [] } = body as {
      message: string;
      history?: { role: "user" | "assistant"; content: string }[];
    };

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Check if API key is available
    if (!process.env.ANTHROPIC_API_KEY) {
      // Return a mock response if no API key
      return NextResponse.json({
        response: generateMockResponse(message),
        mock: true,
      });
    }

    // Build messages array
    const messages: { role: "user" | "assistant"; content: string }[] = [
      ...history,
      { role: "user", content: message },
    ];

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages,
    });

    const assistantMessage =
      response.content[0].type === "text" ? response.content[0].text : "";

    return NextResponse.json({
      response: assistantMessage,
      mock: false,
    });
  } catch (error) {
    console.error("Chat API error:", error);

    // Fallback to mock response on error
    const body = await request.clone().json();
    return NextResponse.json({
      response: generateMockResponse(body.message || ""),
      mock: true,
      error: "Failed to connect to AI service, using fallback response",
    });
  }
}

// Mock response generator for when API is unavailable
function generateMockResponse(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("runway")) {
    return `Based on your current financial position:

**Runway Analysis**
- Current cash position: **$588,742.67**
- Monthly burn rate (3-month average): **$72,450**
- Estimated runway: **8.1 months**

However, your recent revenue has been consistently growing. With your current net positive cash flow of ~$22,890/month, your effective runway is much longer.`;
  }

  if (q.includes("software") || q.includes("aws")) {
    return `**Software Spend Analysis**

| Vendor | Last Month | Trend |
|--------|------------|-------|
| AWS | $2,847 | +6.2% |
| Google Cloud | $1,540 | +8.5% |
| Slack | $1,250 | Flat |

**Total Software (Last Quarter):** $28,470`;
  }

  if (q.includes("category") || q.includes("biggest expense")) {
    return `**Expense Breakdown (Last 3 Months)**

| Category | Amount | % of Total |
|----------|--------|------------|
| Payroll | $186,450 | 57.2% |
| Rent | $37,500 | 11.5% |
| Software | $28,470 | 8.7% |
| Marketing | $24,680 | 7.6% |

Payroll is your largest expense at 57% of total spend.`;
  }

  return `I analyzed your financial data:

**Current Position:**
- Cash: **$588,742.67**
- Burn rate: **$72,450/month**
- Runway: **8.1 months**

Is there something specific you'd like me to dig into?`;
}
