import { getWeekDays, toDateKey } from "../src/utils/date";
const todayKey = toDateKey(new Date());
export default function Habits({ habits, handleRemove, handleToggle }) {
  const arrOfDays = getWeekDays();
  const rowGrid =
    "grid grid-cols-[minmax(140px,1fr)_repeat(7,2.75rem)_2rem] items-center gap-2";
  return (
    <div className="overflow-x-auto bg-white mt-10 p-4 rounded-xl">
      <div
        className={`${rowGrid} pb-3 border-b border-black/10 text-sm text-black/60`}
      >
        <span>Habit</span>
        {arrOfDays.map((day) => (
          <div key={toDateKey(day)} className="text-center text-xs">
            <p className="uppercase">
              {day.toLocaleDateString("en-US", { weekday: "short" })}
            </p>
            <p>{day.getDate()}</p>
          </div>
        ))}
        <span />
      </div>

      {habits.map((habit) => (
        <div
          key={habit.id}
          className={`${rowGrid} py-3 border-b border-black/5`}
        >
          <div>{habit.name}</div>

          {arrOfDays.map((day) => {
            const key = toDateKey(day);
            const isFuture = key > todayKey;
            const isDone = habit.done.includes(key);
            return (
              <button
                disabled={isFuture}
                onClick={() => handleToggle(habit.id, key)}
                key={key}
                className={`${isDone ? "bg-[#166534] text-white" : "border-black/15"} size-9 mx-auto rounded-lg border cursor-pointer disabled:bg-black/5 disabled:border-transparent disabled:cursor-not-allowed`}
              >
                {isDone && "✓"}
              </button>
            );
          })}
          <button
            onClick={() => handleRemove(habit.id)}
            className="mx-auto text-black/40 cursor-pointer"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
