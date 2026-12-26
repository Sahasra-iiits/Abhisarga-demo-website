"use client";

import { useEffect, useState } from "react";
import { GlobalPhoenixLoader } from "@/components/GlobalPhoenixLoader";

/**
 * Next.js App Router loading boundary.
 * Only displays the full-screen Phoenix loader if route loading exceeds 2 seconds.
 */
export default function Loading() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 2000);
    return () => clearTimeout(t);
  }, []);

  return <GlobalPhoenixLoader visible={show} progress={58} message="Developing the film..." />;
}
