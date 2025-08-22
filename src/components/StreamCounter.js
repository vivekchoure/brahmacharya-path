// src/components/StreamCounter.js
import React, { useEffect, useState } from "react";

const StreamCounter = () => {
  const [stream, setStream] = useState(0);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    // Get logged-in user
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const userKey = `brahmacharyaData_${user.firstName}`;
    const brahmacharyaData = JSON.parse(localStorage.getItem(userKey) || "{}");

    const today = new Date().toLocaleDateString("en-CA");
    const sortedDates = Object.keys(brahmacharyaData)
      .filter((date) => date <= today)
      .sort();

    let newStream = 0;

    for (let i = sortedDates.length - 1; i >= 0; i--) {
      const date = sortedDates[i];
      if (brahmacharyaData[date] === "observed") {
        newStream += 1;
      } else if (brahmacharyaData[date] === "relapsed") {
        break; // Stop at relapse
      }
    }

    setStream(newStream);
    localStorage.setItem(`brahmacharyaStream_${user.firstName}`, newStream.toString());
  }, []);

  return (
    <div
      className={`flex items-center justify-center px-4 py-2 rounded-lg font-semibold text-lg shadow-md transition-colors duration-500
        ${darkMode ? "bg-deepBrown text-golden" : "bg-yellow-100 text-red-700"}
      `}
    >
      <span className="mr-2 text-2xl animate-pulse">🔥</span>
      Brahmacharya Stream: {stream} {stream === 1 ? "Day" : "Days"}
    </div>
  );
};

export default StreamCounter;
