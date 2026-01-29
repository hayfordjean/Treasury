export type AccountType = "CHECKING" | "SAVINGS" | "CREDIT" | "INVESTMENT";

export type TransactionCategory =
  | "REVENUE"
  | "PAYROLL"
  | "SOFTWARE"
  | "MARKETING"
  | "RENT"
  | "TRAVEL"
  | "PROFESSIONAL_SERVICES"
  | "UTILITIES"
  | "EQUIPMENT"
  | "INSURANCE"
  | "TAXES"
  | "INVESTMENT"
  | "TRANSFER"
  | "OTHER";

export type AnomalyType = "DUPLICATE" | "UNUSUAL_AMOUNT" | "NEW_VENDOR" | "PRICE_INCREASE";

export type MessageRole = "user" | "assistant";

export type UserRole = "ADMIN" | "VIEWER";

export interface Company {
  id: string;
  name: string;
  industry: string | null;
  fiscalYearEnd: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  companyId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Account {
  id: string;
  name: string;
  institution: string;
  type: AccountType;
  balance: number;
  currency: string;
  lastSynced: Date;
  companyId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Transaction {
  id: string;
  date: Date;
  description: string;
  amount: number;
  category: TransactionCategory;
  vendor: string | null;
  accountId: string;
  companyId: string;
  isAnomaly: boolean;
  anomalyType: AnomalyType | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  companyId: string;
  createdAt: Date;
}

export interface DashboardData {
  cashPosition: number;
  burnRate: number;
  runway: number;
  cashFlowData: CashFlowDataPoint[];
  recentTransactions: Transaction[];
  insights: AIInsight[];
  accountSummary: AccountSummary[];
}

export interface CashFlowDataPoint {
  month: string;
  inflows: number;
  outflows: number;
  net: number;
}

export interface AccountSummary {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
}

export interface AIInsight {
  id: string;
  type: "info" | "warning" | "success";
  title: string;
  description: string;
}

export interface CategoryBreakdown {
  category: TransactionCategory;
  amount: number;
  percentage: number;
  trend: number;
}

export interface ForecastDataPoint {
  date: string;
  projected: number;
  lowerBound: number;
  upperBound: number;
}

export interface TransactionFilters {
  search?: string;
  startDate?: Date;
  endDate?: Date;
  categories?: TransactionCategory[];
  accountIds?: string[];
  minAmount?: number;
  maxAmount?: number;
  anomaliesOnly?: boolean;
}

export interface MonthlySummary {
  month: string;
  inflows: number;
  outflows: number;
  net: number;
  categories: Record<TransactionCategory, number>;
}

export const CATEGORY_LABELS: Record<TransactionCategory, string> = {
  REVENUE: "Revenue",
  PAYROLL: "Payroll",
  SOFTWARE: "Software",
  MARKETING: "Marketing",
  RENT: "Rent",
  TRAVEL: "Travel",
  PROFESSIONAL_SERVICES: "Professional Services",
  UTILITIES: "Utilities",
  EQUIPMENT: "Equipment",
  INSURANCE: "Insurance",
  TAXES: "Taxes",
  INVESTMENT: "Investment",
  TRANSFER: "Transfer",
  OTHER: "Other",
};

export const ACCOUNT_TYPE_LABELS: Record<AccountType, string> = {
  CHECKING: "Checking",
  SAVINGS: "Savings",
  CREDIT: "Credit Card",
  INVESTMENT: "Investment",
};
