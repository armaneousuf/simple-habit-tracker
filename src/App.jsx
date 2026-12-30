import { useEffect, useState } from "react";
import Habits from "./Habits";
import ArrowLeftOutline from "./svgs/LeftArrow";
import ArrowRightOutline from "./svgs/RightArrow";
import { getWeekDays, toDateKey } from "./utils/date";

const loadFromLS = () => {
  const saveHabits = localStorage.getItem("habit-tracker");
  return saveHabits ? JSON.parse(saveHabits) : [];
};
const options = {
  weekday: "long",
  day: "numeric",
  month: "long",
};
const headerDate = new Date().toLocaleDateString("en-GB", options);

export default function App() {
  const [habits, setHabits] = useState(loadFromLS);
  const [text, setText] = useState("");
  const [weekOffset, setWeekOffset] = useState(0);

  const todayKey = toDateKey(new Date());
  const doneToday = habits.filter((habit) => habit.done.includes(todayKey));
  const arrOfDays = getWeekDays(weekOffset);

  useEffect(() => {
    localStorage.setItem("habit-tracker", JSON.stringify(habits));
  }, [habits]);

  const handleForm = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setHabits((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: text.trim(),
        done: [],
      },
    ]);
    setText("");
  };

  const handleRemove = (id) => {
    setHabits((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggle = (habitId, day) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id !== habitId
          ? habit
          : {
              ...habit,
              done: habit.done.includes(day)
                ? habit.done.filter((d) => d !== day)
                : [...habit.done, day],
            },
      ),
    );
  };

  return (
    <main className="mt-10">
      <div className="flex flex-col sm:flex-row sm:justify-between gap-2 justify-between">
        <div>
          <h1 className="text-2xl md:text-4xl font-bold">Habits</h1>
          <p className="text-sm md:text-xl text-black/65 mt-2">
            {headerDate} · {doneToday.length} of {habits.length} done today
          </p>
        </div>
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => setWeekOffset((prev) => prev - 1)}
            type="button"
            className="bg-[#17201a]/10 p-2 rounded-sm cursor-pointer"
          >
            <ArrowLeftOutline className="size-6" />
          </button>
          <span className="font-bold">
            {arrOfDays[0]} – {arrOfDays[6]}
          </span>
          <button
            onClick={() => setWeekOffset((prev) => prev - 1)}
            disabled={weekOffset >= 0}
            type="button"
            className="bg-[#17201a]/10 p-2 rounded-sm cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ArrowRightOutline className="size-6" />
          </button>
        </div>
      </div>
      <form onSubmit={handleForm} className="flex items-center gap-2 mt-5">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          type="text"
          className="flex-1 min-w-0 outline-1 bg-white outline-[#cbd3cc] p-2 rounded-xl w-full"
          placeholder="Add a new habit..."
        />
        <button
          type="submit"
          className="shrink-0 px-4 py-2 bg-[#166534] rounded-xl text-white cursor-pointer hover:bg-[#166534]/80 transition-all duration-300"
        >
          Add habit
        </button>
      </form>
      <Habits
        habits={habits}
        handleRemove={handleRemove}
        handleToggle={handleToggle}
        arrOfDays={arrOfDays}
      />
    </main>
  );
}
