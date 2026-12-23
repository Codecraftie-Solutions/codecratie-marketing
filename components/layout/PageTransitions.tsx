"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";

type ViewTransition = { finished: Promise<void>; ready: Promise<void>; updateCallbackDone: Promise<void> };
type StartViewTransition = (update: () => Promise<void>) => ViewTransition;

/**
 * Cross-fades between pages, and lets a case study's picture glide from the
 * homepage card to its place on /work, using the browser's View Transitions
 * API. Browsers without it, and visitors who reduce motion, get a normal
 * navigation. Only plain left-clicks on links within the site are handled.
 */
export function PageTransitions() {
  const router = useRouter();
  const path = usePathname();
  const arrived = useRef<(() => void) | null>(null);

  // The new page has rendered: let the transition take its snapshot.
  useEffect(() => {
    arrived.current?.();
    arrived.current = null;
  }, [path]);

  useEffect(() => {
    const doc = document as Document & { startViewTransition?: StartViewTransition };
    if (!doc.startViewTransition) return;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!document.documentElement.classList.contains("motion")) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (url.pathname.startsWith("/api/")) return;

      e.preventDefault();
      const root = document.documentElement;
      root.classList.add("vt-nav");
      const href = url.pathname + url.search + url.hash;
      const t = doc.startViewTransition!(
        () =>
          new Promise<void>((resolve) => {
            // On a slow connection, stop waiting and let the page arrive without the animation.
            const timeout = setTimeout(() => {
              arrived.current = null;
              resolve();
            }, 1500);
            arrived.current = () => {
              clearTimeout(timeout);
              // Give the router a tick to scroll to the #anchor, and the moving
              // picture a moment to decode, before the new page is captured.
              // (Not requestAnimationFrame: rendering is paused until we resolve.)
              setTimeout(() => {
                const imgs = Array.from(document.querySelectorAll<HTMLImageElement>("[data-vt] img"));
                const ready = Promise.all(imgs.map((img) => img.decode().catch(() => {})));
                Promise.race([ready, new Promise((r) => setTimeout(r, 400))]).then(() => resolve());
              }, 0);
            };
            router.push(href);
          })
      );
      // A skipped animation is not an error: the navigation itself still happens.
      t.ready.catch(() => {});
      t.updateCallbackDone.catch(() => {});
      t.finished.catch(() => {}).finally(() => root.classList.remove("vt-nav"));
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
