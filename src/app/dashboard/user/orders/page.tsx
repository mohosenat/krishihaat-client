"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Sprout,
  Package,
  CalendarDays,
  Weight,
  Wallet,
  ArrowRight,
  ShoppingBag,
  PackageCheck,
  Truck,
  Scale,
} from "lucide-react";
import { toast } from "sonner";
import { userService, type BuyerOrder } from "@/services/user.service";

type OrderStatus =
  | "Confirmed"
  | "Dispatched"
  | "Delivered"
  | "Cancelled"
  | "Failed"
  | "Pending";

type PaymentStatus = "Paid" | "Unpaid" | "Refund Pending";

interface Order {
  id: string;
  orderId: string;
  batchTitle: string;
  image: string;
  farmName: string;
  quantity: number;
  amount: number;
  harvestDate: string;
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
}

const filters = [
  "All",
  "Confirmed",
  "Dispatched",
  "Delivered",
  "Cancelled",
  "Failed",
  "Pending",
] as const;

const orderStatusStyles: Record<OrderStatus, string> = {
  Confirmed: "bg-[#EAF3D7] text-[#4F7602]",
  Dispatched: "bg-blue-50 text-blue-700",
  Delivered: "bg-emerald-50 text-emerald-700",
  Cancelled: "bg-orange-50 text-orange-700",
  Failed: "bg-red-50 text-red-700",
  Pending: "bg-amber-50 text-amber-700",
};

