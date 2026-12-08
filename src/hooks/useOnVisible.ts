import { useCallback, useRef } from "react";

/** Returns a ref callback that calls `onVisible` whenever the element enters the viewport. */
export function useOnVisible(onVisible: () => void) {
  const observer = useRef<IntersectionObserver | null>(null);

  return useCallback(
    (node: HTMLElement | null) => {
      observer.current?.disconnect();
      if (!node) return;
      observer.current = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) onVisible();
      });
      observer.current.observe(node);
    },
    [onVisible],
  );
}
