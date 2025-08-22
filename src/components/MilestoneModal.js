import React, { useState, useEffect } from "react";

const MilestoneModal = ({ milestone, onClose }) => {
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
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div
        className={`p-6 w-[90%] max-w-md text-center rounded-2xl shadow-lg transition-transform duration-300 transform hover:scale-[1.03]
          ${
            darkMode
              ? "bg-gradient-to-br from-[#1a1a1a]/90 via-[#2d1f00]/90 to-[#000000]/90 border border-yellow-400/40"
              : "bg-white border border-green-300"
          }`}
      >
        <h2
          className={`text-2xl font-bold mb-4 ${
            darkMode ? "text-green-400" : "text-green-700"
          }`}
        >
          🎉 {milestone.label} Achieved!
        </h2>
        <p
          className={`text-lg mb-4 ${
            darkMode ? "text-gray-200" : "text-gray-700"
          }`}
        >
          You’ve maintained Brahmacharya for{" "}
          <strong>{milestone.days}</strong> days! This is a significant
          milestone. Keep going with strength and devotion. 🕉️
        </p>
        <button
          onClick={onClose}
          className={`mt-4 py-2 px-6 rounded-lg font-semibold transition
            ${
              darkMode
                ? "bg-green-600 hover:bg-green-700 text-white shadow-glow"
                : "bg-green-600 hover:bg-green-700 text-white shadow-md"
            }`}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default MilestoneModal;
