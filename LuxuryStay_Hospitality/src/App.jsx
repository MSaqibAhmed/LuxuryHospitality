import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import FeaturesSection from "./Components/FeatureSection";
import About from "./Components/About";
import ExploreRooms from "./Components/ExploreRooms";


const App = () => {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Hero/>} />
      </Routes>
      <About/>
      <FeaturesSection/>
      <ExploreRooms/>
    </>
  );
};

export default App;
