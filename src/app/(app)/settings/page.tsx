"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CompanyForm,
  UserManagement,
  NotificationPrefs,
  DataExport,
} from "@/components/settings";
import { mockCompany, mockUsers } from "@/lib/mock-data";
import { Company, User, UserRole } from "@/lib/types";
import { Building2, Users, Bell, Download } from "lucide-react";

export default function SettingsPage() {
  const [company, setCompany] = useState<Company>(mockCompany);
  const [users, setUsers] = useState<User[]>(mockUsers);

  const handleSaveCompany = (updatedCompany: Company) => {
    setCompany(updatedCompany);
    alert("Company settings saved!");
  };

  const handleInviteUser = (email: string, role: UserRole) => {
    const newUser: User = {
      id: `user_${Date.now()}`,
      email,
      name: email.split("@")[0],
      role,
      companyId: company.id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setUsers((prev) => [...prev, newUser]);
    alert(`Invitation sent to ${email}`);
  };

  const handleRemoveUser = (userId: string) => {
    if (confirm("Are you sure you want to remove this user?")) {
      setUsers((prev) => prev.filter((u) => u.id !== userId));
    }
  };

  const handleUpdateRole = (userId: string, role: UserRole) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role } : u))
    );
  };

  return (
    <>
      <Header title="Settings" description="Manage your account and preferences" />
      <div className="flex-1 overflow-auto p-6">
        <Tabs defaultValue="company" className="max-w-3xl">
          <TabsList className="w-full justify-start mb-6">
            <TabsTrigger value="company" className="gap-2">
              <Building2 className="h-4 w-4" />
              Company
            </TabsTrigger>
            <TabsTrigger value="team" className="gap-2">
              <Users className="h-4 w-4" />
              Team
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="export" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </TabsTrigger>
          </TabsList>

          <TabsContent value="company">
            <CompanyForm company={company} onSave={handleSaveCompany} />
          </TabsContent>

          <TabsContent value="team">
            <UserManagement
              users={users}
              onInvite={handleInviteUser}
              onRemove={handleRemoveUser}
              onUpdateRole={handleUpdateRole}
            />
          </TabsContent>

          <TabsContent value="notifications">
            <NotificationPrefs />
          </TabsContent>

          <TabsContent value="export">
            <DataExport />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
