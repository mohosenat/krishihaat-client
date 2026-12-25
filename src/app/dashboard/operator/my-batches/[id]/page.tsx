"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ClipboardList,
  MapPin,
  Package,
  Phone,
  Wallet,
  Weight,
} from "lucide-react";
import { toast } from "sonner";
import { operatorService } from "@/services/operator.service";
import type { Batch } from "@/types/batch.types";
import type { OperatorOrder } from "@/types/operator.types";

const money = (amount: number) =>
  `৳${amount.toLocaleString("en-BD", { maximumFractionDigits: 0 })}`;

const statusClass: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-[#EAF3D7] text-[#4F7602]",
  dispatched: "bg-blue-50 text-blue-700",
  delivered: "bg-emerald-50 text-emerald-700",
  failed: "bg-red-50 text-red-700",
  cancelled: "bg-gray-100 text-gray-700",
  paid: "bg-[#EAF3D7] text-[#4F7602]",
  unpaid: "bg-amber-50 text-amber-700",
  refund_pending: "bg-orange-50 text-orange-700",
};

export default function BatchOrdersPage() {
  const params = useParams<{ id: string }>();
  const batchId = params.id;
  const [batch, setBatch] = useState<Batch | null>(null);
  const [orders, setOrders] = useState<OperatorOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!batchId) return;
    Promise.all([operatorService.getMyBatches(), operatorService.getBatchOrders(batchId)])
      .then(([batches, batchOrders]) => {
        const current = batches.find((item) => item._id === batchId);
        if (!current) throw new Error("Batch not found in your listings.");
        setBatch(current);
        setOrders(batchOrders);
      })
      .catch((err: unknown) => {
        toast.error(err instanceof Error ? err.message : "Unable to load batch orders.");
      })
      .finally(() => setLoading(false));
  }, [batchId]);

  if (loading) {
    return <div className="h-96 animate-pulse rounded-2xl bg-[#F0F4E8]" />;
  }

  if (!batch) {
    return (
      <div className="rounded-2xl border border-[#E4EAD8] bg-white p-8 text-center">
        <h2 className="font-bold text-[#264C00]">Batch not found</h2>
        <Link href="/dashboard/operator/my-batches" className="mt-4 inline-flex text-sm font-semibold text-[#5A8203]">
          Back to My Batches
        </Link>
      </div>
    );
  }

  const paidOrders = orders.filter(
    (order) =>
      order.paymentStatus === "paid" &&
      ["confirmed", "dispatched", "delivered"].includes(order.status),
  );
  const totalKgSold = paidOrders.reduce((sum, order) => sum + order.quantityKg, 0);
  const revenue = paidOrders.reduce((sum, order) => sum + order.totalAmount, 0);
  const summary = [
    { label: "Total Orders", value: orders.length.toLocaleString(), icon: ClipboardList },
    { label: "Total Kg Sold", value: `${totalKgSold.toLocaleString()} kg`, icon: Weight },
    { label: "Kg Left", value: `${batch.availableKg.toLocaleString()} kg`, icon: Package },
    { label: "Revenue", value: money(revenue), icon: Wallet },
  ];

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      <div>
        <Link
          href="/dashboard/operator/my-batches"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#5A8203] hover:text-[#264C00]"
        >
          <ArrowLeft size={16} /> Back to My Batches
        </Link>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <img src={batch.image} alt={batch.cropName} className="size-20 rounded-2xl border border-[#E4EAD8] object-cover" />
          <div>
            <p className="text-sm font-semibold text-[#719E03]">{batch.cropName} · {batch.district}</p>
            <h2 className="mt-1 text-2xl font-bold text-[#264C00] sm:text-3xl">{batch.title}</h2>
            <p className="mt-1 text-sm text-[#82916C]">
              {batch.totalKg - batch.availableKg} kg sold from {batch.totalKg} kg · {batch.status}
            </p>
          </div>
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.label} className="rounded-2xl border border-[#E4EAD8] bg-white p-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#EAF3D7] text-[#4F7602]">
                <Icon size={20} />
              </span>
              <p className="mt-4 text-sm text-[#68765A]">{item.label}</p>
              <p className="mt-1 text-2xl font-bold text-[#264C00]">{item.value}</p>
            </article>
          );
        })}
      </section>

      <section className="overflow-hidden rounded-2xl border border-[#E4EAD8] bg-white">
        <div className="border-b border-[#E4EAD8] px-5 py-4">
          <h3 className="font-bold text-[#264C00]">Buyer orders</h3>
          <p className="mt-1 text-xs text-[#82916C]">Buyer and delivery information for this batch.</p>
        </div>
        {orders.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <ClipboardList className="mx-auto text-[#A9BF82]" size={34} />
            <p className="mt-3 font-semibold text-[#264C00]">No orders yet</p>
            <p className="mt-1 text-sm text-[#82916C]">Orders placed for this batch will appear here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left text-sm">
              <thead className="bg-[#F7FAF0] text-xs uppercase tracking-wide text-[#68765A]">
                <tr>
                  <th className="px-5 py-4 font-semibold">Buyer</th>
                  <th className="px-4 py-4 font-semibold">Delivery</th>
                  <th className="px-4 py-4 font-semibold">Quantity</th>
                  <th className="px-4 py-4 font-semibold">Amount</th>
                  <th className="px-4 py-4 font-semibold">Order status</th>
                  <th className="px-5 py-4 font-semibold">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2E7]">
                {orders.map((order) => (
                  <tr key={order._id} className="align-top hover:bg-[#FCFDF9]">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#264C00]">{order.buyerName}</p>
                      <p className="mt-1 text-xs text-[#82916C]">{order.buyerEmail}</p>
                      <p className="mt-2 inline-flex items-center gap-1 text-xs text-[#536342]"><Phone size={12} /> {order.buyerPhone}</p>
                    </td>
                    <td className="max-w-[240px] px-4 py-4">
                      <p className="inline-flex items-center gap-1 font-medium text-[#536342]"><MapPin size={13} /> {order.deliveryDistrict}</p>
                      <p className="mt-1 text-xs leading-5 text-[#82916C]">{order.deliveryAddress}</p>
                    </td>
                    <td className="px-4 py-4 font-semibold text-[#264C00]">{order.quantityKg} kg</td>
                    <td className="px-4 py-4">
                      <p className="font-semibold text-[#264C00]">{money(order.totalAmount)}</p>
                      <p className="mt-1 text-xs text-[#82916C]">{money(order.pricePerKg)} / kg</p>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusClass[order.status] || "bg-gray-100 text-gray-700"}`}>
                        {order.status.replace(/_/g, " ")}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusClass[order.paymentStatus] || "bg-gray-100 text-gray-700"}`}>
                        {order.paymentStatus.replace(/_/g, " ")}
                      </span>
                      <p className="mt-2 text-[11px] text-[#82916C]">{order.tranId}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
