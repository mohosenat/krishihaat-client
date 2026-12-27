"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  PackageCheck,
  Weight,
  Wallet,
  ArrowRight,
  Clock,
  CheckCircle2,
  Truck,
  Sprout,
  Plus,
  Eye,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { toast } from "sonner";
import { userService, type BuyerOrder } from "@/services/user.service";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface OrderView {
  id: string;
  crop: string;
  quantity: string;
  date: string;
  amount: string;
  amountValue: number;
  status: "Delivered" | "Processing" | "Pending" | "Cancelled" | "Failed";
}
const mapOrder = (order: BuyerOrder): OrderView => ({
  id: order.tranId || order._id.slice(-8).toUpperCase(),
  crop: order.batchTitle || order.cropName,
  quantity: `${order.quantityKg} kg`,
  date: new Date(order.createdAt).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }),
  amount: `৳${order.totalAmount.toLocaleString("en-BD")}`,
  amountValue: order.totalAmount,
  status:
    order.status === "delivered"
      ? "Delivered"
      : order.status === "dispatched" || order.status === "confirmed"
        ? "Processing"
        : order.status === "failed"
          ? "Failed"
          : order.status === "cancelled"
            ? "Cancelled"
            : "Pending",
});
const statusStyles: Record<string, string> = {
  Delivered: "bg-[#EAF3D7] text-[#4F7602]",
  Processing: "bg-amber-50 text-amber-700",
  Pending: "bg-orange-50 text-orange-700",
  Cancelled: "bg-orange-50 text-orange-700",
  Failed: "bg-red-50 text-red-700",
};

const statusIcons: Record<string, typeof CheckCircle2> = {
  Delivered: CheckCircle2,
  Processing: Truck,
  Pending: Clock,
  Cancelled: Clock,
  Failed: Clock,
};

