import Link from "next/link";
import {
  ArrowRight,
  Leaf,
  Truck,
  ShieldCheck,
  Sprout,
  Wallet,
  Apple,
  Carrot,
  Wheat,
  Fish,
  Milk,
  Flower2,
  Handshake,
  HeartHandshake,
  ShoppingBasket,
  Search,
  BadgeCheck,
  Sparkles,
  PackageCheck,
  MapPin,
  CheckCircle2,
} from "lucide-react";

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

const trustItems = [
  {
    icon: Sprout,
    title: "Direct from Farmers",
    description: "Connect directly with verified local farmers.",
  },
  {
    icon: Leaf,
    title: "Fresh Harvest",
    description: "Reserve produce before it reaches the market.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description: "Pay safely through online transactions.",
  },
  {
    icon: Wallet,
    title: "Transparent Pricing",
    description: "Know the price before placing your order.",
  },
];

const categories = [
  {
    name: "Fruits",
    description: "Fresh seasonal fruits",
    icon: Apple,
    color: "#FFF0DC",
  },
  {
    name: "Vegetables",
    description: "Farm-grown vegetables",
    icon: Carrot,
    color: "#EDF5D9",
  },
  {
    name: "Rice & Grains",
    description: "Quality local grains",
    icon: Wheat,
    color: "#F8F0D9",
  },
  {
    name: "Fish",
    description: "Fresh local fish",
    icon: Fish,
    color: "#E3F2F5",
  },
  {
    name: "Honey & Dairy",
    description: "Natural farm products",
    icon: Milk,
    color: "#F8EEDB",
  },
  {
    name: "Spices",
    description: "Aromatic local spices",
    icon: Flower2,
    color: "#F8E7DE",
  },
];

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

