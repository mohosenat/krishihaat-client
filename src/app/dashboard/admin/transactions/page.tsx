"use client";

import { useEffect, useState } from "react";
import { CreditCard, Wallet } from "lucide-react";
import { toast } from "sonner";
import { adminService } from "@/services/admin.service";
import type { AdminPayment, AdminTransactionsResult } from "@/types/admin.types";

const money = (amount: number) => `৳${amount.toLocaleString("en-BD", { maximumFractionDigits: 2 })}`;
const statusStyle: Record<string, string> = {
  VALID: "bg-green-50 text-green-700",
  FAILED: "bg-red-50 text-red-700",
  CANCELLED: "bg-gray-100 text-gray-600",
};

export default function AdminTransactionsPage() {
  const [result, setResult] = useState<AdminTransactionsResult>({ payments: [], totalValidRevenue: 0 });
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    adminService.getTransactions(status)
      .then(setResult)
      .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Could not load transactions"))
      .finally(() => setLoading(false));
  }, [status]);

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div><p className="text-sm font-medium text-[#719E03]">Payment records</p><h1 className="mt-1 text-2xl font-bold text-[#264C00] sm:text-3xl">Transactions</h1><p className="mt-2 text-sm text-[#718064]">Review payment attempts and successful marketplace revenue.</p></div>
      <section className="rounded-2xl border border-[#DCE8CA] bg-gradient-to-r from-[#F7FAF0] to-white p-5 shadow-sm sm:p-6"><div className="flex items-center gap-3"><span className="flex size-11 items-center justify-center rounded-xl bg-[#EAF3D7] text-[#4F7602]"><Wallet size={22} /></span><div><p className="text-sm font-medium text-[#68765A]">Total valid revenue</p><p className="mt-1 text-2xl font-bold text-[#264C00]">{money(result.totalValidRevenue)}</p></div></div></section>
      <div className="rounded-2xl border border-[#E4EAD8] bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><label className="text-sm font-semibold text-[#536342]">Payment status <select value={status} onChange={(e) => setStatus(e.target.value)} className="ml-2 h-10 rounded-xl border border-[#DCE5D0] bg-white px-3 font-normal"><option value="all">All statuses</option><option value="VALID">Valid</option><option value="FAILED">Failed</option><option value="CANCELLED">Cancelled</option></select></label><span className="text-xs text-[#82916C]">{result.payments.length} records</span></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[950px] text-left text-sm">
          <thead><tr className="border-b border-[#E8EEDF] text-xs uppercase tracking-wide text-[#82916C]"><th className="px-3 py-3">Transaction</th><th className="px-3 py-3">Buyer</th><th className="px-3 py-3">Operator</th><th className="px-3 py-3">Crop</th><th className="px-3 py-3">Amount</th><th className="px-3 py-3">Method</th><th className="px-3 py-3">Status</th><th className="px-3 py-3">Date</th></tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={8} className="px-3 py-12 text-center text-[#82916C]">Loading transactions...</td></tr> : result.payments.length ? result.payments.map((payment: AdminPayment) => (
              <tr key={payment._id} className="border-b border-[#F0F3EB] last:border-0">
                <td className="px-3 py-3 font-mono text-xs text-[#536342]">{payment.tranId}</td><td className="px-3 py-3 text-[#536342]">{payment.buyerEmail}</td><td className="px-3 py-3 text-[#536342]">{payment.operatorEmail}</td><td className="px-3 py-3 font-medium text-[#264C00]">{payment.cropName}</td><td className="px-3 py-3 font-semibold text-[#264C00]">{money(payment.amount)}</td><td className="px-3 py-3 text-[#536342]">{payment.cardType || "Stripe"}</td><td className="px-3 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[payment.status] || "bg-gray-100 text-gray-600"}`}>{payment.status}</span></td><td className="px-3 py-3 text-[#536342]">{new Date(payment.createdAt).toLocaleString()}</td>
              </tr>
            )) : <tr><td colSpan={8} className="px-3 py-12 text-center text-[#82916C]"><CreditCard className="mx-auto mb-2" size={24} />No transactions found.</td></tr>}
          </tbody>
        </table></div>
      </div>
    </div>
  );
}
