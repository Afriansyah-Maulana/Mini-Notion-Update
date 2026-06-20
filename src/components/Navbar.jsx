import { useTranslation } from "react-i18next";
import i18n from "../i18n";
import { NAV_ITEMS } from "../constants";

export default function Navbar({ activeView, onNavigate, onQuickAdd }) {
  const { t } = useTranslation();

  return (
    <header className="sticky top-0 z-50 border-b border-ink-800/80 bg-ink-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-azure-400 to-azure-600 text-sm font-bold text-ink-950 shadow-[0_0_18px_-4px_rgba(59,109,255,0.85)]">
            N
          </span>
          <h1 className="font-display text-lg font-semibold tracking-tight text-ink-50">
            {t("app.name")}
          </h1>
        </div>

        <nav className="flex flex-wrap gap-1">
          {NAV_ITEMS.map(([id, labelKey]) => (
            <button
              className={`relative rounded-md px-3 py-1.5 text-sm font-medium transition ${
                activeView === id
                  ? "bg-azure-500/15 text-azure-200 shadow-[inset_0_0_0_1px_rgba(94,133,255,0.35)]"
                  : "text-ink-400 hover:bg-ink-900 hover:text-ink-100"
              }`}
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
            >
              {t(labelKey)}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden gap-1 sm:flex">
            <button
              className="rounded-md border border-azure-500/30 bg-azure-500/10 px-2.5 py-1.5 text-xs font-medium text-azure-300 transition hover:border-azure-400/50 hover:bg-azure-500/20"
              type="button"
              onClick={() => onQuickAdd("tasks")}
            >
              +{t("quickAdd.task")}
            </button>
            <button
              className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-medium text-emerald-300 transition hover:border-emerald-400/50 hover:bg-emerald-500/20"
              type="button"
              onClick={() => onQuickAdd("courses")}
            >
              +{t("quickAdd.course")}
            </button>
            <button
              className="rounded-md border border-violet-500/30 bg-violet-500/10 px-2.5 py-1.5 text-xs font-medium text-violet-300 transition hover:border-violet-400/50 hover:bg-violet-500/20"
              type="button"
              onClick={() => onQuickAdd("notes")}
            >
              +{t("quickAdd.note")}
            </button>
          </div>
          <button
            className="rounded-md px-2 py-1.5 text-base transition hover:bg-ink-900"
            type="button"
            onClick={() => i18n.changeLanguage(i18n.language === "id" ? "en" : "id")}
          >
            {i18n.language === "id" ? "🇮🇩" : "🇬🇧"}
          </button>
        </div>
      </div>
    </header>
  );
}
