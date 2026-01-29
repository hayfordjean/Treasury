import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, options?: { compact?: boolean }): string {
  const absAmount = Math.abs(amount);

  if (options?.compact && absAmount >= 1000000) {
    return (amount < 0 ? "-" : "") + "$" + (absAmount / 1000000).toFixed(1) + "M";
  }
  if (options?.compact && absAmount >= 1000) {
    return (amount < 0 ? "-" : "") + "$" + (absAmount / 1000).toFixed(0) + "K";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(date: Date | string, options?: { short?: boolean }): string {
  const d = typeof date === "string" ? new Date(date) : date;

  if (options?.short) {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
    }).format(d);
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(d);
}

export function formatDateRange(start: Date, end: Date): string {
  const startStr = formatDate(start, { short: true });
  const endStr = formatDate(end);
  return `${startStr} - ${endStr}`;
}

export function formatPercent(value: number, options?: { showSign?: boolean }): string {
  const formatted = Math.abs(value).toFixed(1) + "%";
  if (options?.showSign) {
    return value >= 0 ? "+" + formatted : "-" + formatted;
  }
  return value < 0 ? "-" + formatted : formatted;
}

export function formatNumber(value: number, options?: { compact?: boolean }): string {
  if (options?.compact && Math.abs(value) >= 1000000) {
    return (value / 1000000).toFixed(1) + "M";
  }
  if (options?.compact && Math.abs(value) >= 1000) {
    return (value / 1000).toFixed(0) + "K";
  }
  return new Intl.NumberFormat("en-US").format(value);
}

export function getMonthName(date: Date): string {
  return new Intl.DateTimeFormat("en-US", { month: "short" }).format(date);
}

export function getMonthsAgo(months: number): Date {
  const date = new Date();
  date.setMonth(date.getMonth() - months);
  return date;
}

export function getDaysFromNow(days: number): Date {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}

export function calculateBurnRate(expenses: number[], months: number = 3): number {
  if (expenses.length === 0) return 0;
  const recentExpenses = expenses.slice(-months);
  return recentExpenses.reduce((sum, exp) => sum + exp, 0) / recentExpenses.length;
}

export function calculateRunway(cashPosition: number, burnRate: number): number {
  if (burnRate <= 0) return Infinity;
  return Math.round(cashPosition / burnRate);
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}
