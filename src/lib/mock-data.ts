import {
  Account,
  Transaction,
  ChatMessage,
  Company,
  User,
  TransactionCategory,
  AnomalyType,
  AIInsight,
  DashboardData,
  CashFlowDataPoint,
  MonthlySummary,
  CategoryBreakdown,
  ForecastDataPoint,
} from "./types";
import { generateId, getMonthName } from "./utils";

// Company
export const mockCompany: Company = {
  id: "comp_1",
  name: "Acme Technologies",
  industry: "SaaS",
  fiscalYearEnd: "December",
  createdAt: new Date("2023-01-15"),
  updatedAt: new Date(),
};

// Users
export const mockUsers: User[] = [
  {
    id: "user_1",
    email: "sarah@acmetech.com",
    name: "Sarah Chen",
    role: "ADMIN",
    companyId: "comp_1",
    createdAt: new Date("2023-01-15"),
    updatedAt: new Date(),
  },
  {
    id: "user_2",
    email: "michael@acmetech.com",
    name: "Michael Park",
    role: "ADMIN",
    companyId: "comp_1",
    createdAt: new Date("2023-02-01"),
    updatedAt: new Date(),
  },
  {
    id: "user_3",
    email: "emily@acmetech.com",
    name: "Emily Rodriguez",
    role: "VIEWER",
    companyId: "comp_1",
    createdAt: new Date("2023-06-15"),
    updatedAt: new Date(),
  },
];

// Accounts
export const mockAccounts: Account[] = [
  {
    id: "acc_1",
    name: "Main Operating",
    institution: "Chase",
    type: "CHECKING",
    balance: 284750.32,
    currency: "USD",
    lastSynced: new Date(),
    companyId: "comp_1",
    createdAt: new Date("2023-01-15"),
    updatedAt: new Date(),
  },
  {
    id: "acc_2",
    name: "Payroll Account",
    institution: "Chase",
    type: "CHECKING",
    balance: 52340.00,
    currency: "USD",
    lastSynced: new Date(),
    companyId: "comp_1",
    createdAt: new Date("2023-01-15"),
    updatedAt: new Date(),
  },
  {
    id: "acc_3",
    name: "Reserve Fund",
    institution: "Silicon Valley Bank",
    type: "SAVINGS",
    balance: 175000.00,
    currency: "USD",
    lastSynced: new Date(),
    companyId: "comp_1",
    createdAt: new Date("2023-01-15"),
    updatedAt: new Date(),
  },
  {
    id: "acc_4",
    name: "Corporate Card",
    institution: "American Express",
    type: "CREDIT",
    balance: -12847.65,
    currency: "USD",
    lastSynced: new Date(),
    companyId: "comp_1",
    createdAt: new Date("2023-02-01"),
    updatedAt: new Date(),
  },
  {
    id: "acc_5",
    name: "Investment Portfolio",
    institution: "Fidelity",
    type: "INVESTMENT",
    balance: 89500.00,
    currency: "USD",
    lastSynced: new Date(Date.now() - 86400000),
    companyId: "comp_1",
    createdAt: new Date("2023-03-15"),
    updatedAt: new Date(),
  },
];