const paymentStatusStyles: Record<PaymentStatus, string> = {
  Paid: "bg-[#EAF3D7] text-[#4F7602]",
  Unpaid: "bg-amber-50 text-amber-700",
  "Refund Pending": "bg-orange-50 text-orange-700",
};

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    userService
      .getMyOrders()
      .then((items) =>
        setOrders(
          items.map(
            (o: BuyerOrder): Order => ({
              id: o.tranId || o._id,
              orderId: o._id,
              batchTitle: o.batchTitle,
              image: o.image,
              farmName: o.farmName,
              quantity: o.quantityKg,
              amount: o.totalAmount,
              harvestDate: new Date(o.harvestDate).toLocaleDateString("en-BD", {
                day: "numeric",
                month: "short",
                year: "numeric",
              }),
              orderStatus:
                o.status === "confirmed"
                  ? "Confirmed"
                  : o.status === "dispatched"
                    ? "Dispatched"
                    : o.status === "delivered"
                      ? "Delivered"
                      : o.status === "cancelled"
                        ? "Cancelled"
                        : o.status === "failed"
                          ? "Failed"
                          : "Pending",
              paymentStatus:
                o.paymentStatus === "paid"
                  ? "Paid"
                  : o.paymentStatus === "refund_pending"
                    ? "Refund Pending"
                    : "Unpaid",
            }),
          ),
        ),
      )
      .catch((error: unknown) =>
        toast.error(
          error instanceof Error ? error.message : "Could not load orders",
        ),
      )
      .finally(() => setLoading(false));
  }, []);
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]>("All");

  const [searchTerm, setSearchTerm] = useState("");

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesFilter =
        activeFilter === "All" || order.orderStatus === activeFilter;

      const searchValue = searchTerm.toLowerCase();

      const matchesSearch =
        order.batchTitle.toLowerCase().includes(searchValue) ||
        order.farmName.toLowerCase().includes(searchValue) ||
        order.id.toLowerCase().includes(searchValue);

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchTerm, orders]);

  const totalKg = orders
    .filter((order) => order.paymentStatus === "Paid")
    .reduce((total, order) => total + order.quantity, 0);

  const stats = [
    {
      title: "Total Orders",
      value: orders.length.toString().padStart(2, "0"),
      icon: ShoppingBag,
    },
    {
      title: "Confirmed Orders",
      value: orders
        .filter((o) => o.orderStatus === "Confirmed")
        .length.toString()
        .padStart(2, "0"),
      icon: PackageCheck,
    },
    {
      title: "Delivered Orders",
      value: orders
        .filter((o) => o.orderStatus === "Delivered")
        .length.toString()
        .padStart(2, "0"),
      icon: Truck,
    },
    {
      title: "Total Kg Ordered",
      value: `${totalKg} kg`,
      icon: Scale,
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
          My Orders
        </h1>

        <p className="mt-2 text-sm text-[#68765A]">
          View and track all your harvest pre-orders in one place.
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

      {/* Orders Content */}
      <section className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-4 sm:p-6">
        {/* Search and Filter Heading */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#264C00]">All Orders</h2>
            <p className="mt-1 text-sm text-[#82916C]">
              Manage and track your purchases.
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
              placeholder="Search orders or farms..."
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
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-[#F0F5E7]">
              <tr className="text-xs font-semibold text-[#68765A]">
                <th className="px-5 py-4">Batch / Farm</th>
                <th className="px-4 py-4">Quantity</th>
                <th className="px-4 py-4">Total Amount</th>
                <th className="px-4 py-4">Harvest Date</th>
                <th className="px-4 py-4">Order Status</th>
                <th className="px-4 py-4">Payment</th>
                <th className="px-4 py-4">Order ID</th>
                {""}
                <th className="px-4 py-4">Invoice</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E4EAD8]">
              {loading && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-8 text-center text-sm text-[#82916C]"
                  >
                    Loading your orders...
                  </td>
                </tr>
              )}
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="transition-colors hover:bg-[#F7FAF0]"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={order.image}
                        alt={order.batchTitle}
                        className="size-12 shrink-0 rounded-xl border border-[#E4EAD8] object-cover"
                      />

                      <div>
                        <p className="text-sm font-semibold text-[#264C00]">
                          {order.batchTitle}
                        </p>
                        <p className="mt-1 text-xs text-[#82916C]">
                          {order.farmName}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-sm font-medium text-[#264C00]">
                    {order.quantity} kg
                  </td>

                  <td className="px-4 py-4 text-sm font-bold text-[#264C00]">
                    ৳{order.amount.toLocaleString("en-BD")}
                  </td>

                  <td className="px-4 py-4 text-sm text-[#68765A]">
                    {order.harvestDate}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${orderStatusStyles[order.orderStatus]}`}
                    >
                      {order.orderStatus}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${paymentStatusStyles[order.paymentStatus]}`}
                    >
                      {order.paymentStatus}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-xs font-semibold text-[#68765A]">
                    #{order.id}
                  </td>
                  <td className="px-4 py-4">
                    {order.paymentStatus === "Paid" ? (
                      <Link
                        href={`/dashboard/user/orders/${order.orderId}/invoice`}
                        className="text-xs font-bold text-[#5A8203] hover:underline"
                      >
                        Download PDF
                      </Link>
                    ) : (
                      <span className="text-xs text-[#A0AA92]">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Order Cards */}
        <div className="mt-5 space-y-3 md:hidden">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="rounded-xl border border-[#E4EAD8] bg-white p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={order.image}
                    alt={order.batchTitle}
                    className="size-12 shrink-0 rounded-xl border border-[#E4EAD8] object-cover"
                  />

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-[#264C00]">
                      {order.batchTitle}
                    </h3>
                    <p className="mt-1 text-xs text-[#82916C]">
                      {order.farmName}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 text-xs font-semibold text-[#82916C]">
                  #{order.id}
                </span>
              </div>

              <div className="my-4 grid grid-cols-2 gap-4 border-y border-[#E4EAD8] py-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#82916C]">
                    <Weight size={14} />
                    Quantity
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#264C00]">
                    {order.quantity} kg
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#82916C]">
                    <Wallet size={14} />
                    Total Amount
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#264C00]">
                    ৳{order.amount.toLocaleString("en-BD")}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#82916C]">
                    <CalendarDays size={14} />
                    Harvest Date
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#264C00]">
                    {order.harvestDate}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#82916C]">
                    <Package size={14} />
                    Order Status
                  </div>
                  <span
                    className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${orderStatusStyles[order.orderStatus]}`}
                  >
                    {order.orderStatus}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#82916C]">
                  Payment Status
                </span>
                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${paymentStatusStyles[order.paymentStatus]}`}
                >
                  {order.paymentStatus}
                </span>
              </div>
              {order.paymentStatus === "Paid" && (
                <Link
                  href={`/dashboard/user/orders/${order.orderId}/invoice`}
                  className="mt-3 inline-flex text-xs font-bold text-[#5A8203] hover:underline"
                >
                  Download invoice PDF
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {!loading && filteredOrders.length === 0 && (
          <div className="mt-5 rounded-xl border border-dashed border-[#DCE8C9] bg-white px-4 py-12 text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#EAF3D7] text-[#5A8203]">
              <Package size={26} />
            </div>

            <h3 className="mt-4 text-base font-bold text-[#264C00]">
              No orders found
            </h3>

            <p className="mt-2 text-sm text-[#82916C]">
              Try another search term or order status.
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
            Fresh harvest, planned ahead.
          </p>

          <p className="mt-1 text-xs text-[#68765A]">
            Keep track of your upcoming harvest deliveries here.
          </p>
        </div>
      </div>
    </div>
  );
}
