"use client";
import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" });

export default function StatusChip() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 text-xs">
      <span className="h-2 w-2 rounded-full bg-str motion-safe:animate-pulse" />
      Open to frontend roles and freelance work
      {time && <span className="font-mono text-mute">{time} IST</span>}
    </span>
  );
}
