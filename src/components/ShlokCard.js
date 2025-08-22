// components/ShlokCard.js
import React, { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

const ShlokCard = ({ adhyay, shlok, explanation }) => {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setDarkMode(document.documentElement.classList.contains("dark"));
    });
    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`relative p-8 m-6 max-w-4xl mx-auto rounded-2xl shadow-lg transition-transform duration-300 hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)]
        ${
          darkMode
            ? "bg-gradient-to-br from-[#1a1a1a]/90 via-[#2d1f00]/90 to-[#000000]/90 border border-yellow-400/40"
            : "bg-gradient-to-br from-yellow-50/80 via-yellow-100/80 to-yellow-50/80 border border-yellow-400/30"
        }`}
    >
      {/* Subtle glowing corner element */}
      <div className={`absolute top-2 right-2 text-yellow-300/60`}>
        <Sparkles size={20} />
      </div>

      {/* Title */}
      <h2
        className={`text-xl font-extrabold mb-4 tracking-wide text-center ${
          darkMode ? "text-yellow-300" : "text-yellow-700"
        }`}
      >
        📖 श्रीमद्भगवद्गीता - अध्याय {adhyay}
      </h2>

      {/* Shlok */}
      <p
        className={`text-2xl md:text-3xl font-semibold leading-relaxed mb-6 text-center whitespace-pre-line ${
          darkMode ? "text-white" : "text-gray-800"
        }`}
      >
        {shlok}
      </p>

      {/* Divider */}
      <div
        className={`w-20 h-[2px] mx-auto mb-6 rounded-full ${
          darkMode ? "bg-yellow-400" : "bg-yellow-600"
        }`}
      ></div>

      {/* Explanation */}
      <p
        className={`text-lg leading-relaxed text-center italic ${
          darkMode ? "text-gray-200" : "text-gray-700"
        }`}
      >
        {explanation}
      </p>
    </div>
  );
};

export default ShlokCard;
