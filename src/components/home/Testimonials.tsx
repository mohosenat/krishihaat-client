import { HeartHandshake, Star, Quote } from "lucide-react";
import { Reveal, StaggerContainer, StaggerItem } from "./HomeShared";

const testimonials = [
  {
    name: "Ayesha Rahman",
    role: "Customer",
    location: "Dhaka",
    initials: "AR",
    review:
      "I love how easy it is to discover fresh seasonal produce through KrishiHaat. Knowing where my food comes from makes shopping more meaningful.",
  },
  {
    name: "Abdul Karim",
    role: "Customer",
    location: "Cumilla",
    initials: "AK",
    review:
      "Connecting directly with customers is a great opportunity for local farmers. KrishiHaat makes it easier to showcase our harvest and reach more people.",
  },
  {
    name: "Nusrat Jahan",
    role: "Customer",
    location: "Chattogram",
    initials: "NJ",
    review:
      "The idea of buying fresh harvest directly from farmers is wonderful. I appreciate the focus on freshness, transparency and supporting local agriculture.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#F7FAF0] py-20">
      <div className="page-container">
        {/* Section Heading */}
        <Reveal className="text-center">
          <span className="text-sm font-bold uppercase tracking-[2px] text-[#719E03]">
            Community Feedback
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#264C00] sm:text-4xl">
            What Our Community Says
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#68765A]">
            Experiences and perspectives from people who believe in connecting
            farms directly with homes.
          </p>
        </Reveal>

        {/* Testimonials */}
        <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.name}>
              <div className="group h-full rounded-2xl border border-[#E4EAD8] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B9CE8C] hover:shadow-lg hover:shadow-[#264C00]/5">
                {/* Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#EEF4DF] text-[#719E03]">
                    <Quote size={23} />
                  </div>

                  <HeartHandshake
                    size={22}
                    className="text-[#B9CE8C] transition-colors group-hover:text-[#719E03]"
                  />
                </div>

                {/* Rating */}
                <div className="mt-5 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={15}
                      className="fill-[#E8BC45] text-[#E8BC45]"
                    />
                  ))}
                </div>

                {/* Review */}
                <p className="mt-4 min-h-[120px] text-sm leading-7 text-[#68765A]">
                  "{testimonial.review}"
                </p>

                {/* User Information */}
                <div className="mt-6 flex items-center gap-3 border-t border-[#E4EAD8] pt-5">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#EEF4DF] text-sm font-bold text-[#4F7602]">
                    {testimonial.initials}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-[#264C00]">
                      {testimonial.name}
                    </h3>

                    <p className="mt-1 text-xs text-[#82916D]">
                      {testimonial.role} · {testimonial.location}
                    </p>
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
