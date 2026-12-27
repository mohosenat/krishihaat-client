import Link from "next/link";
import { ArrowRight, PackageCheck } from "lucide-react";
import { Reveal } from "./HomeShared";

export default function FinalCTA() {
  return (
    <section className="bg-white py-20">
      <div className="page-container">
        <Reveal className="relative overflow-hidden rounded-[30px] bg-brand-gradient px-7 py-14 text-center sm:px-12 sm:py-16">
          <div className="absolute -left-16 -top-20 size-64 rounded-full border-[35px] border-white/10" />
          <div className="absolute -bottom-32 -right-10 size-80 rounded-full border-[45px] border-white/10" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-white/15 text-white">
              <PackageCheck size={30} />
            </div>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Be Part of a Better Farm-to-Home Connection.
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/85 sm:text-base">
              Discover upcoming harvests or bring your farm products closer to
              customers across Bangladesh.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/batches"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#4F7602] transition hover:-translate-y-1 hover:shadow-lg"
              >
                Browse Harvests <ArrowRight size={17} />
              </Link>

              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl border border-white/50 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Join as a Farmer
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
