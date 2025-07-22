import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar({ profile, logout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="bg-white  top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <div>
          {profile?.profilepic && (
            <Link
              to="/profile"
              className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
            >
              <img
                
                src={`https://xdb-arz5.onrender.com/uploads/${profile.profilepic}`}

                alt="Profile"
                className="w-14 h-14 rounded-full object-cover cursor-pointer border-2 border-gray-300 hover:border-blue-500"
              />
              <span className="font-medium capitalize"> {profile.name}</span>
            </Link>
          )}
        </div>

        <Link
          to="/"
          className="text-2xl font-bold text-blue-600 mr-16 hover:text-blue-800"
          onClick={closeMenu}
        >
          Son<span className="text-pink-400">!</span> <span className="text-black">X</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-6">

          {profile ? (
            <>
              
              <button
                onClick={logout}
                className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition duration-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-700 hover:text-blue-600 font-medium transition duration-200"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 transition duration-200"
              >
                Register
              </Link>
            </>
          )}
        </div>
        {/* Mobile Icon */}
        <div className="lg:hidden text-2xl text-gray-700" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden px-4 pb-4 space-y-2">
          <Link
            to="/profile"
            className="block text-orange-500 hover:text-red-500"
            onClick={closeMenu}
          >
            Profile
          </Link>
          {profile ? (
            <>
              <span className="block text-gray-700">👋 {profile.name}</span>
              <button
                onClick={() => {
                  logout();
                  closeMenu();
                }}
                className="w-full bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="block text-gray-700 hover:text-blue-600"
                onClick={closeMenu}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
                onClick={closeMenu}
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
