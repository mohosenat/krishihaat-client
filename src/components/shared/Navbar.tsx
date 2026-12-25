"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  ShoppingBasket,
  ChevronDown,
  UserRound,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { operatorService } from "@/services/operator.service";
import type { OperatorProfile } from "@/types/operator.types";
import { toast } from "sonner";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Harvest Batches", href: "/batches" },
  { name: "AI Assistant", href: "/ai-assistant" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profile, setProfile] = useState<OperatorProfile | null>(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  useEffect(() => {
    let active = true;
    operatorService
      .getMyProfile()
      .then((user) => {
        if (active) setProfile(user);
      })
      .catch(() => {
        if (active) setProfile(null);
      });
    return () => {
      active = false;
    };
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const dashboardHref = profile ? `/dashboard/${profile.role}` : "/dashboard";

  const signOut = async () => {
    try {
      await authClient.signOut();
      setProfile(null);
      setProfileMenuOpen(false);
      setMobileMenuOpen(false);
      toast.success("You have signed out.");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Unable to sign out. Please try again.");
    }
  };

  const accountActions = profile ? (
    <div className="relative">
      <button
        type="button"
        onClick={() => setProfileMenuOpen((open) => !open)}
        className="flex items-center gap-2 rounded-xl border border-[#E4EAD8] px-2.5 py-2 text-sm font-semibold text-[#264C00] hover:bg-[#F7FAF0]"
      >
        {profile.image ? (
          <img src={profile.image} alt={profile.name} className="size-8 rounded-full object-cover" />
        ) : (
          <span className="flex size-8 items-center justify-center rounded-full bg-[#EAF3D7] text-[#4F7602]"><UserRound size={17} /></span>
        )}
        <span className="hidden max-w-24 truncate xl:block">{profile.name}</span>
        <ChevronDown size={15} />
      </button>
      {profileMenuOpen && (
        <div className="absolute right-0 top-full z-[60] mt-2 w-48 overflow-hidden rounded-xl border border-[#E4EAD8] bg-white py-1 shadow-xl">
          <Link href={dashboardHref} onClick={() => setProfileMenuOpen(false)} className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#536342] hover:bg-[#F7FAF0]">
            <LayoutDashboard size={16} className="text-[#719E03]" /> Dashboard
          </Link>
          <Link href="/dashboard/profile" onClick={() => setProfileMenuOpen(false)} className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#536342] hover:bg-[#F7FAF0]">
            <UserRound size={16} className="text-[#719E03]" /> My Profile
          </Link>
          <button type="button" onClick={() => void signOut()} className="flex w-full items-center gap-2 border-t border-[#EEF2E7] px-4 py-3 text-left text-sm font-medium text-red-600 hover:bg-red-50">
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      )}
    </div>
  ) : (
    <>
      <Link href="/login" className="rounded-lg px-4 py-2.5 text-sm font-semibold text-[#4F7602] transition-colors hover:bg-[#F7FAF0]">
        Login
      </Link>
      <Link href="/register" className="rounded-lg bg-[#719E03] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
        Get Started
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E4EAD8] bg-white/95 backdrop-blur-md">
      <div className="page-container">
        <div className="flex h-[76px] items-center justify-between">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <div className="flex size-10 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-sm">
              <ShoppingBasket size={23} strokeWidth={2.2} />
            </div>
            <div className="flex flex-col">
              <span className="text-[23px] font-extrabold leading-none tracking-tight text-[#264C00]">
                Krishi<span className="text-[#719E03]">Haat</span>
              </span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[2px] text-[#82916D]">Farm to Home</span>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-2 text-[14px] font-semibold transition-colors duration-200 ${isActive(link.href) ? "text-[#719E03]" : "text-[#526047] hover:text-[#719E03]"}`}
              >
                {link.name}
                {isActive(link.href) && <span className="absolute -bottom-[9px] left-0 h-[2px] w-full rounded-full bg-brand-gradient" />}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">{accountActions}</div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex size-10 items-center justify-center rounded-lg border border-[#E4EAD8] text-[#264C00] transition-colors hover:bg-[#F7FAF0] lg:hidden"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#E4EAD8] py-4 lg:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${isActive(link.href) ? "bg-[#F0F4E8] text-[#719E03]" : "text-[#526047] hover:bg-[#F7FAF0] hover:text-[#719E03]"}`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex items-center justify-center gap-3 border-t border-[#E4EAD8] pt-4">
              {accountActions}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
