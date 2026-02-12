import React from "react";
import HeroImage from "../assets/HeroSection.png";

const Hero = () => {
  return (
    <section className="w-full min-h-screen bg-white flex justify-center items-center">
      
      <div className="
        relative 
        w-full md:w-[85%] 
        h-screen md:h-[90vh] 
        md:mt-24 
        md:rounded-3xl 
        overflow-hidden 
        shadow-none md:shadow-xl
      ">
        
        {/* Background Image */}
        <img
          src={HeroImage}
          alt="Hotel Background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark Overlay for Premium Look */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center px-6 md:px-20">
          <div className="max-w-xl">
            
            <h1 className="text-white text-3xl sm:text-4xl md:text-6xl font-semibold leading-tight tracking-wide">
              Discover True <br />
              Hospitality & <br />
              Luxury
            </h1>

            <div className="mt-8 flex flex-wrap gap-4">
              
              <button className="bg-white text-gray-800 px-8 py-3 rounded-full shadow-md hover:shadow-xl transition duration-300 text-sm md:text-base">
                Services
              </button>

              <button className="border border-[#cbb19d] text-white px-8 py-3 rounded-full hover:bg-[#cbb19d] hover:text-gray-800 transition duration-300 text-sm md:text-base">
                Book
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
