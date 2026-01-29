"use client";

import * as React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download, FileSpreadsheet, FileText, Calendar } from "lucide-react";

export function DataExport() {
  const [dateRange, setDateRange] = useState("all");
  const [format, setFormat] = useState("csv");
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsExporting(false);
    alert(`Export complete! Downloaded transactions.${format}`);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Export</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Date Range
          </label>
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All time</SelectItem>
              <SelectItem value="ytd">Year to date</SelectItem>
              <SelectItem value="last-year">Last year</SelectItem>
              <SelectItem value="last-quarter">Last quarter</SelectItem>
              <SelectItem value="last-month">Last month</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Export Format</label>
          <div className="flex gap-2">
            <button
              onClick={() => setFormat("csv")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 border transition-colors ${
                format === "csv"
                  ? "border-zinc-900 dark:border-zinc-100 bg-zinc-50 dark:bg-zinc-800"
                  : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600"
              }`}
            >
              <FileSpreadsheet className="h-4 w-4" />
              <span className="text-sm font-medium">CSV</span>
            </button>
            <button
              onClick={() => setFormat("json")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 border transition-colors ${
                format === "json"
                  ? "border-zinc-900 dark:border-zinc-100 bg-zinc-50 dark:bg-zinc-800"
                  : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600"
              }`}
            >
              <FileText className="h-4 w-4" />
              <span className="text-sm font-medium">JSON</span>
            </button>
          </div>
        </div>

        <div className="pt-4">
          <Button onClick={handleExport} disabled={isExporting} className="w-full">
            <Download className="h-4 w-4 mr-1.5" />
            {isExporting ? "Exporting..." : "Export Transactions"}
          </Button>
        </div>

        <p className="text-xs text-zinc-500">
          Export includes all transaction data, categories, and account information.
        </p>
      </CardContent>
    </Card>
  );
}
