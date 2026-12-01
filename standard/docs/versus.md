# Native friendly Versus — 0.10.50 source adaptation

The captured client supplies the homepage button, animated logo, illustrated
instructions, private room, ban/blind-pick/Tactics draft, map reveal, invasion
engine, opponent HUD, clock and results. The adapter keeps those components
rather than replacing the simulation. Survival now sits inside Modes.

## Native session

Versus uses the existing LAN or configured Internet peer transport, an explicit
destination, and exactly two seats. Discovery is separate from co-op. Codes
remain four characters for LAN and six for Internet. Hosts can opt into Find
opponent; private rooms remain code-only.

Both native saves commit a ticket before the draft. The peer host coordinates
acceptance, up to two bans, blind picks, Tactics and the map. Opponent picks and
Tactics are withheld until reveal. After both engines load, the original client
uses the shared host clock and its 0.10.50 tournament Lab and lag-defeat rules.

Original peer calls use the authenticated native reliable data channel. The
renderer does not open WebRTC, fetch the website or receive ICE credentials.
The Worker handles admission/signaling, not gameplay. Existing TURN budgets
and voice-media policies are unchanged.

## Saves and limits

Friendly results are local and idempotent, with no solo rewards, PL, rank,
Battle Pass XP, honor or prizes, matching the original private-friendly rules.
A bounded local history supplies room scores. Both saved results are required
before the same-code room resets for a rematch. Unlaunched, cancelled drafts
release their tickets without progression.

This is friendly peer-hosted play, not server-authoritative ranked anti-cheat.
Host migration and process-death restoration of a live match are not claimed.
Keep both apps open; interrupted tickets are preserved for explicit recovery
or abandonment, not silently discarded.

## Local candidate status — December 1, 2026

After testing the matching Mac ARM and Android apps, the owner confirmed they
were working and approved committing, pushing and stable 1.5.0 publication.
The final release retains this tested gameplay; only the changelog release
label and clean committed-source provenance change during packaging.

The approved tablet-homepage and compact LAN/STUN/TURN layouts are packaged in
**1.5.0 build18**, game digest
`849a509151c6d0e0b1278d310e4582c74cc3ade85e180caafff9a1d6bb0fd32d`.
Its focused pass includes 103 app tests, 33 gateway tests, 39 Android JVM
tests, zero release-lint issues, and phone/tablet/desktop prepared-payload
layouts. Matching Mac ARM and signed Android files are in
`build/local-test-1.5.0-build18/`. The actual packaged Mac app booted and quit
cleanly using confirmed temporary application data.

The live gateway was deployed and admits both 1.5.0 payloads while retaining
the nine older identities. Two isolated native peers on one Mac passed Host,
Browse, Find, code Join, peer packets, prepared/start barrier and same-room
return through production signaling. STUN-only requested no TURN; a
fixture-only forced-relay check selected actual TURN on both peers. The
automatic usage-monitor hold was cleared only after fresh complete usage and
the existing service guards passed. Final live/pending leases were zero.
TURN cutoff, reservations and direct-only voice safeguards are unchanged.

The earlier original-engine LAN draft/gameplay/results and Expedition checks
remain build17 evidence (`0f5430b0…`), not execution of the build18 payload.
Physical Android, cross-device/different-network and full Internet gameplay
acceptance remain the user's device checks. No app release, tag, updater
change, installed-app replacement or real-save modification was performed.
