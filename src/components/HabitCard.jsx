function calculateStreak(dates = []) {
  if (!Array.isArray(dates) || dates.length === 0) return 0;

  const sorted = dates
    .map((d) => new Date(d).toISOString().split("T")[0])
    .sort()
    .reverse();

  let streak = 1;

  for (let i = 0; i < sorted.length - 1; i++) {
    const today = new Date(sorted[i]);
    const prev = new Date(sorted[i + 1]);

    const diff = (today - prev) / (1000 * 60 * 60 * 24);

    if (diff === 1) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

function HabitCard({ habit, onComplete, onDelete }) {
  const streak = calculateStreak(habit?.completedDates || []);

  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{habit.title}</h3>

      <p>🔥 Streak: {streak} days</p>
      <p>Total Completed: {habit?.completedDates?.length || 0}</p>

      <button onClick={() => onComplete(habit._id)}>
        Mark Done Today
      </button>

      <button onClick={() => onDelete(habit._id)}>
        Delete
      </button>
    </div>
  );
}

export default HabitCard;