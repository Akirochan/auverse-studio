import { Character, PANEL_WIDTH, Panel } from "../../editor/model";

const FONT = "system-ui, sans-serif";
let context: CanvasRenderingContext2D | null = null;

function wrap(text: string, max: number): string[] {
  context ??= document.createElement("canvas").getContext("2d")!;
  context.font = `14px ${FONT}`;
  const fits = (s: string) => context!.measureText(s).width <= max;
  const lines: string[] = [];
  for (const paragraph of text.split("\n")) {
    let line = "";
    for (const word of paragraph.split(" ")) {
      const candidate = line ? `${line} ${word}` : word;
      if (fits(candidate)) { line = candidate; continue; }
      if (line) lines.push(line);
      line = "";
      for (const char of word) {
        if (!fits(line + char)) { lines.push(line); line = ""; }
        line += char;
      }
    }
    lines.push(line);
  }
  return lines;
}

export function layout(panel: Panel, cast: Character[]) {
  let y = 70;
  const bubbles = panel.messages.map((message) => {
    const sender = cast.find((c) => c.id === message.senderId);
    const own = message.senderId === panel.povId;
    const lines = wrap(message.text, 200);
    const width = Math.max(40, ...lines.map((l) => context!.measureText(l).width + 24));
    const height = lines.length * 18 + 16;
    const top = y + 16;
    y = top + height + 22;
    return { message, sender, own, lines, width, height, top, x: own ? PANEL_WIDTH - 16 - width : 16 };
  });
  return { bubbles, height: Math.max(220, y + 16) };
}

export function ChatPanel({ panel, cast }: { panel: Panel; cast: Character[] }) {
  const { bubbles, height } = layout(panel, cast);
  const last = bubbles[bubbles.length - 1];
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={PANEL_WIDTH} height={height} fontFamily={FONT} role="img" aria-label={`Chat panel ${panel.title}`}>
      <rect width={PANEL_WIDTH} height={height} rx={24} fill="#15131f" />
      <text x={PANEL_WIDTH / 2} y={36} textAnchor="middle" fill="#fff" fontSize={16} fontWeight={600}>{panel.title}</text>
      <line x1={16} x2={PANEL_WIDTH - 16} y1={56} y2={56} stroke="#ffffff22" />
      {bubbles.map(({ message, sender, own, lines, width, height: h, top, x }) => (
        <g key={message.id}>
          <text x={own ? x + width : x} y={top - 5} textAnchor={own ? "end" : "start"} fill={sender?.color} fontSize={11}>{sender?.name}</text>
          <rect x={x} y={top} width={width} height={h} rx={16} fill={own ? sender?.color : "#2b2839"} />
          {lines.map((line, i) => (
            <text key={i} x={x + 12} y={top + 21 + i * 18} fill="#fff" fontSize={14}>{line}</text>
          ))}
          <text x={own ? x + width : x} y={top + h + 13} textAnchor={own ? "end" : "start"} fill="#9d98b3" fontSize={10}>
            {message.time}{panel.seen && own && message.id === last.message.id ? " · Seen" : ""}
          </text>
        </g>
      ))}
    </svg>
  );
}
