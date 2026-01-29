"use client";

import { AnomalyType } from "@/lib/types";
import { AlertTriangle, Copy, TrendingUp, UserPlus } from "lucide-react";

interface AnomalyFlagProps {
  type: AnomalyType;
}

const anomalyConfig: Record<AnomalyType, { icon: React.ElementType; label: string; color: string }> = {
  DUPLICATE: {
    icon: Copy,
    label: "Duplicate",
    color: "text-red-500",
  },
  UNUSUAL_AMOUNT: {
    icon: AlertTriangle,
    label: "Unusual amount",
    color: "text-yellow-500",
  },
  NEW_VENDOR: {
    icon: UserPlus,
    label: "New vendor",
    color: "text-blue-500",
  },
  PRICE_INCREASE: {
    icon: TrendingUp,
    label: "Price increase",
    color: "text-orange-500",
  },
};

export function AnomalyFlag({ type }: AnomalyFlagProps) {
  const config = anomalyConfig[type];
  const Icon = config.icon;

  return (
    <div className={`flex items-center gap-1 ${config.color}`} title={config.label}>
      <Icon className="h-3.5 w-3.5" />
      <span className="text-xs font-medium">{config.label}</span>
    </div>
  );
}
