import { useEffect, useState } from "react";
import HabitForm from "../components/HabitForm";
import HabitCard from "../components/HabitCard";
import {
  getHabits,
  createHabit,
  completeHabit,
  deleteHabit,
} from "../services/habitService";

function Dashboard() {
  const [habits, setHabits] = useState([]);

  // FETCH HABITS
  const fetchHabits = async () => {
    try {
      const data = await getHabits();
      setHabits(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  // ADD HABIT
  const handleAdd = async (habit) => {
    await createHabit(habit);
    fetchHabits();
  };

  // COMPLETE HABIT
  const handleComplete = async (id) => {
    await completeHabit(id);
    fetchHabits();
  };

  // DELETE HABIT
  const handleDelete = async (id) => {
    await deleteHabit(id);
    fetchHabits();
  };

  return (
    <div>
      <h2>My Habits</h2>

      <HabitForm onAdd={handleAdd} />

      {habits.map((habit) => (
        <HabitCard
          key={habit._id}
          habit={habit}
          onComplete={handleComplete}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

export default Dashboard;