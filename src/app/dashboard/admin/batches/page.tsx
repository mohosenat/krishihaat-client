"use client";

import { useEffect, useState } from "react";
import { PackageSearch } from "lucide-react";
import { toast } from "sonner";
import { adminService } from "@/services/admin.service";
import type { AdminBatch } from "@/types/admin.types";

const statusClass: Record<string, string> = {
  open: "bg-green-50 text-green-700",
  dispatched: "bg-blue-50 text-blue-700",
  delivered: "bg-emerald-50 text-emerald-700",
  cancelled: "bg-red-50 text-red-700",
};

export default function AdminBatchesPage() {
  const [batches, setBatches] = useState<AdminBatch[]>([]);
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    adminService.getBatches(status)
      .then(setBatches)
      .catch((error: unknown) => toast.error(error instanceof Error ? error.message : "Could not load batches"))
      .finally(() => setLoading(false));
  }, [status]);

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div><p className="text-sm font-medium text-[#719E03]">Marketplace inventory</p><h1 className="mt-1 text-2xl font-bold text-[#264C00] sm:text-3xl">All Batches</h1><p className="mt-2 text-sm text-[#718064]">Read-only view of every operator harvest batch.</p></div>
      <div className="rounded-2xl border border-[#E4EAD8] bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><label className="text-sm font-semibold text-[#536342]">Batch status <select value={status} onChange={(e) => setStatus(e.target.value)} className="ml-2 h-10 rounded-xl border border-[#DCE5D0] bg-white px-3 font-normal"><option value="all">All statuses</option><option value="open">Open</option><option value="dispatched">Dispatched</option><option value="delivered">Delivered</option><option value="cancelled">Cancelled</option></select></label><span className="text-xs text-[#82916C]">{batches.length} batches</span></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[900px] text-left text-sm">
          <thead><tr className="border-b border-[#E8EEDF] text-xs uppercase tracking-wide text-[#82916C]"><th className="px-3 py-3">Batch</th><th className="px-3 py-3">Operator</th><th className="px-3 py-3">Harvest date</th><th className="px-3 py-3">Sold / Total</th><th className="px-3 py-3">Price / kg</th><th className="px-3 py-3">Status</th></tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={6} className="px-3 py-12 text-center text-[#82916C]">Loading batches...</td></tr> : batches.length ? batches.map((batch) => (
              <tr key={batch._id} className="border-b border-[#F0F3EB] last:border-0">
                <td className="px-3 py-3"><div className="flex items-center gap-3"><img src={batch.image} alt="" className="size-11 rounded-lg object-cover" /><div><p className="font-semibold text-[#264C00]">{batch.title}</p><p className="text-xs text-[#82916C]">{batch.cropName}</p></div></div></td>
                <td className="px-3 py-3"><p className="font-medium text-[#536342]">{batch.operatorName}</p><p className="text-xs text-[#82916C]">{batch.operatorEmail}</p></td>
                <td className="px-3 py-3 text-[#536342]">{new Date(batch.harvestDate).toLocaleDateString()}</td><td className="px-3 py-3 font-semibold text-[#264C00]">{batch.soldKg} / {batch.totalKg} kg</td><td className="px-3 py-3 text-[#536342]">৳{batch.pricePerKg.toLocaleString("en-BD")}</td><td className="px-3 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusClass[batch.status] || "bg-gray-100 text-gray-600"}`}>{batch.status}</span></td>
              </tr>
            )) : <tr><td colSpan={6} className="px-3 py-12 text-center text-[#82916C]"><PackageSearch className="mx-auto mb-2" size={24} />No batches found.</td></tr>}
          </tbody>
        </table></div>
      </div>
    </div>
  );
}
