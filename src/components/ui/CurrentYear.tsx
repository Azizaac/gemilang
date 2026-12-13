"use client";

import { useSyncExternalStore } from "react";

interface CurrentYearProps {
  fallbackYear?: number;
}

const emptySubscribe = () => () => {};

export function CurrentYear({ fallbackYear = 2026 }: CurrentYearProps) {
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => fallbackYear
  );

  return <span>{year}</span>;
}
