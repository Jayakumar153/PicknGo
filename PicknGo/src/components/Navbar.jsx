import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [location]);

  const navItems = [
    { name: "Home", path: "/", icon: "🏠" },
    { name: "Post Trip", path: "/post-trip", icon: "✈️" },
    { name: "Search Trips", path: "/search-trips", icon: "🔍" },
    { name: "Sign Up", path: "/signup", icon: "👤" },
    { name: "Login", path: "/login", icon: "🔑" },
  ];

  const getNavLinkClass = (isActive) =>
    `relative px-4 py-2.5 rounded-xl font-medium transition-all duration-300 group overflow-hidden ${
      isActive
        ? "text-blue-600 bg-gradient-to-r from-blue-50 to-indigo-50 font-semibold shadow-sm shadow-blue-100"
        : "text-gray-700 hover:text-blue-700 hover:bg-white hover:shadow-md"
    }`;

  const getMobileNavLinkClass = (isActive) =>
    `flex items-center px-4 py-3.5 rounded-xl font-medium transition-all duration-300 group border-l-4 ${
      isActive
        ? "text-blue-600 bg-gradient-to-r from-blue-50 to-indigo-50 font-semibold border-blue-500 shadow-sm"
        : "text-gray-700 hover:text-blue-700 hover:bg-gray-50 border-transparent hover:border-blue-200"
    }`;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-lg border-b border-gray-200/80 shadow-lg"
          : "bg-white/90 backdrop-blur-md border-b border-gray-100/60 shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center space-x-3 group relative"
          >
            <div className="relative flex items-center justify-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent group-hover:from-blue-700 group-hover:to-indigo-800 transition-all duration-300">
                PincknGo
              </span>
              <span className="text-xs text-gray-500 font-medium -mt-1">
                Travel Together
              </span>
            </div>
          </NavLink>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1 bg-white/50 rounded-2xl p-1.5 border border-gray-100 shadow-sm">
            {navItems.map((item, index) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) => getNavLinkClass(isActive)}
              >
                <div className="flex items-center space-x-2">
                  <span className="text-sm">{item.icon}</span>
                  <span className="relative z-10">{item.name}</span>
                </div>
                
                {/* Active indicator */}
                {({ isActive }) => isActive && (
                  <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                )}
                
                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
              </NavLink>
            ))}
          </div>

          {/* User Actions - Desktop */}
          <div className="hidden md:flex items-center space-x-3">
            <button className="px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-blue-700 transition-colors duration-300">
              Notifications
            </button>
            <div className="w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-white text-sm font-medium shadow-md">
              A
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden relative w-12 h-12 flex items-center justify-center rounded-2xl bg-white border border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-200 hover:shadow-md transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6 flex items-center justify-center">
              <span
                className={`absolute w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${
                  open ? "rotate-45 top-3 w-6" : "-translate-y-1.5"
                }`}
              ></span>
              <span
                className={`absolute w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${
                  open ? "opacity-0 translate-x-2" : "opacity-100"
                }`}
              ></span>
              <span
                className={`absolute w-5 h-0.5 bg-current rounded-full transition-all duration-300 ${
                  open ? "-rotate-45 top-3 w-6" : "translate-y-1.5"
                }`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div
          className={`md:hidden transition-all duration-500 ease-out overflow-hidden ${
            open
              ? "max-h-96 opacity-100 pb-4 border-t border-gray-200/60 mt-2"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col space-y-2 pt-4">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) => getMobileNavLinkClass(isActive)}
              >
                <span className="text-lg mr-3">{item.icon}</span>
                <span className="relative z-10 font-medium">{item.name}</span>
                <div className="ml-auto w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </NavLink>
            ))}
            
            {/* Mobile user section */}
            <div className="pt-4 mt-2 border-t border-gray-200/60">
              <div className="flex items-center space-x-3 px-4 py-3">
                <div className="w-10 h-10 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center text-white font-medium shadow-md">
                  A
                </div>
                <div className="flex flex-col">
                  <span className="font-medium text-gray-900">Alex Johnson</span>
                  <span className="text-sm text-gray-500">Traveler</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}