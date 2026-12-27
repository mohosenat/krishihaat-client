"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Search,
  RefreshCw,
  Wallet,
  CreditCard,
  Receipt,
  CheckCircle2,
  XCircle,
  Ban,
  CalendarDays,
  UserRound,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { adminService } from "@/services/admin.service";
import type {
  AdminPayment,
  AdminTransactionsResult,
} from "@/types/admin.types";

const statusFilters = ["all", "VALID", "FAILED", "CANCELLED"] as const;

type PaymentStatus = (typeof statusFilters)[number];

const statusLabels: Record<string, string> = {
  VALID: "Valid",
  FAILED: "Failed",
  CANCELLED: "Cancelled",
};

const statusStyle: Record<string, string> = {
  VALID: "bg-green-50 text-green-700",
  FAILED: "bg-red-50 text-red-700",
  CANCELLED: "bg-gray-100 text-gray-600",
};

const money = (amount: number) =>
  `৳${Number(amount || 0).toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  })}`;

const formatDate = (date: string | Date) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleString("en-BD", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function AdminTransactionsPage() {
  const [result, setResult] = useState<AdminTransactionsResult>({
    payments: [],
    totalValidRevenue: 0,
  });

  const [status, setStatus] = useState<PaymentStatus>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const loadTransactions = useCallback(async () => {
    setLoading(true);

    try {
      const data = await adminService.getTransactions(status);
      setResult(data);
    } catch (error: unknown) {
      toast.error(
        error instanceof Error ? error.message : "Could not load transactions",
      );
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    void loadTransactions();
  }, [loadTransactions]);

  const filteredPayments = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    if (!search) return result.payments;

    return result.payments.filter((payment) =>
      [
        payment.tranId,
        payment.buyerEmail,
        payment.operatorEmail,
        payment.cropName,
        payment.cardType,
        payment.status,
      ].some((value) =>
        String(value || "")
          .toLowerCase()
          .includes(search),
      ),
    );
  }, [result.payments, searchTerm]);

  const payments = result.payments;

  const stats = [
    {
      title: "Total Transactions",
      value: payments.length,
      icon: Receipt,
    },
    {
      title: "Valid Revenue",
      value: money(result.totalValidRevenue),
      icon: Wallet,
    },
    {
      title: "Failed Payments",
      value: payments.filter((p) => p.status === "FAILED").length,
      icon: XCircle,
    },
    {
      title: "Cancelled Payments",
      value: payments.filter((p) => p.status === "CANCELLED").length,
      icon: Ban,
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
            Transactions
          </h1>

          <p className="mt-2 text-sm text-[#68765A]">
            Review payment records and monitor marketplace revenue.
          </p>
        </div>

        {/* Refresh Button */}
        <button
          type="button"
          onClick={() => void loadTransactions()}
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
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#68765A]">
                    {stat.title}
                  </p>

                  <h3 className="mt-3 break-words text-2xl font-bold text-[#264C00]">
                    {typeof stat.value === "number"
                      ? stat.value.toString().padStart(2, "0")
                      : stat.value}
                  </h3>
                </div>

                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] shadow-sm">
                  <Icon size={23} className="text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Transactions Content */}
      <section className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-4 sm:p-6">
        {/* Search Heading */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#264C00]">
              All Transactions
            </h2>

            <p className="mt-1 text-sm text-[#82916C]">
              View payment attempts and their transaction details.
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
              placeholder="Search transaction, buyer or crop..."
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
              className={`shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                status === filter
                  ? "bg-gradient-to-r from-[#4F7602] to-[#719E03] text-white shadow-sm"
                  : "border border-[#E4EAD8] bg-white text-[#68765A] hover:border-[#A3BD56] hover:text-[#4F7602]"
              }`}
            >
              {filter === "all" ? "All Transactions" : statusLabels[filter]}
            </button>
          ))}
        </div>

        {/* Result Count */}
        <div className="mt-3 flex items-center justify-between">
          <p className="text-sm font-semibold text-[#264C00]">
            Payment Records
          </p>

          <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#4F7602]">
            {filteredPayments.length}{" "}
            {filteredPayments.length === 1 ? "Record" : "Records"}
          </span>
        </div>

        {/* Desktop Table */}
        <div className="mt-5 hidden overflow-x-auto rounded-xl border border-[#E4EAD8] bg-white md:block">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-[#F0F5E7]">
              <tr className="text-xs font-semibold text-[#68765A]">
                <th className="px-5 py-4">Transaction</th>
                <th className="px-4 py-4">Buyer</th>
                <th className="px-4 py-4">Operator</th>
                <th className="px-4 py-4">Crop</th>
                <th className="px-4 py-4">Amount</th>
                <th className="px-4 py-4">Method</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E4EAD8]">
              {loading ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-12 text-center text-sm text-[#82916C]"
                  >
                    Loading transactions...
                  </td>
                </tr>
              ) : filteredPayments.length > 0 ? (
                filteredPayments.map((payment: AdminPayment) => (
                  <tr
                    key={payment._id}
                    className="transition-colors hover:bg-[#F7FAF0]"
                  >
                    <td className="px-5 py-4">
                      <p className="font-mono text-xs font-medium text-[#536342]">
                        {payment.tranId}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <p className="max-w-[180px] truncate text-sm text-[#536342]">
                        {payment.buyerEmail}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <p className="max-w-[180px] truncate text-sm text-[#536342]">
                        {payment.operatorEmail}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-[#264C00]">
                        {payment.cropName}
                      </p>
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap">
                      <p className="text-sm font-bold text-[#264C00]">
                        {money(payment.amount)}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <span className="text-sm text-[#536342]">
                        {payment.cardType || "Stripe"}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                          statusStyle[payment.status] ||
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {statusLabels[payment.status] || payment.status}
                      </span>
                    </td>

                    <td className="px-4 py-4 whitespace-nowrap text-sm text-[#68765A]">
                      {formatDate(payment.createdAt)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center">
                    <CreditCard
                      className="mx-auto mb-3 text-[#82916C]"
                      size={28}
                    />

                    <p className="font-semibold text-[#264C00]">
                      No transactions found
                    </p>

                    <p className="mt-1 text-sm text-[#82916C]">
                      Try another search term or payment status.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Transaction Cards */}
        <div className="mt-5 space-y-3 md:hidden">
          {loading ? (
            <div className="rounded-xl border border-[#E4EAD8] bg-white px-4 py-10 text-center text-sm text-[#82916C]">
              Loading transactions...
            </div>
          ) : filteredPayments.length > 0 ? (
            filteredPayments.map((payment: AdminPayment) => (
              <article
                key={payment._id}
                className="rounded-xl border border-[#E4EAD8] bg-white p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3D7] text-[#4F7602]">
                      <CreditCard size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-mono text-xs font-semibold text-[#264C00]">
                        {payment.tranId}
                      </p>

                      <p className="mt-1 text-xs text-[#82916C]">
                        {payment.cropName}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
                      statusStyle[payment.status] || "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {statusLabels[payment.status] || payment.status}
                  </span>
                </div>

                <div className="my-4 grid grid-cols-2 gap-4 border-y border-[#E4EAD8] py-4">
                  <div>
                    <p className="text-xs text-[#82916C]">Amount</p>
                    <p className="mt-1 text-sm font-bold text-[#264C00]">
                      {money(payment.amount)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#82916C]">Payment Method</p>
                    <p className="mt-1 text-sm font-semibold text-[#264C00]">
                      {payment.cardType || "Stripe"}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-[#82916C]">
                      <UserRound size={13} />
                      Buyer
                    </div>
                    <p className="mt-1 break-all text-xs font-medium text-[#536342]">
                      {payment.buyerEmail}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-[#82916C]">
                      <UserRound size={13} />
                      Operator
                    </div>
                    <p className="mt-1 break-all text-xs font-medium text-[#536342]">
                      {payment.operatorEmail}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#82916C]">
                  <CalendarDays size={14} />
                  {formatDate(payment.createdAt)}
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-[#DCE8C9] bg-white px-4 py-12 text-center">
              <CreditCard className="mx-auto mb-3 text-[#82916C]" size={28} />

              <p className="font-semibold text-[#264C00]">
                No transactions found
              </p>

              <p className="mt-1 text-sm text-[#82916C]">
                Try another search term or payment status.
              </p>
            </div>
          )}
        </div>

        {/* Clear Search */}
        {!loading && searchTerm && filteredPayments.length === 0 && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setStatus("all");
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#5A8203] hover:text-[#264C00]"
            >
              Clear Filters <ArrowRight size={15} />
            </button>
          </div>
        )}
      </section>

      {/* Bottom Note */}
      <div className="flex items-center gap-3 rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03]">
          <Wallet size={20} className="text-white" />
        </div>

        <div>
          <p className="text-sm font-semibold text-[#264C00]">
            Payment records and revenue overview.
          </p>

          <p className="mt-1 text-xs text-[#68765A]">
            Only valid payments contribute to the total valid revenue.
            Transaction records are displayed in read-only mode.
          </p>
        </div>
      </div>
    </div>
  );
}
