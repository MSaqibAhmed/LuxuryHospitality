import React from "react";
import { ShieldCheck, BadgeCheck, CalendarCheck, Headphones } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck size={28} />,
    title: "Verified Hotel",
    desc: "Every property is verified for quality, cleanliness & safety standards",
  },
  {
    icon: <BadgeCheck size={28} />,
    title: "Best Price Guarantee",
    desc: "Found a lower price? We'll match it plus give you 10% off",
  },
  {
    icon: <CalendarCheck size={28} />,
    title: "Flexible Cancellation",
    desc: "Free cancellation on most bookings up to 24 hours before check-in",
  },
  {
    icon: <Headphones size={28} />,
    title: "24/7 Support",
    desc: "Round-the-clock assistance in English, Hindi & regional languages",
  },
];

const FeatureSection = () => {
  return (
    <section className="bg-white[#f8f6f3] py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-[#e8dfd7] rounded-2xl p-6 transition duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              {/* Icon Circle */}
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#d6c3b3]/20 text-[#b89f8a] mb-5">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
