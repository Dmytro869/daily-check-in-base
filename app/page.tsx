"use client";
import { useEffect, useMemo, useState } from "react";
import { useMiniApp } from "./providers/MiniAppProvider";
import { farcasterConfig } from "../farcaster.config";
import styles from "./page.module.css";

const STORAGE_PREFIX = "daily-check-in";

const getTodayKey = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = `${now.getMonth() + 1}`.padStart(2, "0");
  const day = `${now.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatReadableDate = () =>
  new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const getStorageKey = (fid?: number) =>
  `${STORAGE_PREFIX}:${fid ?? "anon"}`;

export default function Home() {
  const { context, isReady } = useMiniApp();
  const [history, setHistory] = useState<string[]>([]);
  const [statusMessage, setStatusMessage] = useState("");
  const todayKey = useMemo(() => getTodayKey(), []);
  const storageFid = isReady ? context?.user?.fid : undefined;

  useEffect(() => {
    const storageKey = getStorageKey(storageFid);
    try {
      const raw = localStorage.getItem(storageKey);
      const parsed = raw ? (JSON.parse(raw) as string[]) : [];
      const nextHistory = Array.isArray(parsed) ? parsed : [];
      setHistory(nextHistory);
      if (nextHistory.includes(todayKey)) {
        setStatusMessage("You already checked in today");
      } else {
        setStatusMessage("");
      }
    } catch {
      setHistory([]);
      setStatusMessage("");
    }
  }, [storageFid, todayKey]);

  const isCheckedToday = history.includes(todayKey);
  const displayName = context?.user?.displayName || "there";

  const handleCheckIn = () => {
    if (isCheckedToday) {
      setStatusMessage("You already checked in today");
      return;
    }

    const nextHistory = [...history, todayKey].sort();
    const storageKey = getStorageKey(storageFid);
    localStorage.setItem(storageKey, JSON.stringify(nextHistory));
    setHistory(nextHistory);
    setStatusMessage("Checked in! See you tomorrow.");
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <p className={styles.kicker}>{farcasterConfig.miniapp.name}</p>
        <h1 className={styles.title}>Daily Check-In</h1>
        <p className={styles.subtitle}>Hey {displayName}, keep your daily streak alive.</p>

        <div className={styles.dateRow}>
          <span className={styles.label}>Today</span>
          <span className={styles.date}>{formatReadableDate()}</span>
        </div>

        <button
          className={styles.checkInButton}
          type="button"
          onClick={handleCheckIn}
          disabled={isCheckedToday}
        >
          {isCheckedToday ? "Checked In" : "Check-In"}
        </button>

        <p className={styles.status}>
          {isCheckedToday ? "You already checked in today" : statusMessage || " "}
        </p>

        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Total days</span>
            <span className={styles.statValue}>{history.length}</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Latest</span>
            <span className={styles.statValue}>
              {history.length > 0 ? history[history.length - 1] : "—"}
            </span>
          </div>
        </div>

        <div className={styles.history}>
          <span className={styles.label}>History</span>
          <div className={styles.historyList}>
            {history.length === 0
              ? "No check-ins yet."
              : history.slice(-7).map((date) => (
                  <span key={date} className={styles.historyItem}>
                    {date}
                  </span>
                ))}
          </div>
        </div>
      </div>
    </div>
  );
}
