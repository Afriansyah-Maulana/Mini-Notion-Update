import { useTranslation } from "react-i18next";
import { STATUS_BADGE_CLASSES } from "../constants";

const findCourse = (courses, courseId) => {
  return courses.find((course) => course.id === courseId);
}

const formatDate = (value) => {
  if (!value) return "-";
  return new Date(value).toLocaleDateString();
}

const getEntityLabel = (entity, t) => {
  if (entity === "tasks") return t("entity.tasks");
  if (entity === "courses") return t("entity.coursesShort");
  return t("entity.notes");
}

const getRows = (entity, tasks, courses, notes) => {
  if (entity === "tasks") return tasks;
  if (entity === "courses") return courses;
  return notes;
}

export default function TableView({
  activeEntity,
  tasks,
  courses,
  notes,
  onEntityChange,
  onAdd,
  onEdit,
  onDelete,
}) {
  const { t } = useTranslation();
  const entity = activeEntity;
  const rows = getRows(entity, tasks, courses, notes);

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-50">
            {t("table.title")}
          </h2>
          <p className="text-sm text-ink-400">{t("table.subtitle")}</p>
        </div>
        <button
          className="rounded-md bg-gradient-to-r from-azure-500 to-azure-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_16px_-4px_rgba(59,109,255,0.6)] transition hover:from-azure-400 hover:to-azure-500 hover:shadow-[0_6px_20px_-4px_rgba(59,109,255,0.85)]"
          type="button"
          onClick={() => onAdd(entity)}
        >
          {t("button.add")} {getEntityLabel(entity, t)}
        </button>
      </div>

      <div className="flex w-fit rounded-lg border border-ink-800 bg-ink-900/60 p-1">
        {["tasks", "courses", "notes"].map((key) => (
          <button
            className={`rounded-md px-3 py-2 text-sm font-medium transition ${entity === key ? "bg-azure-500/15 text-azure-200 shadow-[inset_0_0_0_1px_rgba(94,133,255,0.35)]" : "text-ink-400 hover:text-ink-100"}`}
            key={key}
            type="button"
            onClick={() => onEntityChange(key)}
          >
            {getEntityLabel(key, t)}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-ink-800/80 bg-ink-900/60 shadow-lg shadow-black/30 ring-1 ring-inset ring-white/[0.03]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-190 text-left text-sm">
            <thead className="border-b border-ink-800 text-xs uppercase tracking-wide text-ink-500">
              <tr>
                {entity === "tasks" && (
                  <>
                    <th className="px-4 py-3">{t("column.title")}</th>
                    <th className="px-4 py-3">{t("column.status")}</th>
                    <th className="px-4 py-3">{t("column.deadline")}</th>
                    <th className="px-4 py-3">{t("column.course")}</th>
                    <th className="px-4 py-3">{t("table.actions")}</th>
                  </>
                )}
                {entity === "courses" && (
                  <>
                    <th className="px-4 py-3">{t("column.name")}</th>
                    <th className="px-4 py-3">{t("column.credits")}</th>
                    <th className="px-4 py-3">{t("column.schedule")}</th>
                    <th className="px-4 py-3">{t("column.location")}</th>
                    <th className="px-4 py-3">{t("table.actions")}</th>
                  </>
                )}
                {entity === "notes" && (
                  <>
                    <th className="px-4 py-3">{t("column.title")}</th>
                    <th className="px-4 py-3">{t("column.content")}</th>
                    <th className="px-4 py-3">{t("column.tags")}</th>
                    <th className="px-4 py-3">{t("column.createdAt")}</th>
                    <th className="px-4 py-3">{t("table.actions")}</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-800">
              {rows.map((item) => (
                <tr className="transition hover:bg-azure-500/[0.04]" key={item.id}>
                  {entity === "tasks" && (
                    <>
                      <td className="px-4 py-3 font-medium text-ink-200">
                        {item.title}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_BADGE_CLASSES[item.status]}`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-ink-400">
                        {formatDate(item.deadline)}
                      </td>
                      <td className="px-4 py-3 text-ink-400">
                        {findCourse(courses, item.courseId)?.name || "-"}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            className="rounded-md border border-ink-700 px-2 py-1 text-xs text-ink-200 transition hover:border-azure-500/50 hover:bg-azure-500/10 hover:text-azure-200"
                            type="button"
                            onClick={() => onEdit("tasks", item)}
                          >
                            {t("button.edit")}
                          </button>
                          <button
                            className="rounded-md border border-red-500/50 px-2 py-1 text-xs text-red-200 transition hover:bg-red-500/15"
                            type="button"
                            onClick={() => onDelete("tasks", item.id)}
                          >
                            {t("button.delete")}
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                  {entity === "courses" && (
                    <>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-3 w-3 rounded-full"
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="text-ink-200">{item.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-ink-400">
                        {item.credits} SKS
                      </td>
                      <td className="px-4 py-3 text-ink-400">
                        {item.schedule || "-"}
                      </td>
                      <td className="px-4 py-3 text-ink-400">
                        {item.location || "-"}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            className="rounded-md border border-ink-700 px-2 py-1 text-xs text-ink-200 transition hover:border-azure-500/50 hover:bg-azure-500/10 hover:text-azure-200"
                            type="button"
                            onClick={() => onEdit("courses", item)}
                          >
                            {t("button.edit")}
                          </button>
                          <button
                            className="rounded-md border border-red-500/50 px-2 py-1 text-xs text-red-200 transition hover:bg-red-500/15"
                            type="button"
                            onClick={() => onDelete("courses", item.id)}
                          >
                            {t("button.delete")}
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                  {entity === "notes" && (
                    <>
                      <td className="px-4 py-3 font-medium text-ink-200">
                        {item.title}
                      </td>
                      <td className="max-w-xs truncate px-4 py-3 text-ink-400">
                        {item.content}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {item.tags.map((tag, index) => (
                            <span
                              className="rounded-full bg-ink-800 px-2 py-0.5 text-xs text-ink-300"
                              key={`${tag.name}-${index}`}
                            >
                              {tag.name}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-ink-400">
                        {formatDate(item.createdAt)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            className="rounded-md border border-ink-700 px-2 py-1 text-xs text-ink-200 transition hover:border-azure-500/50 hover:bg-azure-500/10 hover:text-azure-200"
                            type="button"
                            onClick={() => onEdit("notes", item)}
                          >
                            {t("button.edit")}
                          </button>
                          <button
                            className="rounded-md border border-red-500/50 px-2 py-1 text-xs text-red-200 transition hover:bg-red-500/15"
                            type="button"
                            onClick={() => onDelete("notes", item.id)}
                          >
                            {t("button.delete")}
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
