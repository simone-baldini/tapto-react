import type { Countdown } from "../../hooks/useChooser.ts";
import "./Finger.scss";

interface FingerProps {
  left: number;
  top: number;
  color: string;
  isChoosed: boolean;
  countdown: Countdown | null;
}

export default function Finger({ left, top, color, isChoosed, countdown }: FingerProps) {
  return (
    <div
      className={`finger ${isChoosed ? "active" : ""}`}
      style={
        {
          "--left": `${left}px`,
          "--top": `${top}px`,
          "--color": color,
        } as React.CSSProperties
      }
    >
      {countdown && (
        <svg
          key={countdown.key}
          className="finger__countdown"
          viewBox="0 0 100 100"
          aria-hidden="true"
          style={{ "--duration": `${countdown.durationMs}ms` } as React.CSSProperties}
        >
          <circle cx="50" cy="50" r="46" pathLength="100" />
        </svg>
      )}
    </div>
  );
}
