import assert from "node:assert/strict";
import { it } from "node:test";
import { popupGate, statusAnnouncement, syncStatusLabel } from "./popupStatus";

const session = {
  token: "token",
  user: { id: "demo-user" },
  expiresAt: new Date(Date.now() + 60_000).toISOString(),
};

it("shows only sign-in until there is a cloud session", () => {
  assert.equal(popupGate(null), "sign-in");
  assert.equal(popupGate(session), "app");
});

it("describes the sync status for the popup header", () => {
  const now = Date.parse("2026-11-29T12:00:00Z");
  const ago = (seconds: number) => new Date(now - seconds * 1000).toISOString();

  assert.equal(syncStatusLabel("syncing", ago(60), now), "Syncing…");
  assert.equal(syncStatusLabel("error", ago(60), now), "Sync failed");
  assert.equal(syncStatusLabel("ready", null, now), "Not synced yet");
  assert.equal(syncStatusLabel("idle", "broken", now), "Not synced yet");
  assert.equal(syncStatusLabel("ready", ago(20), now), "Synced just now");
  assert.equal(syncStatusLabel("ready", ago(60), now), "Synced 1 minute ago");
  assert.equal(
    syncStatusLabel("ready", ago(5 * 60), now),
    "Synced 5 minutes ago",
  );
  assert.equal(
    syncStatusLabel("ready", ago(3 * 3600), now),
    "Synced 3 hours ago",
  );
  assert.equal(
    syncStatusLabel("ready", ago(2 * 86400), now),
    "Synced 2 days ago",
  );
  // A clock behind the server's timestamp still reads as fresh.
  assert.equal(syncStatusLabel("ready", ago(-30), now), "Synced just now");
});

it("announces status changes, not the ticking clock or a quiet start", () => {
  assert.equal(statusAnnouncement("idle", "syncing"), "Syncing…");
  assert.equal(statusAnnouncement("syncing", "ready"), "Synced");
  assert.equal(statusAnnouncement("syncing", "error"), "Sync failed");
  assert.equal(statusAnnouncement("ready", "error"), "Sync failed");
  // Opening the popup with a live session is not news.
  assert.equal(statusAnnouncement("idle", "ready"), "");
  assert.equal(statusAnnouncement("ready", "ready"), "");
  assert.equal(statusAnnouncement("ready", "idle"), "");
});
