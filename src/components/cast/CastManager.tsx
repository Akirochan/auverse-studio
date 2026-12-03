import { selectProject, useStudio } from "../../store/useStudio";
import { Button } from "../ui/Button";
import { control } from "../ui/styles";

export function CastManager() {
  const { cast } = useStudio(selectProject);
  const { editCharacter, removeCharacter, addCharacter } = useStudio.getState();
  return (
    <>
      <h2 className="text-sm font-semibold">Cast</h2>
      {cast.map((c) => (
        <div className="flex items-center gap-1.5" key={c.id}>
          <input type="color" className={`${control} h-10 w-10 shrink-0 p-0.5 md:h-9 md:w-9`} value={c.color} onChange={(e) => editCharacter(c.id, { color: e.target.value })} aria-label={`${c.name} color`} />
          <input className={`${control} min-h-10 flex-1 md:min-h-9`} value={c.name} maxLength={30} onChange={(e) => editCharacter(c.id, { name: e.target.value })} aria-label="Character name" />
          <Button onClick={() => removeCharacter(c.id)} disabled={cast.length === 1} aria-label={`Remove ${c.name} and their messages`}>×</Button>
        </div>
      ))}
      <Button onClick={addCharacter}>Add character</Button>
    </>
  );
}
