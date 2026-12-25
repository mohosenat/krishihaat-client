export default function BatchCardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-[#E4EAD8] bg-white">
      {/* Image placeholder */}
      <div className="h-52 bg-[#EAF0DE]" />

      <div className="p-5">
        {/* Title and price */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-3">
            <div className="h-5 w-3/4 rounded bg-[#EAF0DE]" />
            <div className="h-3 w-1/2 rounded bg-[#F0F3E9]" />
          </div>

          <div className="space-y-2">
            <div className="h-5 w-16 rounded bg-[#EAF0DE]" />
            <div className="ml-auto h-3 w-10 rounded bg-[#F0F3E9]" />
          </div>
        </div>

        {/* Information */}
        <div className="mt-6 space-y-4 border-t border-[#E4EAD8] pt-5">
          <div className="flex justify-between gap-4">
            <div className="h-4 w-24 rounded bg-[#EAF0DE]" />
            <div className="h-4 w-24 rounded bg-[#EAF0DE]" />
          </div>

          <div className="h-4 w-32 rounded bg-[#EAF0DE]" />
          <div className="h-2 w-full rounded-full bg-[#EAF0DE]" />
        </div>

        {/* Farm information */}
        <div className="mt-5 rounded-xl bg-[#F7FAF0] p-4">
          <div className="h-4 w-2/3 rounded bg-[#EAF0DE]" />
          <div className="mt-3 h-3 w-1/2 rounded bg-[#EAF0DE]" />
        </div>

        {/* Buttons */}
        <div className="mt-5 flex gap-3">
          <div className="h-11 flex-1 rounded-xl bg-[#EAF0DE]" />
          <div className="h-11 w-28 rounded-xl bg-[#EAF0DE]" />
        </div>
      </div>
    </div>
  );
}
