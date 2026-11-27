import { useState } from "react";
import { todayISO } from "../lib/date";

export default function StudySessionForm({
  courses,
  onSubmit,
  initialData,
  onCancel,
}) {
  // State hook
  const [form, setForm] = useState({
    courseId: initialData?.courseId ?? "",
    date: initialData?.date ?? todayISO(),
    duration: initialData?.duration ?? 30,
    completed: initialData?.completed ?? false,
  });

  // Event handlers
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const course = courses.find((c) => c.id === form.courseId);
    onSubmit({
      ...form,
      duration: Number(form.duration),
      courseName: course?.name ?? "",
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Course Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Course
        </label>
        <select
          name="courseId"
          value={form.courseId}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">— select a course —</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.code})
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Session Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date
          </label>
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Session Duration */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Duration (min)
          </label>
          <input
            name="duration"
            type="number"
            min="1"
            value={form.duration}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Completion Checkbox */}
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          name="completed"
          type="checkbox"
          checked={form.completed}
          onChange={handleChange}
          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <span className="text-sm text-gray-700">Mark as completed</span>
      </label>

      <div className="flex gap-2 pt-2">
        {/* Submit Button */}
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors"
        >
          {initialData ? "Save Changes" : "Add Session"}
        </button>

        {/* Cancel Button */}
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
