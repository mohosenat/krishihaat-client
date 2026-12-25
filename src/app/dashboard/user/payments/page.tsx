"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Wallet,
  CheckCircle2,
  XCircle,
  RefreshCcw,
  Sprout,
  CalendarDays,
  ArrowRight,
  CreditCard,
  Receipt,
} from "lucide-react";
import { toast } from "sonner";
import { userService, type BuyerPayment } from "@/services/user.service";

type PaymentStatus = "VALID" | "FAILED" | "CANCELLED";

interface Payment {
  id: string;
  batchTitle: string;
  crop: string;
  amount: number;
  transactionId: string;
  method: string;
  status: PaymentStatus;
  date: string;
}

const filters = ["All", "VALID", "FAILED", "CANCELLED"] as const;

const statusStyles: Record<PaymentStatus, string> = {
  VALID: "bg-[#EAF3D7] text-[#4F7602]",
  FAILED: "bg-red-50 text-red-700",
  CANCELLED: "bg-orange-50 text-orange-700",
};

const currency = (amount: number) => `৳${amount.toLocaleString("en-BD")}`;

export default function PaymentHistoryPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    userService.getMyPayments().then((items) => setPayments(items.map((p: BuyerPayment): Payment => ({
      id: p._id, batchTitle: p.cropName, crop: p.cropName, amount: p.amount,
      transactionId: p.tranId, method: p.cardType || "Stripe", status: p.status,
      date: new Date(p.createdAt).toLocaleDateString("en-BD",{day:"numeric",month:"short",year:"numeric"}),
    }))))
      .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Could not load payment history"))
      .finally(() => setLoading(false));
  }, []);
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]>("All");

  const [searchTerm, setSearchTerm] = useState("");

  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      const matchesFilter =
        activeFilter === "All" || payment.status === activeFilter;

      const query = searchTerm.toLowerCase();

      const matchesSearch =
        payment.batchTitle.toLowerCase().includes(query) ||
        payment.crop.toLowerCase().includes(query) ||
        payment.transactionId.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchTerm, payments]);

  // Statistics
  const totalPaid = payments
    .filter((payment) => payment.status === "VALID")
    .reduce((total, payment) => total + payment.amount, 0);

  const stats = [
    {
      title: "Total Payments",
      value: payments.length.toString().padStart(2, "0"),
      icon: Wallet,
    },
    {
      title: "Successful Payments",
      value: payments
        .filter((p) => p.status === "VALID")
        .length.toString()
        .padStart(2, "0"),
      icon: CheckCircle2,
    },
    {
      title: "Failed Payments",
      value: payments
        .filter((p) => p.status === "FAILED")
        .length.toString()
        .padStart(2, "0"),
      icon: XCircle,
    },
    {
      title: "Total Paid",
      value: currency(totalPaid),
      icon: Receipt,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-7">
      {/* Page Heading */}
      <section>
        <p className="mb-2 text-sm font-medium text-[#719E03]">
          Buyer Dashboard
        </p>

        <h1 className="text-2xl font-bold text-[#264C00] sm:text-3xl">
          Payment History
        </h1>

        <p className="mt-2 text-sm text-[#68765A]">
          View and track all your harvest order payments.
        </p>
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

      {/* Payment Content */}
      <section className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-4 sm:p-6">
        {/* Search and Heading */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#264C00]">
              All Transactions
            </h2>

            <p className="mt-1 text-sm text-[#82916C]">
              Review your payment records and transaction details.
            </p>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#82916C]"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search transactions..."
              className="h-11 w-full rounded-xl border border-[#E4EAD8] bg-white pl-10 pr-4 text-sm text-[#264C00] outline-none transition focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10"
            />
          </div>
        </div>

        {/* Status Filters */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-[#4F7602] to-[#719E03] text-white shadow-sm"
                  : "border border-[#E4EAD8] bg-white text-[#68765A] hover:border-[#A3BD56] hover:text-[#4F7602]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="mt-5 hidden overflow-x-auto rounded-xl border border-[#E4EAD8] bg-white md:block">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-[#F0F5E7]">
              <tr className="text-xs font-semibold text-[#68765A]">
                <th className="px-5 py-4">Batch / Crop</th>
                <th className="px-4 py-4">Amount</th>
                <th className="px-4 py-4">Transaction ID</th>
                <th className="px-4 py-4">Payment Method</th>
                <th className="px-4 py-4">Payment Status</th>
                <th className="px-4 py-4">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E4EAD8]">
              {loading && <tr><td colSpan={6} className="px-5 py-8 text-center text-sm text-[#82916C]">Loading payment history...</td></tr>}
              {!loading && filteredPayments.length === 0 && <tr><td colSpan={6} className="px-5 py-8 text-center text-sm text-[#82916C]">No payment records found yet.</td></tr>}
              {filteredPayments.map((payment) => (
                <tr
                  key={payment.id}
                  className="transition-colors hover:bg-[#F7FAF0]"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white">
                        <Sprout size={21} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-[#264C00]">
                          {payment.batchTitle}
                        </p>
                        <p className="mt-1 text-xs text-[#82916C]">
                          {payment.crop}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-sm font-bold text-[#264C00]">
                    {currency(payment.amount)}
                  </td>

                  <td className="px-4 py-4 text-xs font-semibold text-[#68765A]">
                    {payment.transactionId}
                  </td>

                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#68765A]">
                      <CreditCard size={16} />
                      {payment.method}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[payment.status]}`}
                    >
                      {payment.status}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-sm text-[#68765A]">
                    {payment.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Payment Cards */}
        <div className="mt-5 space-y-3 md:hidden">
          {filteredPayments.map((payment) => (
            <div
              key={payment.id}
              className="rounded-xl border border-[#E4EAD8] bg-white p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white">
                    <Sprout size={21} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-[#264C00]">
                      {payment.batchTitle}
                    </h3>
                    <p className="mt-1 text-xs text-[#82916C]">
                      {payment.crop}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusStyles[payment.status]}`}
                >
                  {payment.status}
                </span>
              </div>

              <div className="my-4 grid grid-cols-2 gap-4 border-y border-[#E4EAD8] py-4">
                <div>
                  <p className="text-xs text-[#82916C]">Amount</p>
                  <p className="mt-1 text-sm font-bold text-[#264C00]">
                    {currency(payment.amount)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#82916C]">Payment Method</p>
                  <p className="mt-1 text-sm font-medium text-[#264C00]">
                    {payment.method}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#82916C]">Transaction ID</p>
                  <p className="mt-1 break-all text-xs font-semibold text-[#264C00]">
                    {payment.transactionId}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#82916C]">Payment Date</p>
                  <p className="mt-1 text-sm font-medium text-[#264C00]">
                    {payment.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {!loading && filteredPayments.length === 0 && (
          <div className="mt-5 rounded-xl border border-dashed border-[#DCE8C9] bg-white px-4 py-12 text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#EAF3D7] text-[#5A8203]">
              <Wallet size={26} />
            </div>

            <h3 className="mt-4 text-base font-bold text-[#264C00]">
              No payments found
            </h3>

            <p className="mt-2 text-sm text-[#82916C]">
              Try another search term or payment status.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setActiveFilter("All");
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
          <CalendarDays size={20} className="text-white" />
        </div>

        <div>
          <p className="text-sm font-semibold text-[#264C00]">
            Your payments, all in one place.
          </p>

          <p className="mt-1 text-xs text-[#68765A]">
            Review your transaction history and keep track of your harvest
            purchases.
          </p>
        </div>
      </div>
    </div>
  );
}