// Vendor lists by category
const vendors: Record<TransactionCategory, string[]> = {
  REVENUE: ["Stripe", "PayPal", "Wire Transfer", "ACH Deposit", "Check Deposit"],
  PAYROLL: ["Gusto", "ADP", "Rippling"],
  SOFTWARE: ["AWS", "Google Cloud", "Slack", "Notion", "Figma", "GitHub", "Vercel", "Linear", "Datadog", "Segment", "Stripe Atlas", "Mixpanel", "Amplitude", "Intercom", "Zendesk", "HubSpot", "Salesforce", "Zoom", "Microsoft 365", "Adobe Creative Cloud", "1Password"],
  MARKETING: ["Google Ads", "Facebook Ads", "LinkedIn Ads", "Twitter Ads", "Mailchimp", "ConvertKit", "Webflow", "PR Newswire", "Podcast Sponsorship", "Conference Sponsorship"],
  RENT: ["WeWork", "Regus", "Commercial Lease"],
  TRAVEL: ["United Airlines", "Delta Airlines", "American Airlines", "Marriott", "Hilton", "Uber", "Lyft", "Airbnb", "Expedia"],
  PROFESSIONAL_SERVICES: ["Wilson Sonsini", "Cooley LLP", "KPMG", "Deloitte", "Ernst & Young", "PwC", "McKinsey", "Bain", "BCG", "Gunderson Dettmer"],
  UTILITIES: ["PG&E", "Con Edison", "Comcast", "AT&T", "Verizon"],
  EQUIPMENT: ["Apple", "Dell", "Lenovo", "Herman Miller", "Steelcase", "Amazon Business"],
  INSURANCE: ["State Farm", "Allstate", "Travelers", "Embroker", "Vouch"],
  TAXES: ["IRS", "State Tax Board", "City Tax"],
  INVESTMENT: ["Fidelity", "Vanguard", "Charles Schwab"],
  TRANSFER: ["Internal Transfer", "Wire Transfer"],
  OTHER: ["Miscellaneous", "Various"],
};

// Amount ranges by category
const amountRanges: Record<TransactionCategory, [number, number]> = {
  REVENUE: [5000, 150000],
  PAYROLL: [25000, 85000],
  SOFTWARE: [50, 5000],
  MARKETING: [500, 25000],
  RENT: [8000, 15000],
  TRAVEL: [200, 3000],
  PROFESSIONAL_SERVICES: [2000, 50000],
  UTILITIES: [100, 800],
  EQUIPMENT: [500, 8000],
  INSURANCE: [500, 3000],
  TAXES: [5000, 50000],
  INVESTMENT: [10000, 50000],
  TRANSFER: [5000, 50000],
  OTHER: [50, 2000],
};

// Recurring transactions (monthly)
const recurringTransactions = [
  { vendor: "AWS", category: "SOFTWARE" as TransactionCategory, baseAmount: 2847, variance: 300 },
  { vendor: "Slack", category: "SOFTWARE" as TransactionCategory, baseAmount: 1250, variance: 0 },
  { vendor: "Notion", category: "SOFTWARE" as TransactionCategory, baseAmount: 480, variance: 0 },
  { vendor: "Figma", category: "SOFTWARE" as TransactionCategory, baseAmount: 720, variance: 0 },
  { vendor: "GitHub", category: "SOFTWARE" as TransactionCategory, baseAmount: 420, variance: 0 },
  { vendor: "Google Cloud", category: "SOFTWARE" as TransactionCategory, baseAmount: 1540, variance: 200 },
  { vendor: "Gusto", category: "PAYROLL" as TransactionCategory, baseAmount: 62000, variance: 5000 },
  { vendor: "WeWork", category: "RENT" as TransactionCategory, baseAmount: 12500, variance: 0 },
  { vendor: "PG&E", category: "UTILITIES" as TransactionCategory, baseAmount: 285, variance: 50 },
  { vendor: "Comcast", category: "UTILITIES" as TransactionCategory, baseAmount: 450, variance: 0 },
  { vendor: "Embroker", category: "INSURANCE" as TransactionCategory, baseAmount: 1850, variance: 0 },
  { vendor: "Google Ads", category: "MARKETING" as TransactionCategory, baseAmount: 8500, variance: 2000 },
  { vendor: "Stripe", category: "REVENUE" as TransactionCategory, baseAmount: 95000, variance: 25000, isInflow: true },
  { vendor: "1Password", category: "SOFTWARE" as TransactionCategory, baseAmount: 156, variance: 0 },
  { vendor: "Linear", category: "SOFTWARE" as TransactionCategory, baseAmount: 240, variance: 0 },
  { vendor: "Vercel", category: "SOFTWARE" as TransactionCategory, baseAmount: 320, variance: 50 },
  { vendor: "Datadog", category: "SOFTWARE" as TransactionCategory, baseAmount: 890, variance: 100 },
  { vendor: "Intercom", category: "SOFTWARE" as TransactionCategory, baseAmount: 680, variance: 0 },
];

function randomInRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFromArray<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateTransactionDescription(vendor: string, category: TransactionCategory): string {
  const prefixes: Record<TransactionCategory, string[]> = {
    REVENUE: ["Payment from", "Invoice payment -", "Subscription -", ""],
    PAYROLL: ["Payroll -", "Payroll processing -", ""],
    SOFTWARE: ["", "Subscription -", "Monthly -"],
    MARKETING: ["", "Ad spend -", "Campaign -"],
    RENT: ["Office rent -", "Monthly rent -", ""],
    TRAVEL: ["", "Business travel -", ""],
    PROFESSIONAL_SERVICES: ["", "Consulting -", "Legal -", "Advisory -"],
    UTILITIES: ["", "Monthly -"],
    EQUIPMENT: ["", "Purchase -"],
    INSURANCE: ["", "Premium -"],
    TAXES: ["", "Payment -", "Quarterly -"],
    INVESTMENT: ["", "Transfer -"],
    TRANSFER: ["", "Fund transfer -"],
    OTHER: ["", "Misc -"],
  };

  const prefix = randomFromArray(prefixes[category]);
  return prefix ? `${prefix} ${vendor}` : vendor;
}

// Generate 500+ transactions over 12 months
function generateTransactions(): Transaction[] {
  const transactions: Transaction[] = [];
  const now = new Date();
  const startDate = new Date(now.getFullYear() - 1, now.getMonth(), 1);

  // Generate recurring transactions for each month
  for (let month = 0; month < 12; month++) {
    const monthDate = new Date(startDate);
    monthDate.setMonth(monthDate.getMonth() + month);

    for (const recurring of recurringTransactions) {
      const day = randomInRange(1, 28);
      const date = new Date(monthDate.getFullYear(), monthDate.getMonth(), day);

      if (date > now) continue;

      const variance = recurring.variance > 0 ? randomInRange(-recurring.variance, recurring.variance) : 0;
      let amount = recurring.baseAmount + variance;

      // Add price increase anomaly for some software (after 6 months)
      if (month >= 6 && recurring.vendor === "Slack" && Math.random() < 0.3) {
        amount = Math.round(amount * 1.15);
        transactions.push({
          id: generateId(),
          date,
          description: generateTransactionDescription(recurring.vendor, recurring.category),
          amount: recurring.isInflow ? amount : -amount,
          category: recurring.category,
          vendor: recurring.vendor,
          accountId: recurring.category === "REVENUE" ? "acc_1" : randomFromArray(["acc_1", "acc_4"]),
          companyId: "comp_1",
          isAnomaly: true,
          anomalyType: "PRICE_INCREASE",
          createdAt: date,
          updatedAt: date,
        });
        continue;
      }

      transactions.push({
        id: generateId(),
        date,
        description: generateTransactionDescription(recurring.vendor, recurring.category),
        amount: recurring.isInflow ? amount : -amount,
        category: recurring.category,
        vendor: recurring.vendor,
        accountId: recurring.category === "REVENUE" ? "acc_1" : randomFromArray(["acc_1", "acc_4"]),
        companyId: "comp_1",
        isAnomaly: false,
        anomalyType: null,
        createdAt: date,
        updatedAt: date,
      });
    }
  }

  // Generate additional random transactions
  const additionalCategories: TransactionCategory[] = [
    "TRAVEL", "EQUIPMENT", "PROFESSIONAL_SERVICES", "MARKETING", "SOFTWARE", "OTHER"
  ];

  for (let i = 0; i < 250; i++) {
    const monthsAgo = randomInRange(0, 11);
    const day = randomInRange(1, 28);
    const date = new Date(now.getFullYear(), now.getMonth() - monthsAgo, day);

    if (date > now) continue;

    const category = randomFromArray(additionalCategories);
    const vendor = randomFromArray(vendors[category]);
    const [min, max] = amountRanges[category];
    let amount = -randomInRange(min, max);

    // Random anomalies
    let isAnomaly = false;
    let anomalyType: AnomalyType | null = null;

    if (Math.random() < 0.05) {
      // 5% chance of anomaly
      const anomalyTypes: AnomalyType[] = ["UNUSUAL_AMOUNT", "NEW_VENDOR", "DUPLICATE"];
      anomalyType = randomFromArray(anomalyTypes);
      isAnomaly = true;

      if (anomalyType === "UNUSUAL_AMOUNT") {
        amount = amount * randomInRange(3, 5);
      }
    }

    transactions.push({
      id: generateId(),
      date,
      description: generateTransactionDescription(vendor, category),
      amount,
      category,
      vendor,
      accountId: randomFromArray(["acc_1", "acc_4"]),
      companyId: "comp_1",
      isAnomaly,
      anomalyType,
      createdAt: date,
      updatedAt: date,
    });
  }

  // Add some large revenue transactions
  for (let i = 0; i < 24; i++) {
    const monthsAgo = randomInRange(0, 11);
    const day = randomInRange(1, 28);
    const date = new Date(now.getFullYear(), now.getMonth() - monthsAgo, day);

    if (date > now) continue;

    const vendor = randomFromArray(vendors.REVENUE);
    const amount = randomInRange(15000, 75000);

    transactions.push({
      id: generateId(),
      date,
      description: generateTransactionDescription(vendor, "REVENUE"),
      amount,
      category: "REVENUE",
      vendor,
      accountId: "acc_1",
      companyId: "comp_1",
      isAnomaly: false,
      anomalyType: null,
      createdAt: date,
      updatedAt: date,
    });
  }

  // Add quarterly tax payments
  for (let q = 0; q < 4; q++) {
    const monthsAgo = q * 3;
    if (monthsAgo >= 12) continue;
    const date = new Date(now.getFullYear(), now.getMonth() - monthsAgo, 15);
    if (date > now) continue;

    transactions.push({
      id: generateId(),
      date,
      description: "Quarterly estimated tax payment",
      amount: -randomInRange(15000, 25000),
      category: "TAXES",
      vendor: "IRS",
      accountId: "acc_1",
      companyId: "comp_1",
      isAnomaly: false,
      anomalyType: null,
      createdAt: date,
      updatedAt: date,
    });
  }

  // Add some duplicate transactions (anomalies)
  const duplicateSource = transactions.filter(t => t.amount < -500 && t.amount > -5000)[0];
  if (duplicateSource) {
    const dupDate = new Date(duplicateSource.date);
    dupDate.setDate(dupDate.getDate() + 1);

    transactions.push({
      id: generateId(),
      date: dupDate,
      description: duplicateSource.description,
      amount: duplicateSource.amount,
      category: duplicateSource.category,
      vendor: duplicateSource.vendor,
      accountId: duplicateSource.accountId,
      companyId: "comp_1",
      isAnomaly: true,
      anomalyType: "DUPLICATE",
      createdAt: dupDate,
      updatedAt: dupDate,
    });
  }

  // Sort by date descending
  return transactions.sort((a, b) => b.date.getTime() - a.date.getTime());
}

