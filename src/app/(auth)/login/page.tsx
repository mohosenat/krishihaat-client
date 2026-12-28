"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  Leaf,
  Sprout,
  LoaderCircle,
  LockKeyhole,
  Mail,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { operatorService } from "@/services/operator.service";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      const result = await authClient.signIn.email({
        email: email.trim(),
        password,
      });
      if (result.error)
        throw new Error(result.error.message || "Unable to sign in.");

      const profile = await operatorService.getMyProfile();
      const requestedPath = new URLSearchParams(window.location.search).get(
        "callbackURL",
      );
      const safeRequestedPath =
        requestedPath?.startsWith("/") && !requestedPath.startsWith("//")
          ? requestedPath
          : `/dashboard/${profile.role}`;
      toast.success("Welcome back to KrishiHaat.");
      router.replace(safeRequestedPath);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setLoading(false);
    }
  };

  const googleLogin = async () => {
    try {
      const requestedPath = new URLSearchParams(window.location.search).get(
        "callbackURL",
      );
      const callbackURL =
        requestedPath?.startsWith("/") && !requestedPath.startsWith("//")
          ? requestedPath
          : "/dashboard";
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL,
      });
      if (result.error)
        throw new Error(result.error.message || "Google sign-in failed.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Google sign-in failed.",
      );
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#DCE5CE] bg-white py-3 pl-11 pr-4 text-sm text-[#264C00] outline-none transition placeholder:text-[#9AA78B] focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7FAF0] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#E4EAD8] bg-white p-7 shadow-xl shadow-[#264C00]/5 sm:p-9">
        <Link
          href="/"
          className="mb-7 inline-flex items-center gap-2 text-xl font-extrabold text-[#264C00]"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white">
            <Sprout size={22} />
          </span>
          Krishi<span className="text-[#719E03]">Haat</span>
        </Link>
        <h1 className="text-2xl font-bold text-[#264C00]">Welcome back</h1>
        <p className="mt-2 text-sm text-[#82916C]">
          Sign in to manage your harvest and orders.
        </p>

        <form onSubmit={submit} className="mt-7 space-y-4">
          <label className="block text-sm font-semibold text-[#536342]">
            Email address
            <span className="relative mt-2 block">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82916C]"
                size={18}
              />
              <input
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </span>
          </label>
          <label className="block text-sm font-semibold text-[#536342]">
            Password
            <span className="relative mt-2 block">
              <LockKeyhole
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82916C]"
                size={18}
              />
              <input
                required
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={`${inputClass} pr-12`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#82916C]"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </span>
          </label>
          <button
            disabled={loading}
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#4F7602] to-[#719E03] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:shadow-md disabled:opacity-60"
          >
            {loading && <LoaderCircle size={17} className="animate-spin" />}
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-[#9AA78B]">
          <span className="h-px flex-1 bg-[#E4EAD8]" />
          OR
          <span className="h-px flex-1 bg-[#E4EAD8]" />
        </div>
        <button
          type="button"
          onClick={() => void googleLogin()}
          className="w-full rounded-xl border border-[#DCE5CE] px-5 py-3 text-sm font-semibold text-[#536342] transition hover:bg-[#F7FAF0]"
        >
          Continue with Google
        </button>
        <p className="mt-6 text-center text-sm text-[#82916C]">
          New to KrishiHaat?{" "}
          <Link
            href="/register"
            className="font-semibold text-[#5A8203] hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
