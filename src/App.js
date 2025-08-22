import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Tracker from "./pages/Tracker";
import Milestone from "./pages/Milestone";
import MilestoneView from "./pages/MilestoneView";
import Login from "./pages/Login";
import PrivateRoute from "./components/PrivateRoute";
import Analytics from "./pages/Analytics"; // ✅ Import Analytics page
import Knowledge from "./pages/Knowledge";


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/tracker"
          element={
            <PrivateRoute>
              <Tracker />
            </PrivateRoute>
          }
        />
        <Route
          path="/milestone"
          element={
            <PrivateRoute>
              <Milestone />
            </PrivateRoute>
          }
        />
        <Route
          path="/milestone/view"
          element={
            <PrivateRoute>
              <MilestoneView />
            </PrivateRoute>
          }
        />
        <Route
          path="/analytics"
          element={
            <PrivateRoute>
              <Analytics />
            </PrivateRoute>
          }
        />
         <Route path="/knowledge" element={<Knowledge />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
