"use client";

import { useState } from "react";
import { ChevronDown, CircleHelp } from "lucide-react";
import { Reveal, SectionHeading, pageContainer, sectionShell } from "./HomeShared";

const faqs = [
  { q: "What is KrishiHaat?", a: "KrishiHaat is a farm-to-home marketplace where buyers can discover harvest listings and connect with farmers across Bangladesh." },
  { q: "How can I explore available harvests?", a: "Visit the Harvest Batches page to browse open listings. You can review details such as quantity, location, pricing and availability." },
  { q: "Can farmers list their harvests?", a: "Farmers can use the seller dashboard to manage their harvest listings, subject to the platform's account and verification requirements." },
  { q: "How do I know whether a batch is available?", a: "Each harvest listing displays its current availability. Please review the batch details before placing an order." },
  { q: "Where can I get help?", a: "You can use the AI Harvest Assistant or the support options provided in your account to get help with the platform." },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className={`bg-white ${sectionShell}`}>
      <div className={`${pageContainer} grid gap-10 lg:grid-cols-[.72fr_1.28fr]`}>
        <Reveal>
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0F6E5] text-[#719E03]"><CircleHelp size={27} /></div>
          <div className="mt-6"><SectionHeading eyebrow="Need to know" title="Frequently asked questions" description="A few quick answers to help you get started with KrishiHaat." centered={false} /></div>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <Reveal key={faq.q} delay={i * .04}>
              <div className={`overflow-hidden rounded-2xl border transition-colors ${open === i ? "border-[#B9CE91] bg-[#FCFDF9]" : "border-[#E4EAD8] bg-white"}`}>
                <button type="button" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left">
                  <span className="text-sm font-bold text-[#264C00]">{faq.q}</span>
                  <ChevronDown size={18} className={`shrink-0 text-[#719E03] transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
                {open === i && <div className="px-5 pb-5 text-sm leading-7 text-[#68765A]">{faq.a}</div>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
