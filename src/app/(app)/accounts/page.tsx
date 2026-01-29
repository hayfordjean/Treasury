"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AccountCard, AddAccountModal } from "@/components/accounts";
import { mockAccounts } from "@/lib/mock-data";
import { Account, ACCOUNT_TYPE_LABELS } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { Plus, RefreshCw } from "lucide-react";

export default function AccountsPage() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAccounts(mockAccounts);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  const accountsByType = accounts.reduce((acc, account) => {
    acc[account.type] = (acc[account.type] || 0) + account.balance;
    return acc;
  }, {} as Record<string, number>);

  if (isLoading) {
    return (
      <>
        <Header title="Accounts" />
        <div className="flex-1 overflow-auto p-6">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <Card key={i} className="p-4">
                <div className="flex items-center gap-3 mb-4">
                  <Skeleton className="w-10 h-10" />
                  <div>
                    <Skeleton className="h-4 w-24 mb-1" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
                <Skeleton className="h-6 w-28" />
              </Card>
            ))}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header
        title="Accounts"
        description={`${accounts.length} connected accounts`}
      />
      <div className="flex-1 overflow-auto p-6">
        {/* Summary Cards */}
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-wide">
                Total Balance
              </p>
              <p className="text-2xl font-semibold tabular-nums mt-1">
                {formatCurrency(totalBalance)}
              </p>
            </CardContent>
          </Card>
          {Object.entries(accountsByType).map(([type, balance]) => (
            <Card key={type}>
              <CardContent className="p-4">
                <p className="text-xs text-zinc-500 font-medium uppercase tracking-wide">
                  {ACCOUNT_TYPE_LABELS[type as keyof typeof ACCOUNT_TYPE_LABELS]}
                </p>
                <p className={`text-xl font-semibold tabular-nums mt-1 ${balance < 0 ? "text-red-600" : ""}`}>
                  {formatCurrency(balance)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Connected Accounts
          </h2>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
              Sync All
            </Button>
            <Button size="sm" onClick={() => setShowAddModal(true)}>
              <Plus className="h-3.5 w-3.5 mr-1.5" />
              Add Account
            </Button>
          </div>
        </div>

        {/* Account Grid */}
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {accounts.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}

          {/* Add Account Card */}
          <button
            onClick={() => setShowAddModal(true)}
            className="flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600 transition-colors min-h-[160px]"
          >
            <div className="w-10 h-10 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center">
              <Plus className="h-5 w-5 text-zinc-400" />
            </div>
            <span className="text-sm text-zinc-500">Add new account</span>
          </button>
        </div>
      </div>

      <AddAccountModal open={showAddModal} onOpenChange={setShowAddModal} />
    </>
  );
}
