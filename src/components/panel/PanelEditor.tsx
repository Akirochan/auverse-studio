import { selectProject, selectSelectedPanel, useStudio } from "../../store/useStudio";
import { Button } from "../ui/Button";
import { control } from "../ui/styles";

export function PanelEditor() {
  const project = useStudio(selectProject);
  const panel = useStudio(selectSelectedPanel);
  const { editPanel, addMessage, editMessage, deleteMessage } = useStudio.getState();

  if (!panel) return <p>Select a panel to edit it.</p>;
  const options = project.cast.map((c) => <option key={c.id} value={c.id}>{c.name}</option>);

  return (
    <>
      <h2 className="text-sm font-semibold">Panel</h2>
      <label className="flex flex-col gap-1">Title
        <input className={control} value={panel.title} maxLength={32} onChange={(e) => editPanel(panel.id, { title: e.target.value }, `title-${panel.id}`)} />
      </label>
      <label className="flex flex-col gap-1">Point of view
        <select className={control} value={panel.povId} onChange={(e) => editPanel(panel.id, { povId: e.target.value })}>{options}</select>
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" className="size-4 accent-violet-600" checked={panel.seen} onChange={(e) => editPanel(panel.id, { seen: e.target.checked })} />
        Show “Seen”
      </label>

      <h2 className="mt-2 text-sm font-semibold">Messages</h2>
      {panel.messages.map((m) => (
        <fieldset key={m.id} className="flex min-w-0 flex-col gap-1.5 rounded-xl border border-zinc-200 p-2 dark:border-white/10">
          <div className="flex items-center gap-1.5">
            <select className={`${control} flex-1`} value={m.senderId} onChange={(e) => editMessage(panel.id, m.id, { senderId: e.target.value })} aria-label="Sender">{options}</select>
            <input className={`${control} w-24`} value={m.time} maxLength={12} onChange={(e) => editMessage(panel.id, m.id, { time: e.target.value }, `time-${m.id}`)} aria-label="Time" />
            <Button onClick={() => deleteMessage(panel.id, m.id)} aria-label="Delete message">×</Button>
          </div>
          <textarea className={control} rows={2} value={m.text} maxLength={500} onChange={(e) => editMessage(panel.id, m.id, { text: e.target.value }, `text-${m.id}`)} aria-label="Message text" />
        </fieldset>
      ))}
      <Button onClick={() => addMessage(panel.id)}>Add message</Button>
    </>
  );
}
