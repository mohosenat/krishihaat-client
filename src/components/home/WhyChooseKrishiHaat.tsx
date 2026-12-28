import Link from "next/link";
import {
  ArrowRight,
  Handshake,
  Wallet,
  Leaf,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";
import { SlideFromLeft, StaggerContainer, StaggerItem } from "./HomeShared";

const benefits = [
  {
    icon: Handshake,
    title: "Direct Farmer Connection",
    description:
      "Connect with verified farmers and agricultural entrepreneurs without unnecessary middlemen.",
  },
  {
    icon: Wallet,
    title: "Fair & Transparent Pricing",
    description:
      "See the price per kilogram and delivery charge before confirming your pre-order.",
  },
  {
    icon: Leaf,
    title: "Seasonal Freshness",
    description:
      "Discover upcoming harvests and reserve produce according to its harvest schedule.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Transactions",
    description:
      "Complete your pre-orders through a secure online payment gateway.",
  },
  {
    icon: HeartHandshake,
    title: "Supporting Local Farmers",
    description:
      "Help local farmers reach more customers and plan their harvest sales.",
  },
];

interface WhyChooseKrishiHaatProps {
  showButton?: boolean;
}

export default function WhyChooseKrishiHaat({
  showButton = true,
}: WhyChooseKrishiHaatProps) {
  return (
    <section className="bg-[#F7FAF0] py-20">
      <div className="page-container grid items-center gap-12 lg:grid-cols-2">
        <SlideFromLeft>
          <div>
            <span className="text-sm font-bold uppercase tracking-[2px] text-[#719E03]">
              Why KrishiHaat
            </span>

            <h2 className="mt-3 max-w-lg text-3xl font-extrabold leading-tight text-[#264C00] sm:text-4xl">
              A Better Connection Between Farmers and Families.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-8 text-[#68765A]">
              We make it easier for buyers to discover upcoming harvests and for
              farmers to connect with customers through a more transparent
              pre-order experience.
            </p>

            {showButton && (
              <Link
                href="/about"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5"
              >
                Learn About Us <ArrowRight size={17} />
              </Link>
            )}
          </div>
        </SlideFromLeft>

        <StaggerContainer className="grid gap-4 sm:grid-cols-2">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <StaggerItem
                key={benefit.title}
                className={index === 4 ? "sm:col-span-2" : ""}
              >
                <div className="h-full rounded-2xl border border-[#E4EAD8] bg-white p-6 shadow-sm">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#EEF4DF] text-[#719E03]">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-4 text-base font-bold text-[#264C00]">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#68765A]">
                    {benefit.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
