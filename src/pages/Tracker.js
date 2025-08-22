import React, { useState, useEffect } from "react";
import DayComponent from "../components/DayComponent";
import StreamCounter from "../components/StreamCounter";

const Tracker = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Get the logged-in user
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userKey = `brahmacharyaData_${user.firstName}`;

  const [brahmacharyaData, setBrahmacharyaData] = useState(() => {
    const saved = localStorage.getItem(userKey);
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    // Save per-user data
    localStorage.setItem(userKey, JSON.stringify(brahmacharyaData));
  }, [brahmacharyaData, userKey]);

  const year = currentDate.getFullYear();
  const monthIndex = currentDate.getMonth();
  const monthName = currentDate.toLocaleString("default", { month: "long" });
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const today = new Date();
  const todayStr = today.toLocaleDateString("en-CA");

  const handleDayUpdate = (status) => {
    setBrahmacharyaData((prev) => {
      const updated = { ...prev };
      if (!prev[todayStr]) {
        updated[todayStr] = status;
      } else if (status === "relapsed") {
        updated[todayStr] = "relapsed";
      }
      return updated;
    });
  };

  const renderDays = () => {
    const days = [];
    const firstDayOfMonth = new Date(year, monthIndex, 1).getDay();

    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} />);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const dateObj = new Date(year, monthIndex, i);
      const dateStr = dateObj.toLocaleDateString("en-CA");

      const isToday = dateStr === todayStr;
      const isFuture = dateObj > today;
      const status = brahmacharyaData[dateStr];

      days.push(
        <DayComponent
          key={dateStr}
          date={i}
          status={status}
          isToday={isToday}
          isFuture={isFuture}
          onUpdate={isToday ? handleDayUpdate : () => {}}
        />
      );
    }

    return days;
  };

  const goToPreviousMonth = () => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
    setCurrentDate(newDate);
  };

  const goToNextMonth = () => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
    setCurrentDate(newDate);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6
                    bg-gray-100 dark:bg-sky-400/30 transition-colors duration-500">
      <div className="w-full max-w-5xl bg-white/90 dark:bg-white/20 backdrop-blur-lg 
                      shadow-2xl rounded-2xl p-8 border border-gray-200 dark:border-gray-300 
                      transition-colors duration-500">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={goToPreviousMonth}
            className="px-4 py-2 rounded-full bg-saffron text-white font-semibold hover:shadow-glow transition-all"
          >
            ⬅
          </button>
          
          <h2 className="text-3xl sm:text-4xl font-sanskrit font-bold text-transparent bg-clip-text bg-gradient-to-r from-saffron to-golden drop-shadow-md">
            {monthName} {year}
          </h2>
          
          <button
            onClick={goToNextMonth}
            className="px-4 py-2 rounded-full bg-saffron text-white font-semibold hover:shadow-glow transition-all"
          >
            ➡
          </button>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-4 mb-10">
          {renderDays()}
        </div>

        {/* Stream Counter */}
        <div className="mt-6">
          <StreamCounter brahmacharyaData={brahmacharyaData} />
        </div>
      </div>
    </div>
  );
};

export default Tracker;
