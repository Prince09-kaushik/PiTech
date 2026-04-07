import { useState } from "react";
import axios from "axios";

export default function Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    try {
      await axios.post("http://localhost:5000/register", formData);
      alert("Thank you for registration ✅");

      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (err) {
      alert("Error submitting form ❌");
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 px-4 py-10">
      
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-8 items-center">

        {/* 🎥 Professional Video Section */}
        <div className="relative group">
          <video
            src="https://cdn.coverr.co/videos/coverr-programmer-working-on-laptop-5176/1080p.mp4"
            autoPlay
            loop
            muted
            className="rounded-2xl shadow-2xl w-full h-[250px] md:h-[450px] object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>

          {/* Text on video */}
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Real IT Industry Work 💻
            </h2>
            <p className="text-sm md:text-lg opacity-90">
              Learn how we build scalable & modern applications
            </p>
          </div>
        </div>

        {/* 📝 Glassmorphism Form */}
        <div className="backdrop-blur-lg bg-white/70 border border-white/30 p-8 rounded-2xl shadow-2xl">
          
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-indigo-700">
            Create Account 🚀
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              required
              className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-indigo-400 outline-none transition shadow-sm"
            />

            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email Address"
              required
              className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-indigo-400 outline-none transition shadow-sm"
            />

            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create Password"
              required
              className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-indigo-400 outline-none transition shadow-sm"
            />

            <input
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              required
              className="w-full p-3 rounded-lg border focus:ring-2 focus:ring-indigo-400 outline-none transition shadow-sm"
            />

            <button className="w-full py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold hover:scale-105 transition duration-300 shadow-lg">
              Register Now
            </button>
          </form>

          {/* Extra small text */}
          <p className="text-xs text-gray-600 mt-4 text-center">
            By registering, you agree to our Terms & Conditions
          </p>
        </div>

      </div>
    </section>
  );
}