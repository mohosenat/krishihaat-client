"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Plus, Pencil, Trash2, Leaf, X } from "lucide-react";
import { toast } from "sonner";
import { adminService } from "@/services/admin.service";
import type { AdminCrop } from "@/types/admin.types";

const categories = ["Fruit", "Vegetable", "Rice & Grain", "Fish", "Honey & Dairy", "Spice"];

const emptyForm = { name: "", category: "Vegetable", image: "", season: "", description: "" };

export default function AdminCropsPage() {
  const [crops, setCrops] = useState<AdminCrop[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCrop | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState("");

  const load = async () => {
    try { setCrops(await adminService.getCrops()); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Could not load crops"); }
    finally { setLoading(false); }
  };
  useEffect(() => { void load(); }, []);

  const visible = useMemo(() => crops.filter((crop) =>
    `${crop.name} ${crop.category} ${crop.season}`.toLowerCase().includes(search.toLowerCase())
  ), [crops, search]);

  const openCreate = () => {
    setEditing(null); setForm(emptyForm); setModalOpen(true);
  };
  const openEdit = (crop: AdminCrop) => {
    setEditing(crop);
    setForm({ name: crop.name, category: crop.category, image: crop.image, season: crop.season, description: crop.description });
    setModalOpen(true);
  };

  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.image.trim() || !form.season.trim() || !form.description.trim()) {
      toast.error("Please complete all crop fields."); return;
    }
    setSaving(true);
    try {
      if (editing) await adminService.updateCrop(editing._id, form);
      else await adminService.createCrop(form);
      toast.success(editing ? "Crop updated successfully." : "Crop added successfully.");
      setModalOpen(false);
      await load();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Unable to save crop"); }
    finally { setSaving(false); }
  };

  const toggleActive = async (crop: AdminCrop) => {
    try {
      await adminService.updateCrop(crop._id, { isActive: !crop.isActive });
      toast.success(crop.isActive ? "Crop deactivated." : "Crop activated.");
      await load();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Unable to update crop"); }
  };

  const remove = async (crop: AdminCrop) => {
    if (!window.confirm(`Delete "${crop.name}"? This is only allowed if no batch uses this crop.`)) return;
    try {
      await adminService.deleteCrop(crop._id);
      toast.success("Crop deleted.");
      await load();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Unable to delete crop"); }
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-sm font-medium text-[#719E03]">Catalog management</p><h1 className="mt-1 text-2xl font-bold text-[#264C00] sm:text-3xl">Manage Crops</h1><p className="mt-2 text-sm text-[#718064]">Create, update and control crop availability across the marketplace.</p></div>
        <button onClick={openCreate} className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4F7602] to-[#719E03] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"><Plus size={17} /> Add Crop</button>
      </div>

      <div className="rounded-2xl border border-[#E4EAD8] bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search crop, category or season..." className="h-10 w-full max-w-sm rounded-xl border border-[#DCE5D0] px-3 text-sm outline-none focus:border-[#719E03]" /><span className="text-xs text-[#82916C]">{visible.length} crops</span></div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead><tr className="border-b border-[#E8EEDF] text-xs uppercase tracking-wide text-[#82916C]"><th className="px-3 py-3">Crop</th><th className="px-3 py-3">Category</th><th className="px-3 py-3">Season</th><th className="px-3 py-3">Status</th><th className="px-3 py-3 text-right">Actions</th></tr></thead>
            <tbody>
              {loading ? <tr><td colSpan={5} className="px-3 py-12 text-center text-[#82916C]">Loading crops...</td></tr> : visible.length ? visible.map((crop) => (
                <tr key={crop._id} className="border-b border-[#F0F3EB] last:border-0">
                  <td className="px-3 py-3"><div className="flex items-center gap-3"><img src={crop.image} alt={crop.name} className="size-11 rounded-lg border border-[#E4EAD8] object-cover" /><span className="font-semibold text-[#264C00]">{crop.name}</span></div></td>
                  <td className="px-3 py-3 text-[#536342]">{crop.category}</td><td className="px-3 py-3 text-[#536342]">{crop.season}</td>
                  <td className="px-3 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${crop.isActive ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-600"}`}>{crop.isActive ? "Active" : "Inactive"}</span></td>
                  <td className="px-3 py-3"><div className="flex justify-end gap-2"><button onClick={() => void toggleActive(crop)} className="rounded-lg border border-[#DCE5D0] px-2.5 py-1.5 text-xs font-semibold text-[#4F7602] hover:bg-[#F7FAF0]">{crop.isActive ? "Deactivate" : "Activate"}</button><button onClick={() => openEdit(crop)} aria-label={`Edit ${crop.name}`} className="rounded-lg p-2 text-[#5A8203] hover:bg-[#F0F5E7]"><Pencil size={16} /></button><button onClick={() => void remove(crop)} aria-label={`Delete ${crop.name}`} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Trash2 size={16} /></button></div></td>
                </tr>
              )) : <tr><td colSpan={5} className="px-3 py-12 text-center text-[#82916C]"><Leaf className="mx-auto mb-2" size={24} />No crops found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && <div className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/40 p-4"><form onSubmit={save} className="my-8 w-full max-w-xl rounded-2xl bg-white p-5 shadow-xl sm:p-6">
        <div className="mb-5 flex items-center justify-between"><div><h2 className="text-xl font-bold text-[#264C00]">{editing ? "Edit Crop" : "Add New Crop"}</h2><p className="mt-1 text-xs text-[#82916C]">Enter crop information for the marketplace.</p></div><button type="button" onClick={() => setModalOpen(false)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"><X size={19} /></button></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-sm font-medium text-[#536342]">Crop name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-10 w-full rounded-lg border border-[#DCE5D0] px-3 font-normal outline-none focus:border-[#719E03]" /></label>
          <label className="space-y-1.5 text-sm font-medium text-[#536342]">Category<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="h-10 w-full rounded-lg border border-[#DCE5D0] bg-white px-3 font-normal">{categories.map((category) => <option key={category}>{category}</option>)}</select></label>
          <label className="space-y-1.5 text-sm font-medium text-[#536342] sm:col-span-2">Image URL<input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." className="h-10 w-full rounded-lg border border-[#DCE5D0] px-3 font-normal outline-none focus:border-[#719E03]" /></label>
          <label className="space-y-1.5 text-sm font-medium text-[#536342] sm:col-span-2">Season<input value={form.season} onChange={(e) => setForm({ ...form, season: e.target.value })} placeholder="Winter / Summer / Year-round" className="h-10 w-full rounded-lg border border-[#DCE5D0] px-3 font-normal outline-none focus:border-[#719E03]" /></label>
          <label className="space-y-1.5 text-sm font-medium text-[#536342] sm:col-span-2">Description<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full rounded-lg border border-[#DCE5D0] p-3 font-normal outline-none focus:border-[#719E03]" /></label>
        </div>
        <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-[#DCE5D0] px-4 py-2.5 text-sm font-semibold text-[#536342]">Cancel</button><button disabled={saving} className="rounded-xl bg-[#5A8203] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{saving ? "Saving..." : editing ? "Save Changes" : "Create Crop"}</button></div>
      </form></div>}
    </div>
  );
}
