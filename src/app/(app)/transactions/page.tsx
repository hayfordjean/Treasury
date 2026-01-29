"use client";

import * as React from "react";
import { useEffect, useState, useMemo } from "react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  TransactionFilters,
  TransactionTable,
} from "@/components/transactions";
import { mockTransactions } from "@/lib/mock-data";
import { Transaction, TransactionCategory, CATEGORY_LABELS } from "@/lib/types";
import { Plus, Download, Tag } from "lucide-react";

const ITEMS_PER_PAGE = 25;

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Filters
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<TransactionCategory[]>([]);
  const [dateRange, setDateRange] = useState("all");
  const [showAnomaliesOnly, setShowAnomaliesOnly] = useState(false);

  // Sorting
  const [sortColumn, setSortColumn] = useState("date");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTransactions(mockTransactions);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Search filter
    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(searchLower) ||
          t.vendor?.toLowerCase().includes(searchLower)
      );
    }

    // Category filter
    if (selectedCategories.length > 0) {
      result = result.filter((t) => selectedCategories.includes(t.category));
    }

    // Date range filter
    if (dateRange !== "all") {
      const now = new Date();
      let startDate: Date;

      switch (dateRange) {
        case "7d":
          startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case "30d":
          startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          break;
        case "90d":
          startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
          break;
        case "12m":
          startDate = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
          break;
        default:
          startDate = new Date(0);
      }

      result = result.filter((t) => new Date(t.date) >= startDate);
    }

    // Anomalies filter
    if (showAnomaliesOnly) {
      result = result.filter((t) => t.isAnomaly);
    }

    // Sorting
    result.sort((a, b) => {
      let comparison = 0;

      switch (sortColumn) {
        case "date":
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case "description":
          comparison = a.description.localeCompare(b.description);
          break;
        case "amount":
          comparison = a.amount - b.amount;
          break;
        default:
          comparison = 0;
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });

    return result;
  }, [transactions, search, selectedCategories, dateRange, showAnomaliesOnly, sortColumn, sortDirection]);

  const paginatedTransactions = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTransactions.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredTransactions, currentPage]);

  const totalPages = Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE);

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(column);
      setSortDirection("desc");
    }
  };

  const handleClearFilters = () => {
    setSearch("");
    setSelectedCategories([]);
    setDateRange("all");
    setShowAnomaliesOnly(false);
  };

  const handleBulkCategorize = (category: TransactionCategory) => {
    setTransactions((prev) =>
      prev.map((t) =>
        selectedIds.has(t.id) ? { ...t, category } : t
      )
    );
    setSelectedIds(new Set());
  };

  if (isLoading) {
    return (
      <>
        <Header title="Transactions" />
        <div className="flex-1 overflow-auto p-6">
          <Card className="p-4">
            <div className="space-y-4">
              <div className="flex gap-3">
                <Skeleton className="h-8 w-64" />
                <Skeleton className="h-8 w-40" />
                <Skeleton className="h-8 w-44" />
              </div>
              <div className="space-y-2">
                {[...Array(10)].map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            </div>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <Header title="Transactions" description={`${filteredTransactions.length} transactions`} />
      <div className="flex-1 overflow-auto p-6">
        <Card>
          <div className="p-4 border-b border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-4">
              <TransactionFilters
                search={search}
                onSearchChange={setSearch}
                selectedCategories={selectedCategories}
                onCategoriesChange={setSelectedCategories}
                dateRange={dateRange}
                onDateRangeChange={setDateRange}
                showAnomaliesOnly={showAnomaliesOnly}
                onAnomaliesOnlyChange={setShowAnomaliesOnly}
                onClearFilters={handleClearFilters}
              />
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Download className="h-3.5 w-3.5 mr-1.5" />
                  Export
                </Button>
                <Button size="sm">
                  <Plus className="h-3.5 w-3.5 mr-1.5" />
                  Add Transaction
                </Button>
              </div>
            </div>

            {selectedIds.size > 0 && (
              <div className="flex items-center gap-3 py-2 px-3 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700">
                <span className="text-sm text-zinc-600 dark:text-zinc-400">
                  {selectedIds.size} selected
                </span>
                <div className="flex items-center gap-2">
                  <Tag className="h-3.5 w-3.5 text-zinc-400" />
                  <Select onValueChange={(val) => handleBulkCategorize(val as TransactionCategory)}>
                    <SelectTrigger className="h-7 w-40 text-xs">
                      <SelectValue placeholder="Bulk categorize" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                        <SelectItem key={key} value={key} className="text-xs">
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs"
                  onClick={() => setSelectedIds(new Set())}
                >
                  Clear selection
                </Button>
              </div>
            )}
          </div>

          <TransactionTable
            transactions={paginatedTransactions}
            selectedIds={selectedIds}
            onSelectionChange={setSelectedIds}
            sortColumn={sortColumn}
            sortDirection={sortDirection}
            onSort={handleSort}
          />

          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-200 dark:border-zinc-800">
              <span className="text-sm text-zinc-500">
                Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to{" "}
                {Math.min(currentPage * ITEMS_PER_PAGE, filteredTransactions.length)} of{" "}
                {filteredTransactions.length}
              </span>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>
                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  const page = i + 1;
                  return (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className="w-8"
                    >
                      {page}
                    </Button>
                  );
                })}
                {totalPages > 5 && <span className="px-2 text-zinc-400">...</span>}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </>
  );
}
