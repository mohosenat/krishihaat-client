"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { pageContainer, StaggerContainer, StaggerItem } from "./HomeShared";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

interface Crop {
  _id: string;
  name: string;
  category: string;
  image: string;
  isActive: boolean;
}

interface ApiResponse {
  success: boolean;
  message: string;
  data: Crop[];
}

interface Category {
  name: string;
  value: string;
  image: string;
}

const categoryNames: Record<string, string> = {
  Fruit: "Fruits",
  Vegetable: "Vegetables",
  "Rice & Grain": "Rice & Grains",
  Fish: "Fish",
  "Honey & Dairy": "Honey & Dairy",
  Spice: "Spices",
};

const categoryOrder = [
  "Fruit",
  "Vegetable",
  "Rice & Grain",
  "Fish",
  "Honey & Dairy",
  "Spice",
];

export default function CropCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCrops = async () => {
      try {
        if (!API_BASE_URL) {
          throw new Error("API URL is not configured.");
        }

        const response = await fetch(`${API_BASE_URL}/crops/active`);

        if (!response.ok) {
          throw new Error("Failed to load crop categories.");
        }

        const result: ApiResponse = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error("Invalid crop data received.");
        }

        const activeCrops = result.data.filter(
          (crop) => crop.isActive && crop.image,
        );

        const uniqueCategories = new Map<string, Category>();

        activeCrops.forEach((crop) => {
          if (!uniqueCategories.has(crop.category)) {
            uniqueCategories.set(crop.category, {
              name: categoryNames[crop.category] ?? crop.category,
              value: crop.category,
              image: crop.image,
            });
          }
        });

        const orderedCategories = categoryOrder
          .map((category) => uniqueCategories.get(category))
          .filter((category): category is Category => Boolean(category));

        setCategories(orderedCategories);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchCrops();
  }, []);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className={pageContainer}>
        {/* Section Heading */}
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#719E03] sm:text-sm">
            Explore Our Marketplace
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#264C00] sm:text-4xl">
            Explore Crop Categories
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#68765A]">
            Discover fresh seasonal produce from trusted local farmers
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-4"
              >
                <div className="aspect-[4/3] rounded-xl bg-[#E4EAD8]" />
                <div className="mx-auto mt-4 h-5 w-24 rounded bg-[#E4EAD8]" />
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] py-10 text-center">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && categories.length === 0 && (
          <div className="rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] py-10 text-center">
            <p className="text-sm text-[#68765A]">
              No crop categories available right now.
            </p>
          </div>
        )}

        {/* Category Cards */}
        {!loading && !error && categories.length > 0 && (
          <StaggerContainer className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
            {categories.map((category) => (
              <StaggerItem key={category.value}>
                <Link
                  href={`/batches?category=${encodeURIComponent(category.value)}`}
                  className="group flex h-full flex-col rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#B9CE8C] hover:shadow-lg hover:shadow-[#264C00]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#719E03] focus-visible:ring-offset-2 sm:p-4"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E4EAD8]">
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <h3 className="mt-4 flex min-h-10 items-center justify-center text-center text-sm font-bold leading-5 text-[#264C00] transition-colors group-hover:text-[#719E03] sm:text-base">
                    {category.name}
                  </h3>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </section>
  );
}
