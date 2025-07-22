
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
    const res = await fetch(`${BASE_URL}/admin/profile`, {
      credentials: "include",
    });
    const data = await res.json();
    if (data.success) {
      setProfile(data.user);
    } else {
      setProfile(null);
    }
  };

  const handleLogout = async () => {
    await fetch(`${BASE_URL}/auth/logout`, {
      credentials: "include",
    });
    setProfile(null);
    navigate("/");
  };

  useEffect(() => {
    loadProfile();
  }, []);

  return (
    <>
      <Navbar profile={profile} logout={handleLogout} />
      <div className="max-w-xl mx-auto p-4">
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
    </>
  );
}

export default App;
