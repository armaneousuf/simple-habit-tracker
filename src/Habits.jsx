export default function Habits({ habits, handleRemove, handleToggle }) {
  const arrOfDays = ["sat", "sun", "mon", "tue", "wed", "thu", "fri"];
  const rowGrid =
    "grid grid-cols-[minmax(140px,1fr)_repeat(7,2.75rem)_2rem] items-center gap-2";
  return (
    <div className="overflow-x-auto bg-white mt-10 p-4 rounded-xl">
      <div
        className={`${rowGrid} pb-3 border-b border-black/10 text-sm text-black/60`}
      >
        <span>Habit</span>
        {arrOfDays.map((day) => (
          <span key={day} className="text-center uppercase">
            {day}
          </span>
        ))}
        <span />
      </div>

      {habits.map((habit) => (
        <div
          key={habit.id}
          className={`${rowGrid} py-3 border-b border-black/5`}
        >
          <div>{habit.name}</div>
          {arrOfDays.map((day) => (
            <button
              onClick={() => handleToggle(habit.id, day)}
              key={day}
              className={`${habit.done.includes(day) ? "bg-[#166534]" : "border-black/15"} size-9 mx-auto rounded-lg border cursor-pointer`}
            >
              {habit.done.includes(day) && (
                <span className="flex justify-center items-center text-white cursor-pointer">
                  ✓
                </span>
              )}
            </button>
          ))}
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