export default function BuyerDashboardPage() {
  const [selectedOrder, setSelectedOrder] = useState<OrderView | null>(null);
  const [orders, setOrders] = useState<BuyerOrder[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    userService
      .getMyOrders()
      .then(setOrders)
      .catch((error: unknown) =>
        toast.error(
          error instanceof Error ? error.message : "Could not load your orders",
        ),
      )
      .finally(() => setLoading(false));
  }, []);
  const recentOrders = orders.slice(0, 3).map(mapOrder);
  const totalOrders = orders.length;
  const activeOrders = orders.filter((o) =>
    ["confirmed", "dispatched"].includes(o.status),
  ).length;
  const totalKg = orders
    .filter((o) => o.paymentStatus === "paid")
    .reduce((sum, o) => sum + o.quantityKg, 0);
  const totalSpent = orders
    .filter((o) => o.paymentStatus === "paid")
    .reduce((sum, o) => sum + o.totalAmount, 0);
  const stats = [
    {
      title: "Total Orders",
      value: String(totalOrders),
      description: "All your orders",
      icon: ShoppingBag,
    },
    {
      title: "Active Orders",
      value: String(activeOrders),
      description: "Confirmed and dispatched",
      icon: PackageCheck,
    },
    {
      title: "Total Purchased",
      value: `${totalKg} kg`,
      description: "Paid harvest purchases",
      icon: Weight,
    },
    {
      title: "Total Spent",
      value: `৳${totalSpent.toLocaleString("en-BD")}`,
      description: "Successful payments",
      icon: Wallet,
    },
  ];
  const chartData = useMemo(() => {
    const months = Array.from({ length: 6 }, (_, i) => {
      const d = new Date();
      d.setDate(1);
      d.setMonth(d.getMonth() - (5 - i));
      return {
        key: `${d.getFullYear()}-${d.getMonth()}`,
        month: d.toLocaleDateString("en-US", { month: "short" }),
        orders: 0,
        spent: 0,
      };
    });
    orders.forEach((order) => {
      const d = new Date(order.createdAt);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      const item = months.find((m) => m.key === key);
      if (item) {
        item.orders += 1;
        if (order.paymentStatus === "paid") item.spent += order.totalAmount;
      }
    });
    return months;
  }, [orders]);

  const paidOrders = orders.filter((order) => order.paymentStatus === "paid");

  const unpaidOrders = orders.filter((order) => order.paymentStatus !== "paid");

  const averageOrderValue = paidOrders.length
    ? totalSpent / paidOrders.length
    : 0;

  const deliveredOrders = orders.filter(
    (order) => order.status === "delivered",
  ).length;

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-8">
      {/* Statistics Cards */}
      <section>
        <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <h3 className="text-xl font-bold tracking-tight text-[#264C00]">
              Your Overview
            </h3>
            <p className="text-sm text-[#82916C]">
              A quick look at your shopping activity.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex h-11 w-fit shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
          >
            <Sprout size={18} />
            Browse Harvest
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="group rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#264C00]/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white shadow-sm">
                    <Icon size={23} />
                  </div>

                  <span className="text-xs font-medium text-[#82916C]">
                    Overview
                  </span>
                </div>

                <div className="mt-5">
                  <p className="text-sm font-medium text-[#68765A]">
                    {stat.title}
                  </p>

                  <h4 className="mt-2 text-2xl font-bold text-[#264C00]">
                    {stat.value}
                  </h4>

                  <p className="mt-1 text-xs text-[#82916C]">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Purchase Activity & Shopping Insights */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Purchase Activity Chart */}
        <div className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 sm:p-6 xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#264C00]">
                Purchase Activity
              </h3>
              <p className="mt-1 text-sm text-[#82916C]">
                Your orders over the last six months.
              </p>
            </div>

            <span className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#5A8203]">
              Last 6 Months
            </span>
          </div>

          {/* White Chart Box */}
          <div className="rounded-xl border border-[#E4EAD8] bg-white p-5">
            {loading ? (
              <div className="h-[220px] animate-pulse rounded-xl bg-[#F7FAF0]" />
            ) : (
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    margin={{ top: 8, right: 8, left: -22, bottom: 0 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#E8EEDF"
                    />

                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#82916C", fontSize: 11 }}
                    />

                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#82916C", fontSize: 11 }}
                    />

                    <Tooltip
                      cursor={{ fill: "#F7FAF0" }}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #E4EAD8",
                        fontSize: "12px",
                      }}
                    />

                    <Bar
                      dataKey="orders"
                      name="Orders"
                      fill="#719E03"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={34}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-[#719E03]" />
            <span className="text-xs text-[#82916C]">
              Number of orders placed each month
            </span>
          </div>
        </div>
        {/* Shopping Insights */}
        <div className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 sm:p-6">
          <div className="mb-5">
            <h3 className="text-lg font-bold text-[#264C00]">
              Shopping Insights
            </h3>
            <p className="mt-1 text-sm text-[#82916C]">
              A summary of your purchases.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-[#E4EAD8] bg-white p-4">
              <div>
                <p className="text-xs text-[#82916C]">Paid Orders</p>
                <h4 className="mt-1 text-xl font-bold text-[#264C00]">
                  {paidOrders.length}
                </h4>
              </div>
              <div className="flex size-10 items-center justify-center rounded-xl bg-[#EAF3D7] text-[#5A8203]">
                <CheckCircle2 size={20} />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[#E4EAD8] bg-white p-4">
              <div>
                <p className="text-xs text-[#82916C]">Unpaid Orders</p>
                <h4 className="mt-1 text-xl font-bold text-[#264C00]">
                  {unpaidOrders.length}
                </h4>
              </div>
              <div className="flex size-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Wallet size={20} />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[#E4EAD8] bg-white p-4">
              <div>
                <p className="text-xs text-[#82916C]">Average Order Value</p>
                <h4 className="mt-1 text-xl font-bold text-[#264C00]">
                  ৳{Math.round(averageOrderValue).toLocaleString("en-BD")}
                </h4>
              </div>
              <div className="flex size-10 items-center justify-center rounded-xl bg-[#EAF3D7] text-[#5A8203]">
                <ShoppingBag size={20} />
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-gradient-to-r from-[#4F7602] to-[#719E03] p-4 text-white">
            <div>
              <p className="text-xs text-white/80">Successfully Delivered</p>
              <h4 className="mt-1 text-2xl font-bold">{deliveredOrders}</h4>
            </div>
            <PackageCheck size={28} className="text-white/90" />
          </div>
        </div>
      </section>

      {/* Orders and Quick Actions */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recent Orders */}
        <div className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 sm:p-6 xl:col-span-2">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-[#264C00]">
                Recent Orders
              </h3>
              <p className="mt-1 text-sm text-[#82916C]">
                Track your latest harvest purchases.
              </p>
            </div>

            <Link
              href="/dashboard/user/orders"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#5A8203] transition-colors hover:text-[#264C00]"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="space-y-3">
            {loading && (
              <div className="rounded-xl bg-white p-6 text-sm text-[#82916C]">
                Loading your orders...
              </div>
            )}
            {!loading && recentOrders.length === 0 && (
              <div className="rounded-xl border border-dashed border-[#DCE8C9] bg-white p-7 text-center text-sm text-[#82916C]">
                No orders yet. Explore current harvest batches to place your
                first pre-order.
              </div>
            )}
            {recentOrders.map((order) => {
              const StatusIcon = statusIcons[order.status];

              return (
                <div
                  key={order.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[#E4EAD8] bg-white p-4 transition-colors hover:border-[#A3BD56] sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3D7] text-[#5A8203]">
                      <Sprout size={21} />
                    </div>

                    <div className="min-w-0">
                      <h4 className="truncate text-sm font-semibold text-[#264C00]">
                        {order.crop}
                      </h4>
                      <p className="mt-1 text-xs text-[#82916C]">
                        {order.id} · {order.quantity}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <div className="sm:text-right">
                      <p className="text-sm font-bold text-[#264C00]">
                        {order.amount}
                      </p>
                      <p className="mt-1 text-xs text-[#82916C]">
                        {order.date}
                      </p>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[order.status]}`}
                    >
                      <StatusIcon size={13} />
                      {order.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedOrder(order)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4EAD8] px-3 py-2 text-xs font-semibold text-[#5A8203] transition-all hover:border-[#719E03] hover:bg-[#F7FAF0]"
                    >
                      <Eye size={14} />
                      Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 sm:p-6">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-[#264C00]">Quick Actions</h3>
            <p className="mt-1 text-sm text-[#82916C]">
              Get things done faster.
            </p>
          </div>

          <div className="space-y-3">
            <Link
              href="/"
              className="group flex items-center justify-between rounded-xl border border-[#E4EAD8] bg-white p-4 transition-all duration-200 hover:border-[#A3BD56] hover:bg-[#F7FAF0]"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white">
                  <Plus size={21} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-[#264C00]">
                    Browse Harvest
                  </span>
                  <span className="mt-1 block text-xs text-[#82916C]">
                    Explore fresh crops
                  </span>
                </span>
              </div>

              <ArrowRight
                size={17}
                className="text-[#719E03] transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/dashboard/user/orders"
              className="group flex items-center justify-between rounded-xl border border-[#E4EAD8] bg-white p-4 transition-all duration-200 hover:border-[#A3BD56] hover:bg-[#F7FAF0]"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white">
                  <ShoppingBag size={20} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-[#264C00]">
                    My Orders
                  </span>
                  <span className="mt-1 block text-xs text-[#82916C]">
                    Manage your purchases
                  </span>
                </span>
              </div>

              <ArrowRight
                size={17}
                className="text-[#719E03] transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="mt-6 rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] p-5 text-white">
            <Sprout size={25} />
            <h4 className="mt-3 font-semibold">Fresh from the Farm!</h4>
            <p className="mt-2 text-xs leading-5 text-white/85">
              Discover seasonal harvests directly from verified farmers.
            </p>
            <Link
              href="/"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white hover:underline"
            >
              Explore Now <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <Dialog
        open={!!selectedOrder}
        onOpenChange={(open) => {
          if (!open) setSelectedOrder(null);
        }}
      >
        <DialogContent className="rounded-2xl border-[#E4EAD8] sm:max-w-md">
          {selectedOrder && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-[#264C00]">
                  Order Details
                </DialogTitle>

                <DialogDescription className="text-[#82916C]">
                  Details of your harvest purchase.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 pt-3">
                <div className="rounded-xl bg-[#F7FAF0] p-4">
                  <p className="text-xs text-[#82916C]">Order ID</p>
                  <p className="mt-1 font-semibold text-[#264C00]">
                    {selectedOrder.id}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between gap-3">
                    <span className="text-sm text-[#82916C]">Crop</span>
                    <span className="text-sm font-semibold text-[#264C00]">
                      {selectedOrder.crop}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-sm text-[#82916C]">Quantity</span>
                    <span className="text-sm font-semibold text-[#264C00]">
                      {selectedOrder.quantity}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-sm text-[#82916C]">Order Date</span>
                    <span className="text-sm font-semibold text-[#264C00]">
                      {selectedOrder.date}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-sm text-[#82916C]">Order Status</span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedOrder.status]}`}
                    >
                      {selectedOrder.status}
                    </span>
                  </div>

                  <div className="border-t border-[#E4EAD8] pt-3">
                    <div className="flex justify-between">
                      <span className="text-sm font-medium text-[#68765A]">
                        Total Amount
                      </span>
                      <span className="text-lg font-bold text-[#4F7602]">
                        {selectedOrder.amount}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
