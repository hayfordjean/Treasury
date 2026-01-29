"use client";

import * as React from "react";
import { useState } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalFooter,
} from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AccountType, ACCOUNT_TYPE_LABELS } from "@/lib/types";
import { Building2, CreditCard, PiggyBank, TrendingUp, Plus } from "lucide-react";

interface AddAccountModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const institutions = [
  { name: "Chase", logo: "C" },
  { name: "Bank of America", logo: "B" },
  { name: "Wells Fargo", logo: "W" },
  { name: "Silicon Valley Bank", logo: "S" },
  { name: "Mercury", logo: "M" },
  { name: "Brex", logo: "B" },
  { name: "American Express", logo: "A" },
  { name: "Capital One", logo: "C" },
];

export function AddAccountModal({ open, onOpenChange }: AddAccountModalProps) {
  const [step, setStep] = useState<"select" | "manual">("select");
  const [selectedInstitution, setSelectedInstitution] = useState<string | null>(null);

  // Manual entry form state
  const [accountName, setAccountName] = useState("");
  const [institution, setInstitution] = useState("");
  const [accountType, setAccountType] = useState<AccountType | "">("");
  const [balance, setBalance] = useState("");

  const handleClose = () => {
    setStep("select");
    setSelectedInstitution(null);
    setAccountName("");
    setInstitution("");
    setAccountType("");
    setBalance("");
    onOpenChange(false);
  };

  const handleConnect = () => {
    // In a real app, this would initiate Plaid connection
    alert(`Connecting to ${selectedInstitution}... (Mock - would use Plaid in production)`);
    handleClose();
  };

  const handleManualAdd = () => {
    // In a real app, this would create the account
    alert(`Adding manual account: ${accountName} at ${institution}`);
    handleClose();
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange}>
      <ModalContent className="max-w-lg">
        <ModalHeader>
          <ModalTitle>
            {step === "select" ? "Connect Account" : "Add Account Manually"}
          </ModalTitle>
          <ModalDescription>
            {step === "select"
              ? "Select your financial institution or add an account manually."
              : "Enter your account details below."}
          </ModalDescription>
        </ModalHeader>

        {step === "select" ? (
          <div className="py-4">
            <div className="grid grid-cols-2 gap-2">
              {institutions.map((inst) => (
                <button
                  key={inst.name}
                  onClick={() => setSelectedInstitution(inst.name)}
                  className={`flex items-center gap-3 p-3 text-left border transition-colors ${
                    selectedInstitution === inst.name
                      ? "border-zinc-900 dark:border-zinc-100 bg-zinc-50 dark:bg-zinc-800"
                      : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600"
                  }`}
                >
                  <div className="w-8 h-8 bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center text-sm font-semibold">
                    {inst.logo}
                  </div>
                  <span className="text-sm font-medium">{inst.name}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep("manual")}
              className="flex items-center justify-center gap-2 w-full mt-4 py-2.5 border border-dashed border-zinc-300 dark:border-zinc-600 text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors"
            >
              <Plus className="h-4 w-4" />
              Add account manually
            </button>
          </div>
        ) : (
          <div className="py-4 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Account Name</label>
              <Input
                placeholder="e.g., Main Checking"
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Institution</label>
              <Input
                placeholder="e.g., Chase Bank"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Account Type</label>
              <Select value={accountType} onValueChange={(v) => setAccountType(v as AccountType)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CHECKING">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      Checking
                    </div>
                  </SelectItem>
                  <SelectItem value="SAVINGS">
                    <div className="flex items-center gap-2">
                      <PiggyBank className="h-4 w-4" />
                      Savings
                    </div>
                  </SelectItem>
                  <SelectItem value="CREDIT">
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4" />
                      Credit Card
                    </div>
                  </SelectItem>
                  <SelectItem value="INVESTMENT">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      Investment
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Current Balance</label>
              <Input
                type="number"
                placeholder="0.00"
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
              />
            </div>
          </div>
        )}

        <ModalFooter>
          {step === "select" ? (
            <>
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button
                onClick={handleConnect}
                disabled={!selectedInstitution}
              >
                Connect
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => setStep("select")}>
                Back
              </Button>
              <Button
                onClick={handleManualAdd}
                disabled={!accountName || !institution || !accountType}
              >
                Add Account
              </Button>
            </>
          )}
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
