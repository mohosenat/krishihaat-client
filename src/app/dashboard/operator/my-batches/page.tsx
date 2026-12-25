"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  LoaderCircle,
  Package,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { operatorService } from "@/services/operator.service";
import type { Batch } from "@/types/batch.types";
import type { CropOption, OperatorProfile } from "@/types/operator.types";

const dateText = (date: string) =>
  new Date(date).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const money = (amount: number) =>
  `৳${amount.toLocaleString("en-BD", { maximumFractionDigits: 0 })}`;

const statusClass: Record<string, string> = {
  open: "bg-[#EAF3D7] text-[#4F7602]",
  dispatched: "bg-blue-50 text-blue-700",
  delivered: "bg-emerald-50 text-emerald-700",
  cancelled: "bg-red-50 text-red-700",
};

type BatchForm = {
  cropId: string;
  title: string;
  description: string;
  image: string;
  district: string;
  harvestDate: string;
  totalKg: string;
  pricePerKg: string;
  minOrderKg: string;
  deliveryCharge: string;
};

const emptyForm: BatchForm = {
  cropId: "",
  title: "",
  description: "",
  image: "",
  district: "",
  harvestDate: "",
  totalKg: "",
  pricePerKg: "",
  minOrderKg: "",
  deliveryCharge: "0",
};

