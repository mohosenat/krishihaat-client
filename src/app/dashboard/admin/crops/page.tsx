"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Leaf,
  X,
  Search,
  RefreshCw,
  Sprout,
  CheckCircle2,
  CircleSlash,
  Tags,
  CalendarDays,
} from "lucide-react";
import { toast } from "sonner";
import { adminService } from "@/services/admin.service";
import type { AdminCrop } from "@/types/admin.types";

const categories = [
  "Fruit",
  "Vegetable",
  "Rice & Grain",
  "Fish",
  "Honey & Dairy",
  "Spice",
];

const emptyForm = {
  name: "",
  category: "Vegetable",
  image: "",
  season: "",
  description: "",
};

const statCardStyle =
  "rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md";

export default function AdminCropsPage() {
  const [crops, setCrops] = useState<AdminCrop[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCrop | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");

  const load = useCallback(async () => {
    setLoading(true);

    try {
      setCrops(await adminService.getCrops());
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not load crops",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const visible = useMemo(
    () =>
      crops.filter((crop) =>
        `${crop.name} ${crop.category} ${crop.season}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [crops, search],
  );

  const activeCount = crops.filter((crop) => crop.isActive).length;
  const inactiveCount = crops.length - activeCount;
  const categoryCount = new Set(crops.map((crop) => crop.category)).size;

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (crop: AdminCrop) => {
    setEditing(crop);
    setForm({
      name: crop.name,
      category: crop.category,
      image: crop.image,
      season: crop.season,
      description: crop.description,
    });
    setModalOpen(true);
  };

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.image.trim() ||
      !form.season.trim() ||
      !form.description.trim()
    ) {
      toast.error("Please complete all crop fields.");
      return;
    }

    setSaving(true);

    try {
      if (editing) {
        await adminService.updateCrop(editing._id, form);
      } else {
        await adminService.createCrop(form);
      }

      toast.success(
        editing ? "Crop updated successfully." : "Crop added successfully.",
      );

      setModalOpen(false);
      await load();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to save crop",
      );
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (crop: AdminCrop) => {
    try {
      await adminService.updateCrop(crop._id, {
        isActive: !crop.isActive,
      });

      toast.success(crop.isActive ? "Crop deactivated." : "Crop activated.");

      await load();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to update crop",
      );
    }
  };

  const remove = async (crop: AdminCrop) => {
    if (
      !window.confirm(
        `Delete "${crop.name}"? This is only allowed if no batch uses this crop.`,
      )
    ) {
      return;
    }

    try {
      await adminService.deleteCrop(crop._id);
      toast.success("Crop deleted.");
      await load();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to delete crop",
      );
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-7">
      {/* Page Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-[#719E03]">
            Admin Dashboard
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#264C00] sm:text-3xl">
            Manage Crops
          </h1>
          <p className="mt-2 text-sm text-[#68765A]">
            Create, update and manage crop availability across the marketplace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => void load()}
            disabled={loading}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-[#A3BD56] bg-white px-3.5 text-sm font-semibold text-[#4F7602] transition hover:bg-[#F7FAF0] disabled:opacity-60"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            onClick={openCreate}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#4F7602] to-[#719E03] px-4 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            <Plus size={17} />
            Add Crop
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className={statCardStyle}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#68765A]">Total Crops</p>
              <h3 className="mt-2 text-2xl font-bold text-[#264C00]">
                {crops.length}
              </h3>
            </div>
            <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white">
              <Sprout size={23} />
            </div>
          </div>
          <p className="mt-3 text-xs text-[#82916C]">All registered crops</p>
        </div>

        <div className={statCardStyle}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#68765A]">Active Crops</p>
              <h3 className="mt-2 text-2xl font-bold text-[#264C00]">
                {activeCount}
              </h3>
            </div>
            <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white">
              <CheckCircle2 size={23} />
            </div>
          </div>
          <p className="mt-3 text-xs text-[#82916C]">
            Currently available crops
          </p>
        </div>

        <div className={statCardStyle}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#68765A]">
                Inactive Crops
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[#264C00]">
                {inactiveCount}
              </h3>
            </div>
            <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white">
              <CircleSlash size={23} />
            </div>
          </div>
          <p className="mt-3 text-xs text-[#82916C]">
            Currently unavailable crops
          </p>
        </div>

        <div className={statCardStyle}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#68765A]">Categories</p>
              <h3 className="mt-2 text-2xl font-bold text-[#264C00]">
                {categoryCount}
              </h3>
            </div>
            <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white">
              <Tags size={23} />
            </div>
          </div>
          <p className="mt-3 text-xs text-[#82916C]">Categories in use</p>
        </div>
      </section>

      {/* Crop Management */}
      <section className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-4 sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-[#264C00]">Crop Directory</h2>
          <p className="mt-1 text-sm text-[#82916C]">
            Browse and manage all crops registered in the marketplace.
          </p>
        </div>

        {/* Search */}
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-md">
            <Search
              size={18}
              className="absolute top-1/2 left-3 -translate-y-1/2 text-[#82916C]"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search crop, category or season..."
              className="h-11 w-full rounded-xl border border-[#E4EAD8] bg-white pr-3 pl-10 text-sm text-[#264C00] outline-none transition placeholder:text-[#A0AA93] focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10"
            />
          </div>

          <span className="text-xs font-medium text-[#82916C]">
            {visible.length} {visible.length === 1 ? "crop" : "crops"} found
          </span>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-hidden rounded-xl border border-[#E4EAD8] bg-white md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-[#F0F5E7] text-xs font-semibold uppercase tracking-wide text-[#68765A]">
                <tr>
                  <th className="px-5 py-4">Crop</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Season</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E4EAD8]">
                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-14 text-center text-sm text-[#82916C]"
                    >
                      Loading crops...
                    </td>
                  </tr>
                ) : visible.length ? (
                  visible.map((crop) => (
                    <tr
                      key={crop._id}
                      className="transition-colors hover:bg-[#F7FAF0]"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={crop.image}
                            alt={crop.name}
                            className="size-12 rounded-xl border border-[#E4EAD8] object-cover"
                          />
                          <span className="font-semibold text-[#264C00]">
                            {crop.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-[#536342]">
                        {crop.category}
                      </td>

                      <td className="px-5 py-4 text-[#536342]">
                        {crop.season}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                            crop.isActive
                              ? "bg-green-50 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              crop.isActive ? "bg-green-600" : "bg-gray-400"
                            }`}
                          />
                          {crop.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => void toggleActive(crop)}
                            className="rounded-lg border border-[#E4EAD8] px-3 py-2 text-xs font-semibold text-[#4F7602] transition hover:bg-[#F0F5E7]"
                          >
                            {crop.isActive ? "Deactivate" : "Activate"}
                          </button>

                          <button
                            onClick={() => openEdit(crop)}
                            aria-label={`Edit ${crop.name}`}
                            className="rounded-lg p-2 text-[#5A8203] transition hover:bg-[#F0F5E7]"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            onClick={() => void remove(crop)}
                            aria-label={`Delete ${crop.name}`}
                            className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-5 py-14 text-center">
                      <Leaf size={28} className="mx-auto mb-3 text-[#A3BD56]" />
                      <p className="font-semibold text-[#536342]">
                        No crops found
                      </p>
                      <p className="mt-1 text-xs text-[#82916C]">
                        Try another search or add a new crop.
                      </p>
                      {search && (
                        <button
                          onClick={() => setSearch("")}
                          className="mt-3 text-xs font-semibold text-[#5A8203] hover:underline"
                        >
                          Clear search
                        </button>
                      )}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="space-y-3 md:hidden">
          {loading ? (
            <div className="rounded-xl border border-[#E4EAD8] bg-white px-4 py-12 text-center text-sm text-[#82916C]">
              Loading crops...
            </div>
          ) : visible.length ? (
            visible.map((crop) => (
              <div
                key={crop._id}
                className="rounded-xl border border-[#E4EAD8] bg-white p-4"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={crop.image}
                    alt={crop.name}
                    className="size-14 shrink-0 rounded-xl border border-[#E4EAD8] object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-[#264C00]">
                      {crop.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#82916C]">
                      {crop.category}
                    </p>
                    <span
                      className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        crop.isActive
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      <span
                        className={`size-1.5 rounded-full ${
                          crop.isActive ? "bg-green-600" : "bg-gray-400"
                        }`}
                      />
                      {crop.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E4EAD8] pt-3">
                  <div>
                    <p className="text-xs text-[#82916C]">Season</p>
                    <p className="mt-1 text-sm font-medium text-[#536342]">
                      {crop.season}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#82916C]">Category</p>
                    <p className="mt-1 text-sm font-medium text-[#536342]">
                      {crop.category}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E4EAD8] pt-3">
                  <button
                    onClick={() => void toggleActive(crop)}
                    className="rounded-lg border border-[#E4EAD8] px-3 py-2 text-xs font-semibold text-[#4F7602] transition hover:bg-[#F7FAF0]"
                  >
                    {crop.isActive ? "Deactivate" : "Activate"}
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEdit(crop)}
                      aria-label={`Edit ${crop.name}`}
                      className="rounded-lg p-2.5 text-[#5A8203] transition hover:bg-[#F0F5E7]"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => void remove(crop)}
                      aria-label={`Delete ${crop.name}`}
                      className="rounded-lg p-2.5 text-red-600 transition hover:bg-red-50"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-xl border border-[#E4EAD8] bg-white px-4 py-12 text-center">
              <Leaf size={28} className="mx-auto mb-3 text-[#A3BD56]" />
              <p className="font-semibold text-[#536342]">No crops found</p>
              <p className="mt-1 text-xs text-[#82916C]">
                Try another search or add a new crop.
              </p>
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="mt-3 text-xs font-semibold text-[#5A8203] hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Note */}
      <section className="flex items-start gap-3 rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white">
          <Leaf size={19} />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-[#264C00]">
            Crop Catalog Management
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#68765A]">
            Keep crop information accurate and up to date. Deactivating a crop
            makes it unavailable for new marketplace listings. Deletion is only
            permitted when no batch uses that crop.
          </p>
        </div>
      </section>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-[2px]">
          <form
            onSubmit={save}
            className="my-8 w-full max-w-xl rounded-2xl border border-[#E4EAD8] bg-white p-5 shadow-xl sm:p-6"
          >
            <div className="mb-6 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#719E03]">
                  Crop Catalog
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#264C00]">
                  {editing ? "Edit Crop" : "Add New Crop"}
                </h2>
                <p className="mt-1 text-xs text-[#82916C]">
                  Enter crop information for the marketplace.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-gray-500 transition hover:bg-[#F0F5E7] hover:text-[#264C00]"
              >
                <X size={19} />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-sm font-semibold text-[#536342]">
                Crop Name
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Himsagar Mango"
                  required
                  className="h-11 w-full rounded-xl border border-[#E4EAD8] px-3 text-sm font-normal outline-none transition placeholder:text-[#A0AA93] focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10"
                />
              </label>

              <label className="space-y-1.5 text-sm font-semibold text-[#536342]">
                Category
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="h-11 w-full rounded-xl border border-[#E4EAD8] bg-white px-3 text-sm font-normal outline-none transition focus:border-[#719E03]"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1.5 text-sm font-semibold text-[#536342] sm:col-span-2">
                Image URL
                <input
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="https://..."
                  type="url"
                  required
                  className="h-11 w-full rounded-xl border border-[#E4EAD8] px-3 text-sm font-normal outline-none transition placeholder:text-[#A0AA93] focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10"
                />
              </label>

              <label className="space-y-1.5 text-sm font-semibold text-[#536342] sm:col-span-2">
                Season
                <input
                  value={form.season}
                  onChange={(e) => setForm({ ...form, season: e.target.value })}
                  placeholder="e.g. May to July"
                  required
                  className="h-11 w-full rounded-xl border border-[#E4EAD8] px-3 text-sm font-normal outline-none transition placeholder:text-[#A0AA93] focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10"
                />
              </label>

              <label className="space-y-1.5 text-sm font-semibold text-[#536342] sm:col-span-2">
                Description
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Write a short description about this crop..."
                  rows={4}
                  required
                  className="w-full resize-y rounded-xl border border-[#E4EAD8] p-3 text-sm font-normal outline-none transition placeholder:text-[#A0AA93] focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#E4EAD8] pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-[#E4EAD8] px-5 py-2.5 text-sm font-semibold text-[#536342] transition hover:bg-[#F7FAF0]"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-gradient-to-r from-[#4F7602] to-[#719E03] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : editing
                    ? "Save Changes"
                    : "Create Crop"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
