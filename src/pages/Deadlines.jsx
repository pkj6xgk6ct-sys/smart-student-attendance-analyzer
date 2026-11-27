import { useState } from "react";
import { Link } from "react-router-dom";
import DeadlineForm from "../components/DeadlineForm";
import DeadlineCard from "../components/DeadlineCard";

export default function Deadlines({
  courses,
  deadlines,
  onAdd,
  onUpdate,
  onDelete,
}) {
  // State hooks
  const [showForm, setShowForm] = useState(false);
  const [editingDeadline, setEditingDeadline] = useState(null);
  const [filterThisWeek, setFilterThisWeek] = useState(false);

  // Calculate dates
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  // Filter deadlines within date range
  const sorted = [...deadlines].sort((a, b) =>
    a.dueDate.localeCompare(b.dueDate),
  );
  const filtered = filterThisWeek
    ? sorted.filter((d) => {
        const due = new Date(d.dueDate + "T00:00:00");
        return due >= now && due <= weekFromNow && d.status !== "submitted";
      })
    : sorted;

  // Event handlers
  function handleSubmit(formData) {
    if (editingDeadline) {
      onUpdate(editingDeadline.id, formData);
    } else {
      onAdd(formData);
    }
    setShowForm(false);
    setEditingDeadline(null);
  }

  function handleEdit(deadline) {
    setEditingDeadline(deadline);
    setShowForm(true);
  }

  function handleCancel() {
    setShowForm(false);
    setEditingDeadline(null);
  }

  function handleDelete(id) {
    if (window.confirm("Delete this deadline?")) {
      onDelete(id);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        {/* Deadline Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Deadlines</h1>
          <p className="text-sm text-gray-500 mt-1">
            Track your assignments and submissions
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* This Week Filter Button */}
          <button
            onClick={() => setFilterThisWeek((prev) => !prev)}
            className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
              filterThisWeek
                ? "bg-yellow-100 text-yellow-700"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Due This Week
          </button>

          {/* Add Deadline Form */}
          {!showForm && (
            <button
              onClick={() => {
                setEditingDeadline(null);
                setShowForm(true);
              }}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors"
            >
              + Add Deadline
            </button>
          )}
        </div>
      </div>

      {/* Empty Div for Empty Courses */}
      {courses.length === 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg px-4 py-3 text-sm text-yellow-700">
          No courses yet.{" "}
          <Link to="/courses" className="underline font-medium">
            Add a course
          </Link>{" "}
          before adding deadlines.
        </div>
      )}

      {/* Edit Deadline Form */}
      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">
            {editingDeadline ? "Edit Deadline" : "New Deadline"}
          </h2>
          <DeadlineForm
            courses={courses}
            onSubmit={handleSubmit}
            initialData={editingDeadline}
            onCancel={handleCancel}
          />
        </div>
      )}

      {/* Deadline Container */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-lg border border-dashed border-gray-300 p-10 text-center">
          <p className="text-gray-400 text-sm">
            {filterThisWeek
              ? "Nothing due this week."
              : 'No deadlines yet. Click "+ Add Deadline" to get started.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((deadline) => (
            <DeadlineCard
              key={deadline.id}
              deadline={deadline}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onStatusChange={onUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
}
