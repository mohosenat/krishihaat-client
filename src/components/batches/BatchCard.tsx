import Image from "next/image";
import Link from "next/link";
import { MapPin, CalendarDays, Scale, ArrowUpRight } from "lucide-react";

import type { Batch } from "@/types/batch.types";

interface BatchCardProps {
  batch: Batch;
}

export default function BatchCard({ batch }: BatchCardProps) {
  const isSoldOut = batch.availableKg === 0;

  const harvestDate = new Date(batch.harvestDate).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#E4EAD8] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#B9CE8C] hover:shadow-xl hover:shadow-[#264C00]/5">
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-[#F7FAF0]">
        <Image
          src={batch.image}
          alt={batch.cropName}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#4F7602] shadow-sm">
          {batch.category}
        </span>

        {isSoldOut && (
          <span className="absolute right-4 top-4 rounded-full bg-red-600 px-3 py-1.5 text-xs font-bold text-white">
            Sold Out
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-[#264C00]">{batch.title}</h3>
            <p className="mt-1 text-sm text-[#82916D]">{batch.cropName}</p>
          </div>

          <div className="shrink-0 text-right">
            <p className="text-lg font-extrabold text-[#5A8203]">
              ৳{batch.pricePerKg}
            </p>
            <span className="text-xs text-[#82916D]">per kg</span>
          </div>
        </div>

        {/* Batch Information */}
        <div className="mt-5 space-y-3 border-t border-[#E4EAD8] pt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-[#68765A]">
              <MapPin size={16} />
              {batch.district}
            </span>

            <span className="flex items-center gap-2 text-[#68765A]">
              <CalendarDays size={16} />
              {harvestDate}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-[#68765A]">
              <Scale size={16} />
              Available
            </span>

            <span
              className={`font-bold ${
                isSoldOut ? "text-red-600" : "text-[#4F7602]"
              }`}
            >
              {batch.availableKg} / {batch.totalKg} kg
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-[#EAF0DE]">
            <div
              className="h-full rounded-full bg-[#719E03]"
              style={{
                width: `${Math.min(
                  100,
                  (batch.availableKg / batch.totalKg) * 100,
                )}%`,
              }}
            />
          </div>
        </div>

        {/* Farmer Information */}
        <div className="mt-4 rounded-xl bg-[#F7FAF0] p-3">
          <p className="text-sm font-semibold text-[#264C00]">
            {batch.farmName}
          </p>
          <p className="mt-1 text-xs text-[#82916D]">
            Operated by {batch.operatorName}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-5 flex gap-3">
          <Link
            href={`/batches/${batch._id}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#719E03] px-4 py-3 text-sm font-bold text-[#5A8203] transition-colors hover:bg-[#F7FAF0]"
          >
            View Details
            <ArrowUpRight size={16} />
          </Link>

          {isSoldOut ? (
            <span className="cursor-not-allowed rounded-xl bg-gray-200 px-4 py-3 text-sm font-bold text-gray-500">Sold Out</span>
          ) : (
            <Link
              href={`/batches/${batch._id}#preorder`}
              className="rounded-xl bg-gradient-to-r from-[#83B50B] via-[#679704] to-[#426900] px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:shadow-md"
            >
              Pre-order
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
