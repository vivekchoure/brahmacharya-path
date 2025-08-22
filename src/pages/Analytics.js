// src/pages/Analytics.js
import React, { useEffect, useState } from "react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

function Analytics() {
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState({
    totalDays: 0,
    observedDays: 0,
    relapsedDays: 0,
    currentStream: 0,
    longestStream: 0,
  });

  // Get logged-in user
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userKey = `brahmacharyaData_${user.firstName}`;

  useEffect(() => {
    const raw = JSON.parse(localStorage.getItem(userKey) || "{}");

    const sortedDates = Object.keys(raw).sort();
    let stream = 0;
    let maxStream = 0;
    let current = 0;

    const chartData = sortedDates.map((date) => {
      const status = raw[date];
      if (status === "observed") {
        stream += 1;
        current += 1;
        maxStream = Math.max(maxStream, stream);
      } else if (status === "relapsed") {
        stream = 0;
        current = 0;
      }

      return {
        date,
        stream: current,
        relapse: status === "relapsed" ? 1 : 0,
      };
    });

    const observedDays = Object.values(raw).filter((v) => v === "observed").length;
    const relapsedDays = Object.values(raw).filter((v) => v === "relapsed").length;

    // Compute current streak correctly
    let currentStream = 0;
    for (let i = sortedDates.length - 1; i >= 0; i--) {
      if (raw[sortedDates[i]] === "observed") currentStream += 1;
      else break;
    }

    setData(chartData);
    setSummary({
      totalDays: sortedDates.length,
      observedDays,
      relapsedDays,
      currentStream,
      longestStream: maxStream,
    });
  }, [userKey]);

  return (
    <div className="min-h-screen p-6 bg-cream/90 dark:bg-deepBrown/95 transition-colors duration-500">
      <h2 className="text-3xl font-bold text-center text-deepBrown dark:text-golden mb-10">
        📊 Brahmacharya Analytics
      </h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
        <div className="p-6 rounded-2xl shadow-lg bg-white/90 dark:bg-deepBrown/80 border border-saffron/30 dark:border-golden/30">
          <h3 className="font-semibold text-gray-700 dark:text-cream">Total Days</h3>
          <p className="text-3xl font-bold text-saffron dark:text-golden">{summary.totalDays}</p>
        </div>
        <div className="p-6 rounded-2xl shadow-lg bg-green-100/90 dark:bg-green-900/50 border border-green-400/40">
          <h3 className="font-semibold text-gray-700 dark:text-cream">Observed</h3>
          <p className="text-3xl font-bold text-green-700 dark:text-green-300">{summary.observedDays}</p>
        </div>
        <div className="p-6 rounded-2xl shadow-lg bg-red-100/90 dark:bg-red-900/50 border border-red-400/40">
          <h3 className="font-semibold text-gray-700 dark:text-cream">Relapsed</h3>
          <p className="text-3xl font-bold text-red-700 dark:text-red-300">{summary.relapsedDays}</p>
        </div>
        <div className="p-6 rounded-2xl shadow-lg bg-blue-100/90 dark:bg-blue-900/50 border border-blue-400/40">
          <h3 className="font-semibold text-gray-700 dark:text-cream">Current Streak</h3>
          <p className="text-3xl font-bold text-blue-700 dark:text-blue-300">{summary.currentStream}</p>
        </div>
        <div className="p-6 rounded-2xl shadow-lg bg-yellow-100/90 dark:bg-yellow-900/50 border border-yellow-400/40">
          <h3 className="font-semibold text-gray-700 dark:text-cream">Longest Streak</h3>
          <p className="text-3xl font-bold text-yellow-700 dark:text-yellow-300">{summary.longestStream}</p>
        </div>
      </div>

      {/* Line Chart */}
      <div className="bg-white/90 dark:bg-deepBrown/80 rounded-2xl shadow-lg p-6 mb-12 border border-saffron/20 dark:border-golden/20">
        <h3 className="text-lg font-semibold text-deepBrown dark:text-golden mb-4">
          📈 Stream Progress Over Time
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ccc" className="dark:stroke-gray-600" />
            <XAxis dataKey="date" stroke="currentColor" className="text-gray-600 dark:text-gray-300" />
            <YAxis allowDecimals={false} stroke="currentColor" className="text-gray-600 dark:text-gray-300" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                borderRadius: "10px",
                border: "1px solid #ddd",
              }}
            />
            <Line type="monotone" dataKey="stream" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div className="bg-white/90 dark:bg-deepBrown/80 rounded-2xl shadow-lg p-6 border border-saffron/20 dark:border-golden/20">
        <h3 className="text-lg font-semibold text-deepBrown dark:text-golden mb-4">
          📉 Relapse Occurrence
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ccc" className="dark:stroke-gray-600" />
            <XAxis dataKey="date" stroke="currentColor" className="text-gray-600 dark:text-gray-300" />
            <YAxis allowDecimals={false} stroke="currentColor" className="text-gray-600 dark:text-gray-300" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                borderRadius: "10px",
                border: "1px solid #ddd",
              }}
            />
            <Bar dataKey="relapse" fill="#dc2626" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Analytics;
