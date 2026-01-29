"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlertTriangle, TrendingDown, TrendingUp, Minus } from "lucide-react";

interface ScenarioToggleProps {
  value: string;
  onChange: (value: string) => void;
}

const scenarios = [
  {
    id: "baseline",
    label: "Baseline",
    description: "Current trajectory",
    icon: Minus,
    color: "text-zinc-500",
  },
  {
    id: "revenue-down-10",
    label: "Revenue -10%",
    description: "Moderate slowdown",
    icon: TrendingDown,
    color: "text-yellow-600",
  },
  {
    id: "revenue-down-20",
    label: "Revenue -20%",
    description: "Significant decline",
    icon: TrendingDown,
    color: "text-orange-600",
  },
  {
    id: "revenue-down-50",
    label: "Revenue -50%",
    description: "Severe scenario",
    icon: AlertTriangle,
    color: "text-red-600",
  },
  {
    id: "revenue-up-20",
    label: "Revenue +20%",
    description: "Growth scenario",
    icon: TrendingUp,
    color: "text-green-600",
  },
];

export function ScenarioToggle({ value, onChange }: ScenarioToggleProps) {
  const selectedScenario = scenarios.find((s) => s.id === value) || scenarios[0];
  const Icon = selectedScenario.icon;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle>Scenario Analysis</CardTitle>
      </CardHeader>
      <CardContent>
        <Select value={value} onValueChange={onChange}>
          <SelectTrigger>
            <SelectValue>
              <div className="flex items-center gap-2">
                <Icon className={`h-4 w-4 ${selectedScenario.color}`} />
                <span>{selectedScenario.label}</span>
              </div>
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {scenarios.map((scenario) => {
              const ScenarioIcon = scenario.icon;
              return (
                <SelectItem key={scenario.id} value={scenario.id}>
                  <div className="flex items-center gap-2">
                    <ScenarioIcon className={`h-4 w-4 ${scenario.color}`} />
                    <div>
                      <span>{scenario.label}</span>
                      <span className="text-xs text-zinc-400 ml-2">
                        {scenario.description}
                      </span>
                    </div>
                  </div>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>

        <div className="mt-4 p-3 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700">
          <div className="flex items-start gap-2">
            <Icon className={`h-4 w-4 mt-0.5 ${selectedScenario.color}`} />
            <div>
              <p className="text-sm font-medium">{selectedScenario.label}</p>
              <p className="text-xs text-zinc-500 mt-0.5">
                {selectedScenario.description}. The forecast chart shows projected
                cash position under this scenario.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 text-xs text-zinc-500">
          <p>
            Scenarios help you plan for different business conditions. Use them
            to stress-test your runway and make informed decisions.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
