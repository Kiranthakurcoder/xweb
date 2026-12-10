import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaMoon,
  FaSun,
  FaSignInAlt,
  FaUserPlus,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

function Navbar({ profile, logout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
      setDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
      setDarkMode(true);
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 transition-colors">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          {/* Left Side (Profile) */}
          <div className="w-1/3 flex justify-start">
            {profile?.profilepic && (
              <Link
                to="/profile"
                className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-blue-500 transition"
              >
                <img
                  src={profile.profilepic}
                  alt="Profile"
                  className="w-10 h-10 rounded-full object-cover border border-gray-300 dark:border-gray-700"
                />
                <span className="font-semibold text-sm capitalize hidden sm:block">
                  {profile.name}
                </span>
              </Link>
            )}
          </div>

          {/* Center Logo */}
          <div className="w-1/3 flex justify-center">
            <Link
              to="/"
              className="text-2xl font-bold text-blue-600 dark:text-blue-400 tracking-tighter"
            >
              MY<span className="text-pink-400">!</span>{" "}
              <span className="text-black dark:text-white">X</span>
            </Link>
          </div>

          {/* Right Side (Menu & Toggle) */}
          <div className="w-1/3 flex justify-end items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              {darkMode ? (
                <FaSun className="text-yellow-500 text-lg" />
              ) : (
                <FaMoon className="text-gray-600 dark:text-gray-400 text-lg" />
              )}
            </button>

            <div className="hidden sm:flex items-center gap-3">
              {profile ? (
                <button
                  onClick={logout}
                  className="bg-red-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-red-600 transition"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-sm font-medium hover:text-blue-500"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-blue-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-blue-600 transition"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Icon */}
            <div
              className="sm:hidden text-xl text-gray-700 dark:text-gray-300 cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay & Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Background Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 sm:hidden"
            />

            {/* Dropdown Card */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-[60px] right-4 w-[85%] max-w-[280px] bg-white dark:bg-[#111318] border border-gray-200 dark:border-gray-800 shadow-2xl rounded-2xl p-5 z-50 sm:hidden"
            >
              <div className="flex flex-col gap-3">
                {profile ? (
                  <>
                    <div className="text-center pb-3 border-b border-gray-100 dark:border-gray-800">
                      <p className="text-sm text-gray-500">Signed in as</p>
                      <p className="font-bold text-gray-900 dark:text-white capitalize">
                        {profile.name}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setMenuOpen(false);
                      }}
                      className="w-full bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-500 px-4 py-2.5 rounded-xl font-semibold hover:bg-red-100 dark:hover:bg-red-500/20 transition flex items-center justify-center gap-2"
                    >
                      <FaSignInAlt /> Logout
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
                      Account
                    </p>
                    <Link
                      to="/login"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 w-full text-gray-700 dark:text-gray-200 font-medium px-4 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                    >
                      <FaSignInAlt className="text-blue-500" /> Login to your
                      account
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 w-full bg-blue-500 text-white px-4 py-3 rounded-xl font-semibold hover:bg-blue-600 transition shadow-md shadow-blue-500/20"
                    >
                      <FaUserPlus /> Create new account
                    </Link>
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
