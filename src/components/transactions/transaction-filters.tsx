"use client";

import * as React from "react";
import { Search, X, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { TransactionCategory, CATEGORY_LABELS } from "@/lib/types";

interface TransactionFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  selectedCategories: TransactionCategory[];
  onCategoriesChange: (categories: TransactionCategory[]) => void;
  dateRange: string;
  onDateRangeChange: (value: string) => void;
  showAnomaliesOnly: boolean;
  onAnomaliesOnlyChange: (value: boolean) => void;
  onClearFilters: () => void;
}

export function TransactionFilters({
  search,
  onSearchChange,
  selectedCategories,
  onCategoriesChange,
  dateRange,
  onDateRangeChange,
  showAnomaliesOnly,
  onAnomaliesOnlyChange,
  onClearFilters,
}: TransactionFiltersProps) {
  const hasActiveFilters =
    search ||
    selectedCategories.length > 0 ||
    dateRange !== "all" ||
    showAnomaliesOnly;

  const handleCategorySelect = (category: string) => {
    const cat = category as TransactionCategory;
    if (selectedCategories.includes(cat)) {
      onCategoriesChange(selectedCategories.filter((c) => c !== cat));
    } else {
      onCategoriesChange([...selectedCategories, cat]);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <div className="flex-1 max-w-sm">
          <Input
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            icon={<Search className="h-4 w-4" />}
          />
        </div>

        <Select value={dateRange} onValueChange={onDateRangeChange}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Date range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All time</SelectItem>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
            <SelectItem value="12m">Last 12 months</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={selectedCategories.length === 0 ? "all" : selectedCategories[0]}
          onValueChange={(val) => {
            if (val === "all") {
              onCategoriesChange([]);
            } else {
              handleCategorySelect(val);
            }
          }}
        >
          <SelectTrigger className="w-44">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
              <SelectItem key={key} value={key}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          variant={showAnomaliesOnly ? "default" : "outline"}
          size="sm"
          onClick={() => onAnomaliesOnlyChange(!showAnomaliesOnly)}
          className="gap-1.5"
        >
          <Filter className="h-3.5 w-3.5" />
          Anomalies
        </Button>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-zinc-500 hover:text-zinc-900"
          >
            <X className="h-3.5 w-3.5 mr-1" />
            Clear filters
          </Button>
        )}
      </div>

      {selectedCategories.length > 1 && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">Filtered by:</span>
          {selectedCategories.map((cat) => (
            <Badge
              key={cat}
              variant="secondary"
              className="gap-1 cursor-pointer hover:bg-zinc-200 dark:hover:bg-zinc-700"
              onClick={() => handleCategorySelect(cat)}
            >
              {CATEGORY_LABELS[cat]}
              <X className="h-3 w-3" />
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
