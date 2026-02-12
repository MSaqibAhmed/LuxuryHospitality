import React from "react";
import image1 from "../assets/about-img1.png";
import image2 from "../assets/about-img2.png";
import image3 from "../assets/about-img3.png";

const About = () => {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        
        {/* Top Grid */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
          
          {/* Left Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 leading-snug">
              Luxury Stay: <br /> Discover True Hospitality & Luxury
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed text-base md:text-lg">
              Welcome to Luxury Stay, where refined elegance meets exceptional comfort.
              Designed for travelers who seek sophistication and serenity, our hotel
              offers a peaceful escape from the ordinary.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed text-base md:text-lg">
              From thoughtfully designed interiors to personalized services,
              every detail reflects our commitment to excellence. Whether you're
              visiting for business or leisure, we create unforgettable moments
              wrapped in warmth, style, and grace.
            </p>

            <a
              href="#"
              className="inline-flex items-center mt-6 text-gray-900 text-sm md:text-base font-medium group"
            >
              Read About Us
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          {/* Right Image */}
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src={image2}
              alt="Luxury Room"
              className="w-full h-[300px] md:h-[380px] object-cover"
            />
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8 mt-12">
          
          {/* Large Image */}
          <div className="md:col-span-2 rounded-2xl overflow-hidden shadow-md">
            <img
              src={image1}
              alt="Luxury Pool"
              className="w-full h-[220px] md:h-[300px] object-cover"
            />
          </div>

          {/* Small Image */}
          <div className="rounded-2xl overflow-hidden shadow-md">
            <img
              src={image3}
              alt="Luxury Service"
              className="w-full h-[220px] md:h-[300px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
