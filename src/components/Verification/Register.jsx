import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register({ setProfile, loadProfile }) {
  const [formData, setFormData] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const res = await fetch("https://xdb-arz5.onrender.com/auth/register", {
      // const res = await fetch("https://mediax-la9j.onrender.com/auth/register", {

      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    localStorage.setItem("token", data.token);

    if (data.success) {
      await loadProfile();
      navigate("/profile");
    } else {
      alert(data.message || "Registration failed");
    }
  };

  return (
    <form onSubmit={handleRegister} className="space-y-2">
      <h2 className="text-2xl font-bold">Register</h2>
      <input
        className="w-full border p-2"
        name="name"
        placeholder="Name"
        onChange={handleChange}
        required
      />
      <input
        className="w-full border p-2"
        name="username"
        placeholder="Username"
        onChange={handleChange}
        required
      />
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
      <input
        className="w-full border p-2"
        name="age"
        type="number"
        placeholder="Age"
        onChange={handleChange}
        required
      />
      <button className="bg-green-500 text-white px-4 py-2 rounded">
        Register
      </button>
    </form>
  );
}

export default Register;
