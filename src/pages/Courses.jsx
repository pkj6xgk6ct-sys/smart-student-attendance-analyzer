import { useState } from "react";
import CourseCard from "../components/CourseCard";
import CourseForm from "../components/CourseForm";

export default function Courses({
  courses,
  attendanceSessions,
  onAdd,
  onUpdate,
  onDelete,
}) {
  // State hooks
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  // Event handlers
  function handleSubmit(formData) {
    if (editingCourse) {
      onUpdate(editingCourse.id, formData);
    } else {
      onAdd(formData);
    }
    setShowForm(false);
    setEditingCourse(null);
  }

  function handleEdit(course) {
    setEditingCourse(course);
    setShowForm(true);
  }

  function handleCancel() {
    setShowForm(false);
    setEditingCourse(null);
  }

  function handleDelete(id) {
    if (
      window.confirm(
        "Delete this course? Attendance sessions linked to it will remain in storage but the course will be removed.",
      )
    ) {
      onDelete(id);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        {/* Courses Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Courses</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your enrolled courses
          </p>
        </div>

        {/* Add Course Button */}
        {!showForm && (
          <button
            onClick={() => {
              setEditingCourse(null);
              setShowForm(true);
            }}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors"
          >
            + Add Course
          </button>
        )}
      </div>

      {/* Add Course Form */}
      {showForm && (
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">
            {editingCourse ? "Edit Course" : "New Course"}
          </h2>
          <CourseForm
            onSubmit={handleSubmit}
            initialData={editingCourse}
            onCancel={handleCancel}
          />
        </div>
      )}

      {/* Courses List */}
      {courses.length === 0 ? (
        <div className="bg-white rounded-lg border border-dashed border-gray-300 p-10 text-center">
          <p className="text-gray-400 text-sm">
            No courses added yet. Click "+ Add Course" to get started.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              sessions={attendanceSessions.filter(
                (s) => s.courseId === course.id,
              )}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
