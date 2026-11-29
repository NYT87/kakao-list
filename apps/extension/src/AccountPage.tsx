import type { CloudSession, SyncStatus } from "@kakao-lists/domain";
import { useEffect, useRef, useState } from "react";
import { BuildDetails } from "./BuildDetails";
import { StatusMessage } from "./PopupHeader";
import type { ThemePreference } from "./theme";

interface AccountPageProps {
  session: CloudSession;
  status: SyncStatus;
  message: string;
  lastSynced: string;
  serverVersion: number | null;
  themePreference: ThemePreference;
  onThemeChange: (preference: ThemePreference) => void;
  debugMode: boolean;
  onDebugModeChange: (enabled: boolean) => void;
  redirectUri: string;
  isBusy: boolean;
  onBack: () => void;
  onPullServerData: () => void;
  onClearLocalData: () => void;
  onSignOut: () => void;
}

export function AccountPage({
  session,
  status,
  message,
  lastSynced,
  serverVersion,
  themePreference,
  onThemeChange,
  debugMode,
  onDebugModeChange,
  redirectUri,
  isBusy,
  onBack,
  onPullServerData,
  onClearLocalData,
  onSignOut,
}: AccountPageProps) {
  const { nickname, profileImageUrl } = session.user;
  const [imageFailed, setImageFailed] = useState(false);
  // Only what happens after the page opens is news here.
  const [messageOnOpen] = useState(message);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);

  return (
    <>
      <div className="account-page-head">
        <button
          aria-label="Back"
          className="icon-button"
          onClick={onBack}
          title="Back"
          type="button"
        >
          <span aria-hidden="true">←</span>
        </button>
        <h2 ref={heading} tabIndex={-1}>
          Account
        </h2>
      </div>

      {message !== messageOnOpen ? (
        <StatusMessage message={message} status={status} />
      ) : null}

      <section className="mini-panel settings-panel">
        <div className="account-identity">
          {profileImageUrl && !imageFailed ? (
            <img
              alt=""
              className="account-avatar"
              onError={() => setImageFailed(true)}
              src={profileImageUrl}
            />
          ) : null}
          <div>
            <strong>{nickname ?? "Kakao account"}</strong>
            <span className="small-copy">Signed in with Kakao</span>
          </div>
        </div>

        <section className="options-panel-section">
          <div className="section-label">Sync</div>
          <ul className="compact-list meta">
            <li>
              <strong>Last synced</strong>
              <span>{lastSynced}</span>
            </li>
            <li>
              <strong>Server version</strong>
              <span>{serverVersion ?? "Unknown"}</span>
            </li>
          </ul>
          <button
            className="button"
            disabled={isBusy}
            onClick={onPullServerData}
            type="button"
          >
            Pull Server Data
          </button>
        </section>

        <section className="options-panel-section">
          <div className="section-label">Appearance</div>
          <fieldset className="segmented-control" aria-label="Theme preference">
            {(["system", "light", "dark"] as const).map((option) => (
              <button
                aria-pressed={themePreference === option}
                className={`segment${themePreference === option ? " is-active" : ""}`}
                key={option}
                onClick={() => onThemeChange(option)}
                type="button"
              >
                {option}
              </button>
            ))}
          </fieldset>
        </section>

        <section className="options-panel-section">
          <div className="section-label">Developer</div>
          <button
            aria-pressed={debugMode}
            className={`button toggle-button${debugMode ? " is-active" : ""}`}
            onClick={() => onDebugModeChange(!debugMode)}
            type="button"
          >
            {debugMode ? "Debug mode: on" : "Debug mode: off"}
          </button>
          <p className="small-copy">
            Shows ownership and payload debug cards in the place view.
          </p>
        </section>

        <section className="options-panel-section">
          <div className="section-label">Data on this device</div>
          <button
            className="button danger"
            disabled={isBusy}
            onClick={onClearLocalData}
            type="button"
          >
            Clear All Local Data
          </button>
          <p className="small-copy">
            Your lists stay on the server; this only clears this browser's copy.
          </p>
        </section>

        <BuildDetails />
      </section>

      {debugMode ? (
        <section className="mini-panel options-debug-card">
          <div className="section-label">Debug</div>
          <ul className="options-list">
            <li>Kakao user id: {session.user.id}</li>
            <li>
              Register this exact Kakao redirect URI in Kakao Developers:
              <code>{redirectUri || "Unavailable"}</code>
            </li>
            <li>
              If the URI keeps changing after reinstalling the unpacked
              extension, set
              <code>EXTENSION_PUBLIC_KEY</code> before building so the extension
              id stays fixed.
            </li>
          </ul>
        </section>
      ) : null}

      <div className="actions actions-stacked">
        <button
          className="button danger"
          disabled={isBusy}
          onClick={onSignOut}
          type="button"
        >
          Sign Out
        </button>
      </div>
    </>
  );
}
