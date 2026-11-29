import type { SyncStatus } from "@kakao-lists/domain";
import { type RefObject, useEffect, useRef, useState } from "react";
import { statusAnnouncement, syncStatusLabel } from "./popupStatus";

interface PopupHeaderProps {
  status: SyncStatus;
  lastSyncedAt: string | null;
  message: string;
  accountOpen: boolean;
  accountButtonRef: RefObject<HTMLButtonElement | null>;
  onOpenAccount: () => void;
}

export function PopupHeader({
  status,
  lastSyncedAt,
  message,
  accountOpen,
  accountButtonRef,
  onOpenAccount,
}: PopupHeaderProps) {
  const [now, setNow] = useState(() => Date.now());
  const [showError, setShowError] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const previousStatus = useRef(status);
  const label = syncStatusLabel(status, lastSyncedAt, now);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  // A new sync starts fresh, and its time counts from now. Only the change
  // is announced, so the ticking "Synced … ago" stays quiet.
  useEffect(() => {
    if (status !== "error") setShowError(false);
    setNow(Date.now());
    setAnnouncement(statusAnnouncement(previousStatus.current, status));
    previousStatus.current = status;
  }, [status]);

  return (
    <>
      <header className="popup-header">
        <div className="sync-status">
          {status === "error" ? (
            <button
              aria-controls="sync-status-message"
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
          <span aria-live="polite" className="visually-hidden" role="status">
            {announcement}
          </span>
        </div>
        <button
          aria-current={accountOpen ? "page" : undefined}
          aria-label="Account"
          className="icon-button"
          onClick={onOpenAccount}
          ref={accountButtonRef}
          title="Account"
          type="button"
        >
          <AccountIcon />
        </button>
      </header>
      {/* In normal flow under the fixed header, so a long message pushes the content down. */}
      <p
        className="mini-panel sync-status-message"
        hidden={status !== "error" || !showError}
        id="sync-status-message"
      >
        {message}
      </p>
    </>
  );
}

/**
 * The latest action's message. Errors are announced by the header, so an
 * error message is shown here without being announced a second time.
 */
export function StatusMessage({
  status,
  message,
}: {
  status: SyncStatus;
  message: string;
}) {
  return status === "error" ? (
    <p className="small-copy" key="error">
      {message}
    </p>
  ) : (
    <p aria-live="polite" className="small-copy" key="status" role="status">
      {message}
    </p>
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
