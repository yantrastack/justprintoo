import type { TouchEvent } from "react";

/** Touch handlers calling `go(1)` on a left swipe and `go(-1)` on a right swipe. */
export function swipeHandlers(go: (step: 1 | -1) => void) {
  let startX = 0;
  return {
    onTouchStart: (e: TouchEvent) => {
      startX = e.touches[0].clientX;
    },
    onTouchEnd: (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    },
  };
}
