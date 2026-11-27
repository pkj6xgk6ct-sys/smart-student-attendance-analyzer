const PRIORITY_META = {
  high:   { label: 'High',   class: 'bg-red-100 text-red-700' },
  medium: { label: 'Medium', class: 'bg-yellow-100 text-yellow-700' },
  low:    { label: 'Low',    class: 'bg-green-100 text-green-700' },
};

const STATUS_META = {
  pending:       { label: 'Pending',     class: 'bg-gray-100 text-gray-600' },
  'in-progress': { label: 'In Progress', class: 'bg-blue-100 text-blue-700' },
  submitted:     { label: 'Submitted',   class: 'bg-green-100 text-green-700' },
};

function daysUntil(dueDateISO) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const due = new Date(dueDateISO + 'T00:00:00');
  return Math.round((due - now) / (1000 * 60 * 60 * 24));
}

export default function DeadlineCard({ deadline, onEdit, onDelete, onStatusChange }) {
  const days = daysUntil(deadline.dueDate);
  const priority = PRIORITY_META[deadline.priority] ?? PRIORITY_META.medium;
  const status   = STATUS_META[deadline.status]   ?? STATUS_META.pending;

  let countdownText, countdownClass;
  if (deadline.status === 'submitted') {
    countdownText  = 'Submitted';
    countdownClass = 'text-green-600';
  } else if (days < 0) {
    countdownText  = `${Math.abs(days)}d overdue`;
    countdownClass = 'text-red-600 font-semibold';
  } else if (days === 0) {
    countdownText  = 'Due today';
    countdownClass = 'text-orange-500 font-semibold';
  } else {
    countdownText  = `${days}d left`;
    countdownClass = days <= 3 ? 'text-orange-500 font-medium' : 'text-gray-500';
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{deadline.title}</h3>
          <p className="text-xs text-gray-400">{deadline.courseName}</p>
        </div>
        <span className={`text-xs font-medium px-2 py-1 rounded-full shrink-0 ${priority.class}`}>
          {priority.label}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${status.class}`}>
          {status.label}
        </span>
        <span className={`text-xs ${countdownClass}`}>{countdownText}</span>
      </div>

      {deadline.status !== 'submitted' && (
        <select
          value={deadline.status}
          onChange={e => onStatusChange(deadline.id, { status: e.target.value })}
          className="w-full border border-gray-200 rounded px-2 py-1.5 text-xs text-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-400"
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="submitted">Submitted</option>
        </select>
      )}

      <div className="flex gap-3 pt-1 border-t border-gray-100">
        <button onClick={() => onEdit(deadline)} className="text-xs text-blue-600 hover:underline">
          Edit
        </button>
        <button onClick={() => onDelete(deadline.id)} className="text-xs text-red-500 hover:underline">
          Delete
        </button>
      </div>
    </div>
  );
}
