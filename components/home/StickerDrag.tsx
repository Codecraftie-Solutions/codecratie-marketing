"use client";

import { useEffect, useRef } from "react";

/**
 * Lets the stickers on a hero card be picked up with a mouse or pen, thrown
 * about, and spring back home when let go. A press that barely moves is
 * still a click, so each sticker still opens its case study; after a real
 * drag the click is swallowed. Touch is left alone, so a finger on a
 * sticker still scrolls the page, and the links work by keyboard as before.
 */
export function StickerDrag({ stay = false }: { stay?: boolean } = {}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const card = ref.current?.closest<HTMLElement>(".ph-card, [data-drag-area]");
    if (!card) return;
    let active: { el: HTMLElement; id: number; x: number; y: number; ox: number; oy: number; lastX: number; moved: boolean } | null = null;
    let top = 10;
    let swallowClick = false;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      const el = (e.target as Element).closest<HTMLElement>(".ph-stickers .ph-sticker");
      if (!el || !card.contains(el)) return;
      // With `stay`, each sticker remembers where it was last dropped.
      const ox = stay ? Number(el.dataset.ox ?? 0) : 0;
      const oy = stay ? Number(el.dataset.oy ?? 0) : 0;
      active = { el, id: e.pointerId, x: e.clientX, y: e.clientY, ox, oy, lastX: e.clientX, moved: false };
      swallowClick = false;
    };
    const onMove = (e: PointerEvent) => {
      if (!active || e.pointerId !== active.id) return;
      const dx = e.clientX - active.x;
      const dy = e.clientY - active.y;
      if (!active.moved && Math.hypot(dx, dy) < 6) return;
      if (!active.moved) {
        active.moved = true;
        active.el.classList.add("dragging");
        active.el.setPointerCapture(e.pointerId);
      }
      // Lean into the direction of travel, like a card held at the top.
      const lean = Math.max(-14, Math.min(14, (e.clientX - active.lastX) * 0.9));
      active.lastX = e.clientX;
      active.el.style.setProperty("--dx", `${active.ox + dx}px`);
      active.el.style.setProperty("--dy", `${active.oy + dy}px`);
      active.el.style.setProperty("--lean", `${lean}deg`);
    };
    const onUp = (e: PointerEvent) => {
      if (!active || e.pointerId !== active.id) return;
      const { el, moved, ox, oy, x, y } = active;
      active = null;
      if (!moved) return;
      swallowClick = true;
      card.classList.add("dragged");
      el.classList.remove("dragging");
      if (stay) {
        // Leave it where it was dropped, on top of the others.
        el.dataset.ox = String(ox + e.clientX - x);
        el.dataset.oy = String(oy + e.clientY - y);
        el.style.setProperty("--lean", "0deg");
        el.style.zIndex = String(++top);
        return;
      }
      el.classList.add("springing");
      el.style.setProperty("--dx", "0px");
      el.style.setProperty("--dy", "0px");
      el.style.setProperty("--lean", "0deg");
      window.setTimeout(() => el.classList.remove("springing"), 900);
    };
    const onClick = (e: MouseEvent) => {
      if (swallowClick && (e.target as Element).closest(".ph-stickers")) {
        e.preventDefault();
        e.stopPropagation();
        swallowClick = false;
      }
    };
    const onDragStart = (e: DragEvent) => {
      if ((e.target as Element).closest?.(".ph-stickers")) e.preventDefault();
    };

    card.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    // On window, so it runs before the page-transition click handler on document.
    window.addEventListener("click", onClick, true);
    card.addEventListener("dragstart", onDragStart);
    card.classList.add("can-drag");
    return () => {
      card.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("click", onClick, true);
      card.removeEventListener("dragstart", onDragStart);
      card.classList.remove("can-drag");
    };
  }, [stay]);

  return <span ref={ref} hidden />;
}
