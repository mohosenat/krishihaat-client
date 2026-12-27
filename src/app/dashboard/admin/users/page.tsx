"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  ShieldCheck,
  ShieldX,
  UserCheck,
  UserRound,
  CalendarDays,
  MapPin,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import { adminService } from "@/services/admin.service";
import type { AdminUser } from "@/types/admin.types";

const roleFilters = ["all", "user", "operator", "admin"] as const;
type RoleFilter = (typeof roleFilters)[number];

const roleLabels: Record<string, string> = {
  user: "User",
  operator: "Operator",
  admin: "Admin",
};

const roleStyles: Record<string, string> = {
  user: "bg-blue-50 text-blue-700",
  operator: "bg-[#EAF3D7] text-[#4F7602]",
  admin: "bg-purple-50 text-purple-700",
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [role, setRole] = useState<RoleFilter>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const loadUsers = useCallback(async (selectedRole: RoleFilter) => {
    setLoading(true);

    try {
      const data = await adminService.getUsers(selectedRole);
      setUsers(data);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not load users",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUsers(role);
  }, [role, loadUsers]);

  const handleVerification = async (user: AdminUser) => {
    setUpdating(user._id);

    try {
      await adminService.setOperatorVerification(user._id, !user.isVerified);

      toast.success(
        user.isVerified
          ? "Operator verification removed successfully"
          : "Operator verified successfully",
      );

      await loadUsers(role);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not update verification status",
      );
    } finally {
      setUpdating(null);
    }
  };

  const filteredUsers = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return users.filter((user) => {
      return (
        (user.name || "").toLowerCase().includes(search) ||
        (user.email || "").toLowerCase().includes(search) ||
        (user.district || "").toLowerCase().includes(search)
      );
    });
  }, [users, searchTerm]);

  const operators = users.filter((user) => user.role === "operator");
  const verifiedOperators = operators.filter((user) => user.isVerified);
  const pendingOperators = operators.filter((user) => !user.isVerified);

  const stats = [
    {
      title: "Total Users",
      value: users.length.toString().padStart(2, "0"),
      icon: Users,
    },
    {
      title: "Total Operators",
      value: operators.length.toString().padStart(2, "0"),
      icon: UserCheck,
    },
    {
      title: "Verified Operators",
      value: verifiedOperators.length.toString().padStart(2, "0"),
      icon: ShieldCheck,
    },
    {
      title: "Pending Verification",
      value: pendingOperators.length.toString().padStart(2, "0"),
      icon: ShieldX,
    },
  ];

  const formatDate = (date?: string | Date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getAvatar = (user: AdminUser) =>
    user.image ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user.name || user.email || "User",
    )}&background=EAF3D7&color=4F7602`;

  const getRoleLabel = (userRole?: string) =>
    roleLabels[userRole || ""] || userRole || "Unknown";

  const getRoleStyle = (userRole?: string) =>
    roleStyles[userRole || ""] || "bg-gray-100 text-gray-700";

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-7">
      {/* Page Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-[#719E03]">
            Admin Dashboard
          </p>

          <h1 className="text-2xl font-bold text-[#264C00] sm:text-3xl">
            Manage Users
          </h1>

          <p className="mt-2 text-sm text-[#68765A]">
            Manage platform accounts and verify registered operators.
          </p>
        </div>

        {/* Refresh Button */}
        <button
          type="button"
          onClick={() => void loadUsers(role)}
          disabled={loading}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-[#A3BD56] bg-white px-4 text-sm font-semibold text-[#4F7602] transition-all duration-200 hover:bg-[#F7FAF0] disabled:cursor-not-allowed disabled:opacity-60 sm:self-center"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </section>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#264C00]/5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#68765A]">
                    {stat.title}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold text-[#264C00]">
                    {stat.value}
                  </h3>
                </div>

                <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] shadow-sm">
                  <Icon size={23} className="text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Users Content */}
      <section className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-4 sm:p-6">
        {/* Search Heading */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#264C00]">All Users</h2>

            <p className="mt-1 text-sm text-[#82916C]">
              View and manage registered platform accounts.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full lg:max-w-xs">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#82916C]"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search name, email or district..."
              className="h-11 w-full rounded-xl border border-[#E4EAD8] bg-white pl-10 pr-4 text-sm text-[#264C00] outline-none transition focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10"
            />
          </div>
        </div>

        {/* Role Filters */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {roleFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setRole(filter)}
              className={`shrink-0 rounded-lg px-4 py-2 text-xs font-semibold capitalize transition-all duration-200 ${
                role === filter
                  ? "bg-gradient-to-r from-[#4F7602] to-[#719E03] text-white shadow-sm"
                  : "border border-[#E4EAD8] bg-white text-[#68765A] hover:border-[#A3BD56] hover:text-[#4F7602]"
              }`}
            >
              {filter === "all" ? "All Users" : roleLabels[filter]}
            </button>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="mt-5 hidden overflow-x-auto rounded-xl border border-[#E4EAD8] bg-white md:block">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-[#F0F5E7]">
              <tr className="text-xs font-semibold text-[#68765A]">
                <th className="px-5 py-4">User</th>
                <th className="px-4 py-4">Role</th>
                <th className="px-4 py-4">District</th>
                <th className="px-4 py-4">Joined Date</th>
                <th className="px-4 py-4">Verification</th>
                <th className="px-4 py-4">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E4EAD8]">
              {loading && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-8 text-center text-sm text-[#82916C]"
                  >
                    Loading users...
                  </td>
                </tr>
              )}

              {!loading &&
                filteredUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="transition-colors hover:bg-[#F7FAF0]"
                  >
                    {/* User */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={getAvatar(user)}
                          alt={user.name || "User"}
                          className="size-11 shrink-0 rounded-xl border border-[#E4EAD8] object-cover"
                        />

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#264C00]">
                            {user.name || "Unnamed User"}
                          </p>

                          <p className="mt-1 text-xs text-[#82916C]">
                            {user.email || "No email available"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Role */}
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getRoleStyle(user.role)}`}
                      >
                        {getRoleLabel(user.role)}
                      </span>
                    </td>

                    {/* District */}
                    <td className="px-4 py-4 text-sm text-[#68765A]">
                      {user.district || "—"}
                    </td>

                    {/* Joined Date */}
                    <td className="px-4 py-4 text-sm text-[#68765A]">
                      {formatDate(user.createdAt)}
                    </td>

                    {/* Verification */}
                    <td className="px-4 py-4">
                      {user.role === "operator" ? (
                        <span
                          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
                            user.isVerified
                              ? "bg-[#EAF3D7] text-[#4F7602]"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {user.isVerified ? (
                            <ShieldCheck size={14} />
                          ) : (
                            <ShieldX size={14} />
                          )}

                          {user.isVerified ? "Verified" : "Pending"}
                        </span>
                      ) : (
                        <span className="text-xs text-[#A0AA92]">—</span>
                      )}
                    </td>

                    {/* Action */}
                    <td className="px-4 py-4">
                      {user.role === "operator" ? (
                        <button
                          type="button"
                          disabled={updating === user._id}
                          onClick={() => handleVerification(user)}
                          className={`inline-flex min-w-[105px] items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
                            user.isVerified
                              ? "border border-orange-200 bg-white text-orange-700 hover:bg-orange-50"
                              : "bg-gradient-to-r from-[#4F7602] to-[#719E03] text-white hover:shadow-md"
                          }`}
                        >
                          {updating === user._id
                            ? "Updating..."
                            : user.isVerified
                              ? "Unverify"
                              : "Verify"}
                        </button>
                      ) : (
                        <span className="text-xs text-[#A0AA92]">—</span>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Mobile User Cards */}
        <div className="mt-5 space-y-3 md:hidden">
          {!loading &&
            filteredUsers.map((user) => (
              <div
                key={user._id}
                className="rounded-xl border border-[#E4EAD8] bg-white p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={getAvatar(user)}
                      alt={user.name || "User"}
                      className="size-11 shrink-0 rounded-xl border border-[#E4EAD8] object-cover"
                    />

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-[#264C00]">
                        {user.name || "Unnamed User"}
                      </h3>

                      <p className="mt-1 break-all text-xs text-[#82916C]">
                        {user.email || "No email available"}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${getRoleStyle(user.role)}`}
                  >
                    {getRoleLabel(user.role)}
                  </span>
                </div>

                <div className="my-4 grid grid-cols-2 gap-4 border-y border-[#E4EAD8] py-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-[#82916C]">
                      <MapPin size={14} />
                      District
                    </div>

                    <p className="mt-1 text-sm font-semibold text-[#264C00]">
                      {user.district || "—"}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-[#82916C]">
                      <CalendarDays size={14} />
                      Joined Date
                    </div>

                    <p className="mt-1 text-sm font-semibold text-[#264C00]">
                      {formatDate(user.createdAt)}
                    </p>
                  </div>
                </div>

                {user.role === "operator" && (
                  <>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#82916C]">
                        Verification Status
                      </span>

                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          user.isVerified
                            ? "bg-[#EAF3D7] text-[#4F7602]"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {user.isVerified ? "Verified" : "Pending"}
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={updating === user._id}
                      onClick={() => handleVerification(user)}
                      className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 ${
                        user.isVerified
                          ? "border border-orange-200 bg-white text-orange-700 hover:bg-orange-50"
                          : "bg-gradient-to-r from-[#4F7602] to-[#719E03] text-white hover:shadow-md"
                      }`}
                    >
                      {updating === user._id
                        ? "Updating..."
                        : user.isVerified
                          ? "Unverify Operator"
                          : "Verify Operator"}
                    </button>
                  </>
                )}
              </div>
            ))}
        </div>

        {/* Loading State for Mobile */}
        {loading && (
          <div className="mt-5 rounded-xl border border-[#E4EAD8] bg-white px-4 py-10 text-center text-sm text-[#82916C] md:hidden">
            Loading users...
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredUsers.length === 0 && (
          <div className="mt-5 rounded-xl border border-dashed border-[#DCE8C9] bg-white px-4 py-12 text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#EAF3D7] text-[#5A8203]">
              <UserRound size={26} />
            </div>

            <h3 className="mt-4 text-base font-bold text-[#264C00]">
              No users found
            </h3>

            <p className="mt-2 text-sm text-[#82916C]">
              Try another search term or role filter.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setRole("all");
              }}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5A8203] hover:text-[#264C00]"
            >
              Clear Filters <ArrowRight size={15} />
            </button>
          </div>
        )}
      </section>

      {/* Bottom Note */}
      <div className="flex items-center gap-3 rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03]">
          <ShieldCheck size={20} className="text-white" />
        </div>

        <div>
          <p className="text-sm font-semibold text-[#264C00]">
            Keep your marketplace trusted.
          </p>

          <p className="mt-1 text-xs text-[#68765A]">
            Verify operators to help maintain a reliable farming community.
          </p>
        </div>
      </div>
    </div>
  );
}
