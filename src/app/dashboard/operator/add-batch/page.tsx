"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ImagePlus, LoaderCircle, ShieldCheck, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { operatorService } from "@/services/operator.service";
import apiClient from "@/services/api-client";
import type { CropOption, OperatorProfile } from "@/types/operator.types";

const localDateValue = (date: Date) => {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
};

export default function AddBatchPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<OperatorProfile | null>(null);
  const [crops, setCrops] = useState<CropOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [generatingDescription, setGeneratingDescription] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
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
  });

  useEffect(() => {
    Promise.all([operatorService.getMyProfile(), operatorService.getActiveCrops()])
      .then(([user, activeCrops]) => {
        setProfile(user);
        setCrops(activeCrops);
        if (activeCrops[0]) {
          setForm((current) => ({ ...current, cropId: activeCrops[0]._id }));
        }
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Unable to load form data");
      })
      .finally(() => setLoading(false));
  }, []);

  const updateField = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const generateDescription = async () => {
    const selectedCrop = crops.find((crop) => crop._id === form.cropId);
    if (!selectedCrop || !form.title.trim() || !form.district.trim() || !profile?.farmName) {
      toast.error("Select a crop and enter the batch title, district and farm name first.");
      return;
    }
    setGeneratingDescription(true);
    try {
      const response = await apiClient<{success:boolean;data:{description:string}}>("/ai/batch-description", {
        method: "POST",
        body: JSON.stringify({
          cropName: selectedCrop.name,
          title: form.title,
          district: form.district,
          farmName: profile.farmName,
          keywords: form.description || "Describe the upcoming harvest in a clear, factual way.",
        }),
      });
      updateField("description", response.data.description);
      toast.success("Description generated. Please review it before publishing.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to generate description.");
    } finally {
      setGeneratingDescription(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!profile?.isVerified) {
      toast.error("Your operator account is not verified yet.");
      return;
    }

    const totalKg = Number(form.totalKg);
    const pricePerKg = Number(form.pricePerKg);
    const minOrderKg = Number(form.minOrderKg);
    const deliveryCharge = Number(form.deliveryCharge);

    if (
      !Number.isInteger(totalKg) ||
      totalKg <= 0 ||
      !Number.isInteger(minOrderKg) ||
      minOrderKg <= 0 ||
      minOrderKg > totalKg ||
      !Number.isFinite(pricePerKg) ||
      pricePerKg <= 0 ||
      !Number.isFinite(deliveryCharge) ||
      deliveryCharge < 0
    ) {
      toast.error("Please enter valid positive quantities and prices.");
      return;
    }

    setSaving(true);
    try {
      await operatorService.createBatch({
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
      toast.success("Harvest batch created successfully.");
      router.push("/dashboard/operator/my-batches");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to create batch.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="h-96 animate-pulse rounded-2xl bg-[#F0F4E8]" />;
  }

  if (!profile?.isVerified) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-amber-700" size={25} />
          <h2 className="text-lg font-bold text-amber-900">Verification required</h2>
        </div>
        <p className="mt-3 text-sm leading-6 text-amber-800">
          Only verified operators can publish harvest batches. Your account is
          currently waiting for admin verification.
        </p>
        <Link
          href="/dashboard/operator"
          className="mt-5 inline-flex rounded-lg bg-[#719E03] px-4 py-2.5 text-sm font-semibold text-white"
        >
          Back to overview
        </Link>
      </div>
    );
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#DCE5CE] bg-white px-4 py-3 text-sm text-[#264C00] outline-none transition placeholder:text-[#9AA78B] focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10";

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <div>
        <Link
          href="/dashboard/operator"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#5A8203] hover:text-[#264C00]"
        >
          <ArrowLeft size={16} /> Back to overview
        </Link>
        <h2 className="text-2xl font-bold text-[#264C00] sm:text-3xl">Add a Harvest Batch</h2>
        <p className="mt-2 text-sm text-[#82916C]">
          Share your upcoming harvest with buyers across Bangladesh.
        </p>
      </div>

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-7 rounded-2xl border border-[#E4EAD8] bg-white p-5 shadow-sm sm:p-7"
      >
        <section>
          <h3 className="font-bold text-[#264C00]">Operator information</h3>
          <p className="mt-1 text-xs text-[#82916C]">These details are taken from your account.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              ["Operator name", profile.name],
              ["Email address", profile.email],
              ["Farm name", profile.farmName || "Not provided"],
            ].map(([label, value]) => (
              <label key={label} className="block text-xs font-semibold text-[#68765A]">
                {label}
                <input value={value} readOnly className={`${inputClass} cursor-not-allowed bg-[#F7FAF0]`} />
              </label>
            ))}
          </div>
        </section>

        <div className="h-px bg-[#EEF2E7]" />

        <section>
          <h3 className="font-bold text-[#264C00]">Batch details</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-semibold text-[#536342]">
              Crop *
              <select
                required
                value={form.cropId}
                onChange={(event) => updateField("cropId", event.target.value)}
                className={inputClass}
              >
                {crops.length === 0 && <option value="">No active crops available</option>}
                {crops.map((crop) => (
                  <option key={crop._id} value={crop._id}>{crop.name} · {crop.category}</option>
                ))}
              </select>
            </label>

            <label className="text-sm font-semibold text-[#536342]">
              Batch title *
              <input
                required
                maxLength={100}
                value={form.title}
                onChange={(event) => updateField("title", event.target.value)}
                placeholder="e.g. Fresh seasonal tomatoes"
                className={inputClass}
              />
            </label>

            <label className="text-sm font-semibold text-[#536342] sm:col-span-2">
              Description *
              <textarea
                required
                rows={4}
                value={form.description}
                onChange={(event) => updateField("description", event.target.value)}
                placeholder="Describe the harvest quality, farming method, and other useful details..."
                className={inputClass}
              />
              <button type="button" onClick={generateDescription} disabled={generatingDescription} className="mt-3 inline-flex items-center gap-2 rounded-lg border border-[#B9CE8C] bg-[#F7FAF0] px-4 py-2.5 text-xs font-bold text-[#4F7602] transition hover:bg-[#EAF3D7] disabled:opacity-60">
                {generatingDescription ? <LoaderCircle size={15} className="animate-spin"/> : <Sparkles size={15}/>}
                {generatingDescription ? "Writing description..." : "Generate with AI"}
              </button>
            </label>

            <label className="text-sm font-semibold text-[#536342] sm:col-span-2">
              Image URL *
              <div className="relative">
                <ImagePlus className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82916C]" size={18} />
                <input
                  required
                  type="url"
                  value={form.image}
                  onChange={(event) => updateField("image", event.target.value)}
                  placeholder="https://example.com/harvest-image.jpg"
                  className={`${inputClass} pl-11`}
                />
              </div>
              {form.image && (
                <img
                  src={form.image}
                  alt="Batch preview"
                  className="mt-3 h-40 w-full rounded-xl border border-[#E4EAD8] object-cover sm:max-w-xs"
                  onError={(event) => { event.currentTarget.style.display = "none"; }}
                />
              )}
            </label>

            <label className="text-sm font-semibold text-[#536342]">
              District *
              <input
                required
                value={form.district}
                onChange={(event) => updateField("district", event.target.value)}
                placeholder="e.g. Bogura"
                className={inputClass}
              />
            </label>

            <label className="text-sm font-semibold text-[#536342]">
              Harvest date *
              <input
                required
                type="date"
                min={localDateValue(new Date(Date.now() + 86_400_000))}
                value={form.harvestDate}
                onChange={(event) => updateField("harvestDate", event.target.value)}
                className={inputClass}
              />
            </label>
          </div>
        </section>

        <div className="h-px bg-[#EEF2E7]" />

        <section>
          <h3 className="font-bold text-[#264C00]">Quantity and pricing</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Total quantity (kg) *", "totalKg", "1"],
              ["Price per kg (BDT) *", "pricePerKg", "1"],
              ["Minimum order (kg) *", "minOrderKg", "1"],
              ["Delivery charge (BDT)", "deliveryCharge", "0"],
            ].map(([label, key, min]) => (
              <label key={key} className="text-sm font-semibold text-[#536342]">
                {label}
                <input
                  required={key !== "deliveryCharge"}
                  type="number"
                  min={min}
                  step={key === "pricePerKg" || key === "deliveryCharge" ? "0.01" : "1"}
                  value={form[key as keyof typeof form]}
                  onChange={(event) => updateField(key as keyof typeof form, event.target.value)}
                  className={inputClass}
                />
              </label>
            ))}
          </div>
          <p className="mt-3 text-xs text-[#82916C]">
            New batches are automatically published with Open status and available quantity equal to total quantity.
          </p>
        </section>

        <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#EEF2E7] pt-5 sm:flex-row">
          <Link
            href="/dashboard/operator"
            className="rounded-xl border border-[#DCE5CE] px-5 py-3 text-center text-sm font-semibold text-[#536342] hover:bg-[#F7FAF0]"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving || crops.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#4F7602] to-[#719E03] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving && <LoaderCircle size={17} className="animate-spin" />}
            {saving ? "Publishing..." : "Publish Batch"}
          </button>
        </div>
      </form>
    </div>
  );
}
