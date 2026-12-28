"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  ShieldCheck,
  ShoppingBasket,
  Sprout,
  X,
  UserRound,
  PackageCheck,
  LockKeyhole,
} from "lucide-react";
import { toast } from "sonner";
import { batchService } from "@/services/batch.service";
import { userService } from "@/services/user.service";
import type { Batch } from "@/types/batch.types";

const money = (n: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(n);

type Profile = Awaited<ReturnType<typeof userService.getMyProfile>>;

const getDhakaDate = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
  }).format(new Date());

export default function BatchDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [batch, setBatch] = useState<Batch | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");
  const [quantity, setQuantity] = useState("");

  useEffect(() => {
    let live = true;

    Promise.all([
      batchService.getBatchById(params.id),
      userService.getMyProfile().catch(() => null),
    ])
      .then(([b, p]) => {
        if (!live) return;

        setBatch(b);
        setProfile(p);
        setPhone(p?.phone || "");
        setDistrict(p?.district || "");
        setAddress(p?.address || "");
        setQuantity(String(b.minOrderKg));
      })
      .catch((e) => {
        toast.error(
          e instanceof Error ? e.message : "Batch could not be loaded",
        );
      })
      .finally(() => {
        if (live) setLoading(false);
      });

    return () => {
      live = false;
    };
  }, [params.id]);

  const numericQuantity = Number(quantity);

  const subtotal =
    batch && Number.isFinite(numericQuantity)
      ? numericQuantity * batch.pricePerKg
      : 0;

  const total = batch ? subtotal + batch.deliveryCharge : 0;

  const harvestDate = batch?.harvestDate.slice(0, 10) || "";
  const harvestPassed = !!batch && harvestDate < getDhakaDate();

  const unavailableReason = !batch
    ? ""
    : batch.availableKg <= 0
      ? "This harvest is sold out."
      : batch.status !== "open"
        ? "Pre-orders are currently closed for this harvest."
        : harvestPassed
          ? "The harvest date has already passed."
          : "";

  const available = !!batch && !unavailableReason;

  const isBuyer = profile?.role === "user";
  const canOpenModal = available && isBuyer;

  const openPreOrder = () => {
    if (!available) return;

    if (!profile) {
      router.push(
        `/login?callbackURL=${encodeURIComponent(`/batches/${params.id}`)}`,
      );
      return;
    }

    if (profile.role !== "user") {
      toast.error("Only buyers can place orders.");
      return;
    }

    setModalOpen(true);
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!profile) {
      router.push(
        `/login?callbackURL=${encodeURIComponent(`/batches/${params.id}`)}`,
      );
      return;
    }

    if (profile.role !== "user") {
      toast.error("Only buyers can place orders.");
      return;
    }

    if (!batch || !available) return;

    if (
      !Number.isInteger(numericQuantity) ||
      numericQuantity < batch.minOrderKg ||
      numericQuantity > batch.availableKg
    ) {
      toast.error(
        `Enter a whole quantity between ${batch.minOrderKg} and ${batch.availableKg} kg.`,
      );
      return;
    }

    if (!phone.trim() || !district.trim() || !address.trim()) {
      toast.error("Please complete all delivery information.");
      return;
    }

    setSubmitting(true);

    try {
      const order = await userService.createOrder({
        batchId: batch._id,
        buyerPhone: phone.trim(),
        deliveryAddress: address.trim(),
        deliveryDistrict: district.trim(),
        quantityKg: numericQuantity,
      });

      const checkout = await userService.createCheckout(order._id);

      window.location.assign(checkout.checkoutUrl);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Unable to start checkout.",
      );
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (!modalOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !submitting) {
        setModalOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [modalOpen, submitting]);

  if (loading) {
    return (
      <main className="page-container py-16">
        <div className="h-80 animate-pulse rounded-3xl bg-[#F0F5E7]" />
      </main>
    );
  }

  if (!batch) {
    return (
      <main className="page-container py-20 text-center">
        <h1 className="text-2xl font-bold text-[#264C00]">
          Harvest batch not found
        </h1>
        <p className="mt-2 text-sm text-[#82916C]">
          The harvest you are looking for may no longer exist.
        </p>
        <Link
          href="/batches"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5A8203]"
        >
          <ArrowLeft size={16} /> Back to harvests
        </Link>
      </main>
    );
  }

  const progress =
    batch.totalKg > 0
      ? Math.max(0, Math.min(100, (batch.availableKg / batch.totalKg) * 100))
      : 0;

  return (
    <main className="min-h-screen bg-white">
      <div className="page-container py-8">
        <Link
          href="/batches"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#5A8203]"
        >
          <ArrowLeft size={16} /> All harvests
        </Link>

        <div className="mt-6 grid gap-9 lg:grid-cols-[1.1fr_.9fr]">
          {/* Batch Information */}
          <section>
            <div className="overflow-hidden rounded-3xl border border-[#E4EAD8] bg-[#F7FAF0]">
              <img
                src={batch.image}
                alt={batch.title}
                className="h-[300px] w-full object-cover sm:h-[430px]"
              />
            </div>

            <div className="mt-7">
              <span className="rounded-full bg-[#EAF3D7] px-3 py-1.5 text-xs font-bold text-[#4F7602]">
                {batch.category}
              </span>

              <h1 className="mt-4 text-3xl font-extrabold text-[#264C00] sm:text-4xl">
                {batch.title}
              </h1>

              <p className="mt-2 text-sm text-[#82916C]">{batch.cropName}</p>

              <p className="mt-5 leading-8 text-[#68765A]">
                {batch.description}
              </p>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-[#F7FAF0] p-4">
                <MapPin className="text-[#719E03]" size={20} />
                <p className="mt-2 text-xs text-[#82916C]">Grown in</p>
                <p className="font-semibold text-[#264C00]">{batch.district}</p>
              </div>

              <div className="rounded-xl bg-[#F7FAF0] p-4">
                <CalendarDays className="text-[#719E03]" size={20} />
                <p className="mt-2 text-xs text-[#82916C]">Expected harvest</p>
                <p className="font-semibold text-[#264C00]">
                  {new Date(batch.harvestDate).toLocaleDateString("en-BD", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "Asia/Dhaka",
                  })}
                </p>
              </div>
            </div>
          </section>

          {/* Order Summary & Farm Information */}
          <div className="space-y-5">
            {/* Order Summary */}
            <aside className="h-fit rounded-3xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-[#82916C]">Price per kg</p>
                  <p className="mt-1 text-3xl font-extrabold text-[#264C00]">
                    {money(batch.pricePerKg)}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${
                    available
                      ? "bg-[#EAF3D7] text-[#4F7602]"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {batch.availableKg <= 0 ? "Sold out" : batch.status}
                </span>
              </div>

              {/* Availability */}
              <div className="mt-6">
                <div className="flex justify-between text-sm">
                  <span className="text-[#68765A]">Available harvest</span>
                  <b className="text-[#264C00]">
                    {batch.availableKg.toLocaleString()} /{" "}
                    {batch.totalKg.toLocaleString()} kg
                  </b>
                </div>

                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#E4EAD8]">
                  <div
                    className="h-full rounded-full bg-[#719E03]"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <p className="text-[#68765A]">
                    Minimum order
                    <b className="mt-1 block text-[#264C00]">
                      {batch.minOrderKg} kg
                    </b>
                  </p>

                  <p className="text-[#68765A]">
                    Delivery charge
                    <b className="mt-1 block text-[#264C00]">
                      {money(batch.deliveryCharge)}
                    </b>
                  </p>
                </div>
              </div>

              {/* Pre-order Button */}
              <div className="mt-7 border-t border-[#E1E9D5] pt-6">
                {profile && profile.role !== "user" && (
                  <p className="mb-3 rounded-xl bg-amber-50 p-3 text-xs font-medium text-amber-800">
                    Only buyers can place orders.
                  </p>
                )}

                {!available && (
                  <p className="mb-3 rounded-xl bg-amber-50 p-3 text-xs font-medium text-amber-800">
                    {unavailableReason}
                  </p>
                )}

                <button
                  type="button"
                  onClick={openPreOrder}
                  disabled={!available || (!!profile && !isBuyer)}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ShoppingBasket size={18} />
                  Pre-order Now
                </button>

                <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-[#82916C]">
                  <LockKeyhole size={12} />
                  Secure checkout · BDT currency
                </p>
              </div>
            </aside>

            {/* Farm Information */}
            <section className="overflow-hidden rounded-3xl border border-[#E4EAD8] bg-white shadow-[0_8px_24px_rgba(38,76,0,0.05)]">
              <div className="flex items-center gap-3 border-b border-[#E8EEDF] bg-[#F7FAF0] px-5 py-4 sm:px-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3D7]">
                  <Sprout size={21} className="text-[#5A8203]" />
                </div>

                <div>
                  <h2 className="font-bold text-[#264C00]">Farm Information</h2>
                  <p className="mt-0.5 text-xs text-[#82916C]">
                    Know where your harvest comes from
                  </p>
                </div>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1F6E8]">
                    <Sprout size={19} className="text-[#719E03]" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-[#82916C]">Farm Name</p>
                    <p className="mt-0.5 font-semibold text-[#264C00]">
                      {batch.farmName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1F6E8]">
                    <ShieldCheck size={19} className="text-[#719E03]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#82916C]">Verified Operator</p>
                    <p className="mt-0.5 font-semibold text-[#264C00]">
                      {batch.operatorName}
                    </p>
                  </div>

                  <span className="flex shrink-0 items-center gap-1 rounded-full bg-[#EAF3D7] px-2.5 py-1 text-[10px] font-bold text-[#4F7602]">
                    <ShieldCheck size={12} />
                    Verified
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1F6E8]">
                    <MapPin size={19} className="text-[#719E03]" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-[#82916C]">Farm Location</p>
                    <p className="mt-0.5 font-semibold text-[#264C00]">
                      {batch.district}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Farm-to-Home Message */}
            <div className="flex min-h-[40px] items-center gap-4 rounded-2xl border border-[#E4EAD8] bg-gradient-to-br from-[#F7FAF0] to-[#EDF5DF] p-5 sm:p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                <Sprout size={25} className="text-[#719E03]" />
              </div>

              <div>
                <h3 className="text-base font-bold text-[#264C00]">
                  From Our Farms to Your Home
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#68765A]">
                  Enjoy fresh seasonal harvests while supporting local farmers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pre-order Modal */}
      {modalOpen && profile?.role === "user" && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17210F]/55 p-3 backdrop-blur-[3px] sm:p-5"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !submitting) {
              setModalOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="preorder-title"
            className="flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            {/* Header - Fixed */}
            <div className="flex shrink-0 items-center justify-between border-b border-[#E8EEDF] px-5 py-3.5 sm:px-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#719E03]">
                  KrishiHaat Order
                </p>
                <h2
                  id="preorder-title"
                  className="mt-0.5 text-lg font-extrabold text-[#264C00]"
                >
                  Complete Your Pre-order
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                disabled={submitting}
                aria-label="Close modal"
                className="rounded-full p-2 text-[#68765A] hover:bg-[#F0F5E7] disabled:opacity-50"
              >
                <X size={19} />
              </button>
            </div>

            {/* Scrollable Content */}
            <form
              onSubmit={submit}
              className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-4 sm:px-6"
            >
              {/* Batch Summary */}
              <div className="flex items-center gap-3 rounded-xl bg-[#F7FAF0] p-3">
                <img
                  src={batch.image}
                  alt={batch.cropName}
                  className="h-14 w-14 shrink-0 rounded-lg object-cover"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-[#264C00]">
                    {batch.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#82916C]">
                    {batch.cropName} · {batch.district}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#5A8203]">
                    {money(batch.pricePerKg)} / kg
                  </p>
                </div>
              </div>

              {/* Buyer Information */}
              <section>
                <h3 className="mb-2.5 text-sm font-bold text-[#264C00]">
                  Buyer Information
                </h3>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs font-semibold text-[#536342]">
                    Full Name
                    <input
                      value={profile.name}
                      readOnly
                      className="mt-1 h-10 w-full rounded-lg border border-[#E1E9D5] bg-[#F7FAF0] px-3 text-sm text-[#68765A] outline-none"
                    />
                  </label>

                  <label className="block text-xs font-semibold text-[#536342]">
                    Email Address
                    <input
                      value={profile.email}
                      readOnly
                      className="mt-1 h-10 w-full rounded-lg border border-[#E1E9D5] bg-[#F7FAF0] px-3 text-sm text-[#68765A] outline-none"
                    />
                  </label>
                </div>

                <label className="mt-3 block text-xs font-semibold text-[#536342]">
                  Phone Number *
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    className="mt-1 h-10 w-full rounded-lg border border-[#DCE5CE] bg-white px-3 text-sm outline-none focus:border-[#719E03]"
                  />
                </label>
              </section>

              {/* Delivery Information */}
              <section>
                <h3 className="mb-2.5 text-sm font-bold text-[#264C00]">
                  Delivery Information
                </h3>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs font-semibold text-[#536342]">
                    Delivery District *
                    <input
                      required
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      placeholder="e.g. Dhaka"
                      className="mt-1 h-10 w-full rounded-lg border border-[#DCE5CE] bg-white px-3 text-sm outline-none focus:border-[#719E03]"
                    />
                  </label>

                  <label className="block text-xs font-semibold text-[#536342]">
                    Delivery Address *
                    <input
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Enter delivery address"
                      className="mt-1 h-10 w-full rounded-lg border border-[#DCE5CE] bg-white px-3 text-sm outline-none focus:border-[#719E03]"
                    />
                  </label>
                </div>
              </section>

              {/* Quantity */}
              <section>
                <h3 className="mb-2 text-sm font-bold text-[#264C00]">
                  Order Quantity
                </h3>

                <label className="block text-xs font-semibold text-[#536342]">
                  Quantity (kg)
                  <input
                    required
                    type="number"
                    min={batch.minOrderKg}
                    max={batch.availableKg}
                    step="1"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="mt-1 h-10 w-full rounded-lg border border-[#DCE5CE] bg-white px-3 text-sm outline-none focus:border-[#719E03]"
                  />
                </label>

                <p className="mt-1.5 text-[11px] text-[#82916C]">
                  Minimum {batch.minOrderKg} kg · Available {batch.availableKg}{" "}
                  kg
                </p>
              </section>

              {/* Price Summary */}
              <section className="rounded-xl border border-[#E4EAD8] bg-[#F7FAF0] p-3.5">
                <h3 className="mb-2 text-sm font-bold text-[#264C00]">
                  Price Summary
                </h3>

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#68765A]">
                    <span>
                      {quantity || 0} kg × {money(batch.pricePerKg)}
                    </span>
                    <span>{money(subtotal)}</span>
                  </div>

                  <div className="flex justify-between text-[#68765A]">
                    <span>Delivery Charge</span>
                    <span>{money(batch.deliveryCharge)}</span>
                  </div>

                  <div className="flex justify-between border-t border-[#DCE5CE] pt-2 font-extrabold text-[#264C00]">
                    <span>Total Amount</span>
                    <span>{money(total)}</span>
                  </div>
                </div>
              </section>
            </form>

            {/* Footer - Always Visible */}
            <div className="shrink-0 border-t border-[#E8EEDF] bg-white px-5 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={() => {
                  const form = document.querySelector<HTMLFormElement>(
                    '[aria-labelledby="preorder-title"] form',
                  );
                  form?.requestSubmit();
                }}
                disabled={
                  submitting ||
                  !available ||
                  !Number.isInteger(numericQuantity) ||
                  numericQuantity < batch.minOrderKg ||
                  numericQuantity > batch.availableKg
                }
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingBasket size={17} />
                {submitting
                  ? "Preparing Checkout..."
                  : "Confirm Pre-order & Pay"}
              </button>

              <p className="mt-2 text-center text-[10px] text-[#82916C]">
                Secure checkout · Stripe payment
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
