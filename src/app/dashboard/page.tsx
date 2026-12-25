"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { operatorService } from "@/services/operator.service";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    operatorService
      .getMyProfile()
      .then((profile) => router.replace(`/dashboard/${profile.role}`))
      .catch(() => router.replace("/login"));
  }, [router]);

  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="text-center">
        <div className="mx-auto size-9 animate-spin rounded-full border-4 border-[#E4EAD8] border-t-[#719E03]" />
        <p className="mt-3 text-sm text-[#68765A]">Opening your dashboard...</p>
      </div>
    </div>
  );
}
