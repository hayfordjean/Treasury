"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Transaction } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { CategoryBadge } from "./category-badge";
import { AnomalyFlag } from "./anomaly-flag";
import { mockAccounts } from "@/lib/mock-data";

interface TransactionTableProps {
  transactions: Transaction[];
  selectedIds: Set<string>;
  onSelectionChange: (ids: Set<string>) => void;
  sortColumn: string;
  sortDirection: "asc" | "desc";
  onSort: (column: string) => void;
}

export function TransactionTable({
  transactions,
  selectedIds,
  onSelectionChange,
  sortColumn,
  sortDirection,
  onSort,
}: TransactionTableProps) {
  const allSelected = transactions.length > 0 && selectedIds.size === transactions.length;
  const someSelected = selectedIds.size > 0 && selectedIds.size < transactions.length;

  const toggleAll = () => {
    if (allSelected) {
      onSelectionChange(new Set());
    } else {
      onSelectionChange(new Set(transactions.map((t) => t.id)));
    }
  };

  const toggleOne = (id: string) => {
    const newSelection = new Set(selectedIds);
    if (newSelection.has(id)) {
      newSelection.delete(id);
    } else {
      newSelection.add(id);
    }
    onSelectionChange(newSelection);
  };

  const getAccountName = (accountId: string) => {
    const account = mockAccounts.find((a) => a.id === accountId);
    return account?.name ?? "Unknown";
  };

  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="w-10">
            <Checkbox
              checked={allSelected}
              indeterminate={someSelected}
              onCheckedChange={toggleAll}
            />
          </TableHead>
          <TableHead
            sortable
            sorted={sortColumn === "date" ? sortDirection : false}
            onSort={() => onSort("date")}
          >
            Date
          </TableHead>
          <TableHead
            sortable
            sorted={sortColumn === "description" ? sortDirection : false}
            onSort={() => onSort("description")}
          >
            Description
          </TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Account</TableHead>
          <TableHead
            sortable
            sorted={sortColumn === "amount" ? sortDirection : false}
            onSort={() => onSort("amount")}
            className="text-right"
          >
            Amount
          </TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.length === 0 ? (
          <TableRow>
            <TableCell colSpan={7} className="h-32 text-center text-zinc-500">
              No transactions found
            </TableCell>
          </TableRow>
        ) : (
          transactions.map((transaction) => (
            <TableRow
              key={transaction.id}
              data-state={selectedIds.has(transaction.id) ? "selected" : undefined}
            >
              <TableCell>
                <Checkbox
                  checked={selectedIds.has(transaction.id)}
                  onCheckedChange={() => toggleOne(transaction.id)}
                />
              </TableCell>
              <TableCell className="text-zinc-500 tabular-nums">
                {formatDate(transaction.date, { short: true })}
              </TableCell>
              <TableCell>
                <div className="max-w-[300px]">
                  <p className="font-medium truncate">{transaction.description}</p>
                  {transaction.vendor && (
                    <p className="text-xs text-zinc-500 truncate">{transaction.vendor}</p>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <CategoryBadge category={transaction.category} />
              </TableCell>
              <TableCell className="text-zinc-500 text-sm">
                {getAccountName(transaction.accountId)}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                <span
                  className={`font-medium ${
                    transaction.amount >= 0 ? "text-green-600" : ""
                  }`}
                >
                  {transaction.amount >= 0 ? "+" : ""}
                  {formatCurrency(transaction.amount)}
                </span>
              </TableCell>
              <TableCell>
                {transaction.isAnomaly && transaction.anomalyType && (
                  <AnomalyFlag type={transaction.anomalyType} />
                )}
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
