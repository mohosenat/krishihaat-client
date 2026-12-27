"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Reveal, StaggerContainer, StaggerItem } from "./HomeShared";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

interface Crop {
  _id: string;
  name: string;
  category: string;
  image: string;
  season: string;
  description: string;
  isActive: boolean;
}

interface ApiResponse {
  success: boolean;
  message: string;
  data: Crop[];
}

export default function SeasonalCrops() {
  const [seasonalCrops, setSeasonalCrops] = useState<Crop[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSeasonalCrops = async () => {
      try {
        if (!API_BASE_URL) {
          throw new Error("API URL is not configured.");
        }

        const response = await fetch(`${API_BASE_URL}/crops/active`);

        if (!response.ok) {
          throw new Error("Failed to load seasonal crops.");
        }

        const result: ApiResponse = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error("Invalid crop data received.");
        }

        setSeasonalCrops(
          result.data.filter(
            (crop) => crop.isActive && crop.image && crop.season,
          ),
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchSeasonalCrops();
  }, []);

  return (
    <section className="bg-[#F7FAF0] py-20">
      <div className="page-container">
        {/* Section Heading */}
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <div className="flex flex-col items-center">
            <span className="text-sm font-bold uppercase tracking-[2px] text-[#719E03]">
              Discover Seasonal Produce
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#264C00] sm:text-4xl">
              Nature's Seasonal Crops
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#68765A]">
              Explore familiar agricultural products from farms across
              Bangladesh.
            </p>
          </div>
        </Reveal>

        {/* Loading State */}
        {loading && (
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-2xl border border-[#E4EAD8] bg-white p-5"
              >
                <div className="aspect-[4/3] rounded-xl bg-[#E4EAD8]" />
                <div className="mt-4 h-5 w-3/4 rounded bg-[#E4EAD8]" />
                <div className="mt-2 h-4 w-1/2 rounded bg-[#E4EAD8]" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="mt-10 rounded-2xl bg-white py-10 text-center">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && seasonalCrops.length === 0 && (
          <div className="mt-10 rounded-2xl bg-white py-10 text-center">
            <p className="text-sm text-[#68765A]">
              No seasonal crops available right now.
            </p>
          </div>
        )}

        {/* Seasonal Crop Cards */}
        {!loading && !error && seasonalCrops.length > 0 && (
          <StaggerContainer className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {seasonalCrops.map((crop) => (
              <StaggerItem key={crop._id}>
                <Link
                  href={`/batches?category=${encodeURIComponent(crop.category)}`}
                  className="group block h-full rounded-2xl border border-[#E4EAD8] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B9CE8C] hover:shadow-lg hover:shadow-[#264C00]/5"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#F7FAF0]">
                    <img
                      src={crop.image}
                      alt={crop.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <h3 className="mt-4 text-center text-base font-bold text-[#264C00] transition-colors group-hover:text-[#719E03]">
                    {crop.name}
                  </h3>

                  <p className="mt-1 text-center text-xs leading-5 text-[#82916D]">
                    {crop.season}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </section>
  );
}
