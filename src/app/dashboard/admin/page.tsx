"use client";

import { useEffect, useState } from "react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip,
} from "recharts";
import { Users, Sprout, Package, Wallet, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { adminService } from "@/services/admin.service";
import type { AdminOverview } from "@/types/admin.types";

const money = (value: number) =>
  new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT", maximumFractionDigits: 0 }).format(value);

export default function AdminOverviewPage() {
  const [data, setData] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getOverview()
      .then(setData)
      .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Could not load admin overview"))
      .finally(() => setLoading(false));
  }, []);

  const cards = data ? [
    { label: "Total Users", value: data.totalUsers.toLocaleString(), icon: Users, note: "Registered accounts" },
    { label: "Total Operators", value: data.totalOperators.toLocaleString(), icon: Sprout, note: `${data.waitingForVerification} waiting for verification` },
    { label: "Total Batches", value: data.totalBatches.toLocaleString(), icon: Package, note: "All harvest batches" },
    { label: "Total Revenue", value: money(data.totalRevenue), icon: Wallet, note: "Valid payments only" },
  ] : [];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-7">
      <div>
        <p className="text-sm font-medium text-[#719E03]">Platform management</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#264C00] sm:text-3xl">Admin Overview</h1>
        <p className="mt-2 text-sm text-[#718064]">Monitor marketplace activity, operators and verified revenue.</p>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-32 animate-pulse rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0]" />)}
        </div>
      ) : data ? (
        <>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map(({ label, value, icon: Icon, note }) => (
              <article key={label} className="rounded-2xl border border-[#E4EAD8] bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#68765A]">{label}</span>
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#F0F5E7] text-[#5A8203]"><Icon size={20} /></span>
                </div>
                <p className="mt-4 break-words text-2xl font-bold text-[#264C00]">{value}</p>
                <p className="mt-1 text-xs text-[#82916C]">{note}</p>
              </article>
            ))}
          </section>

          <section className="rounded-2xl border border-[#E4EAD8] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#264C00]">Revenue by crop category</h2>
                <p className="mt-1 text-sm text-[#82916C]">Aggregation of successful payment records (BDT).</p>
              </div>
              <span className="rounded-full bg-[#F0F5E7] px-3 py-1 text-xs font-semibold text-[#4F7602]"><ShieldCheck size={14} className="mr-1 inline" /> Valid payments</span>
            </div>
            {data.revenueByCategory.length ? (
              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.revenueByCategory} margin={{ top: 8, right: 12, left: 4, bottom: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E8EEDF" />
                    <XAxis dataKey="category" tick={{ fill: "#68765A", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#82916C", fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip formatter={(value) => money(Number(value))} />
                    <Bar dataKey="revenue" name="Revenue" fill="#719E03" radius={[7, 7, 0, 0]} maxBarSize={56} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="flex h-64 items-center justify-center rounded-xl bg-[#F7FAF0] text-sm text-[#82916C]">No valid payment data available for the chart yet.</div>
            )}
          </section>
        </>
      ) : (
        <div className="rounded-2xl border border-red-100 bg-red-50 p-5 text-sm text-red-700">Unable to load overview data. Please refresh the page.</div>
      )}
    </div>
  );
}
