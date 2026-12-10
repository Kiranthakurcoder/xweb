import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Verification/Login";
import Register from "./components/Verification/Register";
import Profile from "./components/Verification/Profile";
import Home from "./Home";

const BASE_URL = "https://xdb-arz5.onrender.com";

function App() {
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  const loadProfile = async () => {
    try {
      const res = await fetch(`${BASE_URL}/admin/profile`, {
        credentials: "include",
      });
      const data = await res.json();
      if (data.success) setProfile(data.user);
      else setProfile(null);
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = async () => {
    await fetch(`${BASE_URL}/auth/logout`, { credentials: "include" });
    setProfile(null);
    navigate("/");
  };

  useEffect(() => {
    loadProfile();
  }, []);

  return (
    <div className="bg-white dark:bg-black min-h-screen text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar profile={profile} logout={handleLogout} />

      {/* Ye div full width lega, mobile pe kat-ke nahi baithega */}
      <div className="w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/login"
            element={
              <Login setProfile={setProfile} loadProfile={loadProfile} />
            }
          />
          <Route
            path="/register"
            element={
              <Register setProfile={setProfile} loadProfile={loadProfile} />
            }
          />
          <Route
            path="/profile"
            element={
              <Profile
                profile={profile}
                loadProfile={loadProfile}
                logout={handleLogout}
              />
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
