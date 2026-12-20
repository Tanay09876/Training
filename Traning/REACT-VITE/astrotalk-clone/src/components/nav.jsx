import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [dropdown, setDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setDropdown(dropdown === name ? null : name);
  };

  return (
    <nav className="flex flex-wrap justify-between items-center px-6 py-4 shadow-md relative">
      <div className="flex items-center space-x-2">
        <Link to="/">
          <img
            src="https://astrotalk.com/astrology-blog/wp-content/themes/astrology/images/header/icons/logo.png"
            alt="logo"
            className="w-10 h-10"
          />
        </Link>
        <span className="text-2xl font-semibold text-gray-800">
          <Link to="/">Astrotalk</Link>
        </span>
      </div>

      <div className="flex flex-wrap justify-center gap-6 text-gray-700 text-sm relative">
        <Link to="/free-kundli">Free Kundli</Link>
        <Link to="/kundli-matching">Kundli Matching</Link>
        <Link to="/compatibility">Compatibility</Link>
        <Link to="/calculators">Calculators</Link>
        <Link to="/horoscopes">Horoscopes</Link>

        <div className="relative">
          <button onClick={() => toggleDropdown("eng")}>Eng ▼</button>
          {dropdown === "eng" && (
            <div className="absolute top-full left-0 mt-2 bg-white border shadow-md rounded-md z-10">
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                English
              </a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                Hindi
              </a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                Telugu
              </a>
            </div>
          )}
        </div>

        <Link to="/chat-with-astrologer">Chat with Astrologer</Link>
        <Link to="/astrotalk-store">Astrotalk Store</Link>

        <div className="relative">
          <button onClick={() => toggleDropdown("blogs")}>Blogs ▼</button>
          {dropdown === "blogs" && (
            <div className="absolute top-full left-0 mt-2 bg-white border shadow-md rounded-md z-10">
              <Link
                to="/blogs/love-relationships"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                Love & Relationships
              </Link>
              <Link
                to="/blogs/career-finance"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                Career & Finance
              </Link>
              <Link
                to="/blogs/health-wellness"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                Health & Wellness
              </Link>
            </div>
          )}
        </div>
      </div>

      <div>
        <button className="flex items-center gap-2 bg-yellow-400 text-black px-4 py-2 rounded-full">
          <FaUser />
          Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;