"use client";

import { useEffect, useState } from "react";
import { batchService } from "@/services/batch.service";
import type { Batch } from "@/types/batch.types";
import type { GetBatchesParams } from "@/services/batch.service";
import BatchGrid from "./BatchGrid";
import BatchCardSkeleton from "./BatchCardSkeleton";

interface BatchListProps {
  params?: GetBatchesParams;
  onPageInfo?: (info: {
    total: number;
    totalPages: number;
    page: number;
  }) => void;
  onClearFilters?: () => void;
}

export default function BatchList({
  params,
  onPageInfo,
  onClearFilters,
}: BatchListProps) {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchBatches = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await batchService.getAllBatches(params);

        if (!isMounted) return;

        setBatches(result.batches);

        onPageInfo?.({
          total: result.total,
          totalPages: result.totalPages,
          page: result.page,
        });
      } catch (error) {
        console.error("Batch fetch error:", error);

        if (isMounted) {
          setBatches([]);
          setError("Unable to load harvest batches. Please try again.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchBatches();

    return () => {
      isMounted = false;
    };
  }, [
    params?.search,
    params?.category,
    params?.district,
    params?.availability,
    params?.sort,
    params?.page,
    onPageInfo,
  ]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <BatchCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center">
        <p className="font-semibold text-red-700">{error}</p>
      </div>
    );
  }

  return <BatchGrid batches={batches} onClearFilters={onClearFilters} />;
}
