import React from "react";
import Room1 from "../assets/room1.png";
import Room2 from "../assets/room2.png";
import Room3 from "../assets/room3.png";

const rooms = [
  {
    title: "Grand Deluxe Rooms",
    price: "259$ / night",
    img: Room1,
  },
  {
    title: "Sweet Family Room",
    price: "139$ / night",
    img: Room2,
  },
  {
    title: "Perfect Double Room",
    price: "399$ / night",
    img: Room3,
  },
];

const ExploreRooms = () => {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-serif text-gray-800">Explore Our Rooms</h2>
        <button className="bg-[#cbb19d] text-white px-5 py-2 rounded transition">
          Explore Rooms &rarr;
        </button>
      </div>
    </section>
  );
};

export default ExploreRooms;
