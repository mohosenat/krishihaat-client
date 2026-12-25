import { Search, X } from "lucide-react";
import BatchCard from "./BatchCard";
import type { Batch } from "@/types/batch.types";

interface BatchGridProps {
  batches: Batch[];
  onClearFilters?: () => void;
}

export default function BatchGrid({ batches, onClearFilters }: BatchGridProps) {
  if (batches.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#C8D9A9] bg-[#F7FAF0] px-5 py-16 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF3D7] text-[#719E03]">
          <Search size={28} />
        </div>

        <h3 className="mt-5 text-xl font-bold text-[#264C00]">
          No Harvests Found
        </h3>

        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#78836B]">
          We couldn't find any harvests matching your search or filters. Try
          changing your search criteria.
        </p>

        {onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4F7602] to-[#719E03] px-5 py-3 text-sm font-semibold text-white transition-all hover:shadow-lg"
          >
            <X size={15} />
            Clear Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
      {batches.map((batch) => (
        <BatchCard key={batch._id} batch={batch} />
      ))}
    </div>
  );
}
