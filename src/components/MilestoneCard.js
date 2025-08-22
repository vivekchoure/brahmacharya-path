import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const MilestoneCard = ({ milestone, achievedDate }) => {
  const navigate = useNavigate();
  const isAchieved = Boolean(achievedDate);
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

  const handleClick = () => {
    if (isAchieved) {
      navigate("/milestone/view", {
        state: {
          milestone,
          date: achievedDate,
        },
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={isAchieved ? { scale: 1.05 } : {}}
      whileTap={isAchieved ? { scale: 0.95 } : {}}
      onClick={handleClick}
      title={!isAchieved ? "Milestone not yet achieved" : "Click to view details"}
      className={`rounded-2xl p-6 transition-all duration-300 shadow-xl cursor-pointer
        ${
          darkMode
            ? isAchieved
              ? "bg-gradient-to-br from-[#1a1a1a]/80 via-[#002d1a]/80 to-[#000000]/80 border border-green-400/40 text-green-200 hover:brightness-110"
              : "bg-gray-800/50 border border-gray-600 text-gray-400 cursor-not-allowed"
            : isAchieved
            ? "bg-green-100 hover:bg-green-200 text-gray-800"
            : "bg-gray-200 opacity-60 text-gray-500 cursor-not-allowed"
        }`}
    >
      <h2 className={`text-xl font-bold text-center ${darkMode ? "text-green-300" : "text-gray-800"}`}>
        {milestone}
      </h2>

      {isAchieved && (
        <p className={`text-sm text-center mt-2 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
          Achieved on: {new Date(achievedDate).toLocaleDateString()}
        </p>
      )}
    </motion.div>
  );
};

export default MilestoneCard;
