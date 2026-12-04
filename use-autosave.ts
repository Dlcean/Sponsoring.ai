"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type SaveStatus = "idle" | "pending" | "saving" | "saved" | "error";

/**
 * Sauvegarde automatique avec debounce.
 * `save` est appelé avec la dernière valeur, au plus une requête à la fois.
 */
export function useAutosave<T>(value: T, save: (v: T) => Promise<void>, { delay = 800, enabled = true } = {}) {
  const [status, setStatus] = useState<SaveStatus>("idle");
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);
  const saveRef = useRef(save);
  const latest = useRef(value);
  const inFlight = useRef<Promise<void> | null>(null);
  const dirty = useRef(false);
  const first = useRef(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  saveRef.current = save;
  latest.current = value;

  const flush = useCallback(async () => {
    if (timer.current) clearTimeout(timer.current);
    if (!dirty.current) return;
    if (inFlight.current) await inFlight.current;
    dirty.current = false;
    setStatus("saving");
    const p = saveRef
      .current(latest.current)
      .then(() => {
        setLastSavedAt(new Date());
        setStatus(dirty.current ? "pending" : "saved");
      })
      .catch((e) => {
        console.error("[autosave]", e);
        dirty.current = true;
        setStatus("error");
      })
      .finally(() => {
        inFlight.current = null;
      });
    inFlight.current = p;
    await p;
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!enabled) return;
    dirty.current = true;
    setStatus("pending");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(flush, delay);
  }, [value, delay, enabled, flush]);

  // Avertir si l'utilisateur quitte avec des modifications non enregistrées
  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (dirty.current || inFlight.current) {
        void flush();
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [flush]);

  return { status, lastSavedAt, flush };
}
