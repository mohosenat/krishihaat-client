"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  Leaf,
  Search,
  Filter,
  Package,
  MapPin,
  SlidersHorizontal,
  ChevronRight,
  ChevronLeft,
  X,
  Check,
} from "lucide-react";

import BatchList from "@/components/batches/BatchList";
import { batchService } from "@/services/batch.service";
import type { GetBatchesParams } from "@/services/batch.service";

const ITEMS_PER_PAGE = 9;

interface Crop {
  _id: string;
  name: string;
  category: string;
  image: string;
  isActive: boolean;
}

interface CropApiResponse {
  success: boolean;
  message: string;
  data: Crop[];
}

const BatchesPageContent = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [categories, setCategories] = useState<string[]>([]);
  const [cropImages, setCropImages] = useState<Record<string, string>>({});
  const [districts, setDistricts] = useState<string[]>([]);
  const [optionsLoading, setOptionsLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState(
    () => searchParams.get("search") || "",
  );
  const [selectedCategory, setSelectedCategory] = useState(
    () => searchParams.get("category") || "",
  );
  const [district, setDistrict] = useState(
    () => searchParams.get("district") || "",
  );
  const [availability, setAvailability] = useState(
    () => searchParams.get("availability") || "",
  );
  const [sortBy, setSortBy] = useState<GetBatchesParams["sort"]>(
    () => (searchParams.get("sort") as GetBatchesParams["sort"]) || "newest",
  );

  const [currentPage, setCurrentPage] = useState(() =>
    Math.max(1, Number(searchParams.get("page")) || 1),
  );
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // Load category and district options from backend
  useEffect(() => {
    let isMounted = true;

    const loadFilterOptions = async () => {
      try {
        const [categoryData, districtData] = await Promise.all([
          batchService.getBatchCategories(),
          batchService.getBatchDistricts(),
        ]);

        if (isMounted) {
          setCategories(categoryData);
          setDistricts(districtData);
        }
      } catch (error) {
        console.error("Failed to load filter options:", error);
      } finally {
        if (isMounted) {
          setOptionsLoading(false);
        }
      }
    };

    loadFilterOptions();

    return () => {
      isMounted = false;
    };
  }, []);

  // Load crop category images from backend
  useEffect(() => {
    let isMounted = true;

    const fetchCropImages = async () => {
      try {
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

        if (!API_BASE_URL) return;

        const response = await fetch(`${API_BASE_URL}/crops/active`);

        if (!response.ok) return;

        const result: CropApiResponse = await response.json();

        if (!result.success || !Array.isArray(result.data)) return;

        const images: Record<string, string> = {};

        result.data.forEach((crop) => {
          if (crop.isActive && crop.image && !images[crop.category]) {
            images[crop.category] = crop.image;
          }
        });

        if (isMounted) {
          setCropImages(images);
        }
      } catch (error) {
        console.error("Failed to load crop images:", error);
      }
    };

    fetchCropImages();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("");
    setDistrict("");
    setAvailability("");
    setSortBy("newest");
    setCurrentPage(1);
  };

  // Keep filters and pagination shareable and persistent across reloads.
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchTerm.trim()) params.set("search", searchTerm.trim());
    if (selectedCategory) params.set("category", selectedCategory);
    if (district) params.set("district", district);
    if (availability) params.set("availability", availability);
    if (sortBy && sortBy !== "newest") params.set("sort", sortBy);
    if (currentPage > 1) params.set("page", String(currentPage));

    const query = params.toString();

    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }, [
    searchTerm,
    selectedCategory,
    district,
    availability,
    sortBy,
    currentPage,
    pathname,
    router,
  ]);

  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    selectedCategory !== "" ||
    district !== "" ||
    availability !== "" ||
    sortBy !== "newest";

  // Server-side query parameters
  const batchParams = useMemo<GetBatchesParams>(
    () => ({
      search: searchTerm.trim() || undefined,
      category: selectedCategory || undefined,
      district: district || undefined,
      availability:
        (availability as GetBatchesParams["availability"]) || undefined,
      sort: sortBy,
      page: currentPage,
    }),
    [searchTerm, selectedCategory, district, availability, sortBy, currentPage],
  );

  const handlePageInfo = useCallback(
    (info: { total: number; totalPages: number; page: number }) => {
      setTotal(info.total);
      setTotalPages(info.totalPages);
    },
    [],
  );

  return (
    <main className="min-h-screen bg-white">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F7FAF0] via-white to-[#EDF5DF]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-18">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DCE8C9] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5A8203] shadow-sm sm:text-sm">
              <Leaf size={15} />
              Fresh from Local Farms
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#264C00] sm:text-4xl lg:text-5xl">
              Explore Harvest Batches
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              Discover fresh seasonal produce directly from trusted local
              farmers. Explore available harvests and pre-order what you need.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="#available-harvests"
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-gradient-to-r from-[#83B50B] via-[#679704] to-[#426900] px-5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:h-11 sm:px-6"
              >
                Explore Harvests
                <ArrowRight size={16} />
              </Link>

              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#4F7602]">
                <span className="flex size-8 items-center justify-center rounded-full bg-white shadow-sm">
                  <Leaf size={16} />
                </span>
                Trusted Local Farmers
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SHOP BY CATEGORY ================= */}
      <section className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <div className="mx-auto mb-8 w-full text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#264C00] sm:text-3xl">
              Shop by Category
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#78836B]">
              Discover fresh harvests across a variety of categories.
            </p>
          </div>
          {selectedCategory !== "" && (
            <button
              type="button"
              onClick={() => handleCategoryChange("")}
              className="text-xs font-semibold text-[#719E03] transition-colors hover:text-[#4F7602] hover:underline"
            >
              Clear category
            </button>
          )}
        </div>

        {/* Loading State */}
        {optionsLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-3 sm:p-4"
              >
                <div className="aspect-[4/3] rounded-xl bg-[#E4EAD8]" />
                <div className="mx-auto mt-4 h-5 w-24 rounded bg-[#E4EAD8]" />
              </div>
            ))}
          </div>
        ) : categories.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              const image = cropImages[category];

              return (
                <button
                  type="button"
                  key={category}
                  onClick={() => handleCategoryChange(isActive ? "" : category)}
                  aria-pressed={isActive}
                  className={`group relative flex h-full flex-col rounded-2xl border p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#264C00]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#719E03] focus-visible:ring-offset-2 sm:p-4 ${
                    isActive
                      ? "border-[#719E03] bg-[#EAF3D7] shadow-sm"
                      : "border-[#E4EAD8] bg-[#F7FAF0] hover:border-[#B9CE8C]"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#E4EAD8]">
                    {image ? (
                      <img
                        src={image}
                        alt={category}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F0F5E7] to-[#E4EAD8]">
                        <Leaf size={32} className="text-[#719E03]" />
                      </div>
                    )}

                    {isActive && (
                      <span className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-white shadow-sm">
                        <Check size={16} className="text-[#4F7602]" />
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 flex min-h-10 items-center justify-center text-center text-sm font-bold leading-5 text-[#264C00] transition-colors group-hover:text-[#719E03] sm:text-base">
                    {category}
                  </h3>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-[#C8D9A9] bg-[#F7FAF0] p-5 text-center text-sm text-[#78836B]">
            No crop categories available right now.
          </p>
        )}
      </section>

      {/* ================= PRODUCT LISTING ================= */}
      <section
        id="available-harvests"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 pt-6 sm:px-6 lg:px-8"
      >
        {/* Listing Heading */}
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#719E03]">
              <Leaf size={15} />
              Fresh from local farms
            </span>

            <h2 className="text-2xl font-extrabold text-[#264C00] sm:text-3xl">
              All Harvests
            </h2>

            <p className="mt-1 text-sm text-[#78836B]">
              Find your preferred produce and pre-order by quantity.
            </p>
          </div>

          <p className="text-sm text-[#78836B]">
            <span className="font-bold text-[#4F7602]">{total}</span>{" "}
            {total === 1 ? "harvest" : "harvests"} found
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-7 rounded-2xl border border-[#E4EAD8] bg-[#F7FAF0] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
            {/* Search */}
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A9878]"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => {
                  setSearchTerm(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search batch title or crop..."
                aria-label="Search harvests"
                className="h-12 w-full rounded-xl border border-[#E4EAD8] bg-white pl-11 pr-4 text-sm text-[#264C00] outline-none transition-all placeholder:text-[#A0A996] focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#719E03]"
              />
              <select
                value={selectedCategory}
                onChange={(event) => handleCategoryChange(event.target.value)}
                aria-label="Filter by category"
                disabled={optionsLoading}
                className="h-12 w-full appearance-none rounded-xl border border-[#E4EAD8] bg-white pl-10 pr-8 text-sm text-[#4F7602] outline-none transition-all focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10 disabled:opacity-60"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <ChevronRight
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-[#8A9878]"
              />
            </div>

            {/* District Filter */}
            <div className="relative">
              <MapPin
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#719E03]"
              />
              <select
                value={district}
                onChange={(event) => {
                  setDistrict(event.target.value);
                  setCurrentPage(1);
                }}
                aria-label="Filter by district"
                disabled={optionsLoading}
                className="h-12 w-full appearance-none rounded-xl border border-[#E4EAD8] bg-white pl-10 pr-8 text-sm text-[#4F7602] outline-none transition-all focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10 disabled:opacity-60"
              >
                <option value="">All Districts</option>
                {districts.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronRight
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-[#8A9878]"
              />
            </div>

            {/* Availability Filter */}
            <div className="relative">
              <Package
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#719E03]"
              />
              <select
                value={availability}
                onChange={(event) => {
                  setAvailability(event.target.value);
                  setCurrentPage(1);
                }}
                aria-label="Filter by availability"
                className="h-12 w-full appearance-none rounded-xl border border-[#E4EAD8] bg-white pl-10 pr-8 text-sm text-[#4F7602] outline-none transition-all focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10"
              >
                <option value="">All Availability</option>
                <option value="available">In Stock</option>
                <option value="sold-out">Sold Out</option>
              </select>
              <ChevronRight
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-[#8A9878]"
              />
            </div>

            {/* Sorting */}
            <div className="relative">
              <SlidersHorizontal
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#719E03]"
              />
              <select
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value as GetBatchesParams["sort"]);
                  setCurrentPage(1);
                }}
                aria-label="Sort harvests"
                className="h-12 w-full appearance-none rounded-xl border border-[#E4EAD8] bg-white pl-10 pr-8 text-sm text-[#4F7602] outline-none transition-all focus:border-[#719E03] focus:ring-2 focus:ring-[#719E03]/10"
              >
                <option value="newest">Default Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="harvest-asc">Harvest Date: Soonest</option>
              </select>
              <ChevronRight
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-[#8A9878]"
              />
            </div>
          </div>

          {hasActiveFilters && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4EAD8] pt-3">
              <p className="text-xs text-[#78836B]">
                Showing results based on your selection.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#719E03] transition-colors hover:text-[#4F7602]"
              >
                <X size={14} />
                Clear all filters
              </button>
            </div>
          )}
        </div>

        {/* Product Grid */}
        <BatchList
          params={batchParams}
          onPageInfo={handlePageInfo}
          onClearFilters={hasActiveFilters ? resetFilters : undefined}
        />

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#E4EAD8] pt-6 sm:flex-row">
            <p className="text-sm text-[#78836B]">
              Showing{" "}
              <span className="font-semibold text-[#264C00]">
                {(currentPage - 1) * ITEMS_PER_PAGE + 1}-
                {Math.min(currentPage * ITEMS_PER_PAGE, total)}
              </span>{" "}
              of <span className="font-semibold text-[#264C00]">{total}</span>{" "}
              harvests
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4EAD8] text-[#4F7602] transition-colors hover:bg-[#F0F5E7] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={19} />
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (pageNumber) => (
                  <button
                    type="button"
                    key={pageNumber}
                    onClick={() => setCurrentPage(pageNumber)}
                    aria-label={`Go to page ${pageNumber}`}
                    aria-current={
                      currentPage === pageNumber ? "page" : undefined
                    }
                    className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold transition-all ${
                      currentPage === pageNumber
                        ? "bg-gradient-to-r from-[#4F7602] to-[#719E03] text-white shadow-md shadow-[#4F7602]/15"
                        : "border border-[#E4EAD8] text-[#4F7602] hover:bg-[#F0F5E7]"
                    }`}
                  >
                    {pageNumber}
                  </button>
                ),
              )}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4EAD8] text-[#4F7602] transition-colors hover:bg-[#F0F5E7] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* ================= COMPACT CTA ================= */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-gradient-to-r from-[#264C00] to-[#4F7602] p-7 sm:flex-row sm:items-center sm:px-10 sm:py-8">
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Fresh Harvest, Better Choices.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
              Discover seasonal produce and support local farmers with
              KrishiHaat.
            </p>
          </div>

          <Link
            href="#available-harvests"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#4F7602] transition-all hover:bg-[#F0F5E7]"
          >
            Explore Harvests
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default function BatchesPage() {
  return (
    <Suspense
      fallback={
        <main className="page-container py-16">
          <div className="h-72 animate-pulse rounded-2xl bg-[#F7FAF0]" />
        </main>
      }
    >
      <BatchesPageContent />
    </Suspense>
  );
}
