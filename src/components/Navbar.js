// src/components/Navbar.js
import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Sun, Moon, Menu, X } from "lucide-react";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser || null);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  const navItems = {
    Home: "/",
    Tracker: "/tracker",
    Milestones: "/milestone",
    Knowledge: "/knowledge",
    Analytics: "/analytics", // updated
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-cream/80 dark:bg-deepBrown/90 backdrop-blur-md border-b border-golden/20 shadow-md transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <h1 className="text-2xl font-sanskrit font-bold text-saffron dark:text-golden tracking-wide">
            🕉 ब्रह्मचर्य पथ
          </h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            {Object.entries(navItems).map(([item, path]) => (
              <NavLink
                key={item}
                to={path}
                className={({ isActive }) =>
                  `relative px-3 py-2 font-body transition-all duration-300 
                  ${isActive
                      ? "text-saffron dark:text-golden after:w-full"
                      : "text-deepBrown dark:text-cream hover:text-saffron dark:hover:text-golden"}
                  after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-saffron dark:after:bg-golden after:rounded-full after:transition-all after:duration-300 after:w-0 hover:after:w-full`
                }
              >
                {item}
              </NavLink>
            ))}

            {/* User / Logout */}
            {user && (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="px-3 py-2 font-body rounded-full border border-saffron/50 dark:border-golden/50 hover:bg-saffron/10 dark:hover:bg-golden/20 transition"
                >
                  {user.firstName}
                </button>
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-deepBrown/80 border border-gray-300 dark:border-golden/40 rounded-lg shadow-lg z-50">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-black/40 transition"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-4 p-2 rounded-full border border-saffron/40 dark:border-golden/40 bg-white/60 dark:bg-deepBrown/70 hover:scale-110 transition-all duration-500 shadow-glow"
          >
            {darkMode ? (
              <Sun size={18} className="text-golden rotate-180 transition-transform duration-500" />
            ) : (
              <Moon size={18} className="text-saffron rotate-180 transition-transform duration-500" />
            )}
          </button>

          {/* Mobile Menu Button */}
          <div className="md:hidden ml-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-saffron dark:text-golden hover:scale-110 transition"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4">
          <div className="flex flex-col space-y-2 rounded-xl bg-cream/95 dark:bg-deepBrown/95 shadow-lg p-4 border border-golden/20">
            {Object.entries(navItems).map(([item, path]) => (
              <NavLink
                key={item}
                to={path}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-lg font-body transition-all duration-300 
                  ${isActive
                      ? "bg-saffron/90 dark:bg-golden/80 text-white shadow-md"
                      : "text-deepBrown dark:text-cream hover:text-saffron dark:hover:text-golden"}`
                }
                onClick={() => setIsOpen(false)}
              >
                {item}
              </NavLink>
            ))}

            {/* Mobile user logout */}
            {user && (
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-black/40 transition"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
