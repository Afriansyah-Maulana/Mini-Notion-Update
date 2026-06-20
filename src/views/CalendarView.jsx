import { useState } from "react";
import { useTranslation } from "react-i18next";

const findCourse = (courses, courseId) => {
  return courses.find((course) => course.id === courseId);
}

const getStatusLabelKey = (status) => {
  if (status === "To Do") return "status.todo";
  if (status === "In Progress") return "status.inProgress";
  return "status.done";
}

export default function CalendarView({ tasks, courses, onEdit }) {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === "id" ? "id-ID" : "en-US";
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const goPrevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1),
    );
  };

  const goNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1),
    );
  };

  const monthLabel = currentMonth.toLocaleDateString(locale, {
    month: "long",
    year: "numeric",
  });

  const dayHeaders = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(2026, 0, 4 + index);
    return day.toLocaleDateString(locale, { weekday: "short" });
  });

  const isSameDay = (firstDate, secondDate) =>
    firstDate.getFullYear() === secondDate.getFullYear() &&
    firstDate.getMonth() === secondDate.getMonth() &&
    firstDate.getDate() === secondDate.getDate();

  const isToday = (date) => isSameDay(date, new Date());

  const getTasksForDay = (day) =>
    tasks.filter((task) => {
      if (!task.deadline) return false;
      const taskDate = new Date(task.deadline);
      return isSameDay(taskDate, day);
    });

  const buildCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startPad = firstDay.getDay();
    const totalDays = lastDay.getDate();
    const days = [];
    const prevMonthLastDay = new Date(year, month, 0).getDate();

    for (let index = startPad - 1; index >= 0; index -= 1) {
      days.push({
        date: new Date(year, month - 1, prevMonthLastDay - index),
        isCurrentMonth: false,
      });
    }

    for (let day = 1; day <= totalDays; day += 1) {
      days.push({
        date: new Date(year, month, day),
        isCurrentMonth: true,
      });
    }

    while (days.length % 7 !== 0) {
      const nextDay = days.length - startPad - totalDays + 1;
      days.push({
        date: new Date(year, month + 1, nextDay),
        isCurrentMonth: false,
      });
    }

    return days;
  };

  const calendarDays = buildCalendarDays();
  const selectedTasks = getTasksForDay(selectedDate);
  const selectedLabel = selectedDate.toLocaleDateString(locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-50">
            {t("calendar.title")}
          </h2>
          <p className="text-sm text-ink-400">{t("calendar.subtitle")}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="rounded-md border border-ink-700 px-3 py-2 text-sm transition hover:border-azure-500/50 hover:bg-azure-500/10"
            type="button"
            onClick={goPrevMonth}
          >
            {t("calendar.prev")}
          </button>
          <span className="min-w-36 text-center font-display font-semibold text-ink-100">
            {monthLabel}
          </span>
          <button
            className="rounded-md border border-ink-700 px-3 py-2 text-sm transition hover:border-azure-500/50 hover:bg-azure-500/10"
            type="button"
            onClick={goNextMonth}
          >
            {t("calendar.next")}
          </button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <div className="overflow-hidden rounded-xl border border-ink-800/80 bg-ink-900/60 shadow-lg shadow-black/30 ring-1 ring-inset ring-white/[0.03]">
          <div className="grid grid-cols-7 border-b border-ink-800 text-center text-xs font-semibold uppercase tracking-wide text-ink-500">
            {dayHeaders.map((day) => (
              <div className="px-2 py-3" key={day}>
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {calendarDays.map((cell) => {
              const dayTasks = getTasksForDay(cell.date);
              const isSelected = isSameDay(cell.date, selectedDate);

              return (
                <button
                  className={`min-h-14 border-b border-r border-ink-800 p-1.5 text-left transition hover:bg-azure-500/[0.06] ${
                    cell.isCurrentMonth
                      ? "bg-ink-900/30"
                      : "bg-ink-950/60 text-ink-600"
                  } ${isSelected ? "bg-azure-500/[0.08] ring-1 ring-inset ring-azure-400/70 shadow-[inset_0_0_16px_-4px_rgba(94,133,255,0.5)]" : ""}`}
                  key={cell.date.toISOString()}
                  type="button"
                  onClick={() => {
                    setSelectedDate(cell.date);
                    if (!cell.isCurrentMonth) {
                      setCurrentMonth(
                        new Date(
                          cell.date.getFullYear(),
                          cell.date.getMonth(),
                          1,
                        ),
                      );
                    }
                  }}
                >
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-sm font-medium ${
                      isToday(cell.date)
                        ? "bg-gradient-to-br from-azure-400 to-azure-600 text-white shadow-[0_0_10px_-1px_rgba(94,133,255,0.9)]"
                        : cell.isCurrentMonth
                          ? "text-ink-100"
                          : "text-ink-600"
                    }`}
                  >
                    {cell.date.getDate()}
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {dayTasks.slice(0, 4).map((task) => {
                      const course = findCourse(courses, task.courseId);

                      return (
                        <span
                          className="h-2 w-2 rounded-full"
                          key={task.id}
                          style={{
                            backgroundColor: course?.color || "#3b6dff",
                          }}
                        />
                      );
                    })}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="rounded-xl border border-ink-800/80 bg-ink-900/60 p-4 shadow-lg shadow-black/30 ring-1 ring-inset ring-white/[0.03]">
          <h3 className="mb-4 font-display font-semibold text-ink-100">
            {selectedLabel}
          </h3>
          <div className="space-y-3">
            {selectedTasks.length > 0 ? (
              selectedTasks.map((task) => {
                const course = findCourse(courses, task.courseId);

                return (
                  <button
                    className="w-full rounded-lg border border-ink-800 bg-ink-950/70 p-3 text-left transition hover:border-azure-500/40 hover:bg-azure-500/[0.05]"
                    key={task.id}
                    type="button"
                    onClick={() => onEdit("tasks", task)}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: course?.color || "#525e8c" }}
                      />
                      <p className="font-medium text-ink-100">
                        {task.title}
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-ink-500">
                      {t(getStatusLabelKey(task.status))}
                    </p>
                  </button>
                );
              })
            ) : (
              <p className="text-sm text-ink-400">{t("calendar.noTasks")}</p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
