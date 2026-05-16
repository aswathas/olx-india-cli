"use client";

import { useSyncExternalStore } from "react";

function getSnapshot() {
  return "client";
}

function getServerSnapshot() {
  return "server";
}

function subscribe() {
  return () => {};
}

export function useMounted() {
  const result = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return result === "client";
}
