"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AIInsight } from "@/lib/types";
import { Sparkles, AlertTriangle, CheckCircle, Info, ArrowRight } from "lucide-react";

interface AIInsightsCardProps {
  insights: AIInsight[];
}

export function AIInsightsCard({ insights }: AIInsightsCardProps) {
  const getIcon = (type: AIInsight["type"]) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      default:
        return <Info className="h-4 w-4 text-blue-500" />;
    }
  };

  const getBorderColor = (type: AIInsight["type"]) => {
    switch (type) {
      case "warning":
        return "border-l-yellow-500";
      case "success":
        return "border-l-green-500";
      default:
        return "border-l-blue-500";
    }
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-500" />
            <CardTitle>AI Insights</CardTitle>
          </div>
          <Link
            href="/chat"
            className="flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
          >
            Ask AI
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className={`border-l-2 pl-3 py-1 ${getBorderColor(insight.type)}`}
          >
            <div className="flex items-start gap-2">
              <div className="mt-0.5 shrink-0">{getIcon(insight.type)}</div>
              <div>
                <p className="text-sm font-medium">{insight.title}</p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {insight.description}
                </p>
              </div>
            </div>
          </div>
        ))}

        <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800">
          <Link
            href="/chat"
            className="flex items-center justify-center gap-2 w-full py-2 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Get more insights from AI</span>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
