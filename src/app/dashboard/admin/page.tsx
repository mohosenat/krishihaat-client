"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Users,
  Sprout,
  Package,
  Wallet,
  ShieldCheck,
  RefreshCw,
  ArrowUpRight,
  ShoppingBag,
  TrendingUp,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  LayoutDashboard,
  Leaf,
  CreditCard,
  UserCheck,
} from "lucide-react";
import { toast } from "sonner";

import { adminService } from "@/services/admin.service";
import type {
  AdminOverview,
  AdminOrderStatus,
  AdminBatchStatus,
} from "@/types/admin.types";

const money = (value: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(value);

const compactMoney = (value: number) =>
  new Intl.NumberFormat("en-BD", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);

const orderStatusConfig: Record<
  AdminOrderStatus,
  { label: string; color: string; bg: string }
> = {
  pending: {
    label: "Pending",
    color: "#B7791F",
    bg: "#FFF7E6",
  },
  confirmed: {
    label: "Confirmed",
    color: "#4775B8",
    bg: "#EEF4FF",
  },
  dispatched: {
    label: "Dispatched",
    color: "#8B5BB5",
    bg: "#F5EEFC",
  },
  delivered: {
    label: "Delivered",
    color: "#4F7602",
    bg: "#F0F5E7",
  },
  failed: {
    label: "Failed",
    color: "#C45B5B",
    bg: "#FFF0F0",
  },
  cancelled: {
    label: "Cancelled",
    color: "#78816E",
    bg: "#F0F2ED",
  },
};

const batchStatusConfig: Record<
  AdminBatchStatus,
  { label: string; color: string; bg: string }
> = {
  open: {
    label: "Open",
    color: "#4F7602",
    bg: "#F0F5E7",
  },
  dispatched: {
    label: "Dispatched",
    color: "#8B5BB5",
    bg: "#F5EEFC",
  },
  delivered: {
    label: "Delivered",
    color: "#4775B8",
    bg: "#EEF4FF",
  },
  cancelled: {
    label: "Cancelled",
    color: "#C45B5B",
    bg: "#FFF0F0",
  },
};

const chartColors = [
  "#719E03",
  "#A3BD56",
  "#4F7602",
  "#8DAF35",
  "#C0D48A",
  "#DCE8C3",
];

const orderIcons: Record<AdminOrderStatus, typeof Clock> = {
  pending: Clock,
  confirmed: CheckCircle2,
  dispatched: Truck,
  delivered: ShieldCheck,
  failed: XCircle,
  cancelled: XCircle,
};

const formatMonth = (month: string) => {
  const [year, monthNumber] = month.split("-").map(Number);

  if (!year || !monthNumber) return month;

  return new Date(year, monthNumber - 1).toLocaleDateString("en-US", {
    month: "short",
    year: "2-digit",
  });
};

const Panel = ({
  title,
  description,
  children,
  action,
  className = "",
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) => (
  <section
    className={`rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 sm:p-6 ${className}`}
  >
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2 className="text-lg font-bold text-[#264C00]">{title}</h2>
        {description && (
          <p className="mt-1 text-sm leading-relaxed text-[#82916C]">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
    {children}
  </section>
);

const EmptyState = ({ message }: { message: string }) => (
  <div className="flex h-52 items-center justify-center rounded-xl border border-dashed border-[#DCE6CC] bg-white px-4 text-center text-sm text-[#82916C]">
    {message}
  </div>
);

const AdminOverviewPage = () => {
  const [data, setData] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchOverview = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const result = await adminService.getOverview();
      setData(result);
    } catch (error: unknown) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not load admin overview",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void fetchOverview();
  }, [fetchOverview]);

  const stats = data
    ? [
        {
          label: "Total Users",
          value: data.totalUsers.toLocaleString(),
          note: "Registered accounts",
          icon: Users,
        },
        {
          label: "Total Operators",
          value: data.totalOperators.toLocaleString(),
          note: `${data.waitingForVerification} awaiting verification`,
          icon: Sprout,
        },
        {
          label: "Total Batches",
          value: data.totalBatches.toLocaleString(),
          note: "All harvest batches",
          icon: Package,
        },
        {
          label: "Total Revenue",
          value: money(data.totalRevenue),
          note: "Verified payments only",
          icon: Wallet,
        },
      ]
    : [];

  const totalOrders =
    data?.ordersByStatus.reduce((sum, item) => sum + item.count, 0) ?? 0;

  const totalBatches =
    data?.batchesByStatus.reduce((sum, item) => sum + item.count, 0) ?? 0;

  const categoryRevenue = [...(data?.revenueByCategory ?? [])].sort(
    (a, b) => b.revenue - a.revenue,
  );

  const totalCategoryRevenue = categoryRevenue.reduce(
    (sum, item) => sum + item.revenue,
    0,
  );

  const topCategory = categoryRevenue[0];

  const quickActions = [
    {
      label: "Manage Users",
      description: "Review accounts and operators",
      href: "/dashboard/admin/users",
      icon: Users,
    },
    {
      label: "Manage Batches",
      description: "Monitor harvest listings",
      href: "/dashboard/admin/batches",
      icon: Package,
    },
    {
      label: "Manage Crops",
      description: "Manage crop categories",
      href: "/dashboard/admin/crops",
      icon: Leaf,
    },
    {
      label: "Transactions",
      description: "Review payment records",
      href: "/dashboard/admin/transactions",
      icon: CreditCard,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-7">
      {/* Header */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <LayoutDashboard size={16} className="text-[#719E03]" />
            <p className="text-sm font-semibold text-[#719E03]">
              Platform Management
            </p>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#264C00] sm:text-3xl">
            Admin Overview
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#718064]">
            Monitor marketplace performance, orders, harvest batches and
            platform revenue from one place.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void fetchOverview(true)}
          disabled={refreshing || loading}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#DCE6CC] bg-white px-4 text-sm font-semibold text-[#4F7602] shadow-sm transition hover:bg-[#F7FAF0] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
          {refreshing ? "Refreshing..." : "Refresh Overview"}
        </button>
      </section>

      {loading ? (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-36 animate-pulse rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0]"
              />
            ))}
          </div>
          <div className="grid gap-6 xl:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-80 animate-pulse rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0]"
              />
            ))}
          </div>
        </>
      ) : !data ? (
        <div className="rounded-2xl border border-red-100 bg-red-50 p-6">
          <p className="font-semibold text-red-700">
            Unable to load overview data.
          </p>
          <p className="mt-1 text-sm text-red-600">
            Please try refreshing the dashboard.
          </p>
          <button
            onClick={() => void fetchOverview(true)}
            className="mt-4 rounded-lg bg-[#4F7602] px-4 py-2 text-sm font-semibold text-white"
          >
            Try Again
          </button>
        </div>
      ) : (
        <>
          {/* Main Statistics */}
          <section>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map(({ label, value, note, icon: Icon }) => (
                <article
                  key={label}
                  className="group rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-[#68765A]">
                      {label}
                    </p>

                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white shadow-sm">
                      <Icon size={21} />
                    </div>
                  </div>

                  <p className="mt-5 break-words text-2xl font-bold tracking-tight text-[#264C00]">
                    {value}
                  </p>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#82916C]">
                    {note}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Order and Batch Analytics */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {/* Orders by Status */}
            <Panel
              title="Orders by Status"
              description="Distribution of customer orders across all statuses."
              action={
                <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#4F7602]">
                  {totalOrders.toLocaleString()} Orders
                </span>
              }
            >
              {totalOrders > 0 ? (
                <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-2">
                  <div className="h-[230px] min-w-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={data.ordersByStatus}
                          dataKey="count"
                          nameKey="status"
                          cx="50%"
                          cy="50%"
                          innerRadius={62}
                          outerRadius={88}
                          paddingAngle={3}
                          stroke="none"
                        >
                          {data.ordersByStatus.map((item) => (
                            <Cell
                              key={item.status}
                              fill={orderStatusConfig[item.status].color}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value) => [
                            Number(value).toLocaleString(),
                            "Orders",
                          ]}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="space-y-3">
                    {data.ordersByStatus.map((item) => {
                      const config = orderStatusConfig[item.status];
                      const Icon = orderIcons[item.status];
                      const percentage = (item.count / totalOrders) * 100;

                      return (
                        <div key={item.status}>
                          <div className="mb-1.5 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <Icon size={15} style={{ color: config.color }} />
                              <span className="text-sm font-medium text-[#68765A]">
                                {config.label}
                              </span>
                            </div>
                            <span className="text-sm font-bold text-[#264C00]">
                              {item.count}
                            </span>
                          </div>

                          <div className="h-1.5 overflow-hidden rounded-full bg-white">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{
                                width: `${percentage}%`,
                                backgroundColor: config.color,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <EmptyState message="No order records available yet." />
              )}
            </Panel>

            {/* Batches by Status */}
            <Panel
              title="Batches by Status"
              description="Current distribution of all harvest batches."
              action={
                <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#4F7602]">
                  {totalBatches.toLocaleString()} Batches
                </span>
              }
            >
              {totalBatches > 0 ? (
                <div className="space-y-5 rounded-xl border border-[#E8EEDF] bg-white p-5">
                  {data.batchesByStatus.map((item) => {
                    const config = batchStatusConfig[item.status];
                    const percentage = (item.count / totalBatches) * 100;

                    return (
                      <div key={item.status}>
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <span
                              className="size-2.5 rounded-full"
                              style={{
                                backgroundColor: config.color,
                              }}
                            />
                            <span className="text-sm font-medium text-[#68765A]">
                              {config.label}
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-xs text-[#82916C]">
                              {percentage.toFixed(1)}%
                            </span>
                            <span className="min-w-8 text-right text-sm font-bold text-[#264C00]">
                              {item.count}
                            </span>
                          </div>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-[#F0F3EA]">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${percentage}%`,
                              backgroundColor: config.color,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <EmptyState message="No batch records available yet." />
              )}
            </Panel>
          </div>

          {/* Revenue by Category + Insights */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            {/* Revenue by Category Chart */}
            <Panel
              title="Revenue by Crop Category"
              description="Revenue contribution from each agricultural category."
              className="xl:col-span-2"
              action={
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#4F7602]">
                  <ShieldCheck size={14} />
                  Valid Payments
                </span>
              }
            >
              {categoryRevenue.length > 0 ? (
                <div className="rounded-xl border border-[#E8EEDF] bg-white p-3 pt-5 sm:p-5">
                  <div className="h-[320px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={categoryRevenue}
                        margin={{ top: 10, right: 15, left: 5, bottom: 10 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#E8EEDF"
                        />
                        <XAxis
                          dataKey="category"
                          tick={{ fill: "#68765A", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                          interval={0}
                        />
                        <YAxis
                          tickFormatter={(value) => compactMoney(Number(value))}
                          tick={{ fill: "#82916C", fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                          width={65}
                        />
                        <Tooltip
                          formatter={(value) => [
                            money(Number(value)),
                            "Revenue",
                          ]}
                          contentStyle={{
                            borderRadius: 12,
                            border: "1px solid #E4EAD8",
                          }}
                        />
                        <Bar
                          dataKey="revenue"
                          name="Revenue"
                          fill="#719E03"
                          radius={[7, 7, 0, 0]}
                          maxBarSize={55}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              ) : (
                <EmptyState message="No valid payment data available yet." />
              )}
            </Panel>

            {/* Category Revenue Insights */}
            <Panel
              title="Category Insights"
              description="A closer look at category performance."
            >
              {categoryRevenue.length > 0 ? (
                <div className="space-y-5">
                  {/* Total Category Revenue */}
                  <div className="rounded-xl border border-[#E8EEDF] bg-white p-4">
                    <p className="text-xs font-medium text-[#82916C]">
                      Total Category Revenue
                    </p>
                    <p className="mt-2 text-2xl font-bold text-[#264C00]">
                      {money(totalCategoryRevenue)}
                    </p>
                    <p className="mt-1 text-xs text-[#82916C]">
                      Across {categoryRevenue.length} crop categories
                    </p>
                  </div>

                  {/* Top Performing Category */}
                  {topCategory && (
                    <div className="rounded-xl border border-[#DCE8C3] bg-white p-4">
                      <div className="flex items-center gap-2">
                        <div className="flex size-9 items-center justify-center rounded-lg bg-[#F0F5E7] text-[#5A8203]">
                          <TrendingUp size={18} />
                        </div>
                        <p className="text-xs font-semibold text-[#68765A]">
                          Top Performing Category
                        </p>
                      </div>

                      <h3 className="mt-3 text-lg font-bold text-[#264C00]">
                        {topCategory.category}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#4F7602]">
                        {money(topCategory.revenue)}
                      </p>
                      <p className="mt-1 text-xs text-[#82916C]">
                        {(
                          (topCategory.revenue / totalCategoryRevenue) *
                          100
                        ).toFixed(1)}
                        % of category revenue
                      </p>
                    </div>
                  )}

                  {/* Category Breakdown */}
                  <div>
                    <h3 className="mb-3 text-sm font-bold text-[#264C00]">
                      Category Breakdown
                    </h3>

                    <div className="space-y-3">
                      {categoryRevenue.slice(0, 5).map((item, index) => {
                        const percentage =
                          (item.revenue / totalCategoryRevenue) * 100;

                        return (
                          <div key={item.category}>
                            <div className="mb-1.5 flex items-center justify-between gap-2">
                              <span className="truncate text-xs font-medium text-[#68765A]">
                                {item.category}
                              </span>
                              <span className="shrink-0 text-xs font-semibold text-[#264C00]">
                                {percentage.toFixed(1)}%
                              </span>
                            </div>

                            <div className="h-1.5 overflow-hidden rounded-full bg-[#EAF0DF]">
                              <div
                                className="h-full rounded-full"
                                style={{
                                  width: `${percentage}%`,
                                  backgroundColor:
                                    chartColors[index % chartColors.length],
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <EmptyState message="Category insights will appear when revenue data is available." />
              )}
            </Panel>
          </div>

          {/* Monthly Revenue and Top Farmers */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
            {/* Monthly Revenue */}
            <Panel
              title="Monthly Revenue"
              description="Monthly revenue from valid payment records."
              className="xl:col-span-3"
            >
              {data.monthlyRevenue.length > 0 ? (
                <div className="rounded-xl border border-[#E8EEDF] bg-white p-3 pt-5 sm:p-5">
                  <div className="h-[310px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={data.monthlyRevenue.map((item) => ({
                          ...item,
                          monthLabel: formatMonth(item.month),
                        }))}
                        margin={{
                          top: 10,
                          right: 15,
                          left: 5,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#E8EEDF"
                        />
                        <XAxis
                          dataKey="monthLabel"
                          tick={{
                            fill: "#68765A",
                            fontSize: 11,
                          }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          tickFormatter={(value) => compactMoney(Number(value))}
                          tick={{
                            fill: "#82916C",
                            fontSize: 11,
                          }}
                          axisLine={false}
                          tickLine={false}
                          width={65}
                        />
                        <Tooltip
                          formatter={(value) => [
                            money(Number(value)),
                            "Revenue",
                          ]}
                          contentStyle={{
                            borderRadius: 12,
                            border: "1px solid #E4EAD8",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="revenue"
                          name="Revenue"
                          stroke="#719E03"
                          strokeWidth={3}
                          dot={{
                            r: 4,
                            fill: "#719E03",
                            strokeWidth: 2,
                            stroke: "#FFFFFF",
                          }}
                          activeDot={{ r: 6 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              ) : (
                <EmptyState message="Monthly revenue data is not available yet." />
              )}
            </Panel>

            {/* Top Farmers */}
            <Panel
              title="Top Farmers"
              description="Highest revenue-generating operators."
              className="xl:col-span-2"
              action={<TrendingUp size={19} className="text-[#719E03]" />}
            >
              {data.topFarmersByRevenue.length > 0 ? (
                <div className="space-y-3">
                  {data.topFarmersByRevenue.map((farmer, index) => (
                    <div
                      key={farmer.operatorEmail}
                      className="flex items-center gap-3 rounded-xl border border-[#E8EEDF] bg-white p-3 transition hover:border-[#C9D9A9]"
                    >
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#F0F5E7] text-sm font-bold text-[#4F7602]">
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#264C00]">
                          {farmer.operatorName}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#82916C]">
                          {farmer.operatorEmail}
                        </p>
                        <p className="mt-1 text-xs text-[#68765A]">
                          {farmer.validPayments} valid payments
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-sm font-bold text-[#4F7602]">
                          {money(farmer.revenue)}
                        </p>
                        <p className="mt-0.5 text-[10px] text-[#82916C]">
                          Revenue
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState message="No farmer revenue records available yet." />
              )}
            </Panel>
          </div>

          {/* Operator Verification */}
          <Panel
            title="Operator Verification"
            description="Keep track of operators waiting for account verification."
            action={
              <Link
                href="/dashboard/admin/users"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#4F7602] transition hover:text-[#264C00]"
              >
                Manage Users
                <ArrowUpRight size={15} />
              </Link>
            }
          >
            <div className="flex flex-col gap-4 rounded-xl border border-[#E8EEDF] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF7E6] text-[#B7791F]">
                  <UserCheck size={23} />
                </div>

                <div>
                  <p className="font-semibold text-[#264C00]">
                    Pending Operator Verifications
                  </p>
                  <p className="mt-1 text-sm text-[#82916C]">
                    Operators waiting for admin approval.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <p className="text-2xl font-bold text-[#264C00]">
                  {data.waitingForVerification.toLocaleString()}
                </p>

                <Link
                  href="/dashboard/admin/users"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#719E03] to-[#4F7602] px-4 text-sm font-semibold text-white transition hover:brightness-105"
                >
                  Review
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </Panel>

          {/* Quick Actions */}
          <section>
            <div className="mb-4">
              <h2 className="text-lg font-bold text-[#264C00]">
                Quick Actions
              </h2>
              <p className="mt-1 text-sm text-[#82916C]">
                Navigate to important platform management sections.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {quickActions.map(({ label, description, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  className="group flex items-center gap-4 rounded-2xl border border-[#E4EAD8] bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#B8CC91] hover:shadow-sm"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white">
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#264C00]">{label}</p>
                    <p className="mt-1 text-xs text-[#82916C]">{description}</p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-[#A3BD56] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4F7602]"
                  />
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default AdminOverviewPage;
