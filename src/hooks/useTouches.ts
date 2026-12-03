import { useState, type TouchEvent, type TouchList } from "react";

export interface TouchPoint {
  id: number;
  x: number;
  y: number;
}

interface UseTouchesOptions {
  onTouchStart?: (touches: TouchPoint[]) => void;
}

function toPoints(list: TouchList): TouchPoint[] {
  return Array.from(list, (touch) => ({
    id: touch.identifier,
    x: touch.clientX,
    y: touch.clientY,
  }));
}

export default function useTouches({ onTouchStart }: UseTouchesOptions = {}) {
  const [touches, setTouches] = useState<TouchPoint[]>([]);

  function sync(event: TouchEvent) {
    const next = toPoints(event.touches);
    setTouches(next);
    return next;
  }

  const handlers = {
    onTouchStart: (event: TouchEvent) => onTouchStart?.(sync(event)),
    onTouchMove: sync,
    onTouchEnd: sync,
    onTouchCancel: sync,
  };

  return { touches, handlers };
}
