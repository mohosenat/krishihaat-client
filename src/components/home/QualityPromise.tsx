"use client";

import { CheckCircle2, Heart, Leaf, ShieldCheck } from "lucide-react";
import { Reveal, SectionHeading, pageContainer, sectionShell } from "./HomeShared";

const promises = [
  { icon: Leaf, title: "Season-led discovery", text: "Find produce that reflects the rhythm of local harvest seasons." },
  { icon: ShieldCheck, title: "Clear information", text: "Review quantity, location, pricing and availability before ordering." },
  { icon: Heart, title: "Community connection", text: "Help build a marketplace that brings growers and buyers closer." },
];

export default function QualityPromise() {
  return (
    <section className={`bg-white ${sectionShell}`}>
      <div className={pageContainer}>
        <SectionHeading eyebrow="Our promise" title="Freshness deserves transparency" description="KrishiHaat is designed to make the journey from harvest listing to buyer decision clearer." />
        <div className="grid gap-5 md:grid-cols-3">
          {promises.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * .08}>
              <div className="h-full rounded-2xl border border-[#E4EAD8] bg-[#FCFDF9] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF3D7] text-[#5A8203]"><Icon size={25} /></span>
                <h3 className="mt-5 text-lg font-extrabold text-[#264C00]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#68765A]">{text}</p>
                <div className="mt-5 flex items-center gap-2 text-xs font-bold text-[#719E03]"><CheckCircle2 size={15} /> Designed with care</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
