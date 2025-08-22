// src/pages/MilestoneView.js
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import MilestoneCard from "../components/MilestoneCard";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const MilestoneView = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { milestone } = location.state || {};

  // Get logged-in user data
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userKey = `brahmacharyaData_${user.firstName}`;
  const userData = JSON.parse(localStorage.getItem(userKey) || "{}");

  // Find the date when this milestone was achieved
  let date;
  if (milestone && userData) {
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

    let streak = 0;
    const sortedDates = Object.keys(userData)
      .filter((d) => d <= new Date().toLocaleDateString("en-CA"))
      .sort();

    for (let d of sortedDates) {
      const status = userData[d];
      if (status === "observed") {
        streak++;
        if (streak >= milestoneDays[milestone] && !date) {
          date = d;
        }
      } else if (status === "relapsed") {
        streak = 0;
      }
    }
  }

  if (!milestone || !date) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center 
        bg-gradient-to-br from-cream to-white dark:from-deepBrown dark:to-deeperBrown 
        p-6 transition-colors duration-500"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center bg-white/80 dark:bg-deepBrown/80 backdrop-blur-lg 
            shadow-xl rounded-2xl p-8 max-w-md border border-saffron/30 dark:border-golden/30"
        >
          <h2 className="text-xl font-bold text-red-600 dark:text-red-400">⚠ Invalid Milestone</h2>
          <p className="mt-2 text-gray-700 dark:text-cream">
            Please return to the milestone page and try again.
          </p>
          <button
            onClick={() => navigate("/milestone")}
            className="mt-6 px-6 py-2 bg-gradient-to-r from-saffron to-orange-600 
              dark:from-golden dark:to-yellow-600 text-white font-semibold rounded-xl shadow hover:scale-105 transition-transform"
          >
            Back to Milestones
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center 
      bg-gradient-to-br from-cream via-white to-cream 
      dark:from-deepBrown dark:via-deeperBrown dark:to-deepBrown p-6 transition-colors duration-500"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/80 dark:bg-deepBrown/80 backdrop-blur-xl shadow-2xl 
          rounded-3xl p-10 max-w-2xl w-full text-center border border-saffron/30 dark:border-golden/30"
      >
        {/* Header */}
        <div className="flex justify-center items-center gap-3 mb-6">
          <Sparkles className="text-yellow-500 dark:text-golden w-8 h-8" />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-cream">
            Milestone Unlocked
          </h1>
          <Sparkles className="text-yellow-500 dark:text-golden w-8 h-8" />
        </div>

        {/* Milestone Card */}
        <MilestoneCard milestone={milestone} achievedDate={date} />

        {/* Motivational Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-gray-700 dark:text-gray-200 text-lg leading-relaxed"
        >
          <p className="mb-2">
            🕉 Congratulations! You have successfully completed your{" "}
            <strong className="text-saffron dark:text-golden">{milestone}</strong> milestone.
          </p>
          <p>
            Every step you take on this path makes your{" "}
            <span className="font-semibold text-purple-600 dark:text-purple-300">Brahmacharya Stream</span> 
            stronger. Stay disciplined, stay conscious — your energy is your true power. 🚀
          </p>
        </motion.div>

        {/* Back Button */}
        <button
          onClick={() => navigate("/milestone")}
          className="mt-8 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 
            dark:from-golden dark:to-orange-600 text-white font-semibold rounded-xl 
            shadow-lg hover:scale-105 transition-transform"
        >
          Back to All Milestones
        </button>
      </motion.div>
    </div>
  );
};

export default MilestoneView;
