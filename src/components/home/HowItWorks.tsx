import { Sprout, Leaf, ShieldCheck, Truck } from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem } from "./HomeShared";

const features = [
  {
    icon: Sprout,
    title: "Choose Your Harvest",
    description:
      "Explore fresh seasonal harvests directly from verified farmers.",
  },
  {
    icon: Leaf,
    title: "Pre-order in KG",
    description: "Choose exactly how much fresh produce you need.",
  },
  {
    icon: ShieldCheck,
    title: "Pay Securely",
    description: "Complete your pre-order through secure online payment.",
  },
  {
    icon: Truck,
    title: "Get It Delivered",
    description: "Receive your harvest after it is collected from the farm.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-20">
      <div className="page-container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[2px] text-[#719E03]">
            Simple Process
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#264C00] sm:text-4xl">
            From Farm to Your Home
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#68765A]">
            Getting fresh seasonal produce has never been easier.
          </p>
        </Reveal>

        <StaggerContainer className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <StaggerItem key={feature.title}>
                <div className="h-full rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-[#264C00]/5">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-md">
                    <Icon size={27} />
                  </div>

                  <p className="mt-6 text-xs font-bold tracking-wider text-[#719E03]">
                    STEP 0{index + 1}
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-[#264C00]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#68765A]">
                    {feature.description}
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
