"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { operatorService } from "@/services/operator.service";
import type { OperatorProfile } from "@/types/operator.types";

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [profile, setProfile] = useState<OperatorProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    operatorService
      .getMyProfile()
      .then((user) => {
        if (!active) return;
        setProfile(user);

        const expectedRole = pathname.startsWith("/dashboard/operator")
          ? "operator"
          : pathname.startsWith("/dashboard/admin")
            ? "admin"
            : pathname.startsWith("/dashboard/user")
              ? "user"
              : null;

        if (expectedRole && user.role !== expectedRole) {
          router.replace(`/dashboard/${user.role}`);
        }
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Unable to load profile");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [pathname, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7FAF0]">
        <div className="text-center">
          <div className="mx-auto size-10 animate-spin rounded-full border-4 border-[#E4EAD8] border-t-[#719E03]" />
          <p className="mt-4 text-sm font-medium text-[#536342]">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7FAF0] px-4">
        <div className="max-w-md rounded-2xl border border-[#E4EAD8] bg-white p-7 text-center shadow-sm">
          <h1 className="text-xl font-bold text-[#264C00]">
            Unable to open dashboard
          </h1>
          <p className="mt-2 text-sm text-[#68765A]">
            {error || "Please sign in again to continue."}
          </p>
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="mt-5 rounded-xl bg-[#719E03] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Go to login
          </button>
        </div>
      </div>
    );
  }

  return (
    <DashboardLayout
      role={profile.role}
      userName={profile.name}
      userImage={profile.image}
    >
      {children}
    </DashboardLayout>
  );
}
