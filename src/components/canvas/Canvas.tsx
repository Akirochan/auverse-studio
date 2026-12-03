import { PointerEvent, useRef, useState } from "react";
import { snap } from "../../editor/model";
import { selectProject, useStudio } from "../../store/useStudio";
import { Button } from "../ui/Button";
import { ChatPanel } from "./ChatPanel";

type Drag = { id?: string; startX: number; startY: number; x: number; y: number };

export function Canvas() {
  const project = useStudio(selectProject);
  const view = useStudio((s) => s.view);
  const selectedId = useStudio((s) => s.selectedId);
  const { select, setView, movePanel, addPanel } = useStudio.getState();
  const [preview, setPreview] = useState<{ id: string; x: number; y: number }>();
  const drag = useRef<Drag | null>(null);

  const down = (e: PointerEvent, target?: { id: string; x: number; y: number }) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    select(target?.id);
    drag.current = { id: target?.id, startX: e.clientX, startY: e.clientY, x: target?.x ?? view.x, y: target?.y ?? view.y };
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const scale = d.id ? view.zoom : 1;
    const x = d.x + (e.clientX - d.startX) / scale;
    const y = d.y + (e.clientY - d.startY) / scale;
    if (d.id) setPreview({ id: d.id, x: snap(x), y: snap(y) });
    else setView({ x, y });
  };
  const up = () => {
    if (preview) movePanel(preview.id, preview.x, preview.y);
    drag.current = null;
    setPreview(undefined);
  };

  return (
    <main
      aria-label="Canvas"
      className="canvas-bg relative h-full min-h-0 cursor-grab touch-none overflow-hidden"
      onPointerDown={(e) => down(e)} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
    >
      {!project.panels.length && (
        <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 text-center">
          <p>No panels yet. Start your first scene.</p>
          <Button onPointerDown={(e) => e.stopPropagation()} onClick={addPanel}>New panel</Button>
        </div>
      )}
      <div className="absolute origin-top-left" style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` }}>
        {project.panels.map((p) => {
          const at = preview?.id === p.id ? preview : p;
          return (
            <div
              key={p.id} tabIndex={0} data-panel-id={p.id}
              className={`absolute cursor-move select-none rounded-3xl shadow-2xl shadow-black/40 focus-visible:outline-2 focus-visible:outline-violet-400 ${p.id === selectedId ? "outline-2 outline-offset-4 outline-violet-500 dark:outline-violet-300" : ""}`}
              style={{ left: at.x, top: at.y }}
              onFocus={() => select(p.id)}
              onPointerDown={(e) => down(e, p)}
              onPointerMove={(e) => { e.stopPropagation(); move(e); }}
              onPointerUp={(e) => { e.stopPropagation(); up(); }}
            >
              <ChatPanel panel={p} cast={project.cast} />
            </div>
          );
        })}
      </div>
    </main>
  );
}
