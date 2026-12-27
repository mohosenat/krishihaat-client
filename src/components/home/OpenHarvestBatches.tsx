"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBasket } from "lucide-react";
import { batchService } from "@/services/batch.service";
import type { Batch } from "@/types/batch.types";
import BatchCardSkeleton from "@/components/batches/BatchCardSkeleton";
import { Reveal, StaggerContainer, StaggerItem } from "./HomeShared";
import BatchCard from "@/components/batches/BatchCard";

export default function OpenHarvestBatches() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let live = true;
    batchService
      .getAllBatches({ page: 1, availability: "available", sort: "newest" })
      .then((r) => {
        if (live) setBatches(r.batches.slice(0, 6));
      })
      .catch((e) => {
        if (live)
          setError(e instanceof Error ? e.message : "Unable to load harvests");
      })
      .finally(() => live && setLoading(false));
    return () => {
      live = false;
    };
  }, []);
  return (
    <section className="bg-[#F7FAF0] py-20">
      <div className="page-container">
        <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-[2px] text-[#719E03]">
              Reserve Your Harvest
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#264C00] sm:text-4xl">
              Open Harvest Batches
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[#68765A]">
              Explore upcoming harvests and reserve your desired quantity
              directly from farmers.
            </p>
          </div>
          <Link
            href="/batches"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#5A8203] hover:text-[#264C00]"
          >
            View All Harvests <ArrowRight size={17} />
          </Link>
        </Reveal>
        <div className="mt-10">
          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <BatchCardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-100 bg-white p-8 text-center text-sm text-red-700">
              {error}
            </div>
          ) : batches.length ? (
            <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {batches.map((batch) => (
                <StaggerItem key={batch._id}>
                  <BatchCard batch={batch} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#B9CE8C] bg-white px-6 py-12 text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#EEF4DF] text-[#719E03]">
                <ShoppingBasket size={29} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#264C00]">
                Fresh Harvests Are on Their Way!
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[#68765A]">
                The six latest open harvest batches with available quantities
                will appear here when farmers publish their harvests.
              </p>
              <Link
                href="/batches"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5"
              >
                Browse Harvests <ArrowRight size={17} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
