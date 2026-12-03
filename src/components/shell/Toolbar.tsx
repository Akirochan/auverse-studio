import { exportPng } from "../../lib/exportPng";
import { selectSelectedPanel, useStudio } from "../../store/useStudio";
import { Button } from "../ui/Button";
import { ThemeToggle } from "./ThemeToggle";

export function Toolbar() {
  const s = useStudio();
  const panel = useStudio(selectSelectedPanel);

  const download = async () => {
    if (!panel) return;
    const svg = document.querySelector<SVGSVGElement>(`[data-panel-id="${panel.id}"] svg`);
    if (!svg) return;
    try {
      await exportPng(svg, `${panel.title.replace(/[^\p{L}\p{N}]+/gu, "-") || "panel"}.png`);
      s.setStatus("PNG exported");
    } catch {
      s.setStatus("Export failed. Try again.");
    }
  };

  return (
    <header className="border-b border-zinc-200 dark:border-white/10">
      <div className="flex items-center gap-2 px-3 pt-2 md:pt-2.5">
        <strong className="mr-auto text-base">AUVERSE Studio</strong>
        <span role="status" className="max-w-[40%] truncate text-xs text-zinc-500 dark:text-zinc-400 md:max-w-none md:text-sm">{s.status}</span>
        <ThemeToggle />
      </div>
      <div className="flex gap-2 overflow-x-auto px-3 py-2 md:flex-wrap md:overflow-visible">
        <Button onClick={s.addPanel}>New panel</Button>
        <Button onClick={s.duplicateSelected} disabled={!panel}>Duplicate</Button>
        <Button onClick={s.deleteSelected} disabled={!panel}>Delete</Button>
        <Button onClick={s.undo} disabled={!s.history.past.length}>Undo</Button>
        <Button onClick={s.redo} disabled={!s.history.future.length}>Redo</Button>
        <Button onClick={() => s.zoomBy(-0.25)} aria-label="Zoom out">−</Button>
        <Button onClick={s.resetView} aria-label="Reset view">{Math.round(s.view.zoom * 100)}%</Button>
        <Button onClick={() => s.zoomBy(0.25)} aria-label="Zoom in">+</Button>
        <Button primary onClick={download} disabled={!panel}>Export PNG</Button>
      </div>
    </header>
  );
}
