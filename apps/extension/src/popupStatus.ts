import type { CloudSession, SyncStatus } from "@kakao-lists/domain";

/** Until someone signs in with Kakao, the popup only asks them to sign in. */
export function popupGate(session: CloudSession | null): "sign-in" | "app" {
  return session ? "app" : "sign-in";
}

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
];
const relative = new Intl.RelativeTimeFormat("en", { numeric: "always" });

/** The sync status shown on the left of the popup header. */
export function syncStatusLabel(
  status: SyncStatus,
  lastSyncedAt: string | null,
  now: number,
): string {
  if (status === "syncing") return "Syncing…";
  if (status === "error") return "Sync failed";
  const syncedAt = lastSyncedAt ? Date.parse(lastSyncedAt) : Number.NaN;
  if (!Number.isFinite(syncedAt)) return "Not synced yet";
  const seconds = Math.max(0, (now - syncedAt) / 1000);
  for (const [unit, size] of UNITS)
    if (seconds >= size)
      return `Synced ${relative.format(-Math.floor(seconds / size), unit)}`;
  return "Synced just now";
}

/** What the header's live region says when the status changes from `previous` to `next`. */
export function statusAnnouncement(
  previous: SyncStatus,
  next: SyncStatus,
): string {
  if (next === "syncing") return "Syncing…";
  if (next === "error") return "Sync failed";
  return next === "ready" && previous === "syncing" ? "Synced" : "";
}
