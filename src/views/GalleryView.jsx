import { useState } from "react";
import { useTranslation } from "react-i18next";

const formatDateTime = (value) => {
  return new Date(value).toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function GalleryView({ notes, onAdd, onEdit, onDelete }) {
  const { t } = useTranslation();
  const [activeNote, setActiveNote] = useState(null);

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-50">
            {t("gallery.title")}
          </h2>
          <p className="text-sm text-ink-400">{t("gallery.subtitle")}</p>
        </div>
        <button
          className="rounded-md bg-gradient-to-r from-violet-500 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_16px_-4px_rgba(167,80,255,0.55)] transition hover:from-violet-400 hover:to-violet-500 hover:shadow-[0_6px_20px_-4px_rgba(167,80,255,0.8)]"
          type="button"
          onClick={() => onAdd("notes")}
        >
          {t("gallery.addNote")}
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {notes.map((note) => (
          <article
            className="rounded-xl border border-ink-800/80 bg-ink-900/60 p-4 shadow-lg shadow-black/20 ring-1 ring-inset ring-white/[0.03] transition hover:-translate-y-0.5 hover:border-ink-600 hover:shadow-xl hover:shadow-black/30"
            key={note.id}
          >
            <button
              className="w-full text-left"
              type="button"
              onClick={() => setActiveNote(note)}
            >
              <h3 className="font-display font-semibold text-ink-100">{note.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink-400">
                {note.content}
              </p>
            </button>
            <div className="mt-4 flex flex-wrap gap-2">
              {note.tags.map((tag) => (
                <span
                  className="rounded-full px-2.5 py-1 text-xs font-medium text-ink-100 shadow-sm"
                  key={tag.name}
                  style={{ backgroundColor: tag.color }}
                >
                  {tag.name}
                </span>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <button
                className="rounded-md border border-ink-700 px-2 py-1 text-xs text-ink-200 transition hover:border-azure-500/50 hover:bg-azure-500/10 hover:text-azure-200"
                type="button"
                onClick={() => onEdit("notes", note)}
              >
                {t("button.edit")}
              </button>
              <button
                className="rounded-md border border-red-500/50 px-2 py-1 text-xs text-red-200 transition hover:bg-red-500/15"
                type="button"
                onClick={() => onDelete("notes", note.id)}
              >
                {t("button.delete")}
              </button>
            </div>
          </article>
        ))}
      </div>

      {activeNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/80 px-4 backdrop-blur-sm">
          <article className="w-full max-w-2xl rounded-xl border border-ink-700 bg-ink-900 p-5 shadow-2xl shadow-black/60 ring-1 ring-inset ring-white/[0.04]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-semibold text-ink-50">
                  {activeNote.title}
                </h3>
                <p className="mt-1 text-xs text-ink-500">
                  {formatDateTime(activeNote.createdAt)}
                </p>
              </div>
              <button
                className="rounded-md px-2 py-1 text-ink-400 transition hover:bg-ink-800 hover:text-ink-100"
                type="button"
                onClick={() => setActiveNote(null)}
              >
                {t("button.close")}
              </button>
            </div>
            <p className="mt-5 whitespace-pre-wrap leading-7 text-ink-300">
              {activeNote.content}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {activeNote.tags.map((tag) => (
                <span
                  className="rounded-full px-2.5 py-1 text-xs font-medium text-ink-100 shadow-sm"
                  key={tag.name}
                  style={{ backgroundColor: tag.color }}
                >
                  {tag.name}
                </span>
              ))}
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
