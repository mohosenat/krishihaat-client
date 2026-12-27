import { MapPin, Leaf } from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem } from "./HomeShared";

const featuredFarms = [
  {
    name: "Green Valley Agro Farm",
    location: "Bogura, Bangladesh",
    specialty: "Fresh Vegetables & Seasonal Produce",
    image:
      "https://i.pinimg.com/236x/d5/c6/c0/d5c6c03cded76e6838d307c108b5622a.jpg",
  },
  {
    name: "Fresh Harvest Orchard",
    location: "Rajshahi, Bangladesh",
    specialty: "Seasonal Fruits & Mangoes",
    image:
      "https://i.pinimg.com/736x/1c/2d/b1/1c2db1dce93b38a40f9fb95b63a7f526.jpg",
  },
  {
    name: "Sonar Bangla Rice Farm",
    location: "Dinajpur, Bangladesh",
    specialty: "Premium Rice & Grains",
    image:
      "https://i.pinimg.com/736x/72/04/56/7204566236f3367090764d6e5a9225b7.jpg",
  },
];

export default function FeaturedFarms() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="page-container">
        {/* Section Heading */}
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[2px] text-[#719E03]">
            Our Farming Community
          </span>

          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#264C00] sm:text-4xl">
            Meet Our Featured Farms
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#68765A]">
            Discover local farms, passionate growers and the fresh harvests they
            bring to your table.
          </p>
        </Reveal>

        {/* Featured Farms */}
        <StaggerContainer className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featuredFarms.map((farm) => (
            <StaggerItem key={farm.name}>
              <div className="group h-full text-center">
                {/* Farm Image */}
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={farm.image}
                    alt={farm.name}
                    className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-72"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#264C00]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>

                {/* Farm Information */}
                <div className="px-3 pt-5">
                  <h3 className="text-lg font-bold text-[#264C00] transition-colors group-hover:text-[#719E03]">
                    {farm.name}
                  </h3>

                  <div className="mt-2 flex items-center justify-center gap-1.5 text-xs text-[#82916D]">
                    <MapPin size={14} className="text-[#719E03]" />
                    <span>{farm.location}</span>
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-2 text-sm text-[#68765A]">
                    <Leaf size={16} className="shrink-0 text-[#719E03]" />
                    <span>{farm.specialty}</span>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
