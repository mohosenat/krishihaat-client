"use client";

import { useState } from "react";
import DashboardSidebar from "./DashboardSidebar";
import DashboardTopbar from "./DashboardTopbar";

type UserRole = "user" | "operator" | "admin";

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: UserRole;
  userName?: string;
  userImage?: string;
}

export default function DashboardLayout({
  children,
  role,
  userName = "User",
  userImage,
}: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <div className="flex min-h-screen">
        <DashboardSidebar
          role={role}
          isOpen={isSidebarOpen}
          isCollapsed={isCollapsed}
          onClose={() => setIsSidebarOpen(false)}
        />

        <div className="min-w-0 flex-1">
          {/* Centered Dashboard Wrapper */}
          <div className="mx-auto w-full max-w-[1440px]">
            {/* Topbar */}
            <DashboardTopbar
              onMenuClick={() => setIsSidebarOpen(true)}
              onToggleSidebar={() => setIsCollapsed((prev) => !prev)}
              isCollapsed={isCollapsed}
              userName={userName}
              userImage={userImage}
              userRole={role}
            />

            {/* Main Content */}
            <main className="w-full px-4 py-6 sm:px-6 lg:px-8 xl:px-10">
              {children}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
