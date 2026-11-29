import type { SyncStatus } from "@kakao-lists/domain";
import { useEffect, useState } from "react";
import { syncStatusLabel } from "./popupStatus";

interface PopupHeaderProps {
  status: SyncStatus;
  lastSyncedAt: string | null;
  message: string;
  accountOpen: boolean;
  onOpenAccount: () => void;
}

export function PopupHeader({
  status,
  lastSyncedAt,
  message,
  accountOpen,
  onOpenAccount,
}: PopupHeaderProps) {
  const [now, setNow] = useState(() => Date.now());
  const [showError, setShowError] = useState(false);
  const label = syncStatusLabel(status, lastSyncedAt, now);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  // A new sync starts fresh, and its time counts from now.
  useEffect(() => {
    if (status !== "error") setShowError(false);
    setNow(Date.now());
  }, [status]);

  return (
    <header className="popup-header">
      <div aria-live="polite" className="sync-status" role="status">
        {status === "error" ? (
          <button
            aria-expanded={showError}
            className="sync-status-error"
            onClick={() => setShowError(!showError)}
            type="button"
          >
            {label}
          </button>
        ) : (
          <span className={status === "syncing" ? "is-syncing" : undefined}>
            {label}
          </span>
        )}
      </div>
      <button
        aria-current={accountOpen ? "page" : undefined}
        aria-label="Account"
        className="icon-button"
        onClick={onOpenAccount}
        title="Account"
        type="button"
      >
        <AccountIcon />
      </button>
      {status === "error" && showError ? (
        <p className="sync-status-message">{message}</p>
      ) : null}
    </header>
  );
}

function AccountIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="18"
      viewBox="0 0 24 24"
      width="18"
    >
      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M4 20c1.4-3.5 4.4-5.2 8-5.2s6.6 1.7 8 5.2"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}
