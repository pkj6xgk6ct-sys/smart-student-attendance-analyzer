import { useState } from "react";
import { Link } from "react-router-dom";
import StudySessionForm from "../components/StudySessionForm";
import StudyGoalTracker from "../components/StudyGoalTracker";
import { formatDate, formatMinutes } from "../lib/date";

export default function StudyPlanner({
  courses,
  sessions,
  onAdd,
  onUpdate,
  onDelete,
}) {
  // State hooks
  const [showForm, setShowForm] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [filterCourseId, setFilterCourseId] = useState("");

  // Filter and sort sessions
  const filtered = filterCourseId
    ? sessions.filter((s) => s.courseId === filterCourseId)
    : sessions;
  const sorted = [...filtered].sort((a, b) => b.date.localeCompare(a.date));

  // Sessions passed to goal tracker (respects course filter)
  const goalSessions = filterCourseId
    ? sessions.filter((s) => s.courseId === filterCourseId)
    : sessions;

  // Event handlers
  function handleSubmit(formData) {
    if (editingSession) {
      onUpdate(editingSession.id, formData);
    } else {
      onAdd(formData);
    }
    setShowForm(false);
    setEditingSession(null);
  }

  function handleEdit(session) {
    setEditingSession(session);
    setShowForm(true);
  }

  function handleCancel() {
    setShowForm(false);
    setEditingSession(null);
  }

  function handleDelete(id) {
    if (window.confirm("Delete this study session?")) {
      onDelete(id);
    }
  }

  function handleToggleComplete(session) {
    onUpdate(session.id, { completed: !session.completed });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        {/* Study Planner Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Study Planner</h1>
          <p className="text-sm text-gray-500 mt-1">
            Track your study sessions and daily goals
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Course Filter */}
          <select
            value={filterCourseId}
            onChange={(e) => setFilterCourseId(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Courses</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {/* Add Session Button */}
          {!showForm && (
            <button
              onClick={() => {
                setEditingSession(null);
                setShowForm(true);
              }}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors"
            >
              + Add Session
            </button>
          )}
        </div>
      </div>

      {/* Empty State for No Courses */}
      {courses.length === 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-3 text-sm text-yellow-700">
          No courses yet.{" "}
          <Link to="/courses" className="underline font-medium">
            Add a course
          </Link>{" "}
          before planning study sessions.
        </div>
      )}

      {/* Study Goal Tracker */}
      {courses.length > 0 && <StudyGoalTracker sessions={goalSessions} />}

      {/* Session Form */}
      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">
            {editingSession ? "Edit Session" : "New Study Session"}
          </h2>
          <StudySessionForm
            courses={courses}
            onSubmit={handleSubmit}
            initialData={editingSession}
            onCancel={handleCancel}
          />
        </div>
      )}

      {/* Session List */}
      {sorted.length === 0 ? (
        <div className="bg-white rounded-lg border border-dashed border-gray-300 p-10 text-center">
          <p className="text-gray-400 text-sm">
            No study sessions yet. Click &quot;+ Add Session&quot; to get
            started.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-100">
          {sorted.map((session) => (
            <div
              key={session.id}
              className="flex items-center justify-between px-4 py-3 gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                {/* Completion Toggle Checkbox */}
                <input
                  type="checkbox"
                  checked={session.completed}
                  onChange={() => handleToggleComplete(session)}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 shrink-0"
                />
                <div className="min-w-0">
                  {/* Course Name */}
                  <p
                    className={`text-sm font-medium truncate ${
                      session.completed
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    }`}
                  >
                    {session.courseName}
                  </p>
                  {/* Date and Duration */}
                  <p className="text-xs text-gray-400">
                    {formatDate(session.date)} ·{" "}
                    {formatMinutes(session.duration)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {/* Status Badge */}
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    session.completed
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {session.completed ? "Done" : "Pending"}
                </span>
                <button
                  onClick={() => handleEdit(session)}
                  className="text-xs text-blue-600 hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(session.id)}
                  className="text-xs text-red-500 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