export const mockTransactions: Transaction[] = generateTransactions();

// Chat History
export const mockChatHistory: ChatMessage[] = [
  {
    id: "msg_1",
    role: "user",
    content: "What's our current runway?",
    companyId: "comp_1",
    createdAt: new Date(Date.now() - 3600000 * 24),
  },
  {
    id: "msg_2",
    role: "assistant",
    content: "Based on your current cash position of $588,742.67 and average monthly burn rate of $72,450, you have approximately **8.1 months of runway**.\n\nHere's the breakdown:\n- Total cash across accounts: $588,742.67\n- Average monthly expenses (last 3 months): $72,450\n- Average monthly revenue: $95,340\n- Net burn rate: $72,450 - $95,340 = -$22,890 (positive cash flow)\n\nActually, with your current positive cash flow, your runway is effectively unlimited as long as revenue stays consistent. However, if revenue were to drop to zero, you'd have about 8 months of expenses covered.",
    companyId: "comp_1",
    createdAt: new Date(Date.now() - 3600000 * 24 + 5000),
  },
];

// Helper functions to compute dashboard data
export function computeDashboardData(): DashboardData {
  const totalBalance = mockAccounts.reduce((sum, acc) => sum + acc.balance, 0);

  // Compute monthly data
  const monthlyData = computeMonthlyData();
  const last3Months = monthlyData.slice(-3);
  const avgBurn = last3Months.reduce((sum, m) => sum + Math.abs(m.outflows), 0) / 3;

  const cashFlowData: CashFlowDataPoint[] = monthlyData.slice(-6).map((m) => ({
    month: m.month,
    inflows: m.inflows,
    outflows: Math.abs(m.outflows),
    net: m.net,
  }));

  const runway = avgBurn > 0 ? Math.round(totalBalance / avgBurn) : 99;

  const insights: AIInsight[] = [
    {
      id: "insight_1",
      type: "warning",
      title: "Software spend increased 12%",
      description: "Your software expenses grew from $8,420 to $9,430 this month, driven by Datadog and AWS usage.",
    },
    {
      id: "insight_2",
      type: "success",
      title: "Revenue up 8% MoM",
      description: "Monthly recurring revenue increased to $95,340, your best month in the past quarter.",
    },
    {
      id: "insight_3",
      type: "info",
      title: "3 potential duplicate charges",
      description: "We detected charges that may be duplicates. Review them in the Transactions page.",
    },
  ];

  const recentTransactions = mockTransactions.slice(0, 10);

  const accountSummary = mockAccounts.map((acc) => ({
    id: acc.id,
    name: acc.name,
    type: acc.type,
    balance: acc.balance,
  }));

  return {
    cashPosition: totalBalance,
    burnRate: avgBurn,
    runway,
    cashFlowData,
    recentTransactions,
    insights,
    accountSummary,
  };
}

