import Link from "next/link";
import {
  ArrowRight,
  Sprout,
  Handshake,
  ShoppingBasket,
  ShieldCheck,
  Target,
  Eye,
} from "lucide-react";

import {
  HowItWorks,
  WhyChooseKrishiHaat,
  QualityPromise,
  FinalCTA,
} from "@/components/home";

import {
  Reveal,
  SlideFromLeft,
  SlideFromRight,
  StaggerContainer,
  StaggerItem,
} from "@/components/home/HomeShared";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* About Hero */}
      <section className="relative isolate overflow-hidden bg-[#F7FAF0]">
        {/* Background Decorations */}
        <div className="pointer-events-none absolute -left-24 -top-24 -z-10 size-72 rounded-full bg-[#719E03]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -right-20 -z-10 size-80 rounded-full bg-[#5A8203]/10 blur-3xl" />

        <div className="page-container relative py-14 text-center sm:py-16 lg:py-20">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DCE9C2] bg-white/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[1.8px] text-[#5A8203] shadow-sm sm:text-xs">
              <Sprout size={14} />
              About KrishiHaat
            </span>
          </Reveal>

          <Reveal delay={0.12}>
            <h1 className="mx-auto mt-5 max-w-4xl text-3xl font-extrabold leading-[1.18] tracking-tight text-[#264C00] sm:text-4xl lg:text-5xl">
              Bringing Farmers and Families
              <span className="mt-1.5 block bg-gradient-to-r from-[#83B50B] via-[#679704] to-[#426900] bg-clip-text text-transparent">
                Closer Together.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.22}>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#68765A] sm:text-base sm:leading-8">
              We believe fresh harvests deserve a better journey. KrishiHaat
              makes it easier to discover upcoming harvests, connect with
              verified farmers and bring fresh seasonal produce closer to home.
            </p>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/batches"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#719E03]/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:w-auto"
              >
                Explore Harvests
                <ArrowRight size={17} />
              </Link>

              <Link
                href="#our-story"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#B9CE8C] bg-white px-6 py-3 text-sm font-bold text-[#4F7602] transition duration-300 hover:-translate-y-0.5 hover:bg-[#F7FAF0] sm:w-auto"
              >
                Discover Our Story
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.42}>
            <div className="mx-auto mt-10 flex max-w-md items-center justify-center gap-3 sm:gap-4">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#B9CE8C]" />
              <span className="size-1.5 rounded-full bg-[#719E03]" />
              <span className="size-1.5 rounded-full bg-[#A8C66C]" />
              <span className="size-1.5 rounded-full bg-[#719E03]" />
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#B9CE8C]" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Story */}
      <section
        id="our-story"
        className="overflow-hidden bg-white py-16 sm:py-20"
      >
        <div className="page-container grid items-center gap-9 lg:grid-cols-2 lg:gap-12">
          {/* Story Image */}
          <SlideFromLeft>
            <div className="relative mx-auto w-full max-w-[500px]">
              <div className="absolute -inset-3 rounded-3xl bg-[#719E03]/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-3xl border border-[#E4EAD8] bg-[#F7FAF0] p-1.5 shadow-lg">
                <img
                  src="https://i.pinimg.com/1200x/b9/0c/87/b90c87217987bd21da82098d80f1c7c7.jpg"
                  alt="Farmers carrying harvested crops in rural Bangladesh"
                  className="h-[290px] w-full rounded-[20px] object-cover sm:h-[370px] lg:h-[390px]"
                  loading="lazy"
                  decoding="async"
                />

                <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/40 bg-white/90 p-3.5 shadow-lg backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6 sm:p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3D7] text-[#5A8203]">
                      <Sprout size={21} />
                    </span>

                    <div>
                      <p className="text-sm font-bold text-[#264C00]">
                        Rooted in Agriculture
                      </p>
                      <p className="mt-0.5 text-xs text-[#68765A]">
                        Connecting local farmers with buyers.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SlideFromLeft>

          {/* Story Content */}
          <SlideFromRight>
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[1.8px] text-[#719E03] sm:text-sm">
                <span className="h-0.5 w-6 rounded-full bg-[#719E03]" />
                Our Story
              </span>

              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#264C00] sm:text-4xl">
                Every Harvest Has a Story.
                <span className="mt-1.5 block text-[#719E03]">
                  We Help Bring It Closer.
                </span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#68765A]">
                Behind every harvest is a farmer's hard work, dedication and
                hope. Yet connecting fresh agricultural produce with the right
                buyers is not always easy.
              </p>

              <p className="mt-3 text-sm leading-7 text-[#68765A]">
                KrishiHaat was designed to make that connection easier. Through
                a digital pre-order marketplace, buyers can discover upcoming
                harvests while farmers get an opportunity to showcase their
                produce and reach more customers.
              </p>

              <p className="mt-3 text-sm leading-7 text-[#68765A]">
                Our goal is simple: make agricultural trade more accessible,
                transparent and convenient for everyone involved.
              </p>

              {/* Story Highlights */}
              <StaggerContainer className="mt-7 grid gap-3 sm:grid-cols-3">
                <StaggerItem>
                  <div className="h-full rounded-xl border border-[#E4EAD8] bg-[#F7FAF0] p-3.5">
                    <Handshake size={22} className="text-[#719E03]" />
                    <h3 className="mt-2.5 text-sm font-bold text-[#264C00]">
                      Direct Connection
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-[#68765A]">
                      Bringing farmers and buyers closer.
                    </p>
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <div className="h-full rounded-xl border border-[#E4EAD8] bg-[#F7FAF0] p-3.5">
                    <ShoppingBasket size={22} className="text-[#719E03]" />
                    <h3 className="mt-2.5 text-sm font-bold text-[#264C00]">
                      Easy Pre-orders
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-[#68765A]">
                      Reserve upcoming seasonal harvests.
                    </p>
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <div className="h-full rounded-xl border border-[#E4EAD8] bg-[#F7FAF0] p-3.5">
                    <ShieldCheck size={22} className="text-[#719E03]" />
                    <h3 className="mt-2.5 text-sm font-bold text-[#264C00]">
                      Transparency
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-[#68765A]">
                      Clear information throughout the journey.
                    </p>
                  </div>
                </StaggerItem>
              </StaggerContainer>
            </div>
          </SlideFromRight>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-16 sm:py-20">
        <div className="page-container">
          <Reveal>
            <div className="mx-auto mb-9 max-w-xl text-center">
              <span className="text-xs font-bold uppercase tracking-[1.8px] text-[#719E03] sm:text-sm">
                Our Purpose
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-[#264C00] sm:text-[34px]">
                Our Mission & Vision
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#68765A]">
                Building a more connected and transparent agricultural
                marketplace for farmers and families.
              </p>
            </div>
          </Reveal>

          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
            <SlideFromLeft>
              <div className="h-full rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-7 sm:p-8">
                <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-[#E8F0D8] text-[#719E03]">
                  <Target size={25} />
                </div>

                <h3 className="text-xl font-bold text-[#264C00] sm:text-2xl">
                  Our Mission
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#68765A]">
                  To empower local farmers by connecting them directly with
                  buyers, making fresh seasonal produce easier to discover,
                  pre-order and access through a transparent and reliable
                  marketplace.
                </p>
              </div>
            </SlideFromLeft>

            <SlideFromRight>
              <div className="h-full rounded-2xl border border-[#E4EAD8] bg-white p-7 shadow-sm sm:p-8">
                <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-[#EEF4DF] text-[#719E03]">
                  <Eye size={25} />
                </div>

                <h3 className="text-xl font-bold text-[#264C00] sm:text-2xl">
                  Our Vision
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#68765A]">
                  To build a trusted agricultural ecosystem where farmers grow
                  with confidence, buyers enjoy better access to fresh harvests,
                  and technology creates meaningful connections between them.
                </p>
              </div>
            </SlideFromRight>
          </div>
        </div>
      </section>

      {/* Why Choose KrishiHaat */}
      <WhyChooseKrishiHaat showButton={false} />

      {/* How It Works */}
      <HowItWorks />

      {/* Quality Promise */}
      <QualityPromise />

      {/* Final CTA */}
      <FinalCTA />
    </main>
  );
}
