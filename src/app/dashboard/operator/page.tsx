"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  CircleAlert,
  PackageCheck,
  Plus,
  Sprout,
  Wallet,
  Weight,
  Eye,
  ChartNoAxesCombined,
  ClipboardList,
  RefreshCw,
  TrendingUp,
  ShoppingBasket,
  CalendarDays,
  Leaf,
  MapPin,
} from "lucide-react";
import {
  ResponsiveContainer,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  LineChart,
  Line,
  BarChart,
  Bar,
} from "recharts";
import { toast } from "sonner";

import { operatorService } from "@/services/operator.service";
import type { OperatorProfile, OperatorStats } from "@/types/operator.types";
import type { Batch } from "@/types/batch.types";

const initialStats: OperatorStats = {
  totalBatches: 0,
  openBatches: 0,
  totalKgSold: 0,
  totalRevenue: 0,
  monthlyRevenue: [],
  revenueByCategory: [],
};

const formatMoney = (value: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(value);

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const formatMonth = (value: string) => {
  const [year, month] = value.split("-");
  return new Date(Number(year), Number(month) - 1).toLocaleDateString("en-US", {
    month: "short",
    year: "2-digit",
  });
};

export default function OperatorDashboardPage() {
  const [profile, setProfile] = useState<OperatorProfile | null>(null);
  const [stats, setStats] = useState(initialStats);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const [user, overview, myBatches] = await Promise.all([
        operatorService.getMyProfile(),
        operatorService.getStats(),
        operatorService.getMyBatches(),
      ]);

      setProfile(user);
      setStats({
        ...initialStats,
        ...overview,
        monthlyRevenue: overview.monthlyRevenue ?? [],
        revenueByCategory: overview.revenueByCategory ?? [],
      });
      setBatches(myBatches);
      setError("");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Unable to load dashboard";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const recentBatches = batches.slice(0, 5);

  const openBatchList = batches.filter(
    (batch) => batch.status === "open" && batch.availableKg > 0,
  );

  const recentAvailableKg = recentBatches.reduce(
    (sum, batch) => sum + batch.availableKg,
    0,
  );

  const recentSoldKg = recentBatches.reduce(
    (sum, batch) => sum + Math.max(0, batch.totalKg - batch.availableKg),
    0,
  );

  const statCards = [
    {
      label: "Total Batches",
      value: stats.totalBatches.toLocaleString(),
      note: "All batches created",
      icon: Boxes,
    },
    {
      label: "Open Batches",
      value: stats.openBatches.toLocaleString(),
      note: "Currently available",
      icon: PackageCheck,
    },
    {
      label: "Total Kg Sold",
      value: `${stats.totalKgSold.toLocaleString()} kg`,
      note: "Total sold quantity",
      icon: Weight,
    },
    {
      label: "Total Revenue",
      value: formatMoney(stats.totalRevenue),
      note: "Valid payments only",
      icon: Wallet,
    },
  ];

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-[1600px] space-y-7">
        <div className="h-28 animate-pulse rounded-2xl bg-[#F7FAF0]" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-36 animate-pulse rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0]"
            />
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <div className="h-80 animate-pulse rounded-2xl bg-[#F7FAF0]" />
          <div className="h-80 animate-pulse rounded-2xl bg-[#F7FAF0]" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-7">
      {/* Header */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Sprout size={16} className="text-[#719E03]" />
            <p className="text-sm font-semibold text-[#719E03]">
              Operator Workspace
            </p>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#264C00] sm:text-3xl">
            Welcome back{profile?.name ? `, ${profile.name}` : ""}!
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#82916C]">
            Manage your harvest batches and track your marketplace performance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => void loadDashboard(true)}
            disabled={refreshing}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#DCE6CC] bg-white px-4 text-sm font-semibold text-[#4F7602] shadow-sm transition hover:bg-[#F7FAF0] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>

          {profile?.isVerified && (
            <Link
              href="/dashboard/operator/add-batch"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#719E03] to-[#4F7602] px-5 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
            >
              <Plus size={18} />
              Add New Batch
            </Link>
          )}
        </div>
      </section>

      {/* Verification Banner */}
      {profile && !profile.isVerified && (
        <section className="flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:p-6">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <CircleAlert size={23} />
          </span>

          <div>
            <h3 className="font-bold text-amber-900">
              Operator Verification Pending
            </h3>
            <p className="mt-1 text-sm leading-6 text-amber-800">
              Your operator account is waiting for admin verification. You can
              review your dashboard, but creating or managing batches is
              available after your account is verified.
            </p>
          </div>
        </section>
      )}

      {/* Verified Status */}
      {profile?.isVerified && (
        <section className="flex items-center gap-3 rounded-2xl border border-[#DCE8C8] bg-[#F7FAF0] p-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF3D7] text-[#5A8203]">
            <BadgeCheck size={22} />
          </span>

          <div>
            <p className="text-sm font-semibold text-[#426900]">
              Your operator account is verified
            </p>
            <p className="mt-0.5 text-xs text-[#82916C]">
              You can publish and manage your harvest batches.
            </p>
          </div>
        </section>
      )}

      {/* Error State */}
      {error && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{error}</span>
          <button
            onClick={() => void loadDashboard(true)}
            className="font-semibold underline underline-offset-2"
          >
            Try again
          </button>
        </div>
      )}

      {/* Overview Statistics */}
      <section>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map(({ label, value, note, icon: Icon }) => (
            <article
              key={label}
              className="group rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md hover:shadow-[#264C00]/5"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-[#68765A]">{label}</p>

                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white shadow-sm">
                  <Icon size={21} />
                </div>
              </div>

              <p className="mt-5 break-words text-2xl font-bold tracking-tight text-[#264C00]">
                {value}
              </p>

              <p className="mt-1.5 text-xs text-[#82916C]">{note}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Revenue Analytics */}
      <section>
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {/* Monthly Revenue */}
          <div className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 sm:p-6">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#264C00]">
                  Monthly Revenue
                </h3>
                <p className="mt-1 text-xs text-[#82916C]">
                  Valid payment earnings over the last 6 months.
                </p>
              </div>

              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#5A8203]">
                <TrendingUp size={21} />
              </span>
            </div>

            {stats.monthlyRevenue.length === 0 ? (
              <div className="flex h-[280px] flex-col items-center justify-center rounded-xl border border-dashed border-[#DCE8C9] bg-white text-center">
                <ChartNoAxesCombined size={34} className="text-[#A3BD56]" />
                <p className="mt-3 text-sm font-semibold text-[#536342]">
                  No revenue data yet
                </p>
                <p className="mt-1 text-xs text-[#82916C]">
                  Monthly earnings will appear after successful payments.
                </p>
              </div>
            ) : (
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={stats.monthlyRevenue.map((item) => ({
                      ...item,
                      monthLabel: formatMonth(item.month),
                    }))}
                    margin={{ top: 10, right: 12, left: 4, bottom: 4 }}
                  >
                    <CartesianGrid
                      stroke="#E4EAD8"
                      strokeDasharray="4 4"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="monthLabel"
                      tick={{ fill: "#82916C", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tickFormatter={(value) =>
                        `${(Number(value) / 1000).toFixed(0)}k`
                      }
                      tick={{ fill: "#82916C", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      width={42}
                    />
                    <Tooltip
                      formatter={(value) => formatMoney(Number(value ?? 0))}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #E4EAD8",
                        fontSize: "12px",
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
            )}

            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E4EAD8] bg-white p-4">
              <div>
                <p className="text-xs text-[#82916C]">Total Lifetime Revenue</p>
                <p className="mt-1 text-lg font-bold text-[#264C00]">
                  {formatMoney(stats.totalRevenue)}
                </p>
              </div>
              <Wallet size={22} className="text-[#719E03]" />
            </div>
          </div>

          {/* Revenue by Crop Category */}
          <div className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 sm:p-6">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#264C00]">
                  Revenue by Crop Category
                </h3>
                <p className="mt-1 text-xs text-[#82916C]">
                  Earnings grouped by your crop categories.
                </p>
              </div>

              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#5A8203]">
                <Leaf size={21} />
              </span>
            </div>

            {stats.revenueByCategory.length === 0 ? (
              <div className="flex h-[280px] flex-col items-center justify-center rounded-xl border border-dashed border-[#DCE8C9] bg-white text-center">
                <Leaf size={34} className="text-[#A3BD56]" />
                <p className="mt-3 text-sm font-semibold text-[#536342]">
                  No category revenue yet
                </p>
                <p className="mt-1 text-xs text-[#82916C]">
                  Category performance will appear after successful payments.
                </p>
              </div>
            ) : (
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={stats.revenueByCategory}
                    layout="vertical"
                    margin={{ top: 4, right: 12, left: 8, bottom: 4 }}
                  >
                    <CartesianGrid
                      stroke="#E4EAD8"
                      strokeDasharray="4 4"
                      horizontal={false}
                    />
                    <XAxis
                      type="number"
                      tickFormatter={(value) =>
                        `${(Number(value) / 1000).toFixed(0)}k`
                      }
                      tick={{ fill: "#82916C", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      type="category"
                      dataKey="category"
                      width={95}
                      tick={{ fill: "#68765A", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      formatter={(value) => formatMoney(Number(value ?? 0))}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #E4EAD8",
                        fontSize: "12px",
                      }}
                    />
                    <Bar
                      dataKey="revenue"
                      name="Revenue"
                      fill="#719E03"
                      radius={[0, 6, 6, 0]}
                      barSize={22}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}

            {stats.revenueByCategory.length > 0 && (
              <div className="mt-4 space-y-2 rounded-xl border border-[#E4EAD8] bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-[#82916C]">
                    Top Performing Category
                  </span>
                  <span className="text-sm font-bold text-[#4F7602]">
                    {stats.revenueByCategory[0].category}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-[#82916C]">
                    Category Revenue
                  </span>
                  <span className="text-sm font-bold text-[#264C00]">
                    {formatMoney(stats.revenueByCategory[0].revenue)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Batch Performance and Account Overview */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Batch Performance */}
        <div className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 sm:p-6 xl:col-span-2">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#264C00]">
                Batch Performance
              </h2>
              <p className="mt-1 text-sm text-[#82916C]">
                Sales and availability across your recent batches.
              </p>
            </div>

            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#5A8203]">
              <ChartNoAxesCombined size={21} />
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E4EAD8] bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#82916C]">Recent Sold Quantity</p>
                <PackageCheck size={19} className="text-[#719E03]" />
              </div>

              <h3 className="mt-3 text-2xl font-bold text-[#264C00]">
                {recentSoldKg.toLocaleString()} kg
              </h3>

              <p className="mt-1 text-xs text-[#82916C]">
                Across latest {recentBatches.length} batches
              </p>
            </div>

            <div className="rounded-xl border border-[#E4EAD8] bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#82916C]">Recent Available</p>
                <Weight size={19} className="text-[#719E03]" />
              </div>

              <h3 className="mt-3 text-2xl font-bold text-[#264C00]">
                {recentAvailableKg.toLocaleString()} kg
              </h3>

              <p className="mt-1 text-xs text-[#82916C]">
                Remaining across recent batches
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-[#E4EAD8] bg-white p-5">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-[#264C00]">
                  Recent Batch Progress
                </h3>
                <p className="mt-1 text-xs text-[#82916C]">
                  Sales progress of your latest listings.
                </p>
              </div>

              <span className="shrink-0 rounded-full bg-[#F0F5E7] px-3 py-1 text-xs font-semibold text-[#4F7602]">
                {recentBatches.length} Batches
              </span>
            </div>

            {recentBatches.length === 0 ? (
              <div className="py-8 text-center">
                <ShoppingBasket size={30} className="mx-auto text-[#A3BD56]" />
                <p className="mt-3 text-sm text-[#82916C]">
                  Batch progress will appear here after you create a batch.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {recentBatches.slice(0, 4).map((batch) => {
                  const sold = Math.max(0, batch.totalKg - batch.availableKg);

                  const progress =
                    batch.totalKg > 0
                      ? Math.min(100, Math.max(0, (sold / batch.totalKg) * 100))
                      : 0;

                  return (
                    <div key={batch._id}>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <p className="min-w-0 truncate text-sm font-semibold text-[#264C00]">
                          {batch.title}
                        </p>

                        <span className="shrink-0 text-xs font-semibold text-[#4F7602]">
                          {Math.round(progress)}%
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-[#EAF0DF]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#83B50B] to-[#4F7602] transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <p className="mt-2 text-xs text-[#82916C]">
                        {sold.toLocaleString()} kg sold of{" "}
                        {batch.totalKg.toLocaleString()} kg
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Account Overview */}
        <div className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-[#264C00]">
              Account Overview
            </h2>
            <p className="mt-1 text-sm text-[#82916C]">
              Your operator account at a glance.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-xl border border-[#E4EAD8] bg-white p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF3D7] text-[#5A8203]">
                <Boxes size={20} />
              </span>

              <div className="min-w-0">
                <p className="text-xs text-[#82916C]">Total Batches</p>
                <p className="mt-1 text-lg font-bold text-[#264C00]">
                  {stats.totalBatches.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#E4EAD8] bg-white p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF3D7] text-[#5A8203]">
                <PackageCheck size={20} />
              </span>

              <div className="min-w-0">
                <p className="text-xs text-[#82916C]">Open Batches</p>
                <p className="mt-1 text-lg font-bold text-[#264C00]">
                  {stats.openBatches.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#E4EAD8] bg-white p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF3D7] text-[#5A8203]">
                <Wallet size={20} />
              </span>

              <div className="min-w-0">
                <p className="text-xs text-[#82916C]">Total Revenue</p>
                <p className="mt-1 break-words text-lg font-bold text-[#264C00]">
                  {formatMoney(stats.totalRevenue)}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] p-5 text-white">
            <TrendingUp size={24} />

            <h3 className="mt-3 font-semibold">Growing Together!</h3>

            <p className="mt-2 text-xs leading-5 text-white/85">
              Keep your harvest listings updated and help customers discover
              fresh produce directly from your farm.
            </p>

            {profile?.isVerified && (
              <Link
                href="/dashboard/operator/add-batch"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:gap-3"
              >
                Add a Batch <ArrowRight size={15} />
              </Link>
            )}
          </div>
        </div>
      </section>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Open Batches */}
        <section className="lg:col-span-2 rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#264C00]">Open Batches</h2>
              <p className="mt-1 text-sm text-[#82916C]">
                Your currently available harvest listings.
              </p>
            </div>

            <span className="rounded-full bg-[#EAF3D7] px-3 py-1.5 text-xs font-semibold text-[#4F7602]">
              {openBatchList.length} Available
            </span>
          </div>

          {openBatchList.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#DCE8C9] bg-white px-5 py-12 text-center">
              <PackageCheck size={34} className="mx-auto text-[#A3BD56]" />

              <p className="mt-3 font-semibold text-[#264C00]">
                No open batches available
              </p>

              <p className="mt-1 text-sm text-[#82916C]">
                Your available harvest listings will appear here.
              </p>

              {profile?.isVerified && (
                <Link
                  href="/dashboard/operator/add-batch"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#719E03] to-[#4F7602] px-4 py-2.5 text-sm font-semibold text-white transition hover:shadow-md"
                >
                  <Plus size={16} />
                  Create New Batch
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              {openBatchList.map((batch) => {
                const sold = Math.max(0, batch.totalKg - batch.availableKg);

                return (
                  <article
                    key={batch._id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-[#E4EAD8] bg-white p-4 transition duration-200 hover:border-[#B9CE8C] hover:shadow-sm sm:flex-row sm:items-center"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={batch.image}
                        alt={batch.cropName}
                        className="size-14 shrink-0 rounded-xl border border-[#E4EAD8] object-cover"
                      />

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#264C00]">
                          {batch.title}
                        </p>

                        <p className="mt-1 text-xs text-[#82916C]">
                          {batch.cropName} · {batch.category}
                        </p>

                        <p className="mt-1 text-xs text-[#82916C]">
                          Harvest {formatDate(batch.harvestDate)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                      <div className="sm:text-right">
                        <p className="text-sm font-semibold text-[#536342]">
                          {sold.toLocaleString()} /{" "}
                          {batch.totalKg.toLocaleString()} kg sold
                        </p>

                        <p className="mt-1 text-xs text-[#82916C]">
                          {batch.availableKg.toLocaleString()} kg available
                        </p>
                      </div>

                      <span className="rounded-full bg-[#EAF3D7] px-3 py-1.5 text-xs font-semibold capitalize text-[#4F7602]">
                        {batch.status}
                      </span>

                      <Link
                        href="/dashboard/operator/my-batches"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4EAD8] px-3 py-2 text-xs font-semibold text-[#5A8203] transition hover:border-[#719E03] hover:bg-[#F7FAF0]"
                      >
                        <Eye size={14} />
                        View
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Quick Actions */}
        {profile?.isVerified && (
          <section className="lg:col-span-1 flex flex-col rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 sm:p-6">
            <div className="mb-6">
              <div className="mb-2 flex items-center gap-2">
                <span className="h-5 w-1 rounded-full bg-[#719E03]" />
                <h2 className="text-lg font-bold text-[#264C00]">
                  Quick Actions
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[#82916C]">
                Shortcuts to manage your harvest activities.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                href="/dashboard/operator/add-batch"
                className="group flex items-center gap-4 rounded-xl border border-[#E4EAD8] bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B9CE8C] hover:shadow-md"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#83B50B] to-[#426900] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <Plus size={23} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-[#264C00]">
                    Create New Batch
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#82916C]">
                    Publish a fresh harvest listing
                  </span>
                </span>

                <ArrowRight
                  size={19}
                  className="shrink-0 text-[#719E03] transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/dashboard/operator/my-batches"
                className="group flex items-center gap-4 rounded-xl border border-[#E4EAD8] bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B9CE8C] hover:shadow-md"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#5A8203] to-[#264C00] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <ClipboardList size={22} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-[#264C00]">
                    Manage My Batches
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#82916C]">
                    View and update your listings
                  </span>
                </span>

                <ArrowRight
                  size={19}
                  className="shrink-0 text-[#719E03] transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="mt-auto pt-6">
              <div className="flex items-center gap-2 rounded-xl border border-[#E4EAD8] bg-white/70 px-3 py-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#EDF4DF] text-[#5A8203]">
                  <Leaf size={17} />
                </span>
                <p className="text-xs leading-relaxed text-[#68765A]">
                  Keep your harvest listings updated for better visibility.
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
