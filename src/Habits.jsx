import { toDateKey, getStreak } from "../src/utils/date";
const todayKey = toDateKey(new Date());
export default function Habits({
  habits,
  handleRemove,
  handleToggle,
  arrOfDays,
}) {
  const rowGrid =
    "grid grid-cols-[minmax(140px,1fr)_repeat(7,2.75rem)_2rem] items-center gap-2";

  const elapsedKeys = arrOfDays
    .map((day) => toDateKey(day))
    .filter((key) => key <= todayKey);

  const totalPossible = habits.length * elapsedKeys.length;
  const completedCount = habits.reduce((total, habit) => {
    const doneInThisHabit = elapsedKeys.filter((day) =>
      habit.done.includes(day),
    ).length;
    return total + doneInThisHabit;
  }, 0);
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

      <div>
        {habits.length === 0 && (
          <p className="text-center text-sm text-black/50 mt-10 p-5">No habits found. Log habits first to continue</p>
        )}
        {habits.map((habit) => {
          const streak = getStreak(habit.done);
          return (
            <div
              key={habit.id}
              className={`${rowGrid} py-3 border-b border-black/5`}
            >
              <div>
                {habit.name}
                {streak > 0 && (
                  <p className="text-xs text-black/50">{streak} - day streak</p>
                )}
              </div>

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
          );
        })}
      </div>

      <div className="mt-5">
        <p className="text-sm text-black/70">
          This week so far: {completedCount} of {totalPossible} check-ins
        </p>
      </div>
    </div>
  );
}