const seasonalCrops = [
  {
    name: "Mango",
    description: "Seasonal fresh fruits",
    emoji: "🥭",
    color: "#F7F0D9",
  },
  {
    name: "Lychee",
    description: "Naturally sweet produce",
    emoji: "🍒",
    color: "#F7E6E5",
  },
  {
    name: "Aromatic Rice",
    description: "Traditional local grains",
    emoji: "🌾",
    color: "#F1F0DD",
  },
  {
    name: "Natural Honey",
    description: "From local producers",
    emoji: "🍯",
    color: "#F8EDDB",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 01. Announcement Bar */}
      {/* <div className="bg-[#264C00] px-4 py-2.5 text-center text-xs font-medium text-white sm:text-sm">
        <span className="mr-2 inline-flex items-center gap-1.5">
          <Sparkles size={14} className="text-[#C5E58A]" />
          Discover seasonal harvests!
        </span>
        Explore upcoming harvests directly from local farmers.
        <Link
          href="/batches"
          className="ml-2 inline-flex items-center gap-1 font-bold text-[#C5E58A] hover:underline"
        >
          Explore Now <ArrowRight size={13} />
        </Link>
      </div> */}

      {/* 02. Hero Section */}
      <section className="relative overflow-hidden bg-[#F7FAF0]">
        <div className="pointer-events-none absolute -right-32 -top-32 size-[450px] rounded-full bg-[#719E03]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 size-[450px] rounded-full bg-[#A3BD56]/15 blur-3xl" />

        <div className="page-container relative grid min-h-[600px] items-center gap-12 py-20 lg:grid-cols-2">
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

          {/* Hero Visual */}
          <div className="relative mx-auto w-full max-w-[550px]">
            <div className="absolute -inset-5 rounded-[40px] bg-[#719E03]/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[32px] border border-white bg-white p-3 shadow-2xl shadow-[#264C00]/10">
              <div className="flex aspect-[5/4] flex-col items-center justify-center rounded-[25px] bg-gradient-to-br from-[#EAF3D7] via-[#DDEBC0] to-[#BBD58C] p-8 text-center">
                <div className="mb-5 flex size-24 items-center justify-center rounded-full bg-white/80 text-[#719E03] shadow-sm">
                  <Sprout size={54} strokeWidth={1.5} />
                </div>
                <p className="text-3xl font-extrabold text-[#264C00]">
                  Nature's Best
                </p>
                <p className="mt-3 max-w-xs text-sm leading-7 text-[#4F7602]">
                  Seasonal harvests, carefully grown and delivered from
                  Bangladesh's farms.
                </p>
                <span className="mt-6 rounded-full bg-white/80 px-5 py-2 text-xs font-bold text-[#4F7602]">
                  Freshness You Can Trust
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Trust Highlights */}
      <section className="border-y border-[#E4EAD8] bg-white">
        <div className="page-container grid grid-cols-2 gap-7 py-9 lg:grid-cols-4 lg:gap-10">
          {trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#F0F4E8] text-[#719E03]">
                  <Icon size={23} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#264C00]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#68765A]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 04. Crop Categories */}
      <section className="bg-white py-20">
        <div className="page-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[2px] text-[#719E03]">
                Explore Our Marketplace
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#264C00] sm:text-4xl">
                Explore Crop Categories
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#68765A]">
                Discover different types of agricultural products from farmers
                across Bangladesh.
              </p>
            </div>

            <Link
              href="/batches"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#5A8203] hover:text-[#264C00]"
            >
              Explore All <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  href="/batches"
                  key={category.name}
                  className="group rounded-2xl border border-[#E4EAD8] bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#B9CE8C] hover:shadow-lg hover:shadow-[#264C00]/5"
                >
                  <div
                    style={{ backgroundColor: category.color }}
                    className="mx-auto flex size-[68px] items-center justify-center rounded-2xl transition-transform group-hover:scale-105"
                  >
                    <Icon
                      size={32}
                      strokeWidth={1.7}
                      className="text-[#5A8203]"
                    />
                  </div>

                  <h3 className="mt-4 text-sm font-bold text-[#264C00]">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-[11px] leading-5 text-[#82916D]">
                    {category.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05. Open Harvest Batches */}

      {/* 06. How It Works */}
      <section className="bg-white py-20">
        <div className="page-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[2px] text-[#719E03]">
              Simple Process
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#264C00] sm:text-4xl">
              From Farm to Your Home
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#68765A]">
              Getting fresh seasonal produce has never been easier.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-[#264C00]/5"
                >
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
              );
            })}
          </div>
        </div>
      </section>

      {/* 07. Why Choose KrishiHaat */}
      <section className="bg-[#F7FAF0] py-20">
        <div className="page-container grid items-center gap-12 lg:grid-cols-2">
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

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5"
            >
              Learn About Us <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className={`rounded-2xl border border-[#E4EAD8] bg-white p-6 shadow-sm ${
                    index === 4 ? "sm:col-span-2" : ""
                  }`}
                >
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
              );
            })}
          </div>
        </div>
      </section>

      {/* 08. Featured Farms / Groups */}
      <section className="bg-white py-20">
        <div className="page-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[2px] text-[#719E03]">
              Our Farming Community
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#264C00] sm:text-4xl">
              Meet Our Featured Farms
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#68765A]">
              Get closer to the verified farmers and agricultural entrepreneurs
              behind your harvest.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-dashed border-[#B9CE8C] bg-[#F7FAF0] px-6 py-12 text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-white text-[#719E03] shadow-sm">
              <Sprout size={29} />
            </div>

            <h3 className="mt-4 text-lg font-bold text-[#264C00]">
              Growing Our Farming Community
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[#68765A]">
              Verified farm profiles, their districts and available harvests
              will be featured here.
            </p>

            <Link
              href="/register"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#5A8203] hover:text-[#264C00]"
            >
              Become an Operator <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 09. Crops in Season */}
      <section className="bg-[#F7FAF0] py-20">
        <div className="page-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[2px] text-[#719E03]">
                Discover Seasonal Produce
              </span>
              <h2 className="mt-3 text-3xl font-extrabold text-[#264C00] sm:text-4xl">
                Nature's Seasonal Goodness
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#68765A]">
                Explore familiar agricultural products from farms across
                Bangladesh.
              </p>
            </div>

            <Link
              href="/batches"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#5A8203] hover:text-[#264C00]"
            >
              Discover Harvests <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {seasonalCrops.map((crop) => (
              <Link
                href="/batches"
                key={crop.name}
                className="group rounded-2xl border border-[#E4EAD8] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  style={{ backgroundColor: crop.color }}
                  className="flex aspect-[4/3] items-center justify-center rounded-xl"
                >
                  <span className="text-6xl transition-transform duration-300 group-hover:scale-110">
                    {crop.emoji}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-[#264C00]">
                  {crop.name}
                </h3>
                <p className="mt-1 text-xs text-[#82916D]">
                  {crop.description}
                </p>
              </Link>
            ))}
          </div>

          <p className="mt-5 text-center text-xs text-[#82916D]">
            Actual seasonal availability depends on harvest schedules and farmer
            listings.
          </p>
        </div>
      </section>

      {/* 10. AI Harvest Assistant */}
      <section className="bg-white py-20">
        <div className="page-container">
          <div className="relative overflow-hidden rounded-[30px] bg-[#264C00] px-7 py-12 sm:px-12 sm:py-16 lg:px-16">
            <div className="absolute -right-20 -top-20 size-80 rounded-full bg-[#719E03]/25 blur-3xl" />
            <div className="absolute -bottom-24 left-1/3 size-72 rounded-full bg-[#5A8203]/30 blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-[#D7E9B4]">
                  <Sparkles size={15} />
                  Powered by Google Gemini AI
                </span>

                <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  Meet Your AI Harvest Assistant
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-8 text-white/70">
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

              <div className="mx-auto flex size-44 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-2xl backdrop-blur-sm sm:size-52">
                <div className="flex size-32 items-center justify-center rounded-full bg-brand-gradient text-white sm:size-40">
                  <Sparkles size={65} strokeWidth={1.3} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Testimonials */}
      <section className="bg-[#F7FAF0] py-20">
        <div className="page-container">
          <div className="text-center">
            <span className="text-sm font-bold uppercase tracking-[2px] text-[#719E03]">
              Community Feedback
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#264C00] sm:text-4xl">
              What Our Community Says
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#68765A]">
              Real experiences from people who buy and sell through KrishiHaat.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-dashed border-[#B9CE8C] bg-white px-6 py-10 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-[#EEF4DF] text-[#719E03]">
              <HeartHandshake size={25} />
            </div>

            <h3 className="mt-4 font-bold text-[#264C00]">
              Stories from Our Community
            </h3>

            <p className="mt-2 text-sm leading-7 text-[#68765A]">
              Customer and farmer feedback will appear here as the KrishiHaat
              community grows.
            </p>
          </div>
        </div>
      </section>

      {/* 12. Final CTA */}
      <section className="bg-white py-20">
        <div className="page-container">
          <div className="relative overflow-hidden rounded-[30px] bg-brand-gradient px-7 py-14 text-center sm:px-12 sm:py-16">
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
          </div>
        </div>
      </section>
    </>
  );
}
