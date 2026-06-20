import { differenceInHours, isAfter, isBefore } from "date-fns";
import { useTranslation } from "react-i18next";

const findCourse = (courses, courseId) => {
  return courses.find((course) => course.id === courseId);
};

const getCompletionPercent = (done, total) => {
  if (total === 0) return 0;
  return Math.round((done / total) * 100);
};

export default function DashboardView({ tasks, allTasks, courses }) {
  const { t, i18n } = useTranslation();
  const weekday = new Date().toLocaleDateString("en-US", { weekday: "long" });
  const displayWeekday = new Date().toLocaleDateString(
    i18n.language === "id" ? "id-ID" : "en-US",
    { weekday: "long" },
  );
  const todayCourses = courses.filter((course) =>
    course.schedule.toLowerCase().includes(weekday.toLowerCase()),
  );
  const now = new Date();
  const in24h = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const urgentTasks = tasks
    .filter((task) => task.deadline && task.status !== "Done")
    .filter((task) => {
      const deadline = new Date(task.deadline);
      return isAfter(deadline, now) && isBefore(deadline, in24h);
    })
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  const completed = tasks.filter((task) => task.status === "Done").length;
  const percent = getCompletionPercent(completed, tasks.length);

  return (
    <section className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-50">
          {t("dashboard.title")}
        </h2>
        <p className="text-sm text-ink-400">{t("dashboard.subtitle")}</p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.15fr_1fr]">
        <div className="rounded-xl border border-ink-800/80 bg-ink-900/60 p-4 shadow-lg shadow-black/30 ring-1 ring-inset ring-white/[0.03] backdrop-blur-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-ink-100">
              {t("dashboard.dailySummary")}
            </h3>
            <span className="text-sm text-ink-400">{displayWeekday}</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {todayCourses.length ? (
              todayCourses.map((todayCourse) => (
                <article
                  className="rounded-lg border border-ink-800 bg-ink-950/70 p-3 transition hover:border-ink-600"
                  key={todayCourse.id}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: todayCourse.color }}
                    />
                    <h4 className="font-medium text-ink-100">
                      {todayCourse.name}
                    </h4>
                  </div>
                  <p className="mt-2 text-sm text-ink-400">
                    {todayCourse.schedule}
                  </p>
                  <p className="text-sm text-ink-500">
                    {todayCourse.location}
                  </p>
                </article>
              ))
            ) : (
              <p className="text-sm text-ink-400">
                {t("dashboard.noSchedule")}
              </p>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-ink-800/80 bg-ink-900/60 p-4 shadow-lg shadow-black/30 ring-1 ring-inset ring-white/[0.03] backdrop-blur-sm">
          <h3 className="mb-4 font-semibold text-ink-100">
            {t("dashboard.urgentAlert")}
          </h3>
          <div className="space-y-3">
            {urgentTasks.length ? (
              urgentTasks.map((urgentTask) => {
                const hours = Math.max(
                  0,
                  differenceInHours(new Date(urgentTask.deadline), now),
                );
                const course = findCourse(courses, urgentTask.courseId);
                return (
                  <article
                    className={`rounded-md border-y border-r p-3 border-l-4 transition ${hours < 6 ? "border-red-500/50 border-l-red-400 bg-red-500/10" : "border-amber-400/50 border-l-amber-400 bg-amber-400/10"}`}
                    key={urgentTask.id}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-ink-100">
                        {urgentTask.title}
                      </p>
                      <span className="text-xs font-semibold text-ink-200">
                        {t("dashboard.hoursAbbr", { hours })}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-ink-400">
                      {course?.name || t("dashboard.noCourse")}
                    </p>
                  </article>
                );
              })
            ) : (
              <p className="text-sm text-ink-400">
                {t("dashboard.noUrgent")}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-ink-800/80 bg-ink-900/60 p-4 shadow-lg shadow-black/30 ring-1 ring-inset ring-white/[0.03] backdrop-blur-sm">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold text-ink-100">
            {t("dashboard.progressTracker")}
          </h3>
          <span className="text-sm text-ink-400">
            {t("dashboard.tasksCompleted", { completed, total: tasks.length })}
          </span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-ink-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-azure-500 via-azure-400 to-cyan-300 shadow-[0_0_12px_-1px_rgba(94,133,255,0.85)] transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {courses.map((course) => {
            const courseTasks = allTasks.filter(
              (task) => task.courseId === course.id,
            );
            const done = courseTasks.filter(
              (task) => task.status === "Done",
            ).length;
            const coursePercent = getCompletionPercent(
              done,
              courseTasks.length,
            );
            return (
              <article
                className="rounded-lg border border-ink-800 bg-ink-950/70 p-3 transition hover:border-ink-600"
                key={course.id}
              >
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: course.color }}
                  />
                  <p className="truncate text-sm font-medium text-ink-100">
                    {course.name}
                  </p>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-ink-800">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${coursePercent}%`,
                      backgroundColor: course.color,
                      boxShadow: `0 0 10px -1px ${course.color}99`,
                    }}
                  />
                </div>
                <p className="mt-2 text-xs text-ink-500">
                  {done} {t("dashboard.of")} {courseTasks.length}{" "}
                  {t("dashboard.done")}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
