"use client";

import { Account, ACCOUNT_TYPE_LABELS } from "@/lib/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, RefreshCw, ExternalLink, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface AccountCardProps {
  account: Account;
}

const typeColors = {
  CHECKING: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  SAVINGS: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  CREDIT: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  INVESTMENT: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
};

const institutionLogos: Record<string, string> = {
  "Chase": "C",
  "Silicon Valley Bank": "S",
  "American Express": "A",
  "Fidelity": "F",
};

export function AccountCard({ account }: AccountCardProps) {
  const timeSinceSync = () => {
    const now = new Date();
    const synced = new Date(account.lastSynced);
    const diffMs = now.getTime() - synced.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  return (
    <Card className="hover:border-zinc-300 dark:hover:border-zinc-600 transition-colors">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-sm font-semibold text-zinc-600 dark:text-zinc-400">
              {institutionLogos[account.institution] || account.institution[0]}
            </div>
            <div>
              <h3 className="font-medium text-sm">{account.name}</h3>
              <p className="text-xs text-zinc-500">{account.institution}</p>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-7 w-7">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <RefreshCw className="h-3.5 w-3.5 mr-2" />
                Sync now
              </DropdownMenuItem>
              <DropdownMenuItem>
                <ExternalLink className="h-3.5 w-3.5 mr-2" />
                View at {account.institution}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600">
                <Trash2 className="h-3.5 w-3.5 mr-2" />
                Remove account
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline gap-2">
            <span
              className={`text-xl font-semibold tabular-nums ${
                account.balance < 0 ? "text-red-600" : ""
              }`}
            >
              {formatCurrency(account.balance)}
            </span>
            <span className={`text-xs px-1.5 py-0.5 ${typeColors[account.type]}`}>
              {ACCOUNT_TYPE_LABELS[account.type]}
            </span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-zinc-500">
            <RefreshCw className="h-3 w-3" />
            <span>Synced {timeSinceSync()}</span>
          </div>
          <span className="text-xs text-zinc-400">
            {account.currency}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
