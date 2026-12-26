"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { GlobalPhoenixLoader } from "@/components/GlobalPhoenixLoader";

interface LoadingContextValue {
  startLoading: (message?: string) => void;
  setProgress: (value: number) => void;
  stopLoading: () => void;
}

const LoadingContext = createContext<LoadingContextValue>({
  startLoading: () => {},
  setProgress: () => {},
  stopLoading: () => {},
});

export const useGlobalLoading = () => useContext(LoadingContext);

const STATUS_MESSAGES = [
  "Preparing the scene...",
  "Setting the stage...",
  "Developing the film...",
  "Almost ready...",
];

/**
 * Smart global loading manager enforcing the 2-second rule:
 * - Operations completing within 2s NEVER flash the full-screen loader.
 * - Operations exceeding 2s smoothly fade in the animated Phoenix loader.
 * - Progress animates smoothly below 100% until stopLoading() completes it to 100%.
 */
export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgressState] = useState(0);
  const [message, setMessage] = useState(STATUS_MESSAGES[0]);

  const activeCountRef = useRef(0);
  const delayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const msgTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (delayTimerRef.current) clearTimeout(delayTimerRef.current);
    if (progTimerRef.current) clearInterval(progTimerRef.current);
    if (msgTimerRef.current) clearInterval(msgTimerRef.current);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    delayTimerRef.current = null;
    progTimerRef.current = null;
    msgTimerRef.current = null;
    hideTimerRef.current = null;
  };

  useEffect(() => () => clearTimers(), []);

  const startLoading = useCallback((customMsg?: string) => {
    activeCountRef.current += 1;
    if (activeCountRef.current > 1) return; // Prevent overlapping loaders

    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }

    setMessage(customMsg ?? STATUS_MESSAGES[0]);
    setProgressState(0);

    // Wait 2000ms before showing the loader so fast actions stay instantaneous
    delayTimerRef.current = setTimeout(() => {
      if (activeCountRef.current <= 0) return;
      setVisible(true);
      setProgressState(12);

      // Estimated progress capped at 92% until completion is explicitly signalled
      progTimerRef.current = setInterval(() => {
        setProgressState((p) => (p < 92 ? Math.min(92, p + Math.max(1, (92 - p) * 0.08)) : p));
      }, 260);

      let i = 0;
      msgTimerRef.current = setInterval(() => {
        i = (i + 1) % STATUS_MESSAGES.length;
        if (!customMsg) setMessage(STATUS_MESSAGES[i]);
      }, 1800);
    }, 2000);
  }, []);

  const setProgress = useCallback((value: number) => {
    setProgressState(Math.max(0, Math.min(99, value)));
  }, []);

  const stopLoading = useCallback(() => {
    activeCountRef.current = Math.max(0, activeCountRef.current - 1);
    if (activeCountRef.current > 0) return;

    if (delayTimerRef.current) {
      clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }
    if (progTimerRef.current) clearInterval(progTimerRef.current);
    if (msgTimerRef.current) clearInterval(msgTimerRef.current);

    if (visible) {
      setProgressState(100);
      hideTimerRef.current = setTimeout(() => {
        setVisible(false);
        setProgressState(0);
      }, 360);
    } else {
      setVisible(false);
      setProgressState(0);
    }
  }, [visible]);

  return (
    <LoadingContext.Provider value={{ startLoading, setProgress, stopLoading }}>
      {children}
      <GlobalPhoenixLoader visible={visible} progress={progress} message={message} />
    </LoadingContext.Provider>
  );
}
