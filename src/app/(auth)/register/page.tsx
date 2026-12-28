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
  MapPin,
  Phone,
  Store,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import apiClient from "@/services/api-client";

type AccountType = "user" | "operator";

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<AccountType>("user");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");
  const [farmName, setFarmName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }
    if (role === "operator" && !farmName.trim()) {
      toast.error("Farm name is required for operator registration.");
      return;
    }

    setLoading(true);
    try {
      const signupPayload = {
        name: name.trim(),
        email: email.trim(),
        password,
        phone: phone.trim(),
        district: district.trim(),
        address: address.trim(),
        ...(role === "operator" ? { farmName: farmName.trim() } : {}),
      };
      const result = await authClient.signUp.email(
        signupPayload as Parameters<typeof authClient.signUp.email>[0],
      );
      if (result.error)
        throw new Error(result.error.message || "Registration failed.");

      if (role === "operator") {
        await apiClient("/users/request-operator", {
          method: "POST",
          body: JSON.stringify({ farmName: farmName.trim() }),
        });
        await authClient.signOut();
        toast.success(
          "Operator application submitted. Sign in after admin verification.",
        );
        router.replace("/login");
      } else {
        toast.success("Your account has been created.");
        router.replace("/dashboard/user");
        router.refresh();
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Unable to create account.",
      );
    } finally {
      setLoading(false);
    }
  };

  const googleRegister = async () => {
    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
      });

      if (result.error) {
        throw new Error(result.error.message || "Google sign-up failed.");
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Google sign-up failed.",
      );
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#DCE5CE] bg-white py-3 pl-11 pr-4 text-sm text-[#264C00] outline-none transition placeholder:text-[#9AA78B] focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7FAF0] px-4 py-10">
      <div className="w-full max-w-2xl rounded-3xl border border-[#E4EAD8] bg-white p-7 shadow-xl shadow-[#264C00]/5 sm:p-9">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-xl font-extrabold text-[#264C00]"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7602] to-[#719E03] text-white">
            <Sprout size={22} />
          </span>
          Krishi<span className="text-[#719E03]">Haat</span>
        </Link>
        <h1 className="text-2xl font-bold text-[#264C00]">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-[#82916C]">
          Join the farm-to-home marketplace.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRole("user")}
            className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${role === "user" ? "border-[#719E03] bg-[#F0F5E7] text-[#426900]" : "border-[#E4EAD8] text-[#68765A]"}`}
          >
            Buyer account
          </button>
          <button
            type="button"
            onClick={() => setRole("operator")}
            className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${role === "operator" ? "border-[#719E03] bg-[#F0F5E7] text-[#426900]" : "border-[#E4EAD8] text-[#68765A]"}`}
          >
            Operator account
          </button>
        </div>

        <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold text-[#536342]">
            Full name *
            <span className="relative mt-2 block">
              <UserRound
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82916C]"
                size={18}
              />
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className={inputClass}
              />
            </span>
          </label>
          <label className="block text-sm font-semibold text-[#536342]">
            Email address *
            <span className="relative mt-2 block">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82916C]"
                size={18}
              />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </span>
          </label>
          <label className="block text-sm font-semibold text-[#536342]">
            Phone *
            <span className="relative mt-2 block">
              <Phone
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82916C]"
                size={18}
              />
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                className={inputClass}
              />
            </span>
          </label>
          <label className="block text-sm font-semibold text-[#536342]">
            District *
            <span className="relative mt-2 block">
              <MapPin
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82916C]"
                size={18}
              />
              <input
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="Your district"
                className={inputClass}
              />
            </span>
          </label>
          {role === "operator" && (
            <label className="block text-sm font-semibold text-[#536342] sm:col-span-2">
              Farm name *
              <span className="relative mt-2 block">
                <Store
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82916C]"
                  size={18}
                />
                <input
                  required
                  value={farmName}
                  onChange={(e) => setFarmName(e.target.value)}
                  placeholder="Your farm or business name"
                  className={inputClass}
                />
              </span>
            </label>
          )}
          <label className="block text-sm font-semibold text-[#536342] sm:col-span-2">
            Address *
            <span className="relative mt-2 block">
              <MapPin
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82916C]"
                size={18}
              />
              <input
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House, road, village / area"
                className={inputClass}
              />
            </span>
          </label>
          <label className="block text-sm font-semibold text-[#536342] sm:col-span-2">
            Password *
            <span className="relative mt-2 block">
              <LockKeyhole
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#82916C]"
                size={18}
              />
              <input
                required
                minLength={6}
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className={`${inputClass} pr-12`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#82916C]"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </span>
          </label>
          {role === "operator" && (
            <p className="rounded-xl bg-[#F7FAF0] p-3 text-xs leading-5 text-[#68765A] sm:col-span-2">
              Operator accounts require admin verification before batches can be
              published.
            </p>
          )}
          <button
            disabled={loading}
            type="submit"
            className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#4F7602] to-[#719E03] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:shadow-md disabled:opacity-60 sm:col-span-2"
          >
            {loading && <LoaderCircle size={17} className="animate-spin" />}
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>
        {role === "user" && (
          <>
            <div className="my-5 flex items-center gap-3 text-xs text-[#9AA78B]">
              <span className="h-px flex-1 bg-[#E4EAD8]" />
              OR
              <span className="h-px flex-1 bg-[#E4EAD8]" />
            </div>

            <button
              type="button"
              onClick={() => void googleRegister()}
              className="w-full rounded-xl border border-[#DCE5CE] px-5 py-3 text-sm font-semibold text-[#536342] transition hover:bg-[#F7FAF0]"
            >
              Continue with Google
            </button>
          </>
        )}
        <p className="mt-6 text-center text-sm text-[#82916C]">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#5A8203] hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
