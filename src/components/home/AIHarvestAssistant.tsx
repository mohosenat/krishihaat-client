import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { SlideFromLeft, SlideFromRight } from "./HomeShared";

export default function AIHarvestAssistant() {
  return (
    <section className="bg-white py-20">
      <div className="page-container">
        <div className="relative overflow-hidden rounded-[30px] bg-brand-gradient px-7 py-12 sm:px-12 sm:py-16 lg:px-16">
          <div className="absolute -right-20 -top-20 size-80 rounded-full bg-white/15 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 size-72 rounded-full bg-[#264C00]/20 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <SlideFromLeft>
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-[#F0F7DF]">
                  <Sparkles size={15} />
                  Powered by Google Gemini AI
                </span>

                <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  Meet Your AI Harvest Assistant
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-8 text-white/85">
                  Get help discovering suitable harvests, understanding
                  agricultural products and exploring useful information about
                  seasonal produce.
                </p>

                <Link
                  href="/ai-assistant"
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#4F7602] transition hover:-translate-y-0.5 hover:bg-[#F0F4E8]"
                >
                  Explore AI Assistant <ArrowRight size={17} />
                </Link>
              </div>
            </SlideFromLeft>

            <SlideFromRight>
              <div className="mx-auto flex size-50 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-2xl backdrop-blur-sm sm:size-52">
                <div className="flex size-40 items-center justify-center rounded-full bg-brand-gradient text-white sm:size-40">
                  <Sparkles size={68} strokeWidth={1.3} />
                </div>
              </div>
            </SlideFromRight>
          </div>
        </div>
      </div>
    </section>
  );
}
