import React, { useState } from "react";
import Logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import { Menu, X,} from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Rooms", path: "/rooms" },
    { name: "Services", path: "/services" },
    { name: "News", path: "/news" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <img src={Logo} alt="Logo" className="h-12 w-auto" />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-10 text-gray-700 font-light">
          {navLinks.map((link, i) => (
            <Link
              key={i}
              to={link.path}
              className="hover:text-black transition"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-5">
          {/* Button */}
          <Link
            to="/booking"
            className="text-white bg-[#d6c3b3] px-5 py-2 rounded-full hover:bg-[#cbb19d] transition"
          >
            Book Now
          </Link>
        </div>

        {/* Mobile Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 py-6 space-y-4 shadow-lg">
          {navLinks.map((link, i) => (
            <Link
              key={i}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block text-gray-700"
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/booking"
            onClick={() => setIsOpen(false)}
            className="block bg-[#d6c3b3] text-center py-2 rounded-full"
          >
            Book Now
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
