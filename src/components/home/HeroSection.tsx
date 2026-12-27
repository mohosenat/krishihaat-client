import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, Sprout } from "lucide-react";
import { SlideFromLeft, SlideFromRight } from "./HomeShared";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F7FAF0]">
      <div className="pointer-events-none absolute -right-32 -top-32 size-[450px] rounded-full bg-[#719E03]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 size-[450px] rounded-full bg-[#A3BD56]/15 blur-3xl" />

      <div className="page-container relative grid min-h-[600px] items-center gap-12 py-20 lg:grid-cols-2">
        <SlideFromLeft>
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DCE9C2] bg-white px-4 py-2 text-sm font-semibold text-[#5A8203]">
              <Leaf size={16} />
              Fresh from Farm to Home
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.15] tracking-tight text-[#264C00] sm:text-5xl lg:text-[58px]">
              Pre-order This Season's Harvest,
              <span className="text-[#719E03]"> Straight From the Farmer.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-[#68765A]">
              Discover fresh seasonal produce, support local farmers, and
              reserve your harvest before it reaches the market.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/batches"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#719E03]/15 transition hover:-translate-y-1"
              >
                Browse Harvests
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl border border-[#719E03]/30 bg-white px-7 py-3.5 text-sm font-bold text-[#4F7602] transition hover:bg-[#EEF4DF]"
              >
                Sell Your Harvest
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              <div>
                <p className="text-2xl font-extrabold text-[#264C00]">100%</p>
                <p className="mt-1 text-xs text-[#68765A]">Farm Fresh</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[#264C00]">Direct</p>
                <p className="mt-1 text-xs text-[#68765A]">Farmer Connection</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-[#264C00]">Secure</p>
                <p className="mt-1 text-xs text-[#68765A]">Online Payment</p>
              </div>
            </div>
          </div>
        </SlideFromLeft>

        {/* Hero Visual */}
        <SlideFromRight>
          <div className="relative mx-auto w-full max-w-[550px]">
            <div className="absolute -inset-5 rounded-[40px] bg-[#719E03]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[32px] border border-white bg-white p-3 shadow-2xl shadow-[#264C00]/10">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[25px]">
                <Image
                  src="/images/hero-farmer.jpg"
                  alt="Farmer holding a crate of fresh vegetables"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 550px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </SlideFromRight>
      </div>
    </section>
  );
}
