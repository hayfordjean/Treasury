"use client";

import * as React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";

interface NotificationSetting {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

const defaultSettings: NotificationSetting[] = [
  {
    id: "anomalies",
    label: "Anomaly Detection",
    description: "Get notified when unusual transactions are detected",
    enabled: true,
  },
  {
    id: "low_runway",
    label: "Low Runway Alert",
    description: "Alert when runway drops below 6 months",
    enabled: true,
  },
  {
    id: "large_transactions",
    label: "Large Transactions",
    description: "Notify for transactions over $10,000",
    enabled: true,
  },
  {
    id: "weekly_summary",
    label: "Weekly Summary",
    description: "Receive a weekly financial summary email",
    enabled: false,
  },
  {
    id: "monthly_report",
    label: "Monthly Report",
    description: "Monthly cash flow and expense report",
    enabled: true,
  },
  {
    id: "sync_failures",
    label: "Sync Failures",
    description: "Alert when account sync fails",
    enabled: true,
  },
];

export function NotificationPrefs() {
  const [settings, setSettings] = useState(defaultSettings);
  const [isSaving, setIsSaving] = useState(false);

  const toggleSetting = (id: string) => {
    setSettings((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    );
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsSaving(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {settings.map((setting) => (
            <div
              key={setting.id}
              className="flex items-start gap-3 py-2 border-b border-zinc-100 dark:border-zinc-800 last:border-0"
            >
              <Checkbox
                checked={setting.enabled}
                onCheckedChange={() => toggleSetting(setting.id)}
                className="mt-1"
              />
              <div className="flex-1">
                <p className="text-sm font-medium">{setting.label}</p>
                <p className="text-xs text-zinc-500">{setting.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 mt-4 border-t border-zinc-100 dark:border-zinc-800">
          <Button onClick={handleSave} disabled={isSaving}>
            <Save className="h-4 w-4 mr-1.5" />
            {isSaving ? "Saving..." : "Save Preferences"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
