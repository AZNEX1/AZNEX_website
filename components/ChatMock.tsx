// A sample WhatsApp-style booking chat. Fictional clinic, doctor and times.
import { Caption } from "./ui";

const MESSAGES: { from: "patient" | "ai"; text: string; time: string }[] = [
  { from: "patient", text: "Hi, can I book a skin check this week?", time: "09:12" },
  { from: "ai", text: "Of course. Dr. Mariam can see you on Tuesday at 10:00 or Wednesday at 16:30. Which suits you?", time: "09:12" },
  { from: "patient", text: "Tuesday at 10, please.", time: "09:13" },
  { from: "ai", text: "Your appointment with Dr. Mariam is booked for Tuesday at 10:00. Reply here if you need to change it.", time: "09:13" },
];

export default function ChatMock() {
  return (
    <figure data-mockup className="w-full max-w-[400px] overflow-hidden rounded-[28px] border border-white/15 bg-[#0b1f33] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
      <div className="flex items-center gap-3 bg-[#0e2a40] px-4 py-3">
        <span className="grid size-9 place-items-center rounded-full bg-white/10 text-xs font-medium text-white" aria-hidden="true">
          CR
        </span>
        <span className="flex flex-col">
          <span className="text-sm font-medium text-white">Clinic reception</span>
          <span className="text-xs text-white/70">WhatsApp Business</span>
        </span>
      </div>
      <ol className="flex flex-col gap-2 px-3 py-4">
        {MESSAGES.map((m, i) => (
          <li
            key={i}
            data-reveal="up"
            style={{ "--d": `${i * 280}ms` } as React.CSSProperties}
            className={`max-w-[85%] rounded-2xl px-3 py-2 text-[14px] leading-snug ${
              m.from === "patient" ? "self-end rounded-br-sm bg-[#d9fdd3] text-[#0b1f33]" : "self-start rounded-bl-sm bg-white text-[#0b1f33]"
            }`}
          >
            <span className="sr-only">{m.from === "patient" ? "Patient: " : "AI receptionist: "}</span>
            {m.text}
            <span className="ml-2 align-bottom text-[11px] text-[#4b5a66]">{m.time}</span>
          </li>
        ))}
      </ol>
      <figcaption className="border-t border-white/10 px-4 py-3">
        <Caption dark />
      </figcaption>
    </figure>
  );
}
