"use client";

import { BadgeCheck, CreditCard, Leaf, PackageCheck } from "lucide-react";

import { pageContainer, StaggerContainer, StaggerItem } from "./HomeShared";

const items = [
  {
    icon: Leaf,
    title: "Farm-direct freshness",
    text: "Source seasonal harvests closer to where they grow.",
  },
  {
    icon: BadgeCheck,
    title: "Verified farmers",
    text: "Build confidence with transparent farmer profiles.",
  },
  {
    icon: CreditCard,
    title: "Secure payments",
    text: "A smoother and safer checkout experience.",
  },
  {
    icon: PackageCheck,
    title: "Clear harvest details",
    text: "Know availability, quantity and pricing upfront.",
  },
];

export default function TrustHighlights() {
  return (
    <section className="relative z-10 bg-white py-10 sm:py-12">
      <StaggerContainer
        className={`${pageContainer} grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4`}
      >
        {items.map(({ icon: Icon, title, text }) => (
          <StaggerItem key={title}>
            <div className="flex h-full min-h-[120px] items-start gap-4 rounded-2xl border border-[#E4EAD8] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#F0F6E5] text-[#5A8203]">
                <Icon size={22} />
              </span>

              <div className="min-w-0 pt-0.5">
                <h3 className="text-sm font-extrabold leading-6 text-[#264C00]">
                  {title}
                </h3>

                <p className="mt-1 text-xs leading-6 text-[#68765A]">{text}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
