import { Link, animateScroll as scroll } from "react-scroll";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar({ setSearch }) {
  const [input, setInput] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  const handleSearch = (e) => {
    const value = e.target.value;
    setInput(value);
    setSearch(value);

    const lower = value.toLowerCase();
    if (lower.includes("job")) document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth" });
    else if (lower.includes("about")) document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    else if (lower.includes("contact")) document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    else if (lower.includes("home")) scroll.scrollToTop({ smooth: true });
  };

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "Jobs", id: "jobs" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg px-6 py-3 flex flex-col md:flex-row justify-between items-center md:gap-8 transition-all">
      
      {/* Logo + Mobile Menu Icon */}
      <div className="w-full flex items-center justify-between md:justify-start">
        <h1
          className="font-bold text-2xl text-white cursor-pointer hover:scale-105 transition"
          onClick={() => scroll.scrollToTop({ smooth: true })}
        >
          PiTech Technologies
        </h1>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <HiX size={28} className="text-white" /> : <HiMenu size={28} className="text-white" />}
          </button>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex gap-8 text-white font-semibold text-lg items-center">
        {navLinks.map((link) => (
          <Link
            key={link.id}
            to={link.id}
            smooth
            duration={500}
            className={`cursor-pointer transition hover:text-yellow-300 ${
              active === link.id ? "text-yellow-300 underline underline-offset-4" : ""
            }`}
            onSetActive={() => setActive(link.id)}
          >
            {link.name}
          </Link>
        ))}

        {/* Desktop Search */}
        <input
          type="text"
          placeholder="Search sections..."
          value={input}
          onChange={handleSearch}
          className="w-64 px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-yellow-300 shadow-lg text-gray-800"
        />
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white text-gray-800 w-full mt-2 rounded-xl shadow-lg flex flex-col items-start gap-4 py-4 px-4">
          
          {/* Mobile Search inside menu */}
          <input
            type="text"
            placeholder="Search sections..."
            value={input}
            onChange={handleSearch}
            className="w-full px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-md text-gray-800 mb-2"
          />

          {/* Menu Links */}
          {navLinks.map((link) => (
            <Link
              key={link.id}
              to={link.id}
              smooth
              duration={500}
              className={`cursor-pointer font-semibold text-lg transition hover:text-indigo-600 ${
                active === link.id ? "text-indigo-600 underline underline-offset-4" : ""
              }`}
              onClick={() => setMenuOpen(false)}
              onSetActive={() => setActive(link.id)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}