# RuangTenang Security Specification (Phase 0)

## Data Invariants
1. Every `/users/{userId}` document contains PII (`email`, `fullName`) and is strictly readable/writable only by the verified owner (`request.auth.uid == userId && request.auth.token.email_verified == true`). No blanket `list` is allowed on `/users`.
2. Every `/users/{userId}/sessions/{sessionId}` document cannot exist without a valid parent `/users/{userId}` document, must match `userId == request.auth.uid`, and cannot bypass state transitions (`cancelled` is terminal; `completed` cannot revert to `upcoming`, only accepting `ratingGiven` and `feedbackText`).
3. Every `/users/{userId}/sessions/{sessionId}/messages/{messageId}` document must belong to an existing parent session owned by `request.auth.uid`.
4. All `createdAt` and `updatedAt` timestamps must strictly equal `request.time`. All strings and arrays have bounded lengths (`topics.size() <= 10`, `favorites.size() <= 20`, `text.size() <= 2000`).

## Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated read/write to `/users/uid1`.
2. Unverified email (`email_verified: false`) attempting `create` on `/users/uid1`.
3. Cross-user read: `uid2` attempting `get` on `/users/uid1`.
4. Cross-user list: `uid2` attempting `list` on `/users/uid1/sessions`.
5. Shadow field injection (`isAdmin: true`) on `/users/uid1` create or update.
6. Identity spoofing: `uid1` writing a session with `userId: "uid2"`.
7. Path poisoning: document ID containing invalid characters or >128 bytes (`../evil`).
8. Client-spoofed timestamp: `createdAt` set to past/future client Date instead of `request.time`.
9. Oversized array / DoW attack: `topics` with 50 items or `text` > 2000 chars.
10. Terminal state bypass: updating a `cancelled` session back to `upcoming`.
11. Completed session tampering: modifying `totalPaid` or `status` of a `completed` session.
12. Orphaned message creation: writing to `/users/uid1/sessions/nonexistent/messages/m1`.
