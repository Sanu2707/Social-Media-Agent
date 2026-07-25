import CalendarCell from "./CalendarCell";

function CalendarGrid({ month, events }) {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();

  const daysInMonth = new Date(
    year,
    monthIndex + 1,
    0
  ).getDate();

  const firstDay = new Date(
    year,
    monthIndex,
    1
  ).getDay();

  const cells = [];

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    cells.push(null);
  }

  // Days of month
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(day);
  }

  return (
    <div className="grid grid-cols-7 gap-2">
      {cells.map((day, index) => {
        if (day === null) {
          return (
            <div
              key={index}
              className="min-h-[120px]"
            />
          );
        }

        const dayEvents = events.filter((event) => {
          const eventDate = new Date(event.scheduled_time);

          return (
            eventDate.getDate() === day &&
            eventDate.getMonth() === monthIndex &&
            eventDate.getFullYear() === year
          );
        });

        return (
          <CalendarCell
            key={day}
            day={day}
            events={dayEvents}
          />
        );
      })}
    </div>
  );
}

export default CalendarGrid;