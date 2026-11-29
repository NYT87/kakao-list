# Extension popup: sign in first, a status header, and an account page

Status: agreed with the owner on 2026-11-29.

## Intent

The popup should feel simple for people who aren't technical. Until they're signed in with Kakao, the only thing the
popup does is ask them to sign in. Once they're signed in, they always see whether their lists are synced, and they
have one obvious place for their account.

## Behaviour

- **Signed out (no cloud session):**
  - The popup shows only the sign-in screen: the "Sign in with Kakao" button, plus "Use Mock Sign In" when mock auth
    is on.
  - It doesn't read the active tab, detect Kakao Map pages, sync, pull, or show settings.
  - A sign-in error shows on that screen.
- **Signed in, the header on every view:**
  - **Left:** the sync status, live (`role="status"`, polite):
    - "Syncing…" while a sync, pull, import or note save runs;
    - "Synced ‹time› ago" (or "Not synced yet");
    - "Sync failed", which opens the message.
  - **Right:** an account icon button, labelled "Account".
- **The account page**, a view of its own in the popup, opened from the icon, with a back arrow to the main view:
  - who is signed in: the Kakao nickname and profile picture, when the session has them;
  - last synced and the server version;
  - the theme preference;
  - debug mode;
  - Clear local data;
  - build details;
  - **Sign out**, last. It asks for confirmation when there are unsaved note drafts.
  - It replaces the old settings view and the settings gear: one place for the account and its options.

## Not changing

The lists, place view, notes, import and sync logic. The options page (`options.html`). The sign-in flow itself.
