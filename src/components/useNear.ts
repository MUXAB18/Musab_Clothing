"use client";
import { useEffect, useRef, useState } from "react";

/** True once the element is within a screen's reach. Holds back CSS background pictures, which have no loading="lazy". */
export function useNear<T extends Element>() {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, near] as const;
}
