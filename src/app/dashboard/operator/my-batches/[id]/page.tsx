"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  MapPin,
  Package,
  Phone,
  RefreshCw,
  Search,
  Sprout,
  UserRound,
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

const filters = [
  "All",
  "Pending",
  "Confirmed",
  "Dispatched",
  "Delivered",
  "Failed",
  "Cancelled",
] as const;

type OrderFilter = (typeof filters)[number];

const formatStatus = (status: string) => status.replace(/_/g, " ");

export default function BatchOrdersPage() {
  const params = useParams<{ id: string }>();
  const batchId = params.id;

  const [batch, setBatch] = useState<Batch | null>(null);
  const [orders, setOrders] = useState<OperatorOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState<OrderFilter>("All");

  const load = useCallback(async () => {
    setLoading(true);

    try {
      const [batches, batchOrders] = await Promise.all([
        operatorService.getMyBatches(),
        operatorService.getBatchOrders(batchId),
      ]);

      const current = batches.find((item) => item._id === batchId);

      if (!current) {
        throw new Error("Batch not found in your listings.");
      }

      setBatch(current);
      setOrders(batchOrders);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Unable to load batch orders.",
      );
    } finally {
      setLoading(false);
    }
  }, [batchId]);

  useEffect(() => {
    if (batchId) void load();
  }, [batchId, load]);

  const paidOrders = orders.filter(
    (order) =>
      order.paymentStatus === "paid" &&
      ["confirmed", "dispatched", "delivered"].includes(order.status),
  );

  const totalKgSold = paidOrders.reduce(
    (sum, order) => sum + order.quantityKg,
    0,
  );

  const revenue = paidOrders.reduce((sum, order) => sum + order.totalAmount, 0);

  const summary = [
    {
      label: "Total Orders",
      value: orders.length.toLocaleString("en-BD"),
      icon: ClipboardList,
    },
    {
      label: "Total Kg Sold",
      value: `${totalKgSold.toLocaleString("en-BD")} kg`,
      icon: Weight,
    },
    {
      label: "Kg Left",
      value: `${(batch?.availableKg ?? 0).toLocaleString("en-BD")} kg`,
      icon: Package,
    },
    {
      label: "Revenue",
      value: money(revenue),
      icon: Wallet,
    },
  ];

  const filteredOrders = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesFilter =
        activeFilter === "All" || order.status === activeFilter.toLowerCase();

      const matchesSearch =
        !search ||
        order.buyerName.toLowerCase().includes(search) ||
        order.buyerEmail.toLowerCase().includes(search) ||
        order.buyerPhone.toLowerCase().includes(search) ||
        order.deliveryDistrict.toLowerCase().includes(search) ||
        order.deliveryAddress.toLowerCase().includes(search);

      return matchesFilter && matchesSearch;
    });
  }, [orders, activeFilter, searchTerm]);

  const soldPercentage =
    batch && batch.totalKg > 0
      ? Math.min(
          100,
          ((batch.totalKg - batch.availableKg) / batch.totalKg) * 100,
        )
      : 0;

  if (loading && !batch) {
    return (
      <div className="mx-auto w-full max-w-[1600px] space-y-6">
        <div className="h-32 animate-pulse rounded-2xl bg-[#F0F4E8]" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-2xl bg-[#F0F4E8]"
            />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-2xl bg-[#F0F4E8]" />
      </div>
    );
  }

  if (!batch) {
    return (
      <div className="rounded-2xl border border-[#E4EAD8] bg-white px-5 py-14 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#EAF3D7] text-[#5A8203]">
          <Package size={26} />
        </div>

        <h2 className="mt-4 text-lg font-bold text-[#264C00]">
          Batch not found
        </h2>

        <p className="mt-2 text-sm text-[#82916C]">
          We couldn't find this batch in your listings.
        </p>

        <Link
          href="/dashboard/operator/my-batches"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4F7602] to-[#719E03] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft size={16} />
          Back to My Batches
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-7">
      {/* Page Heading */}
      <section>
        <Link
          href="/dashboard/operator/my-batches"
          className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#5A8203] transition hover:text-[#264C00]"
        >
          <ArrowLeft size={16} />
          Back to My Batches
        </Link>

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center">
            <img
              src={batch.image}
              alt={batch.cropName}
              className="size-20 shrink-0 rounded-2xl border border-[#E4EAD8] object-cover shadow-sm"
            />

            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#719E03]">
                {batch.cropName} · {batch.district}
              </p>

              <h1 className="mt-1 text-2xl font-bold text-[#264C00] sm:text-3xl">
                {batch.title}
              </h1>

              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#82916C]">
                <span className="inline-flex items-center gap-1.5">
                  <Weight size={14} />
                  {(batch.totalKg - batch.availableKg).toLocaleString(
                    "en-BD",
                  )}{" "}
                  kg sold
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Package size={14} />
                  {batch.totalKg.toLocaleString("en-BD")} kg total
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    statusClass[batch.status] || "bg-gray-100 text-gray-700"
                  }`}
                >
                  {formatStatus(batch.status)}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void load()}
            disabled={loading}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#E4EAD8] bg-white px-4 py-2.5 text-sm font-semibold text-[#536342] transition hover:bg-[#F7FAF0] disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh Orders
          </button>
        </div>
      </section>

      {/* Batch Progress */}
      <section className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-sm font-bold text-[#264C00]">
              Harvest Sales Progress
            </h2>
            <p className="mt-1 text-xs text-[#82916C]">
              Track how much of your harvest has been sold.
            </p>
          </div>

          <p className="text-lg font-bold text-[#4F7602]">
            {soldPercentage.toFixed(0)}%
            <span className="ml-1 text-xs font-medium text-[#82916C]">
              sold
            </span>
          </p>
        </div>

        <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#E4EAD8]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#83B50B] via-[#679704] to-[#426900] transition-all duration-500"
            style={{ width: `${soldPercentage}%` }}
          />
        </div>

        <div className="mt-3 flex justify-between gap-3 text-xs text-[#68765A]">
          <span>
            Sold: {(batch.totalKg - batch.availableKg).toLocaleString("en-BD")}{" "}
            kg
          </span>
          <span>Remaining: {batch.availableKg.toLocaleString("en-BD")} kg</span>
        </div>
      </section>

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.label}
              className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#264C00]/5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#68765A]">
                    {item.label}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold text-[#264C00]">
                    {item.value}
                  </h3>
                </div>

                <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] shadow-sm">
                  <Icon size={22} className="text-white" />
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Orders Section */}
      <section className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-4 sm:p-6">
        {/* Heading and Search */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#264C00]">Buyer Orders</h2>

            <p className="mt-1 text-sm text-[#82916C]">
              View buyer details, delivery information and payment status.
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
              placeholder="Search buyer or location..."
              className="h-11 w-full rounded-xl border border-[#E4EAD8] bg-white pl-10 pr-4 text-sm text-[#264C00] outline-none transition focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10"
            />
          </div>
        </div>

        {/* Status Filters */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => {
            const count =
              filter === "All"
                ? orders.length
                : orders.filter(
                    (order) => order.status === filter.toLowerCase(),
                  ).length;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                  activeFilter === filter
                    ? "bg-gradient-to-r from-[#4F7602] to-[#719E03] text-white shadow-sm"
                    : "border border-[#E4EAD8] bg-white text-[#68765A] hover:border-[#A3BD56] hover:text-[#4F7602]"
                }`}
              >
                {filter}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    activeFilter === filter
                      ? "bg-white/20 text-white"
                      : "bg-[#F0F5E7] text-[#68765A]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Desktop Orders Table */}
        <div className="mt-5 hidden overflow-x-auto rounded-xl border border-[#E4EAD8] bg-white md:block">
          <table className="w-full min-w-[1250px] text-left">
            <thead className="bg-[#F0F5E7]">
              <tr className="text-xs font-semibold text-[#68765A]">
                <th className="px-5 py-4">Buyer Information</th>
                <th className="px-4 py-4">Phone</th>
                <th className="px-4 py-4">Delivery Address</th>
                <th className="px-4 py-4">Quantity</th>
                <th className="px-4 py-4">Order Amount</th>
                <th className="px-4 py-4">Order Status</th>
                <th className="px-5 py-4">Payment Status</th>
                <th className="px-5 py-4">TransactionID</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E4EAD8]">
              {filteredOrders.map((order) => (
                <tr
                  key={order._id}
                  className="align-top transition-colors hover:bg-[#F7FAF0]"
                >
                  {/* Buyer Information */}
                  <td className="px-5 py-4">
                    <div className="flex min-w-[190px] items-center gap-3">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#DCE8C9] bg-[#F0F5E7] text-[#5A8203]">
                        <UserRound size={21} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#264C00]">
                          {order.buyerName}
                        </p>

                        <p className="mt-1 max-w-[180px] truncate text-xs text-[#82916C]">
                          {order.buyerEmail}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Separate Phone Column */}
                  <td className="px-4 py-4">
                    <p className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-[#536342]">
                      <Phone size={14} className="shrink-0 text-[#719E03]" />
                      {order.buyerPhone}
                    </p>
                  </td>

                  {/* Delivery Information */}
                  <td className="max-w-[240px] px-4 py-4">
                    <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#536342]">
                      <MapPin size={14} className="shrink-0 text-[#719E03]" />
                      {order.deliveryDistrict}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-[#82916C]">
                      {order.deliveryAddress}
                    </p>
                  </td>

                  {/* Quantity */}
                  <td className="px-4 py-4">
                    <p className="text-sm font-semibold text-[#264C00]">
                      {order.quantityKg} kg
                    </p>
                  </td>

                  {/* Order Amount */}
                  <td className="px-4 py-4">
                    <p className="text-sm font-bold text-[#264C00]">
                      {money(order.totalAmount)}
                    </p>
                  </td>

                  {/* Order Status */}
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                        statusClass[order.status] || "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {formatStatus(order.status)}
                    </span>
                  </td>
                  {/* Payment Status */}
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                        statusClass[order.paymentStatus] ||
                        "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {formatStatus(order.paymentStatus)}
                    </span>
                  </td>

                  {/* Payment ID */}
                  <td className="px-5 py-4">
                    <p
                      className="max-w-[160px] truncate text-xs font-medium text-[#536342]"
                      title={order.tranId || "Not available"}
                    >
                      {order.tranId || "Not available"}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredOrders.length === 0 && (
            <div className="px-5 py-12 text-center">
              <ClipboardList size={32} className="mx-auto text-[#A9BF82]" />
              <p className="mt-3 text-sm font-semibold text-[#264C00]">
                No matching orders
              </p>
              <p className="mt-1 text-xs text-[#82916C]">
                Try another search term or order status.
              </p>
            </div>
          )}
        </div>

        {/* Mobile Order Cards */}
        <div className="mt-5 space-y-4 md:hidden">
          {filteredOrders.map((order) => (
            <article
              key={order._id}
              className="rounded-xl border border-[#E4EAD8] bg-white p-4"
            >
              {/* Buyer Information */}
              <div className="flex items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#DCE8C9] bg-[#F0F5E7] text-[#5A8203]">
                  <UserRound size={21} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#264C00]">
                    {order.buyerName}
                  </h3>

                  <p className="mt-1 break-all text-xs text-[#82916C]">
                    {order.buyerEmail}
                  </p>
                </div>
              </div>

              {/* Separate Phone Information */}
              <div className="mt-4 flex items-center gap-2 border-y border-[#E4EAD8] py-3">
                <Phone size={14} className="shrink-0 text-[#719E03]" />
                <span className="text-xs font-medium text-[#82916C]">
                  Phone:
                </span>
                <span className="text-xs font-semibold text-[#536342]">
                  {order.buyerPhone}
                </span>
              </div>

              {/* Order Status */}
              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[#82916C]">
                  Order Status
                </p>

                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                    statusClass[order.status] || "bg-gray-100 text-gray-700"
                  }`}
                >
                  {formatStatus(order.status)}
                </span>
              </div>

              {/* Order Details */}
              <div className="my-4 grid grid-cols-2 gap-4 border-y border-[#E4EAD8] py-4">
                <div>
                  <p className="flex items-center gap-1.5 text-xs text-[#82916C]">
                    <Weight size={14} />
                    Quantity
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#264C00]">
                    {order.quantityKg} kg
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-1.5 text-xs text-[#82916C]">
                    <Wallet size={14} />
                    Total Amount
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#264C00]">
                    {money(order.totalAmount)}
                  </p>
                  <p className="mt-1 text-[11px] text-[#82916C]">
                    {money(order.pricePerKg)} / kg
                  </p>
                </div>

                <div>
                  <p className="flex items-center gap-1.5 text-xs text-[#82916C]">
                    <MapPin size={14} />
                    District
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#264C00]">
                    {order.deliveryDistrict}
                  </p>
                </div>
              </div>

              {/* Delivery Address */}
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[#536342]">
                  <MapPin size={14} className="text-[#719E03]" />
                  Delivery Address
                </p>

                <p className="mt-1 text-xs leading-6 text-[#82916C]">
                  {order.deliveryAddress}
                </p>
              </div>

              {/* Payment Status and Payment ID Side by Side */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4EAD8] pt-4">
                <div>
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#82916C]">
                    Payment Status
                  </p>

                  <span
                    className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                      statusClass[order.paymentStatus] ||
                      "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {formatStatus(order.paymentStatus)}
                  </span>
                </div>

                <div className="min-w-0 flex-1 text-right">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[#82916C]">
                    Payment ID
                  </p>
                  <p
                    title={order.tranId || "Not available"}
                    className="mt-1 truncate text-xs font-medium text-[#536342]"
                  >
                    {order.tranId || "Not available"}
                  </p>
                </div>
              </div>
            </article>
          ))}

          {filteredOrders.length === 0 && (
            <div className="rounded-xl border border-dashed border-[#DCE8C9] bg-white px-4 py-12 text-center">
              <ClipboardList size={32} className="mx-auto text-[#A9BF82]" />
              <p className="mt-3 text-sm font-semibold text-[#264C00]">
                No matching orders
              </p>
              <p className="mt-1 text-xs text-[#82916C]">
                Try another search term or order status.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Note */}
      <div className="flex items-center gap-3 rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03]">
          <Sprout size={20} className="text-white" />
        </div>

        <div>
          <p className="text-sm font-semibold text-[#264C00]">
            Every order brings your harvest closer to families.
          </p>

          <p className="mt-1 text-xs leading-5 text-[#68765A]">
            Keep track of buyer information, delivery details and payment status
            for your harvest batches.
          </p>
        </div>
      </div>
    </div>
  );
}
