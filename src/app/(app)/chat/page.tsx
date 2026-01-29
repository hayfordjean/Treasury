"use client";

import { useState, useCallback } from "react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { MessageList, ChatInput } from "@/components/chat";
import { ChatMessage } from "@/lib/types";
import { mockChatHistory, getAIContextSummary, mockCompany } from "@/lib/mock-data";
import { generateId } from "@/lib/utils";
import { Trash2 } from "lucide-react";

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatHistory);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = useCallback(async (content: string) => {
    // Add user message
    const userMessage: ChatMessage = {
      id: generateId(),
      role: "user",
      content,
      companyId: mockCompany.id,
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate API call with mock response
    // In production, this would call /api/chat
    await new Promise((resolve) => setTimeout(resolve, 1500 + Math.random() * 1000));

    const aiResponse = generateMockResponse(content);

    const assistantMessage: ChatMessage = {
      id: generateId(),
      role: "assistant",
      content: aiResponse,
      companyId: mockCompany.id,
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsTyping(false);
  }, []);

  const handleClearChat = () => {
    setMessages([]);
  };

  return (
    <>
      <Header title="AI Chat">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleClearChat}
          className="text-zinc-500"
        >
          <Trash2 className="h-3.5 w-3.5 mr-1.5" />
          Clear chat
        </Button>
      </Header>
      <div className="flex-1 flex flex-col overflow-hidden">
        <MessageList messages={messages} isTyping={isTyping} />
        <ChatInput onSend={handleSend} disabled={isTyping} />
      </div>
    </>
  );
}

// Mock response generator based on query keywords
function generateMockResponse(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("runway")) {
    return `Based on your current financial position:

**Runway Analysis**
- Current cash position: **$588,742.67**
- Monthly burn rate (3-month average): **$72,450**
- Estimated runway: **8.1 months**

However, your recent revenue has been consistently growing. With your current net positive cash flow of ~$22,890/month, your effective runway is much longer.

**Recommendations:**
1. Continue monitoring software spend, which increased 12% this month
2. Review the 3 potential duplicate charges flagged in transactions
3. Consider building a 12-month cash reserve for added security`;
  }

  if (q.includes("software") || q.includes("aws") || q.includes("saas")) {
    return `**Software Spend Analysis**

| Vendor | Last Month | 3-Month Avg | Trend |
|--------|------------|-------------|-------|
| AWS | $2,847 | $2,680 | +6.2% |
| Google Cloud | $1,540 | $1,420 | +8.5% |
| Slack | $1,250 | $1,250 | Flat |
| Datadog | $890 | $820 | +8.5% |
| Figma | $720 | $720 | Flat |

**Total Software (Last Quarter):** $28,470

Key observations:
- Cloud infrastructure costs are rising with usage
- Slack had a price increase in month 6 (flagged as anomaly)
- Consider reviewing Datadog usage - costs up 8.5% MoM`;
  }

  if (q.includes("duplicate") || q.includes("anomal")) {
    return `**Anomalies Detected**

I found **3 potential issues** in your recent transactions:

1. **Duplicate Charge** - Slack
   - Amount: $1,250
   - Dates: Jan 15 and Jan 16
   - Recommendation: Contact vendor for refund

2. **Price Increase** - Slack
   - Previous: $1,087/mo → Current: $1,250/mo
   - Increase: 15%
   - This happened 6 months ago

3. **Unusual Amount** - Marketing Campaign
   - Amount: $15,420 (3x normal spend)
   - Date: Jan 8
   - Note: May be legitimate if this was a planned campaign

Would you like me to help you dispute any of these charges?`;
  }

  if (q.includes("transaction") && (q.includes("5000") || q.includes("5,000") || q.includes("large"))) {
    return `**Large Transactions (>$5,000)**

| Date | Description | Amount | Category |
|------|-------------|--------|----------|
| Jan 15 | Gusto Payroll | -$62,450 | Payroll |
| Jan 12 | Quarterly Tax Payment | -$18,750 | Taxes |
| Jan 8 | Marketing Campaign | -$15,420 | Marketing |
| Jan 5 | WeWork Office Rent | -$12,500 | Rent |
| Jan 3 | Stripe Revenue | +$95,340 | Revenue |
| Dec 28 | Wilson Sonsini Legal | -$8,500 | Professional Services |

**Summary:**
- 24 transactions over $5,000 in the last 90 days
- Total outflows: $285,420
- Total inflows: $312,840
- Net: +$27,420`;
  }

  if (q.includes("forecast") || q.includes("predict") || q.includes("90 day")) {
    return `**90-Day Cash Forecast**

Based on your current burn rate and revenue trends:

| Timeline | Projected Cash | Confidence |
|----------|---------------|------------|
| Today | $588,743 | - |
| 30 days | $611,633 | ±$4,500 |
| 60 days | $634,523 | ±$9,000 |
| 90 days | $657,413 | ±$13,500 |

**Assumptions:**
- Revenue continues at $95,340/month (+8% trend)
- Expenses remain at $72,450/month
- No major one-time expenses

**Scenarios:**
- If revenue drops 20%: Runway decreases to 11.2 months
- If revenue grows 20%: Cash position reaches $702,000 in 90 days

Would you like me to run a different scenario?`;
  }

  if (q.includes("category") || q.includes("biggest expense") || q.includes("spending")) {
    return `**Expense Breakdown (Last 3 Months)**

| Category | Amount | % of Total | Trend |
|----------|--------|------------|-------|
| Payroll | $186,450 | 57.2% | +2.1% |
| Rent | $37,500 | 11.5% | Flat |
| Software | $28,470 | 8.7% | +12.3% |
| Marketing | $24,680 | 7.6% | -5.2% |
| Taxes | $18,750 | 5.8% | Flat |
| Other | $29,750 | 9.2% | +3.4% |

**Key Insights:**
1. Payroll is your largest expense at 57% of total spend
2. Software costs growing fastest at +12.3% - review subscriptions
3. Marketing spend down 5.2% - intentional or opportunity?

Would you like a detailed breakdown of any category?`;
  }

  // Default response
  return `I analyzed your financial data and here's what I found:

**Current Position:**
- Cash across all accounts: **$588,742.67**
- Monthly burn rate: **$72,450**
- Runway: **8.1 months** (at current burn)

**Recent Activity:**
- Revenue this month: $95,340 (+8% MoM)
- Largest expense: Payroll at $62,450
- Anomalies detected: 3 items need review

**Quick Actions:**
1. Review 3 flagged anomalies in Transactions
2. Software spend increased 12% - worth reviewing
3. Consider the revenue growth in your runway calculations

Is there something specific you'd like me to dig into?`;
}
