"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  Package,
  PackageSearch,
  Clock3,
  Truck,
  CheckCircle2,
  XCircle,
  RefreshCw,
  CalendarDays,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";
import { adminService } from "@/services/admin.service";
import type { AdminBatch } from "@/types/admin.types";

const statusFilters = [
  "all",
  "open",
  "dispatched",
  "delivered",
  "cancelled",
] as const;

type BatchStatus = (typeof statusFilters)[number];

const statusLabels: Record<string, string> = {
  open: "Open",
  dispatched: "Dispatched",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

const statusClass: Record<string, string> = {
  open: "bg-green-50 text-green-700",
  dispatched: "bg-blue-50 text-blue-700",
  delivered: "bg-emerald-50 text-emerald-700",
  cancelled: "bg-red-50 text-red-700",
};

const formatDate = (date: string | Date) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatPrice = (price: number) =>
  `৳${Number(price || 0).toLocaleString("en-BD")}`;

export default function AdminBatchesPage() {
  const [batches, setBatches] = useState<AdminBatch[]>([]);
  const [status, setStatus] = useState<BatchStatus>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const loadBatches = useCallback(async () => {
    setLoading(true);

    try {
      const data = await adminService.getBatches(status);
      setBatches(data);
    } catch (error: unknown) {
      toast.error(
        error instanceof Error ? error.message : "Could not load batches",
      );
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    void loadBatches();
  }, [loadBatches]);

  const filteredBatches = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    if (!search) return batches;

    return batches.filter((batch) =>
      [
        batch.title,
        batch.cropName,
        batch.operatorName,
        batch.operatorEmail,
      ].some((value) => (value || "").toLowerCase().includes(search)),
    );
  }, [batches, searchTerm]);

  const stats = [
    {
      title: "Total Batches",
      value: batches.length,
      icon: Package,
    },
    {
      title: "Open Batches",
      value: batches.filter((batch) => batch.status === "open").length,
      icon: Clock3,
    },
    {
      title: "Dispatched",
      value: batches.filter((batch) => batch.status === "dispatched").length,
      icon: Truck,
    },
    {
      title: "Delivered",
      value: batches.filter((batch) => batch.status === "delivered").length,
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-7">
      {/* Page Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-[#719E03]">
            Admin Dashboard
          </p>

          <h1 className="text-2xl font-bold text-[#264C00] sm:text-3xl">
            All Batches
          </h1>

          <p className="mt-2 text-sm text-[#68765A]">
            Monitor all operator harvest batches and track their status.
          </p>
        </div>

        {/* Refresh Button */}
        <button
          type="button"
          onClick={() => void loadBatches()}
          disabled={loading}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-xl border border-[#A3BD56] bg-white px-4 text-sm font-semibold text-[#4F7602] transition-all duration-200 hover:bg-[#F7FAF0] disabled:cursor-not-allowed disabled:opacity-60 sm:self-center"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </section>

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
                    {stat.value.toString().padStart(2, "0")}
                  </h3>
                </div>

                <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] shadow-sm">
                  <Icon size={23} className="text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Batches Content */}
      <section className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-4 sm:p-6">
        {/* Search Heading */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#264C00]">
              All Harvest Batches
            </h2>

            <p className="mt-1 text-sm text-[#82916C]">
              View and monitor every operator harvest listing.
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
              placeholder="Search batch, crop or operator..."
              className="h-11 w-full rounded-xl border border-[#E4EAD8] bg-white pl-10 pr-4 text-sm text-[#264C00] outline-none transition focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10"
            />
          </div>
        </div>

        {/* Status Filters */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {statusFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setStatus(filter)}
              className={`shrink-0 rounded-lg px-4 py-2 text-xs font-semibold capitalize transition-all duration-200 ${
                status === filter
                  ? "bg-gradient-to-r from-[#4F7602] to-[#719E03] text-white shadow-sm"
                  : "border border-[#E4EAD8] bg-white text-[#68765A] hover:border-[#A3BD56] hover:text-[#4F7602]"
              }`}
            >
              {filter === "all" ? "All Batches" : statusLabels[filter]}
            </button>
          ))}
        </div>

        {/* Result Count */}
        <div className="mt-3 flex items-center justify-between">
          <p className="text-sm font-semibold text-[#264C00]">Batch Listings</p>

          <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#4F7602]">
            {filteredBatches.length}{" "}
            {filteredBatches.length === 1 ? "Batch" : "Batches"}
          </span>
        </div>

        {/* Desktop Table */}
        <div className="mt-5 hidden overflow-x-auto rounded-xl border border-[#E4EAD8] bg-white md:block">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-[#F0F5E7]">
              <tr className="text-xs font-semibold text-[#68765A]">
                <th className="px-5 py-4">Batch</th>
                <th className="px-4 py-4">Operator</th>
                <th className="px-4 py-4">Harvest Date</th>
                <th className="px-4 py-4">Sold / Total</th>
                <th className="px-4 py-4">Price / Kg</th>
                <th className="px-4 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E4EAD8]">
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-sm text-[#82916C]"
                  >
                    Loading batches...
                  </td>
                </tr>
              ) : filteredBatches.length > 0 ? (
                filteredBatches.map((batch) => (
                  <tr
                    key={batch._id}
                    className="transition-colors hover:bg-[#F7FAF0]"
                  >
                    {/* Batch */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={batch.image}
                          alt={batch.title}
                          className="size-11 shrink-0 rounded-xl border border-[#E4EAD8] object-cover"
                        />

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#264C00]">
                            {batch.title}
                          </p>

                          <p className="mt-1 text-xs text-[#82916C]">
                            {batch.cropName}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Operator */}
                    <td className="px-4 py-4">
                      <p className="text-sm font-medium text-[#536342]">
                        {batch.operatorName}
                      </p>

                      <p className="mt-1 text-xs text-[#82916C]">
                        {batch.operatorEmail}
                      </p>
                    </td>

                    {/* Harvest Date */}
                    <td className="px-4 py-4 text-sm text-[#68765A]">
                      {formatDate(batch.harvestDate)}
                    </td>

                    {/* Sold / Total */}
                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-[#264C00]">
                        {batch.soldKg} / {batch.totalKg} kg
                      </p>
                    </td>

                    {/* Price */}
                    <td className="px-4 py-4 text-sm font-medium text-[#536342]">
                      {formatPrice(batch.pricePerKg)}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                          statusClass[batch.status] ||
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {statusLabels[batch.status] || batch.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    <PackageSearch
                      className="mx-auto mb-3 text-[#82916C]"
                      size={28}
                    />

                    <p className="font-semibold text-[#264C00]">
                      No batches found
                    </p>

                    <p className="mt-1 text-sm text-[#82916C]">
                      Try another search term or status filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Batch Cards */}
        <div className="mt-5 space-y-3 md:hidden">
          {loading ? (
            <div className="rounded-xl border border-[#E4EAD8] bg-white px-4 py-10 text-center text-sm text-[#82916C]">
              Loading batches...
            </div>
          ) : filteredBatches.length > 0 ? (
            filteredBatches.map((batch) => (
              <div
                key={batch._id}
                className="rounded-xl border border-[#E4EAD8] bg-white p-4"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={batch.image}
                    alt={batch.title}
                    className="size-14 shrink-0 rounded-xl border border-[#E4EAD8] object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-[#264C00]">
                      {batch.title}
                    </h3>

                    <p className="mt-1 text-xs text-[#82916C]">
                      {batch.cropName}
                    </p>

                    <span
                      className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                        statusClass[batch.status] || "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {statusLabels[batch.status] || batch.status}
                    </span>
                  </div>
                </div>

                <div className="my-4 grid grid-cols-2 gap-4 border-y border-[#E4EAD8] py-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-[#82916C]">
                      <UserRound size={14} />
                      Operator
                    </div>

                    <p className="mt-1 truncate text-sm font-semibold text-[#264C00]">
                      {batch.operatorName}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-[#82916C]">
                      <CalendarDays size={14} />
                      Harvest Date
                    </div>

                    <p className="mt-1 text-sm font-semibold text-[#264C00]">
                      {formatDate(batch.harvestDate)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#82916C]">Sold / Total</p>

                    <p className="mt-1 text-sm font-semibold text-[#264C00]">
                      {batch.soldKg} / {batch.totalKg} kg
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#82916C]">Price / Kg</p>

                    <p className="mt-1 text-sm font-semibold text-[#264C00]">
                      {formatPrice(batch.pricePerKg)}
                    </p>
                  </div>
                </div>

                <p className="break-all text-xs text-[#82916C]">
                  {batch.operatorEmail}
                </p>
              </div>
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-[#DCE8C9] bg-white px-4 py-12 text-center">
              <PackageSearch
                className="mx-auto mb-3 text-[#82916C]"
                size={28}
              />

              <p className="font-semibold text-[#264C00]">No batches found</p>

              <p className="mt-1 text-sm text-[#82916C]">
                Try another search term or status filter.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Note */}
      <div className="flex items-center gap-3 rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03]">
          <Package size={20} className="text-white" />
        </div>

        <div>
          <p className="text-sm font-semibold text-[#264C00]">
            Marketplace batch overview.
          </p>

          <p className="mt-1 text-xs text-[#68765A]">
            This is a read-only view. Batch management is handled by the
            respective operators.
          </p>
        </div>
      </div>
    </div>
  );
}
