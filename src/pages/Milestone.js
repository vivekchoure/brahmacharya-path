// src/pages/Milestone.js
import React, { useEffect, useState } from "react";
import MilestoneCard from "../components/MilestoneCard";

const milestoneDays = {
  "1 Day": 1,
  "7 Days": 7,
  "15 Days": 15,
  "21 Days": 21,
  "1 Month": 30,
  "2 Months": 60,
  "3 Months": 90,
  "6 Months": 180,
  "9 Months": 270,
  "12 Months": 365,
};

const Milestone = () => {
  const [currentStream, setCurrentStream] = useState(0);
  const [maxStream, setMaxStream] = useState(0);
  const [achievedDates, setAchievedDates] = useState({});

  useEffect(() => {
    // Get logged-in user
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const userKey = `brahmacharyaData_${user.firstName}`;
    const savedData = JSON.parse(localStorage.getItem(userKey) || "{}");

    calculateStreams(savedData);
  }, []);

  const calculateStreams = (data) => {
    const today = new Date().toLocaleDateString("en-CA");
    const sortedDates = Object.keys(data)
      .filter((date) => date <= today)
      .sort();

    let streak = 0;
    let max = 0;
    let achieved = {};
    let current = 0;

    for (let date of sortedDates) {
      const status = data[date];

      if (status === "observed") {
        streak++;
        current++;
        if (streak > max) max = streak;

        for (const [label, days] of Object.entries(milestoneDays)) {
          if (!achieved[label] && streak >= days) {
            achieved[label] = date; // Save date milestone was hit
          }
        }
      } else if (status === "relapsed") {
        streak = 0;
        current = 0;
      } else {
        break; // if no action taken, end stream
      }
    }

    setCurrentStream(current);
    setMaxStream(max);
    setAchievedDates(achieved);
  };

  return (
    <div className="min-h-screen p-6 text-center 
      bg-gradient-to-br from-cream via-white to-cream 
      dark:from-deepBrown dark:via-deeperBrown dark:to-deepBrown text-black dark:text-cream transition-colors duration-500"
    >
      <h2 className="text-3xl font-bold mb-6 text-saffron dark:text-golden">
        Your Brahmacharya Milestones
      </h2>

      <div className="mb-8">
        <p className="text-xl font-semibold text-green-700 dark:text-green-400">
          🔥 Current Stream: {currentStream} day{currentStream !== 1 ? "s" : ""}
        </p>
        <p className="text-xl font-semibold text-blue-700 dark:text-blue-300 mt-2">
          🏆 Maximum Stream: {maxStream} day{maxStream !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {Object.entries(milestoneDays).map(([label]) => (
          <MilestoneCard
            key={label}
            milestone={label}
            achievedDate={achievedDates[label]}
          />
        ))}
      </div>
    </div>
  );
};

export default Milestone;
