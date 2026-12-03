import { Tab, useStudio } from "../../store/useStudio";
import { focusRing } from "../ui/styles";

const TABS: { id: Tab; label: string }[] = [
  { id: "panel", label: "Panel" },
  { id: "cast", label: "Cast" },
];

/** Phone-only switcher between the panel editor and the cast manager. */
export function TabBar() {
  const tab = useStudio((s) => s.tab);
  const setTab = useStudio((s) => s.setTab);
  return (
    <div role="tablist" aria-label="Editor sections" className="grid grid-cols-2 border-y border-zinc-200 bg-zinc-100 dark:border-white/10 dark:bg-white/5 md:hidden">
      {TABS.map((t) => (
        <button
          key={t.id}
          role="tab"
          id={`tab-${t.id}`}
          aria-selected={tab === t.id}
          aria-controls={`section-${t.id}`}
          onClick={() => setTab(t.id)}
          className={`min-h-11 text-sm font-medium transition motion-reduce:transition-none ${focusRing} ${
            tab === t.id
              ? "border-b-2 border-violet-600 text-violet-700 dark:border-violet-300 dark:text-violet-200"
              : "border-b-2 border-transparent text-zinc-600 dark:text-zinc-400"
          }`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
