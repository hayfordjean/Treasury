"use client";

import { Badge } from "@/components/ui/badge";
import { TransactionCategory, CATEGORY_LABELS } from "@/lib/types";

interface CategoryBadgeProps {
  category: TransactionCategory;
}

const categoryColors: Record<TransactionCategory, string> = {
  REVENUE: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  PAYROLL: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  SOFTWARE: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  MARKETING: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  RENT: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  TRAVEL: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
  PROFESSIONAL_SERVICES: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
  UTILITIES: "bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-400",
  EQUIPMENT: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  INSURANCE: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400",
  TAXES: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  INVESTMENT: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  TRANSFER: "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400",
  OTHER: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400",
};

export function CategoryBadge({ category }: CategoryBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-1.5 py-0.5 text-xs font-medium border-0 ${categoryColors[category]}`}
    >
      {CATEGORY_LABELS[category]}
    </span>
  );
}
