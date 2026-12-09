"use client";

import { MotionConfig } from "framer-motion";

/** Honour the OS reduced-motion setting for every framer-motion animation: fades only, no sliding or scaling. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
