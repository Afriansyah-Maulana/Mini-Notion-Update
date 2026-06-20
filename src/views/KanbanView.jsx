import { CollisionPriority } from "@dnd-kit/abstract";
import { DragDropProvider, useDroppable } from "@dnd-kit/react";
import { useSortable } from "@dnd-kit/react/sortable";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { STATUS_OPTIONS, STATUS_LABEL_KEYS, STATUS_DOT_CLASSES } from "../constants";

const findCourse = (courses, courseId) => {
  return courses.find((course) => course.id === courseId);
};

const Column = ({ status, children }) => {
  const { t } = useTranslation();
  const { ref, isDropTarget } = useDroppable({
    id: status,
    accept: "task",
    collisionPriority: CollisionPriority.Low,
  });
  return (
    <section
      ref={ref}
      className={`min-h-80 rounded-xl border p-3 transition-colors ${isDropTarget ? "border-azure-400/70 bg-azure-400/[0.07] shadow-[0_0_24px_-6px_rgba(94,133,255,0.55)]" : "border-ink-800/80 bg-ink-900/50 shadow-lg shadow-black/20 ring-1 ring-inset ring-white/[0.03]"}`}
    >
      <h3 className="mb-3 flex items-center gap-2 font-semibold text-ink-100">
        <span className={`h-2 w-2 rounded-full ${STATUS_DOT_CLASSES[status]}`} />
        {t(STATUS_LABEL_KEYS[status])}
      </h3>
      {children}
    </section>
  );
};

const TaskCard = ({ task, index, course, onEdit }) => {
  const { ref, handleRef, isDragging } = useSortable({
    id: task.id,
    index,
    type: "task",
    accept: "task",
    group: task.status,
  });

  return (
    <article
      ref={ref}
      className={`rounded-lg border border-ink-800 bg-ink-950/80 p-3 shadow-sm transition hover:border-azure-500/40 hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)] ${isDragging ? "opacity-60" : ""}`}
    >
      <div className="flex items-start gap-3">
        <button
          ref={handleRef}
          className="mt-0.5 rounded border border-ink-800 px-1.5 py-1 text-xs text-ink-500 hover:border-ink-600 hover:text-ink-300"
          type="button"
          aria-label={`Drag ${task.title}`}
        >
          ::
        </button>

        <button
          className="min-w-0 flex-1 text-left"
          type="button"
          onClick={() => onEdit("tasks", task)}
        >
          <div className="flex items-start justify-between gap-3">
            <p className="font-medium text-ink-100">{task.title}</p>
            {course && (
              <span
                className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: course.color }}
              />
            )}
          </div>
          {task.deadline && (
            <p className="mt-2 text-xs text-ink-400">
              {new Date(task.deadline).toLocaleString([], {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </p>
          )}
        </button>
      </div>
    </article>
  );
};

export default function KanbanView({
  tasks,
  courses,
  onAdd,
  onEdit,
  onUpdate,
  onReorder,
}) {
  const { t } = useTranslation();
  const draggedTask = useRef(null);

  const findTargetStatus = (targetId) => {
    if (STATUS_OPTIONS.includes(targetId)) return targetId;
    return tasks.find((task) => task.id === targetId)?.status;
  };

  const handleTaskDragStart = (event) => {
    const activeTask = tasks.find(
      (task) => task.id === event.operation.source?.id,
    );
    draggedTask.current = activeTask
      ? { id: activeTask.id, status: activeTask.status }
      : null;
  };

  const handleTaskDragOver = (event) => {
    const { source, target } = event.operation;
    if (!source || !target) return;

    const activeTask = tasks.find((task) => task.id === source.id);
    const targetStatus = findTargetStatus(target.id);

    if (activeTask && targetStatus && activeTask.status !== targetStatus) {
      onUpdate("tasks", activeTask.id, { status: targetStatus });
    }
  };

  const handleTaskDrop = (event) => {
    if (event.canceled) {
      const originalTask = draggedTask.current;
      const currentTask = tasks.find((task) => task.id === originalTask?.id);

      if (originalTask && currentTask?.status !== originalTask.status) {
        onUpdate("tasks", originalTask.id, { status: originalTask.status });
      }

      draggedTask.current = null;
      return;
    }

    const { source, target } = event.operation;
    draggedTask.current = null;
    if (!source || !target) return;

    const activeTask = tasks.find((task) => task.id === source.id);
    if (!activeTask) return;

    const overId = target.id;
    const overTask = tasks.find((task) => task.id === overId);

    // Same column: reorder cards.
    if (overTask && activeTask.status === overTask.status) {
      if (source.id !== target.id) {
        onReorder(source.id, target.id);
      }
      return;
    }

    // Different column: change task status.
    const targetStatus = findTargetStatus(overId);

    if (targetStatus && activeTask.status !== targetStatus) {
      onUpdate("tasks", activeTask.id, { status: targetStatus });
    }
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-50">
            {t("kanban.title")}
          </h2>
          <p className="text-sm text-ink-400">{t("kanban.subtitle")}</p>
        </div>
        <button
          className="rounded-md bg-gradient-to-r from-azure-500 to-azure-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_16px_-4px_rgba(59,109,255,0.6)] transition hover:from-azure-400 hover:to-azure-500 hover:shadow-[0_6px_20px_-4px_rgba(59,109,255,0.85)]"
          type="button"
          onClick={() => onAdd("tasks")}
        >
          {t("kanban.addTask")}
        </button>
      </div>

      <DragDropProvider
        onDragStart={handleTaskDragStart}
        onDragOver={handleTaskDragOver}
        onDragEnd={handleTaskDrop}
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {STATUS_OPTIONS.map((status) => {
            const columnTasks = tasks.filter((task) => task.status === status);
            return (
              <Column key={status} status={status}>
                <div className="space-y-3">
                  {columnTasks.map((task, index) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      index={index}
                      course={findCourse(courses, task.courseId)}
                      onEdit={onEdit}
                    />
                  ))}
                  {!columnTasks.length && (
                    <p className="rounded-md border border-dashed border-ink-700 p-3 text-sm text-ink-500">
                      {t("kanban.noTasks")}
                    </p>
                  )}
                </div>
              </Column>
            );
          })}
        </div>
      </DragDropProvider>
    </section>
  );
};