export function computeMonthlyData(): MonthlySummary[] {
  const now = new Date();
  const months: MonthlySummary[] = [];

  for (let i = 11; i >= 0; i--) {
    const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);

    const monthTransactions = mockTransactions.filter((t) => {
      const tDate = new Date(t.date);
      return tDate >= monthDate && tDate <= monthEnd;
    });

    const inflows = monthTransactions
      .filter((t) => t.amount > 0)
      .reduce((sum, t) => sum + t.amount, 0);

    const outflows = monthTransactions
      .filter((t) => t.amount < 0)
      .reduce((sum, t) => sum + t.amount, 0);

    const categories: Record<TransactionCategory, number> = {} as Record<TransactionCategory, number>;
    const allCategories: TransactionCategory[] = [
      "REVENUE", "PAYROLL", "SOFTWARE", "MARKETING", "RENT", "TRAVEL",
      "PROFESSIONAL_SERVICES", "UTILITIES", "EQUIPMENT", "INSURANCE",
      "TAXES", "INVESTMENT", "TRANSFER", "OTHER"
    ];

    for (const cat of allCategories) {
      categories[cat] = monthTransactions
        .filter((t) => t.category === cat)
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    }

    months.push({
      month: getMonthName(monthDate),
      inflows,
      outflows,
      net: inflows + outflows,
      categories,
    });
  }

  return months;
}

