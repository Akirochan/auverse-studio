import { useTheme } from "../../store/useTheme";
import { Button } from "../ui/Button";

const LABEL = { system: "Auto", light: "Light", dark: "Dark" } as const;

export function ThemeToggle() {
  const theme = useTheme((s) => s.theme);
  const cycle = useTheme((s) => s.cycle);
  return (
    <Button onClick={cycle} aria-label={`Theme: ${LABEL[theme]}. Click to change.`} title="Change theme">
      {LABEL[theme]}
    </Button>
  );
}
