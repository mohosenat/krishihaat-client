"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  Camera,
  Mail,
  MapPin,
  Phone,
  Save,
  ShieldCheck,
  Sprout,
  UserRound,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { operatorService } from "@/services/operator.service";
import type { OperatorProfile } from "@/types/operator.types";

export default function ProfilePage() {
  const [profile, setProfile] = useState<OperatorProfile | null>(null);
  const [draft, setDraft] = useState({
    name: "",
    image: "",
    phone: "",
    district: "",
    address: "",
    farmName: "",
  });
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    operatorService
      .getMyProfile()
      .then((user) => {
        setProfile(user);
        setDraft({
          name: user.name || "",
          image: user.image || "",
          phone: user.phone || "",
          district: user.district || "",
          address: user.address || "",
          farmName: user.farmName || "",
        });
      })
      .catch((err: unknown) => {
        toast.error(err instanceof Error ? err.message : "Unable to load profile.");
      })
      .finally(() => setLoading(false));
  }, []);

  const updateField = (field: keyof typeof draft, value: string) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const cancelEdit = () => {
    if (!profile) return;
    setDraft({
      name: profile.name || "",
      image: profile.image || "",
      phone: profile.phone || "",
      district: profile.district || "",
      address: profile.address || "",
      farmName: profile.farmName || "",
    });
    setEditing(false);
  };

  const saveProfile = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    try {
      const updated = await operatorService.updateMyProfile({
        name: draft.name.trim(),
        image: draft.image.trim(),
        phone: draft.phone.trim(),
        district: draft.district.trim(),
        address: draft.address.trim(),
        ...(profile?.role === "operator" ? { farmName: draft.farmName.trim() } : {}),
      });
      setProfile(updated);
      setEditing(false);
      toast.success("Profile updated successfully.");
      // Reload the shared dashboard layout so the topbar receives the new name/photo.
      window.location.reload();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#DCE5CE] bg-white px-4 py-3 text-sm text-[#264C00] outline-none transition placeholder:text-[#9AA78B] focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10 disabled:bg-[#F7FAF0] disabled:text-[#68765A]";

  if (loading) {
    return <div className="h-96 animate-pulse rounded-2xl bg-[#F0F4E8]" />;
  }

  if (!profile) {
    return <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">Profile could not be loaded.</div>;
  }

  const roleLabel = profile.role === "operator" ? "Operator" : profile.role === "admin" ? "Admin" : "Buyer";

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-[#719E03]">Account settings</p>
          <h2 className="mt-1 text-2xl font-bold text-[#264C00] sm:text-3xl">My Profile</h2>
          <p className="mt-2 text-sm text-[#82916C]">Manage your personal and account information.</p>
        </div>
        {!editing && (
          <button type="button" onClick={() => setEditing(true)} className="rounded-xl bg-gradient-to-r from-[#4F7602] to-[#719E03] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:shadow-md">
            Edit Profile
          </button>
        )}
      </div>

      <form onSubmit={saveProfile} className="space-y-6">
        <section className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-6 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            {draft.image ? (
              <img src={draft.image} alt={profile.name} className="size-24 rounded-2xl border border-[#DCE5CE] object-cover" />
            ) : (
              <div className="flex size-24 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white"><UserRound size={42} /></div>
            )}
            <div className="min-w-0 flex-1">
              <h3 className="text-xl font-bold text-[#264C00]">{profile.name}</h3>
              <p className="mt-1 text-sm text-[#82916C]">{profile.email}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full border border-[#DCE9C9] bg-white px-3 py-1 text-xs font-semibold text-[#4F7602]">{roleLabel}</span>
                {profile.role === "operator" && (
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${profile.isVerified ? "bg-[#EAF3D7] text-[#4F7602]" : "bg-amber-50 text-amber-700"}`}>
                    {profile.isVerified ? "Verified operator" : "Verification pending"}
                  </span>
                )}
              </div>
            </div>
          </div>
          {editing && (
            <label className="mt-5 block text-sm font-semibold text-[#536342]">
              Profile photo URL
              <span className="relative mt-2 block">
                <Camera className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82916C]" size={18} />
                <input type="url" value={draft.image} onChange={(e) => updateField("image", e.target.value)} placeholder="https://example.com/profile.jpg" className={`${inputClass} mt-0 pl-11`} />
              </span>
            </label>
          )}
        </section>

        <section className="rounded-2xl border border-[#E4EAD8] bg-white p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-[#EAF3D7] text-[#4F7602]"><UserRound size={20} /></span>
            <div><h3 className="font-bold text-[#264C00]">Personal information</h3><p className="text-xs text-[#82916C]">Your name and contact details</p></div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-semibold text-[#536342]">Full name *
              <input required disabled={!editing} value={draft.name} onChange={(e) => updateField("name", e.target.value)} className={inputClass} />
            </label>
            <label className="text-sm font-semibold text-[#536342]"><span className="inline-flex items-center gap-2"><Mail size={15} /> Email address</span>
              <input disabled value={profile.email} className={inputClass} />
              <span className="mt-1 block text-xs font-normal text-[#82916C]">Email cannot be changed here.</span>
            </label>
            <label className="text-sm font-semibold text-[#536342]"><span className="inline-flex items-center gap-2"><Phone size={15} /> Phone</span>
              <input disabled={!editing} value={draft.phone} onChange={(e) => updateField("phone", e.target.value)} className={inputClass} />
            </label>
            <label className="text-sm font-semibold text-[#536342]"><span className="inline-flex items-center gap-2"><MapPin size={15} /> District</span>
              <input disabled={!editing} value={draft.district} onChange={(e) => updateField("district", e.target.value)} className={inputClass} />
            </label>
            <label className="text-sm font-semibold text-[#536342] sm:col-span-2">Address
              <textarea rows={3} disabled={!editing} value={draft.address} onChange={(e) => updateField("address", e.target.value)} className={inputClass} />
            </label>
          </div>
        </section>

        {profile.role === "operator" && (
          <section className="rounded-2xl border border-[#E4EAD8] bg-white p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-[#EAF3D7] text-[#4F7602]"><Sprout size={20} /></span>
              <div><h3 className="font-bold text-[#264C00]">Farm information</h3><p className="text-xs text-[#82916C]">Your registered farm details</p></div>
            </div>
            <label className="text-sm font-semibold text-[#536342]">Farm name
              <input disabled={!editing} value={draft.farmName} onChange={(e) => updateField("farmName", e.target.value)} className={inputClass} />
            </label>
          </section>
        )}

        <section className="rounded-2xl border border-[#E4EAD8] bg-white p-5">
          <div className="flex items-center gap-3 text-sm text-[#68765A]">
            <ShieldCheck className="shrink-0 text-[#719E03]" size={19} />
            <span>Account role and email are managed separately and cannot be edited here.</span>
          </div>
        </section>

        {editing && (
          <div className="flex justify-end gap-3">
            <button type="button" onClick={cancelEdit} className="inline-flex items-center gap-2 rounded-xl border border-[#DCE5CE] px-5 py-3 text-sm font-semibold text-[#536342] hover:bg-[#F7FAF0]"><X size={16} /> Cancel</button>
            <button disabled={saving} type="submit" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4F7602] to-[#719E03] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
              {saving ? <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Save size={17} />}
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
