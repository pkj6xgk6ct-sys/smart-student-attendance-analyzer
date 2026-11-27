import { useState } from "react";
import { Link } from "react-router-dom";
import AttendanceMarker from "../components/AttendanceMarker";
import AttendanceStats from "../components/AttendanceStats";
import AttendanceCalculator from "../components/AttendanceCalculator";
import AttendanceHistory from "../components/AttendanceHistory";

export default function Attendance({ courses, sessions, onAdd, onDelete }) {
  // State hook
  const [selectedCourseId, setSelectedCourseId] = useState("");

  // Filter out sessions for selected course
  const selectedCourse = courses.find((c) => c.id === selectedCourseId) ?? null;
  const courseSessions = selectedCourse
    ? sessions.filter((s) => s.courseId === selectedCourse.id)
    : [];

  return (
    <div className="space-y-6">
      {/* Attendance Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Attendance</h1>
        <p className="text-sm text-gray-500 mt-1">
          Track your attendance per course
        </p>
      </div>

      {/* Courses Display */}
      {courses.length === 0 ? (
        <div className="bg-white rounded-lg border border-dashed border-gray-300 p-10 text-center">
          <p className="text-gray-400 text-sm">No courses yet.</p>
          <Link
            to="/courses"
            className="mt-2 inline-block text-sm text-blue-600 hover:underline"
          >
            Add a course first →
          </Link>
        </div>
      ) : (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Select Course
            </label>

            {/* Course Selection Box */}
            <select
              value={selectedCourseId}
              onChange={(e) => setSelectedCourseId(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
            >
              <option value="">— choose a course —</option>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.code})
                </option>
              ))}
            </select>
          </div>

          {/* Attendance Metric Components */}
          {selectedCourse ? (
            <div className="space-y-4">
              <AttendanceStats
                sessions={courseSessions}
                threshold={selectedCourse.threshold}
              />
              <AttendanceMarker courseId={selectedCourse.id} onAdd={onAdd} />
              <AttendanceCalculator
                sessions={courseSessions}
                threshold={selectedCourse.threshold}
              />
              <AttendanceHistory
                sessions={courseSessions}
                onDelete={onDelete}
              />
            </div>
          ) : (
            <p className="text-sm text-gray-400">
              Select a course above to view its attendance.
            </p>
          )}
        </>
      )}
    </div>
  );
}
