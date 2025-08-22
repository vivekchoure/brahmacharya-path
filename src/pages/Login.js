// src/pages/Login.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("theme") === "dark");

  const handleLogin = (e) => {
    e.preventDefault();

    if (name.trim() === "") {
      alert("Please enter your name.");
      return;
    }

    const user = {
      firstName: name.trim(),
      role: "user",
    };

    // Save logged-in user
    localStorage.setItem("user", JSON.stringify(user));

    // Initialize user-specific brahmacharya data if not exists
    const userKey = `brahmacharyaData_${user.firstName}`;
    if (!localStorage.getItem(userKey)) {
      localStorage.setItem(userKey, JSON.stringify({}));
    }

    navigate("/home");
  };

  return (
    <div className={`flex items-center justify-center h-screen transition-colors duration-500
      ${darkMode ? "bg-deepBrown/95" : "bg-cream/90"}`}>
      
      <form 
        onSubmit={handleLogin} 
        className={`w-96 p-8 rounded-2xl shadow-2xl border 
          ${darkMode ? "bg-deepBrown/80 border-golden/40" : "bg-white/95 border-saffron/30"} transition-all`}
      >
        <h2 className={`text-3xl font-bold mb-6 text-center
          ${darkMode ? "text-golden" : "text-deepBrown"}`}>
          🕉 Login
        </h2>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={`w-full mb-6 p-3 rounded-xl border focus:outline-none focus:ring-2 
            ${darkMode 
              ? "border-golden/40 bg-deepBrown/70 text-cream placeholder:text-cream/60 focus:ring-golden" 
              : "border-saffron/40 bg-white text-deepBrown placeholder:text-gray-400 focus:ring-saffron"} transition-all`}
          required
        />

        <button
          type="submit"
          className={`w-full py-3 rounded-xl font-semibold text-lg transition-all
            ${darkMode 
              ? "bg-golden text-deepBrown hover:bg-opacity-90" 
              : "bg-deepBrown text-white hover:bg-opacity-90"} shadow-glow`}
        >
          Login
        </button>

        {/* Dark Mode Toggle */}
        <div className="flex justify-center mt-4">
          <button
            type="button"
            onClick={() => {
              const newMode = !darkMode;
              setDarkMode(newMode);
              localStorage.setItem("theme", newMode ? "dark" : "light");
            }}
            className={`text-sm px-3 py-1 rounded-full border
              ${darkMode 
                ? "border-golden text-golden hover:bg-golden/20" 
                : "border-saffron text-saffron hover:bg-saffron/20"} transition-all`}
          >
            {darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </button>
        </div>
      </form>
    </div>
  );
}
