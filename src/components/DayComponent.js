import React, { useState, useEffect } from "react";

const DayComponent = ({ date, status, isToday, isFuture, onUpdate }) => {
  const [showOptions, setShowOptions] = useState(false);
  const [darkMode, setDarkMode] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    // Observe class changes on document for dark mode toggle
    const observer = new MutationObserver(() => {
      setDarkMode(document.documentElement.classList.contains("dark"));
    });
    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  const handleClick = () => {
    if (isToday && !isFuture) setShowOptions(!showOptions);
  };

  const handleObserved = () => {
    onUpdate("observed");
    setShowOptions(false);
  };

  const handleRelapse = () => {
    onUpdate("relapsed");
    setShowOptions(false);
  };

  const getColor = () => {
    if (isFuture) return darkMode ? "bg-gray-700" : "bg-white";
    if (status === "observed") return darkMode ? "bg-green-600" : "bg-green-400";
    if (status === "relapsed") return darkMode ? "bg-red-600" : "bg-red-400";
    return darkMode ? "bg-gray-800" : "bg-white";
  };

  const borderColor = isToday
    ? darkMode
      ? "border-blue-400"
      : "border-blue-500"
    : darkMode
    ? "border-gray-600"
    : "border-gray-300";

  const textColor = darkMode ? "text-gray-200" : "text-gray-900"; // lighter for dark mode

  return (
    <div className="flex flex-col items-center relative">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center border-2 cursor-pointer ${getColor()} ${borderColor} ${textColor} ${
          isToday ? "hover:scale-110 transition-transform duration-200" : "opacity-60 cursor-not-allowed"
        } text-sm font-medium`}
        onClick={handleClick}
      >
        {date}
      </div>

      {showOptions && (
        <div
          className={`absolute top-12 flex flex-col items-center space-y-1 text-xs z-20 p-2 rounded shadow-lg ${
            darkMode
              ? "bg-gray-900 text-white border border-gray-700"
              : "bg-white text-gray-800 border border-gray-300"
          }`}
        >
          <button
            className={`px-2 py-1 rounded ${
              darkMode ? "bg-green-700 hover:bg-green-600" : "bg-green-200 hover:bg-green-300"
            }`}
            onClick={handleObserved}
          >
            Brahmacharya Observed
          </button>
          <button
            className={`px-2 py-1 rounded ${
              darkMode ? "bg-red-700 hover:bg-red-600" : "bg-red-200 hover:bg-red-300"
            }`}
            onClick={handleRelapse}
          >
            Relapsed Today
          </button>
        </div>
      )}
    </div>
  );
};

export default DayComponent;
