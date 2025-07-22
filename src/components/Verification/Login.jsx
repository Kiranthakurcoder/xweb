import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setProfile, loadProfile }) {
  const [formData, setFormData] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    // const res = await fetch("http://localhost:3000/auth/login", {
    const res = await fetch("https://xdb-arz5.onrender.com/auth/login", {
     

      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(formData),
    });
    const data = await res.json();

    if (data.success) {
      await loadProfile();
      navigate("/profile");
    } else {
      alert(data.message || "Login failed");
    }
  };

  return (
    <form onSubmit={handleLogin} className="space-y-2">
      <h2 className="text-2xl font-bold">Login</h2>
      <input
        className="w-full border p-2"
        name="email"
        placeholder="Email"
        onChange={handleChange}
        required
      />
      <input
        className="w-full border p-2"
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
        required
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Login
      </button>
    </form>
  );
}

export default Login;
