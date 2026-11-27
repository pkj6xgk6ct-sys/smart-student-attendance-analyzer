import { useState } from "react";

export default function CourseForm({ onSubmit, initialData, onCancel }) {
  // State hook
  const [form, setForm] = useState({
    name: initialData?.name ?? "",
    code: initialData?.code ?? "",
    schedule: initialData?.schedule ?? "",
    threshold: initialData?.threshold ?? 75,
  });

  // Event handlers
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "threshold" ? Number(value) : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        {/* Course Name */}
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Course Name
        </label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          placeholder="e.g. Mathematics"
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Course Code */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Course Code
        </label>
        <input
          name="code"
          value={form.code}
          onChange={handleChange}
          required
          placeholder="e.g. MATH101"
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Schedule */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Schedule
        </label>
        <input
          name="schedule"
          value={form.schedule}
          onChange={handleChange}
          placeholder="e.g. Mon, Wed 9:00 AM"
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Attendance Threshold */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Attendance Threshold (%)
        </label>
        <input
          name="threshold"
          type="number"
          min="0"
          max="100"
          value={form.threshold}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-xs text-gray-400 mt-1">
          Minimum attendance % required to pass
        </p>
      </div>

      <div className="flex gap-2 pt-2">
        {/* Add Course Button */}
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors"
        >
          {initialData ? "Save Changes" : "Add Course"}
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