export default function MyBatchesPage() {
  const [profile, setProfile] = useState<OperatorProfile | null>(null);
  const [batches, setBatches] = useState<Batch[]>([]);
  const [crops, setCrops] = useState<CropOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState<Batch | null>(null);
  const [form, setForm] = useState<BatchForm>(emptyForm);
  const [confirm, setConfirm] = useState<{
    batch: Batch;
    action: "delete" | "cancel";
  } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [user, data, activeCrops] = await Promise.all([
        operatorService.getMyProfile(),
        operatorService.getMyBatches(),
        operatorService.getActiveCrops(),
      ]);
      setProfile(user);
      setBatches(data);
      setCrops(activeCrops);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to load batches.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const openEdit = (batch: Batch) => {
    setEditing(batch);
    setForm({
      cropId: batch.cropId,
      title: batch.title,
      description: batch.description,
      image: batch.image,
      district: batch.district,
      harvestDate: batch.harvestDate.slice(0, 10),
      totalKg: String(batch.totalKg),
      pricePerKg: String(batch.pricePerKg),
      minOrderKg: String(batch.minOrderKg),
      deliveryCharge: String(batch.deliveryCharge),
    });
  };

  const saveEdit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editing) return;

    const totalKg = Number(form.totalKg);
    const minOrderKg = Number(form.minOrderKg);
    const pricePerKg = Number(form.pricePerKg);
    const deliveryCharge = Number(form.deliveryCharge);

    if (
      !Number.isInteger(totalKg) ||
      totalKg <= 0 ||
      totalKg < editing.totalKg - editing.availableKg ||
      !Number.isInteger(minOrderKg) ||
      minOrderKg < 1 ||
      minOrderKg > totalKg ||
      pricePerKg <= 0 ||
      deliveryCharge < 0
    ) {
      toast.error("Check the quantity and pricing values. Total kg cannot be below sold quantity.");
      return;
    }

    setBusy(true);
    try {
      await operatorService.updateBatch(editing._id, {
        cropId: form.cropId,
        title: form.title.trim(),
        description: form.description.trim(),
        image: form.image.trim(),
        district: form.district.trim(),
        harvestDate: form.harvestDate,
        totalKg,
        pricePerKg,
        minOrderKg,
        deliveryCharge,
      });
      toast.success("Batch updated successfully.");
      setEditing(null);
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to update batch.");
    } finally {
      setBusy(false);
    }
  };

  const runConfirmedAction = async () => {
    if (!confirm) return;
    setBusy(true);
    try {
      if (confirm.action === "delete") {
        await operatorService.deleteBatch(confirm.batch._id);
        toast.success("Batch deleted successfully.");
      } else {
        await operatorService.updateBatchStatus(confirm.batch._id, "cancelled");
        toast.success("Batch cancelled. Paid confirmed orders are now refund pending.");
      }
      setConfirm(null);
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "The action could not be completed.");
    } finally {
      setBusy(false);
    }
  };

  const changeStatus = async (batch: Batch, status: "dispatched" | "delivered") => {
    setBusy(true);
    try {
      await operatorService.updateBatchStatus(batch._id, status);
      toast.success(status === "dispatched" ? "Batch marked as dispatched." : "Batch marked as delivered.");
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to update batch status.");
    } finally {
      setBusy(false);
    }
  };

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-[#DCE5CE] px-3 py-2.5 text-sm text-[#264C00] outline-none focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10";

  if (loading) {
    return <div className="h-96 animate-pulse rounded-2xl bg-[#F0F4E8]" />;
  }

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-[#719E03]">Operator workspace</p>
          <h2 className="mt-1 text-2xl font-bold text-[#264C00] sm:text-3xl">My Batches</h2>
          <p className="mt-2 text-sm text-[#82916C]">
            Manage your harvest listings and track their progress.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void load()}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE5CE] px-4 py-2.5 text-sm font-semibold text-[#536342] hover:bg-[#F7FAF0]"
          >
            <RefreshCw size={16} /> Refresh
          </button>
          {profile?.isVerified && (
            <Link
              href="/dashboard/operator/add-batch"
              className="inline-flex items-center gap-2 rounded-xl bg-[#719E03] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#5A8203]"
            >
              <Plus size={17} /> Add Batch
            </Link>
          )}
        </div>
      </div>

      {!profile?.isVerified && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Your operator account is not verified. Batch management actions are disabled until verification.
        </div>
      )}

      {batches.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#DCE5CE] bg-white px-6 py-16 text-center">
          <Package className="mx-auto text-[#A9BF82]" size={38} />
          <h3 className="mt-4 font-bold text-[#264C00]">No batches found</h3>
          <p className="mt-1 text-sm text-[#82916C]">Create your first harvest listing to get started.</p>
          {profile?.isVerified && (
            <Link href="/dashboard/operator/add-batch" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#719E03] px-4 py-2.5 text-sm font-semibold text-white">
              <Plus size={16} /> Add your first batch
            </Link>
          )}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#E4EAD8] bg-white">
          <div className="flex items-center justify-between border-b border-[#E4EAD8] px-5 py-4">
            <div>
              <h3 className="font-bold text-[#264C00]">All harvest batches</h3>
              <p className="mt-1 text-xs text-[#82916C]">{batches.length} batch(es)</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-[#F7FAF0] text-xs uppercase tracking-wide text-[#68765A]">
                <tr>
                  <th className="px-5 py-4 font-semibold">Batch</th>
                  <th className="px-4 py-4 font-semibold">Harvest date</th>
                  <th className="px-4 py-4 font-semibold">Sold / Total</th>
                  <th className="px-4 py-4 font-semibold">Price / kg</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2E7]">
                {batches.map((batch) => {
                  const soldKg = batch.totalKg - batch.availableKg;
                  return (
                    <tr key={batch._id} className="align-middle hover:bg-[#FCFDF9]">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img src={batch.image} alt={batch.cropName} className="size-12 rounded-lg border border-[#E4EAD8] object-cover" />
                          <div className="max-w-[240px]">
                            <p className="truncate font-semibold text-[#264C00]">{batch.title}</p>
                            <p className="mt-1 text-xs text-[#82916C]">{batch.cropName} · {batch.district}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-[#536342]">
                        <span className="inline-flex items-center gap-2"><CalendarDays size={15} className="text-[#82916C]" />{dateText(batch.harvestDate)}</span>
                      </td>
                      <td className="px-4 py-4 font-medium text-[#264C00]">{soldKg} / {batch.totalKg} kg</td>
                      <td className="px-4 py-4 font-semibold text-[#264C00]">{money(batch.pricePerKg)}</td>
                      <td className="px-4 py-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusClass[batch.status] || "bg-gray-100 text-gray-700"}`}>
                          {batch.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap justify-end gap-2">
                          <Link
                            href={`/dashboard/operator/my-batches/${batch._id}`}
                            title="View orders"
                            className="inline-flex items-center gap-1 rounded-lg border border-[#DCE5CE] px-2.5 py-2 text-xs font-semibold text-[#536342] hover:bg-[#F7FAF0]"
                          >
                            Orders <ArrowUpRight size={14} />
                          </Link>
                          {profile?.isVerified && batch.status === "open" && (
                            <>
                              <button onClick={() => openEdit(batch)} className="rounded-lg border border-[#DCE5CE] p-2 text-[#5A8203] hover:bg-[#F7FAF0]" title="Edit batch">
                                <Pencil size={15} />
                              </button>
                              <button onClick={() => setConfirm({ batch, action: "delete" })} className="rounded-lg border border-red-100 p-2 text-red-600 hover:bg-red-50" title="Delete batch">
                                <Trash2 size={15} />
                              </button>
                              <button onClick={() => void changeStatus(batch, "dispatched")} disabled={busy} className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-50">
                                <Truck size={14} /> Dispatch
                              </button>
                              <button onClick={() => setConfirm({ batch, action: "cancel" })} className="rounded-lg border border-red-100 px-2.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50">
                                Cancel
                              </button>
                            </>
                          )}
                          {profile?.isVerified && batch.status === "dispatched" && (
                            <button onClick={() => void changeStatus(batch, "delivered")} disabled={busy} className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-50">
                              <Check size={14} /> Mark Delivered
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-3xl rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E4EAD8] px-5 py-4">
              <div>
                <h3 className="font-bold text-[#264C00]">Edit batch</h3>
                <p className="mt-1 text-xs text-[#82916C]">Only open batches can be edited.</p>
              </div>
              <button onClick={() => setEditing(null)} aria-label="Close edit form" className="rounded-lg p-2 text-[#68765A] hover:bg-[#F7FAF0]"><X size={20} /></button>
            </div>
            <form onSubmit={saveEdit} className="max-h-[75vh] space-y-4 overflow-y-auto p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-xs font-semibold text-[#536342]">Crop
                  <select required value={form.cropId} onChange={(e) => setForm({ ...form, cropId: e.target.value })} className={inputClass}>
                    {crops.map((crop) => <option key={crop._id} value={crop._id}>{crop.name} · {crop.category}</option>)}
                  </select>
                </label>
                <label className="text-xs font-semibold text-[#536342]">Title
                  <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputClass} />
                </label>
                <label className="text-xs font-semibold text-[#536342] sm:col-span-2">Description
                  <textarea required rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputClass} />
                </label>
                <label className="text-xs font-semibold text-[#536342] sm:col-span-2">Image URL
                  <input required type="url" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className={inputClass} />
                </label>
                <label className="text-xs font-semibold text-[#536342]">District
                  <input required value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className={inputClass} />
                </label>
                <label className="text-xs font-semibold text-[#536342]">Harvest date
                  <input required type="date" value={form.harvestDate} onChange={(e) => setForm({ ...form, harvestDate: e.target.value })} className={inputClass} />
                </label>
                <label className="text-xs font-semibold text-[#536342]">Total kg
                  <input required type="number" min={editing.totalKg - editing.availableKg} step="1" value={form.totalKg} onChange={(e) => setForm({ ...form, totalKg: e.target.value })} className={inputClass} />
                  <span className="mt-1 block font-normal text-[#82916C]">Already sold: {editing.totalKg - editing.availableKg} kg</span>
                </label>
                <label className="text-xs font-semibold text-[#536342]">Price per kg (BDT)
                  <input required type="number" min="1" step="0.01" value={form.pricePerKg} onChange={(e) => setForm({ ...form, pricePerKg: e.target.value })} className={inputClass} />
                </label>
                <label className="text-xs font-semibold text-[#536342]">Minimum order (kg)
                  <input required type="number" min="1" step="1" value={form.minOrderKg} onChange={(e) => setForm({ ...form, minOrderKg: e.target.value })} className={inputClass} />
                </label>
                <label className="text-xs font-semibold text-[#536342]">Delivery charge (BDT)
                  <input type="number" min="0" step="0.01" value={form.deliveryCharge} onChange={(e) => setForm({ ...form, deliveryCharge: e.target.value })} className={inputClass} />
                </label>
              </div>
              <div className="flex justify-end gap-3 border-t border-[#EEF2E7] pt-4">
                <button type="button" onClick={() => setEditing(null)} className="rounded-lg border border-[#DCE5CE] px-4 py-2.5 text-sm font-semibold text-[#536342]">Cancel</button>
                <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-lg bg-[#719E03] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60">
                  {busy && <LoaderCircle size={15} className="animate-spin" />} Save changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {confirm && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex size-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
              {confirm.action === "delete" ? <Trash2 size={21} /> : <Truck size={21} />}
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#264C00]">
              {confirm.action === "delete" ? "Delete this batch?" : "Cancel this batch?"}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#68765A]">
              {confirm.action === "delete"
                ? "This action permanently removes the batch. Batches with confirmed orders cannot be deleted."
                : "Confirmed orders for this batch will be cancelled. Any paid order will be marked Refund Pending and must be refunded separately."}
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setConfirm(null)} className="rounded-lg border border-[#DCE5CE] px-4 py-2.5 text-sm font-semibold text-[#536342]">Keep batch</button>
              <button onClick={() => void runConfirmedAction()} disabled={busy} className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60">
                {busy && <LoaderCircle size={15} className="animate-spin" />}
                {confirm.action === "delete" ? "Delete batch" : "Confirm cancellation"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
