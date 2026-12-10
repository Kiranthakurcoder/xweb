import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register({ setProfile, loadProfile }) {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("https://xdb-arz5.onrender.com/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.token) localStorage.setItem("token", data.token);

      if (data.success) {
        await loadProfile();
        navigate("/profile");
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black transition-colors px-4 py-10">
      <div className="w-full max-w-md p-8 bg-white dark:bg-[#111318] rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800">
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-blue-600 dark:text-blue-500 tracking-tighter mb-2">
            MY<span className="text-pink-400">!</span>{" "}
            <span className="text-black dark:text-white">X</span>
          </h1>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Create an account
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Join us to start sharing your thoughts.
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <input
            className="w-full px-4 py-3 bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white transition"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />
          <input
            className="w-full px-4 py-3 bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white transition"
            name="username"
            placeholder="Username (e.g. @kiran)"
            onChange={handleChange}
            required
          />
          <input
            className="w-full px-4 py-3 bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white transition"
            name="email"
            type="email"
            placeholder="Email address"
            onChange={handleChange}
            required
          />
          <input
            className="w-full px-4 py-3 bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white transition"
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />
          {/* <input
            className="w-full px-4 py-3 bg-gray-50 dark:bg-black border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 dark:text-white transition"
            name="age"
            type="number"
            placeholder="Age"
            onChange={handleChange}
            required
          /> */}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition duration-300 mt-2 disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-500 font-semibold hover:underline"
          >
            Log in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
