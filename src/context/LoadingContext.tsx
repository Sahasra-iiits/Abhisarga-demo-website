"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { GlobalPhoenixLoader, type LoaderTone } from "@/components/GlobalPhoenixLoader";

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

const ROUTE_LABELS: Record<string, string> = {
  "/": "Returning to the theatre...",
  "/events": "Rolling the events filmstrip...",
  "/sponsors": "Cueing our partners...",
  "/archive": "Unlocking the film vault...",
  "/merchandise": "Opening the merch studio...",
  "/hackathon": "Opening the hackathon arena...",
  "/members": "Loading cast & crew credits...",
  "/faq": "Flipping to the script notes...",
  "/contact": "Connecting to the box office...",
};

const ROUTE_TONES: Record<string, LoaderTone> = {
  "/archive": "sepia",
};

/**
 * Global Phoenix Loader Manager:
 * 1. Displays the destination-tinted 35mm Phoenix leader on route changes
 *    (except initial `/` mount where the interactive Torch & Camera intro plays first).
 * 2. Also exposes startLoading / setProgress / stopLoading for async data operations.
 */
export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prevPathRef = useRef<string | null>(null);

  const [visible, setVisible] = useState(false);
  const [progress, setProgressState] = useState(0);
  const [message, setMessage] = useState(STATUS_MESSAGES[0]);
  const [tone, setTone] = useState<LoaderTone>("burgundy");

  const activeCountRef = useRef(0);
  const delayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const routeTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearAsyncTimers = () => {
    if (delayTimerRef.current) clearTimeout(delayTimerRef.current);
    if (progTimerRef.current) clearInterval(progTimerRef.current);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    delayTimerRef.current = null;
    progTimerRef.current = null;
    hideTimerRef.current = null;
  };

  const clearRouteTimers = () => {
    routeTimersRef.current.forEach(clearTimeout);
    routeTimersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearAsyncTimers();
      clearRouteTimers();
    };
  }, []);

  // Show the animated flying Phoenix loader briefly on route/path changes (snappy ~480ms so navigation stays fast)
  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    clearRouteTimers();
    setMessage(ROUTE_LABELS[pathname] ?? "Developing the film...");
    setTone(ROUTE_TONES[pathname] ?? "burgundy");
    setProgressState(42);
    setVisible(true);

    routeTimersRef.current = [
      setTimeout(() => setProgressState(84), 120),
      setTimeout(() => setProgressState(100), 230),
      setTimeout(() => {
        setVisible(false);
        setProgressState(0);
      }, 380),
    ];
  }, [pathname]);

  const startLoading = useCallback((customMsg?: string) => {
    activeCountRef.current += 1;
    if (activeCountRef.current > 1) return;

    clearAsyncTimers();
    setMessage(customMsg ?? STATUS_MESSAGES[0]);
    setProgressState(0);

    delayTimerRef.current = setTimeout(() => {
      if (activeCountRef.current <= 0) return;
      setVisible(true);
      setProgressState(15);

      progTimerRef.current = setInterval(() => {
        setProgressState((p) => (p < 92 ? Math.min(92, p + Math.max(2, (92 - p) * 0.1)) : p));
      }, 220);
    }, 600);
  }, []);

  const setProgress = useCallback((value: number) => {
    setProgressState(Math.max(0, Math.min(99, value)));
  }, []);

  const stopLoading = useCallback(() => {
    activeCountRef.current = Math.max(0, activeCountRef.current - 1);
    if (activeCountRef.current > 0) return;

    clearAsyncTimers();
    if (visible) {
      setProgressState(100);
      hideTimerRef.current = setTimeout(() => {
        setVisible(false);
        setProgressState(0);
      }, 320);
    } else {
      setVisible(false);
      setProgressState(0);
    }
  }, [visible]);

  return (
    <LoadingContext.Provider value={{ startLoading, setProgress, stopLoading }}>
      {children}
      <GlobalPhoenixLoader visible={visible} progress={progress} message={message} tone={tone} />
    </LoadingContext.Provider>
  );
}
