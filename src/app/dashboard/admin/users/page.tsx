"use client";

import { useEffect, useState } from "react";
import { ShieldCheck, ShieldX, Users } from "lucide-react";
import { toast } from "sonner";
import { adminService } from "@/services/admin.service";
import type { AdminUser } from "@/types/admin.types";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [role, setRole] = useState("all");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const load = async (selectedRole = role) => {
    try { setUsers(await adminService.getUsers(selectedRole)); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Could not load users"); }
    finally { setLoading(false); }
  };
  useEffect(() => { void load(role); }, [role]);

  const verify = async (user: AdminUser) => {
    setUpdating(user._id);
    try {
      await adminService.setOperatorVerification(user._id, !user.isVerified);
      toast.success(user.isVerified ? "Operator verification revoked." : "Operator verified successfully.");
      await load();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Unable to update operator"); }
    finally { setUpdating(null); }
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div><p className="text-sm font-medium text-[#719E03]">Account administration</p><h1 className="mt-1 text-2xl font-bold text-[#264C00] sm:text-3xl">Manage Users</h1><p className="mt-2 text-sm text-[#718064]">Review registered accounts and verify operator applications.</p></div>
      <div className="rounded-2xl border border-[#E4EAD8] bg-white p-4 shadow-sm sm:p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><label className="text-sm font-semibold text-[#536342]">Filter by role <select value={role} onChange={(e) => setRole(e.target.value)} className="ml-2 h-10 rounded-xl border border-[#DCE5D0] bg-white px-3 font-normal"><option value="all">All roles</option><option value="user">User</option><option value="operator">Operator</option><option value="admin">Admin</option></select></label><span className="text-xs text-[#82916C]">{users.length} accounts</span></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[850px] text-left text-sm">
          <thead><tr className="border-b border-[#E8EEDF] text-xs uppercase tracking-wide text-[#82916C]"><th className="px-3 py-3">User</th><th className="px-3 py-3">Role</th><th className="px-3 py-3">District</th><th className="px-3 py-3">Joined</th><th className="px-3 py-3">Verification</th><th className="px-3 py-3 text-right">Action</th></tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={6} className="px-3 py-12 text-center text-[#82916C]">Loading users...</td></tr> : users.length ? users.map((user) => (
              <tr key={user._id} className="border-b border-[#F0F3EB] last:border-0">
                <td className="px-3 py-3"><div className="flex items-center gap-3"><img src={user.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || "User")}&background=edf4df&color=426900`} alt="" className="size-10 rounded-full object-cover" /><div><p className="font-semibold text-[#264C00]">{user.name || "Unnamed user"}</p><p className="text-xs text-[#82916C]">{user.email}</p></div></div></td>
                <td className="px-3 py-3"><span className="rounded-full bg-[#F0F5E7] px-2.5 py-1 text-xs font-semibold capitalize text-[#4F7602]">{user.role || "user"}</span></td>
                <td className="px-3 py-3 text-[#536342]">{user.district || "—"}</td><td className="px-3 py-3 text-[#536342]">{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}</td>
                <td className="px-3 py-3">{user.role === "operator" ? <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${user.isVerified ? "bg-green-50 text-green-700" : "bg-amber-50 text-amber-700"}`}>{user.isVerified ? "Verified" : "Pending"}</span> : <span className="text-xs text-[#A0AA96]">Not applicable</span>}</td>
                <td className="px-3 py-3 text-right">{user.role === "operator" ? <button disabled={updating === user._id} onClick={() => void verify(user)} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold disabled:opacity-50 ${user.isVerified ? "border border-red-100 text-red-600 hover:bg-red-50" : "bg-[#5A8203] text-white hover:bg-[#4F7602]"}`}>{user.isVerified ? <ShieldX size={14} /> : <ShieldCheck size={14} />}{updating === user._id ? "Updating..." : user.isVerified ? "Unverify" : "Verify"}</button> : "—"}</td>
              </tr>
            )) : <tr><td colSpan={6} className="px-3 py-12 text-center text-[#82916C]"><Users className="mx-auto mb-2" size={24} />No users found for this filter.</td></tr>}
          </tbody>
        </table></div>
      </div>
    </div>
  );
}
