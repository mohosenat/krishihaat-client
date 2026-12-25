"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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
} from "lucide-react";
import { operatorService } from "@/services/operator.service";
import type { OperatorProfile, OperatorStats } from "@/types/operator.types";
import type { Batch } from "@/types/batch.types";

const initialStats: OperatorStats = {
  totalBatches: 0,
  openBatches: 0,
  totalKgSold: 0,
  totalRevenue: 0,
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

export default function OperatorDashboardPage() {
  const [profile, setProfile] = useState<OperatorProfile | null>(null);
  const [stats, setStats] = useState(initialStats);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      operatorService.getMyProfile(),
      operatorService.getStats(),
      operatorService.getMyBatches(),
    ])
      .then(([user, overview, myBatches]) => {
        setProfile(user);
        setStats(overview);
        setBatches(myBatches.slice(0, 5));
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Unable to load dashboard");
      })
      .finally(() => setLoading(false));
  }, []);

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
      note: "Paid and active orders",
      icon: Weight,
    },
    {
      label: "Total Revenue",
      value: formatMoney(stats.totalRevenue),
      note: "Valid payments",
      icon: Wallet,
    },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-24 animate-pulse rounded-2xl bg-[#F0F4E8]" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((item) => (
            <div key={item.label} className="h-36 animate-pulse rounded-2xl bg-[#F0F4E8]" />
          ))}
        </div>
        <div className="h-64 animate-pulse rounded-2xl bg-[#F0F4E8]" />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-8">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-semibold text-[#719E03]">
            Operator workspace
          </p>
          <h2 className="text-2xl font-bold text-[#264C00] sm:text-3xl">
            Welcome back{profile?.name ? `, ${profile.name}` : ""}!
          </h2>
          <p className="mt-2 text-sm text-[#68765A]">
            Track your harvest batches, orders, and earnings.
          </p>
        </div>
        {profile?.isVerified && (
          <Link
            href="/dashboard/operator/add-batch"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-gradient-to-r from-[#4F7602] to-[#719E03] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <Plus size={18} />
            Add New Batch
          </Link>
        )}
      </section>

      {!profile?.isVerified && (
        <section className="flex gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <CircleAlert size={23} />
          </span>
          <div>
            <h3 className="font-bold text-amber-900">Verification pending</h3>
            <p className="mt-1 text-sm leading-6 text-amber-800">
              Your operator account is waiting for admin verification. You can
              review your dashboard, but creating or managing batches is
              available after your account is verified.
            </p>
          </div>
        </section>
      )}

      {profile?.isVerified && (
        <section className="flex items-center gap-3 rounded-2xl border border-[#DCE8C8] bg-[#F7FAF0] p-4">
          <BadgeCheck className="shrink-0 text-[#5A8203]" size={22} />
          <p className="text-sm font-medium text-[#426900]">
            Your operator account is verified. You can publish and manage harvest batches.
          </p>
        </section>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <section>
        <div className="mb-5">
          <h3 className="text-lg font-bold text-[#264C00]">Your Overview</h3>
          <p className="mt-1 text-sm text-[#82916C]">
            A summary of your marketplace activity.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <article
                key={stat.label}
                className="rounded-2xl border border-[#E4EAD8] bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-[#EAF3D7] text-[#4F7602]">
                    <Icon size={22} />
                  </span>
                  <Sprout size={17} className="text-[#A9BF82]" />
                </div>
                <p className="mt-5 text-sm font-medium text-[#68765A]">{stat.label}</p>
                <p className="mt-1 break-words text-2xl font-bold text-[#264C00]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[#82916C]">{stat.note}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#E4EAD8] bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-[#E4EAD8] px-5 py-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-[#264C00]">Recent Batches</h3>
            <p className="mt-1 text-sm text-[#82916C]">Your latest harvest listings.</p>
          </div>
          <Link
            href="/dashboard/operator/my-batches"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#5A8203] hover:text-[#264C00]"
          >
            View all batches <ArrowRight size={16} />
          </Link>
        </div>

        {batches.length === 0 ? (
          <div className="px-5 py-12 text-center">
            <Sprout className="mx-auto text-[#A9BF82]" size={34} />
            <p className="mt-3 font-semibold text-[#264C00]">No batches yet</p>
            <p className="mt-1 text-sm text-[#82916C]">
              Your harvest listings will appear here after you create one.
            </p>
            {profile?.isVerified && (
              <Link
                href="/dashboard/operator/add-batch"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#719E03] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Plus size={16} /> Create your first batch
              </Link>
            )}
          </div>
        ) : (
          <div className="divide-y divide-[#EEF2E7]">
            {batches.map((batch) => (
              <div
                key={batch._id}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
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
                      {batch.cropName} · Harvest {formatDate(batch.harvestDate)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <p className="text-sm font-semibold text-[#536342]">
                    {batch.totalKg - batch.availableKg} / {batch.totalKg} kg sold
                  </p>
                  <span className="rounded-full bg-[#EAF3D7] px-3 py-1 text-xs font-semibold capitalize text-[#4F7602]">
                    {batch.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
