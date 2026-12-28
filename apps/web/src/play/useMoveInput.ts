import type { Direction } from "@2048/core";
import { useEffect, type RefObject } from "react";

const KEYS: Record<string, Direction> = {
  ArrowLeft: "left",
  ArrowRight: "right",
  ArrowUp: "up",
  ArrowDown: "down",
  a: "left",
  d: "right",
  w: "up",
  s: "down",
};

const SWIPE_DISTANCE = 24;

/** Arrow keys and WASD anywhere, and swipes that start inside the area. */
export function useMoveInput(area: RefObject<HTMLElement | null>, onMove: (direction: Direction) => void): void {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const direction = KEYS[event.key];
      if (!direction) return;
      event.preventDefault();
      onMove(direction);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onMove]);

  useEffect(() => {
    const element = area.current;
    if (!element) return;
    let start: { id: number; x: number; y: number } | null = null;

    const onDown = (event: PointerEvent) => {
      if (event.isPrimary) start = { id: event.pointerId, x: event.clientX, y: event.clientY };
    };
    const onDrag = (event: PointerEvent) => {
      if (!start || event.pointerId !== start.id) return;
      const direction = swipeDirection(event.clientX - start.x, event.clientY - start.y);
      if (!direction) return;
      start = null; // One move per swipe.
      onMove(direction);
    };
    const onEnd = () => {
      start = null;
    };
    element.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onDrag);
    window.addEventListener("pointerup", onEnd);
    window.addEventListener("pointercancel", onEnd);
    return () => {
      element.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onDrag);
      window.removeEventListener("pointerup", onEnd);
      window.removeEventListener("pointercancel", onEnd);
    };
  }, [area, onMove]);
}

export function swipeDirection(x: number, y: number): Direction | null {
  if (Math.max(Math.abs(x), Math.abs(y)) < SWIPE_DISTANCE) return null;
  if (Math.abs(x) > Math.abs(y)) return x > 0 ? "right" : "left";
  return y > 0 ? "down" : "up";
}
