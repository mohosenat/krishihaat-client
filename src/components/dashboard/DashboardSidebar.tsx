"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import {
  Sprout,
  LayoutDashboard,
  ShoppingBag,
  Package,
  UserRound,
  LogOut,
  ChevronLeft,
  Users,
  ClipboardList,
  Wheat,
  Home,
} from "lucide-react";

type UserRole = "user" | "operator" | "admin";

interface DashboardSidebarProps {
  role: UserRole;
  isOpen?: boolean;
  isCollapsed?: boolean;
  onClose?: () => void;
}

const navigation = {
  user: [
    { label: "Overview", href: "/dashboard/user", icon: LayoutDashboard },
    { label: "My Orders", href: "/dashboard/user/orders", icon: ShoppingBag },
    {
      label: "My Payments",
      href: "/dashboard/user/payments",
      icon: ClipboardList,
    },
    { label: "My Profile", href: "/dashboard/profile", icon: UserRound },
  ],
  operator: [
    { label: "Overview", href: "/dashboard/operator", icon: LayoutDashboard },
    { label: "Add Batch", href: "/dashboard/operator/add-batch", icon: Wheat },
    {
      label: "My Batches",
      href: "/dashboard/operator/my-batches",
      icon: Package,
    },
    { label: "My Profile", href: "/dashboard/profile", icon: UserRound },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Users", href: "/dashboard/admin/users", icon: Users },
    { label: "Crops", href: "/dashboard/admin/crops", icon: Wheat },
    { label: "Batches", href: "/dashboard/admin/batches", icon: Package },
    {
      label: "Transactions",
      href: "/dashboard/admin/transactions",
      icon: ClipboardList,
    },
    { label: "My Profile", href: "/dashboard/profile", icon: UserRound },
  ],
};

const roleLabels: Record<UserRole, string> = {
  user: "Buyer Dashboard",
  operator: "Operator Dashboard",
  admin: "Admin Dashboard",
};

export default function DashboardSidebar({
  role,
  isOpen = true,
  isCollapsed = false,
  onClose,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const menuItems = navigation[role];

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-[#E4EAD8] bg-[#F7FAF0] transition-all duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          isCollapsed ? "lg:w-[84px]" : "lg:w-[260px]"
        } w-[260px] ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Logo */}
        <div
          className={`flex h-[72px] shrink-0 items-center border-b border-[#E4EAD8] ${
            isCollapsed ? "lg:justify-center lg:px-2" : "justify-between px-6"
          }`}
        >
          <Link
            href="/"
            onClick={onClose}
            title="KrishiHaat Home"
            className="flex items-center gap-3"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white shadow-sm">
              <Sprout size={23} />
            </span>

            <span
              className={`whitespace-nowrap text-xl font-bold tracking-tight text-[#264C00] ${
                isCollapsed ? "lg:hidden" : ""
              }`}
            >
              <span className="text-[23px] font-extrabold leading-none tracking-tight text-[#264C00]">
                Krishi<span className="text-[#719E03]">Haat</span>
              </span>
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-[#5A8203] hover:bg-[#EAF3D7] lg:hidden"
          >
            <ChevronLeft size={20} />
          </button>
        </div>

        {/* Workspace */}
        <div
          className={`pb-3 pt-6 ${
            isCollapsed ? "lg:px-2 lg:text-center" : "px-5"
          }`}
        >
          <p className="text-xs font-semibold uppercase tracking-[1.5px] text-[#82916C]">
            {isCollapsed ? (
              <span className="hidden lg:inline">•••</span>
            ) : (
              "Workspace"
            )}
          </p>

          <p
            className={`mt-2 text-sm font-semibold text-[#264C00] ${
              isCollapsed ? "lg:hidden" : ""
            }`}
          >
            {roleLabels[role]}
          </p>
        </div>

        {/* Navigation */}
        <nav
          className={`flex-1 space-y-1 overflow-y-auto py-3 ${
            isCollapsed ? "lg:px-3" : "px-4"
          }`}
        >
          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href ||
              (item.href !== `/dashboard/${role}` &&
                pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                title={isCollapsed ? item.label : undefined}
                className={`group flex items-center gap-3 rounded-xl py-3 text-sm font-medium transition-all duration-200 ${
                  isCollapsed ? "lg:justify-center lg:px-0" : "px-4"
                } ${
                  isActive
                    ? "bg-gradient-to-r from-[#4F7602] to-[#719E03] text-white shadow-md shadow-[#264C00]/10"
                    : "text-[#536342] hover:bg-[#EAF3D7] hover:text-[#264C00]"
                }`}
              >
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.2 : 1.8}
                  className={
                    isActive
                      ? "shrink-0 text-white"
                      : "shrink-0 text-[#719E03] group-hover:text-[#4F7602]"
                  }
                />

                <span className={isCollapsed ? "lg:hidden" : ""}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div
          className={`space-y-1 border-t border-[#E4EAD8] py-4 ${
            isCollapsed ? "lg:px-3" : "px-4"
          }`}
        >
          <Link
            href="/"
            onClick={onClose}
            title={isCollapsed ? "Back to Home" : undefined}
            className={`flex items-center gap-3 rounded-xl py-3 text-sm font-medium text-[#536342] transition-colors hover:bg-[#EAF3D7] hover:text-[#264C00] ${
              isCollapsed ? "lg:justify-center lg:px-0" : "px-4"
            }`}
          >
            <Home size={20} className="shrink-0 text-[#719E03]" />
            <span className={isCollapsed ? "lg:hidden" : ""}>Back to Home</span>
          </Link>

          <button
            type="button"
            title={isCollapsed ? "Sign Out" : undefined}
            onClick={async () => {
              try {
                await authClient.signOut();
                toast.success("You have signed out.");
                router.replace("/login");
                router.refresh();
              } catch {
                toast.error("Unable to sign out. Please try again.");
              }
            }}
            className={`flex w-full items-center gap-3 rounded-xl py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 ${
              isCollapsed ? "lg:justify-center lg:px-0" : "px-4"
            }`}
          >
            <LogOut size={20} className="shrink-0" />
            <span className={isCollapsed ? "lg:hidden" : ""}>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
