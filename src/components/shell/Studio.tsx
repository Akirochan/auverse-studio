import { useShortcuts } from "../../hooks/useShortcuts";
import { useThemeSync } from "../../hooks/useThemeSync";
import { useStudio } from "../../store/useStudio";
import { CastManager } from "../cast/CastManager";
import { Canvas } from "../canvas/Canvas";
import { PanelEditor } from "../panel/PanelEditor";
import { TabBar } from "./TabBar";
import { Toolbar } from "./Toolbar";

const side = "min-h-0 flex-col gap-2.5 overflow-auto bg-zinc-100/70 p-3.5 dark:bg-white/[0.03] md:flex";

/**
 * Phone: toolbar, canvas, then a Panel / Cast tab bar with one section visible.
 * md and up: Cast sidebar | canvas | Panel sidebar, no tabs.
 */
export default function Studio() {
  useShortcuts();
  useThemeSync();
  const tab = useStudio((s) => s.tab);

  return (
    <div className="grid h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,45fr)_auto_minmax(0,55fr)] md:grid-cols-[240px_minmax(0,1fr)_300px] md:grid-rows-[auto_minmax(0,1fr)]">
      <div className="md:col-span-3"><Toolbar /></div>
      <div className="min-h-0 md:order-2 md:col-start-2 md:row-start-2"><Canvas /></div>
      <div className="md:hidden"><TabBar /></div>
      <aside id="section-cast" role="tabpanel" aria-labelledby="tab-cast" aria-label="Cast"
        className={`${side} ${tab === "cast" ? "flex" : "hidden"} md:order-1 md:col-start-1 md:row-start-2`}>
        <CastManager />
      </aside>
      <aside id="section-panel" role="tabpanel" aria-labelledby="tab-panel" aria-label="Panel settings"
        className={`${side} ${tab === "panel" ? "flex" : "hidden"} md:order-3 md:col-start-3 md:row-start-2`}>
        <PanelEditor />
      </aside>
    </div>
  );
}
