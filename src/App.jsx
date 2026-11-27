import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Attendance from "./pages/Attendance";
import Deadlines from "./pages/Deadlines";
import StudyPlanner from "./pages/StudyPlanner";
import Analytics from "./pages/Analytics";

function loadFromStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [courses, setCourses] = useState(() =>
    loadFromStorage("saa_courses", []),
  );
  const [attendanceSessions, setAttendanceSessions] = useState(() =>
    loadFromStorage("saa_attendance", []),
  );
  const [deadlines, setDeadlines] = useState(() =>
    loadFromStorage("saa_deadlines", []),
  );
  const [studySessions, setStudySessions] = useState(() =>
    loadFromStorage("saa_study", []),
  );
  const [plannedSessions, setPlannedSessions] = useState(() =>
    loadFromStorage("saa_planned", []),
  );

  useEffect(() => {
    localStorage.setItem("saa_courses", JSON.stringify(courses));
  }, [courses]);
  useEffect(() => {
    localStorage.setItem("saa_attendance", JSON.stringify(attendanceSessions));
  }, [attendanceSessions]);
  useEffect(() => {
    localStorage.setItem("saa_deadlines", JSON.stringify(deadlines));
  }, [deadlines]);
  useEffect(() => {
    localStorage.setItem("saa_study", JSON.stringify(studySessions));
  }, [studySessions]);
  useEffect(() => {
    localStorage.setItem("saa_planned", JSON.stringify(plannedSessions));
  }, [plannedSessions]);

  // Course event handlers
  function addCourse(course) {
    setCourses((prev) => [...prev, { ...course, id: crypto.randomUUID() }]);
  }
  function updateCourse(id, updates) {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    );
  }
  function deleteCourse(id) {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  }

  // Attendance event handlers
  function addAttendanceSession(session) {
    setAttendanceSessions((prev) => [
      ...prev,
      { ...session, id: crypto.randomUUID() },
    ]);
  }
  function updateAttendanceSession(id, updates) {
    setAttendanceSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    );
  }
  function deleteAttendanceSession(id) {
    setAttendanceSessions((prev) => prev.filter((s) => s.id !== id));
  }

  // --- Deadline handlers ---
  function addDeadline(deadline) {
    setDeadlines((prev) => [...prev, { ...deadline, id: crypto.randomUUID() }]);
  }
  function updateDeadline(id, updates) {
    setDeadlines((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...updates } : d)),
    );
  }
  function deleteDeadline(id) {
    setDeadlines((prev) => prev.filter((d) => d.id !== id));
  }

  // --- Study session handlers ---
  function addStudySession(session) {
    setStudySessions((prev) => [
      ...prev,
      { ...session, id: crypto.randomUUID() },
    ]);
  }
  function updateStudySession(id, updates) {
    setStudySessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    );
  }
  function deleteStudySession(id) {
    setStudySessions((prev) => prev.filter((s) => s.id !== id));
  }

  // --- Planned session handlers ---
  function addPlannedSession(session) {
    setPlannedSessions((prev) => [
      ...prev,
      { ...session, id: crypto.randomUUID() },
    ]);
  }
  function updatePlannedSession(id, updates) {
    setPlannedSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    );
  }
  function deletePlannedSession(id) {
    setPlannedSessions((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* Dashboard (Root) Page */}
          <Route
            path="/"
            element={
              <Dashboard
                courses={courses}
                attendanceSessions={attendanceSessions}
                deadlines={deadlines}
              />
            }
          />

          {/* Courses Page */}
          <Route
            path="/courses"
            element={
              <Courses
                courses={courses}
                attendanceSessions={attendanceSessions}
                onAdd={addCourse}
                onUpdate={updateCourse}
                onDelete={deleteCourse}
              />
            }
          />

          {/* Attendance Page */}
          <Route
            path="/attendance"
            element={
              <Attendance
                courses={courses}
                sessions={attendanceSessions}
                onAdd={addAttendanceSession}
                onUpdate={updateAttendanceSession}
                onDelete={deleteAttendanceSession}
              />
            }
          />

          {/* Deadlines Page */}
          <Route
            path="/deadlines"
            element={
              <Deadlines
                courses={courses}
                deadlines={deadlines}
                onAdd={addDeadline}
                onUpdate={updateDeadline}
                onDelete={deleteDeadline}
              />
            }
          />

          {/* Study Planner Page */}
          <Route
            path="/study"
            element={
              <StudyPlanner
                courses={courses}
                sessions={studySessions}
                onAdd={addStudySession}
                onUpdate={updateStudySession}
                onDelete={deleteStudySession}
              />
            }
          />

          {/* Analytics Page */}
          <Route
            path="/analytics"
            element={
              <Analytics
                courses={courses}
                attendanceSessions={attendanceSessions}
                studySessions={studySessions}
                plannedSessions={plannedSessions}
                deadlines={deadlines}
              />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
