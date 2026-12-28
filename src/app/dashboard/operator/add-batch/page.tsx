"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ImagePlus,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
  UserRound,
  MapPin,
  Package,
  Wallet,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import { operatorService } from "@/services/operator.service";
import apiClient from "@/services/api-client";
import type { CropOption, OperatorProfile } from "@/types/operator.types";

const localDateValue = (date: Date) => {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
};

const initialForm = {
  cropId: "",
  title: "",
  description: "",
  image: "",
  district: "",
  harvestDate: "",
  totalKg: "",
  pricePerKg: "",
  minOrderKg: "",
  deliveryCharge: "1",
};

export default function AddBatchPage() {
  const router = useRouter();

  const [profile, setProfile] = useState<OperatorProfile | null>(null);
  const [crops, setCrops] = useState<CropOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [generatingDescription, setGeneratingDescription] = useState(false);
  const [error, setError] = useState("");
  const [imageError, setImageError] = useState(false);

  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    Promise.all([
      operatorService.getMyProfile(),
      operatorService.getActiveCrops(),
    ])
      .then(([user, activeCrops]) => {
        setProfile(user);
        setCrops(activeCrops);

        if (activeCrops[0]) {
          setForm((current) => ({
            ...current,
            cropId: activeCrops[0]._id,
          }));
        }
      })
      .catch((err: unknown) => {
        setError(
          err instanceof Error ? err.message : "Unable to load form data.",
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const updateField = (key: keyof typeof form, value: string) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));

    if (key === "image") {
      setImageError(false);
    }
  };

  // AI Description Generator
  const generateDescription = async () => {
    const selectedCrop = crops.find((crop) => crop._id === form.cropId);

    if (
      !selectedCrop ||
      !form.title.trim() ||
      !form.district.trim() ||
      !profile?.farmName?.trim()
    ) {
      toast.error(
        "Select a crop and enter the batch title, district and farm name first.",
      );
      return;
    }

    setGeneratingDescription(true);

    try {
      const response = await apiClient<{
        success: boolean;
        data: { description: string };
      }>("/ai/batch-description", {
        method: "POST",
        body: JSON.stringify({
          cropName: selectedCrop.name,
          title: form.title.trim(),
          district: form.district.trim(),
          farmName: profile.farmName,
          keywords:
            form.description.trim() ||
            "Describe the upcoming harvest in a clear, factual way.",
        }),
      });

      const generatedDescription = response.data?.description?.trim();

      if (!generatedDescription) {
        throw new Error("AI did not return a description.");
      }

      updateField("description", generatedDescription);

      toast.success(
        "Description generated successfully. Please review it before publishing.",
      );
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Unable to generate description.",
      );
    } finally {
      setGeneratingDescription(false);
    }
  };

  // Form Submission
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!profile?.isVerified) {
      toast.error("Your operator account is not verified yet.");
      return;
    }

    if (!form.cropId || !crops.some((crop) => crop._id === form.cropId)) {
      toast.error("Please select an active crop.");
      return;
    }

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.image.trim() ||
      !form.district.trim() ||
      !form.harvestDate
    ) {
      toast.error("Please complete all required fields.");
      return;
    }

    const today = localDateValue(new Date());

    if (form.harvestDate <= today) {
      toast.error("Harvest date must be a future date.");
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
      deliveryCharge <= 0
    ) {
      toast.error(
        "Enter positive values for all quantity and pricing fields. Minimum order cannot exceed total quantity.",
      );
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
        availableKg: totalKg,
        pricePerKg,
        minOrderKg,
        deliveryCharge,
        status: "open",
      });

      toast.success("Harvest batch created successfully.");

      router.push("/dashboard/operator/my-batches");
      router.refresh();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Unable to create batch.",
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#DCE5CE] bg-white px-4 py-3 text-sm font-normal text-[#264C00] outline-none placeholder:text-[#A0AA93] focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10";

  const labelClass = "block text-sm font-semibold text-[#536342]";

  const sectionClass =
    "rounded-2xl border border-[#E4EAD8] bg-white p-5 sm:p-6";

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl rounded-2xl border border-[#E4EAD8] bg-white p-8 text-center">
        <LoaderCircle size={28} className="mx-auto text-[#719E03]" />
        <p className="mt-3 text-sm text-[#82916C]">
          Loading your batch form...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-4xl rounded-2xl border border-red-200 bg-red-50 p-6">
        <h2 className="font-bold text-red-800">Unable to load batch form</h2>

        <p className="mt-2 text-sm text-red-700">{error}</p>

        <Link
          href="/dashboard/operator"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#719E03] px-4 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft size={16} />
          Back to overview
        </Link>
      </div>
    );
  }

  if (!profile?.isVerified) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 p-6">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-amber-700" size={25} />

          <h2 className="text-lg font-bold text-amber-900">
            Verification required
          </h2>
        </div>

        <p className="mt-3 text-sm leading-6 text-amber-800">
          Only verified operators can publish harvest batches. Your account is
          currently waiting for admin verification.
        </p>

        <Link
          href="/dashboard/operator"
          className="mt-5 inline-flex rounded-xl bg-[#719E03] px-4 py-2.5 text-sm font-semibold text-white"
        >
          Back to overview
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 pb-8">
      {/* Page Header */}
      <div>
        <Link
          href="/dashboard/operator"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#5A8203] hover:text-[#264C00]"
        >
          <ArrowLeft size={16} />
          Back to overview
        </Link>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E4EAD8] bg-gradient-to-r from-[#F7FAF0] to-white p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-lg bg-[#EAF3D7] p-2 text-[#4F7602]">
                <Package size={20} />
              </span>

              <span className="text-xs font-bold uppercase tracking-wider text-[#719E03]">
                Operator workspace
              </span>
            </div>

            <h1 className="text-2xl font-bold text-[#264C00] sm:text-3xl">
              Add a Harvest Batch
            </h1>

            <p className="mt-2 max-w-lg text-sm leading-6 text-[#82916C]">
              List your upcoming harvest and connect directly with buyers across
              Bangladesh.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 self-start rounded-full border border-[#CFE0AC] bg-white px-3 py-2 sm:self-center">
            <CheckCircle2 size={16} className="text-[#719E03]" />

            <span className="text-xs font-bold text-[#4F7602]">
              Verified Operator
            </span>
          </div>
        </div>
      </div>

      {crops.length === 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          No active crops are currently available. Please contact an
          administrator before creating a batch.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Operator Information */}
        <section className={sectionClass}>
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-[#EAF3D7] p-2.5 text-[#4F7602]">
              <UserRound size={19} />
            </span>

            <div>
              <h2 className="font-bold text-[#264C00]">Operator Information</h2>

              <p className="mt-1 text-xs text-[#82916C]">
                Account details are automatically filled in.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ["Operator name", profile.name],
              ["Email address", profile.email],
              ["Farm name", profile.farmName || "Not provided"],
            ].map(([label, value]) => (
              <label key={label} className={labelClass}>
                {label}

                <input
                  value={value}
                  readOnly
                  className={`${inputClass} cursor-not-allowed bg-[#F7FAF0]`}
                />
              </label>
            ))}
          </div>
        </section>

        {/* Batch Details */}
        <section className={sectionClass}>
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-[#EAF3D7] p-2.5 text-[#4F7602]">
              <Package size={19} />
            </span>

            <div>
              <h2 className="font-bold text-[#264C00]">Batch Details</h2>

              <p className="mt-1 text-xs text-[#82916C]">
                Provide the basic information about your harvest.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              Crop *
              <select
                required
                value={form.cropId}
                onChange={(event) => updateField("cropId", event.target.value)}
                className={inputClass}
              >
                <option value="" disabled>
                  Select a crop
                </option>

                {crops.map((crop) => (
                  <option key={crop._id} value={crop._id}>
                    {crop.name} · {crop.category}
                  </option>
                ))}
              </select>
            </label>

            <label className={labelClass}>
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

            <label className={`${labelClass} sm:col-span-2`}>
              Description *
              <textarea
                required
                minLength={10}
                maxLength={2000}
                rows={4}
                value={form.description}
                onChange={(event) =>
                  updateField("description", event.target.value)
                }
                placeholder="Describe the harvest quality, farming method, freshness and other useful details..."
                className={`${inputClass} resize-y leading-6`}
              />
              <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-xs font-normal text-[#82916C]">
                  Write a clear and informative description for buyers.
                </p>

                <button
                  type="button"
                  onClick={generateDescription}
                  disabled={generatingDescription}
                  className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-[#B9CE8C] bg-[#F7FAF0] px-4 py-2.5 text-xs font-bold text-[#4F7602] hover:bg-[#EAF3D7] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {generatingDescription ? (
                    <LoaderCircle size={15} />
                  ) : (
                    <Sparkles size={15} />
                  )}

                  {generatingDescription ? "Generating..." : "Generate with AI"}
                </button>
              </div>
            </label>
          </div>
        </section>

        {/* Harvest Information */}
        <section className={sectionClass}>
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-[#EAF3D7] p-2.5 text-[#4F7602]">
              <MapPin size={19} />
            </span>

            <div>
              <h2 className="font-bold text-[#264C00]">Harvest Information</h2>

              <p className="mt-1 text-xs text-[#82916C]">
                Add the harvest location, image and expected date.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className={`${labelClass} sm:col-span-2`}>
              Harvest Image URL *
              <div className="relative">
                <ImagePlus
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82916C]"
                  size={18}
                />

                <input
                  required
                  type="url"
                  value={form.image}
                  onChange={(event) => updateField("image", event.target.value)}
                  placeholder="https://example.com/harvest-image.jpg"
                  className={`${inputClass} pl-11`}
                />
              </div>
              <p className="mt-2 text-xs font-normal text-[#82916C]">
                Add a direct image URL of your harvest.
              </p>
            </label>

            {form.image && !imageError && (
              <div className="sm:col-span-2">
                <div className="overflow-hidden rounded-xl border border-[#E4EAD8] bg-[#F7FAF0] p-2 sm:max-w-sm">
                  <img
                    src={form.image}
                    alt="Harvest batch preview"
                    className="h-44 w-full rounded-lg object-cover"
                    onError={() => setImageError(true)}
                  />

                  <p className="px-2 py-2 text-xs font-medium text-[#68765A]">
                    Image preview
                  </p>
                </div>
              </div>
            )}

            {form.image && imageError && (
              <p className="text-xs font-medium text-red-600 sm:col-span-2">
                Image could not be loaded. Please check the URL.
              </p>
            )}

            <label className={labelClass}>
              District *
              <input
                required
                value={form.district}
                onChange={(event) =>
                  updateField("district", event.target.value)
                }
                placeholder="e.g. Bogura"
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              Harvest date *
              <input
                required
                type="date"
                min={localDateValue(new Date(Date.now() + 86_400_000))}
                value={form.harvestDate}
                onChange={(event) =>
                  updateField("harvestDate", event.target.value)
                }
                className={inputClass}
              />
              <span className="mt-2 block text-xs font-normal text-[#82916C]">
                Select a date after today.
              </span>
            </label>
          </div>
        </section>

        {/* Quantity and Pricing */}
        <section className={sectionClass}>
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-[#EAF3D7] p-2.5 text-[#4F7602]">
              <Wallet size={19} />
            </span>

            <div>
              <h2 className="font-bold text-[#264C00]">Quantity & Pricing</h2>

              <p className="mt-1 text-xs text-[#82916C]">
                Set the available quantity and your selling price.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className={labelClass}>
              Total quantity (kg) *
              <input
                required
                type="number"
                min="1"
                step="1"
                value={form.totalKg}
                onChange={(event) => updateField("totalKg", event.target.value)}
                placeholder="e.g. 500"
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              Price per kg (BDT) *
              <input
                required
                type="number"
                min="0.01"
                step="0.01"
                value={form.pricePerKg}
                onChange={(event) =>
                  updateField("pricePerKg", event.target.value)
                }
                placeholder="e.g. 65"
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              Minimum order (kg) *
              <input
                required
                type="number"
                min="1"
                step="1"
                value={form.minOrderKg}
                onChange={(event) =>
                  updateField("minOrderKg", event.target.value)
                }
                placeholder="e.g. 5"
                className={inputClass}
              />
            </label>

            <label className={labelClass}>
              Delivery charge (BDT) *
              <input
                required
                type="number"
                min="0.01"
                step="0.01"
                value={form.deliveryCharge}
                onChange={(event) =>
                  updateField("deliveryCharge", event.target.value)
                }
                placeholder="e.g. 80"
                className={inputClass}
              />
            </label>
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#DCE8C8] bg-[#F7FAF0] p-4">
            <CheckCircle2
              size={18}
              className="mt-0.5 shrink-0 text-[#719E03]"
            />

            <p className="text-xs leading-5 text-[#68765A]">
              Your batch will be published with{" "}
              <strong className="text-[#4F7602]">Open</strong> status. Available
              quantity will automatically match your total quantity.
            </p>
          </div>
        </section>

        {/* Form Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 rounded-2xl border border-[#E4EAD8] bg-white p-4 sm:flex-row sm:p-5">
          <Link
            href="/dashboard/operator"
            className="rounded-xl border border-[#DCE5CE] px-6 py-3 text-center text-sm font-semibold text-[#536342] hover:bg-[#F7FAF0]"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving || crops.length === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#4F7602] to-[#719E03] px-7 py-3 text-sm font-bold text-white shadow-sm hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving && <LoaderCircle size={17} />}

            {saving ? "Publishing..." : "Publish Harvest Batch"}
          </button>
        </div>
      </form>
    </div>
  );
}