export function computeCategoryBreakdown(months: number = 3): CategoryBreakdown[] {
  const now = new Date();
  const startDate = new Date(now.getFullYear(), now.getMonth() - months, 1);

  const recentTransactions = mockTransactions.filter(
    (t) => new Date(t.date) >= startDate && t.amount < 0
  );

  const totalExpense = recentTransactions.reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const categoryTotals: Record<TransactionCategory, number> = {} as Record<TransactionCategory, number>;

  for (const t of recentTransactions) {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Math.abs(t.amount);
  }

  // Previous period for trend
  const prevStartDate = new Date(now.getFullYear(), now.getMonth() - months * 2, 1);
  const prevEndDate = new Date(now.getFullYear(), now.getMonth() - months, 0);

  const prevTransactions = mockTransactions.filter(
    (t) => new Date(t.date) >= prevStartDate && new Date(t.date) <= prevEndDate && t.amount < 0
  );

  const prevCategoryTotals: Record<TransactionCategory, number> = {} as Record<TransactionCategory, number>;

  for (const t of prevTransactions) {
    prevCategoryTotals[t.category] = (prevCategoryTotals[t.category] || 0) + Math.abs(t.amount);
  }

  return Object.entries(categoryTotals)
    .map(([category, amount]) => {
      const prevAmount = prevCategoryTotals[category as TransactionCategory] || 0;
      const trend = prevAmount > 0 ? ((amount - prevAmount) / prevAmount) * 100 : 0;

      return {
        category: category as TransactionCategory,
        amount,
        percentage: (amount / totalExpense) * 100,
        trend,
      };
    })
    .filter((c) => c.amount > 0)
    .sort((a, b) => b.amount - a.amount);
}

export function generateForecast(days: number = 90): ForecastDataPoint[] {
  const now = new Date();
  const monthlyData = computeMonthlyData();
  const avgNet = monthlyData.slice(-3).reduce((sum, m) => sum + m.net, 0) / 3;
  const dailyNet = avgNet / 30;

  const currentCash = mockAccounts.reduce((sum, acc) => sum + acc.balance, 0);
  const forecast: ForecastDataPoint[] = [];

  for (let i = 0; i <= days; i += 7) {
    const date = new Date(now);
    date.setDate(date.getDate() + i);

    const projected = currentCash + dailyNet * i;
    const uncertainty = i * 150; // Increasing uncertainty over time

    forecast.push({
      date: date.toISOString().split("T")[0],
      projected,
      lowerBound: projected - uncertainty,
      upperBound: projected + uncertainty,
    });
  }

  return forecast;
}

export function computeScenarioForecast(revenueChange: number): ForecastDataPoint[] {
  const now = new Date();
  const monthlyData = computeMonthlyData();
  const lastMonth = monthlyData[monthlyData.length - 1];

  const adjustedRevenue = lastMonth.inflows * (1 + revenueChange / 100);
  const avgNet = adjustedRevenue + lastMonth.outflows;
  const dailyNet = avgNet / 30;

  const currentCash = mockAccounts.reduce((sum, acc) => sum + acc.balance, 0);
  const forecast: ForecastDataPoint[] = [];

  for (let i = 0; i <= 90; i += 7) {
    const date = new Date(now);
    date.setDate(date.getDate() + i);

    const projected = currentCash + dailyNet * i;
    const uncertainty = i * 200;

    forecast.push({
      date: date.toISOString().split("T")[0],
      projected,
      lowerBound: projected - uncertainty,
      upperBound: projected + uncertainty,
    });
  }

  return forecast;
}

// Get AI context summary for chat
export function getAIContextSummary(): string {
  const dashboard = computeDashboardData();
  const categoryBreakdown = computeCategoryBreakdown();
  const anomalies = mockTransactions.filter((t) => t.isAnomaly);

  const topCategories = categoryBreakdown.slice(0, 5);

  return `Current cash position: $${dashboard.cashPosition.toLocaleString()}
Monthly burn rate: $${dashboard.burnRate.toLocaleString()}
Runway: ${dashboard.runway} months

Top expense categories (last 3 months):
${topCategories.map((c) => `- ${c.category}: $${c.amount.toLocaleString()} (${c.percentage.toFixed(1)}% of spend, ${c.trend >= 0 ? "+" : ""}${c.trend.toFixed(1)}% vs prior period)`).join("\n")}

Recent anomalies detected: ${anomalies.length}
${anomalies.slice(0, 5).map((a) => `- ${a.description}: $${Math.abs(a.amount).toLocaleString()} (${a.anomalyType})`).join("\n")}

Accounts:
${mockAccounts.map((a) => `- ${a.name} (${a.institution}): $${a.balance.toLocaleString()}`).join("\n")}`;
}
