# Co-op trainer appearance

The regular room and Expedition team seats use the captured game's original
framed-avatar renderer and localized title formatter. Every trainer has the
`[OFF]` display tag. Equipped Pokémon looks are projected from the same selected
skin codes used by the original game.

Only `avatar`, `frame`, `title` and selected `skins` cross room signaling.
No balance, unlocked-cosmetic inventory, trainer-card statistics, cloud account,
save path or credentials are shared. These are peer-reported display choices,
not a server ownership attestation and never a grant of progress.

Desktop and Android derive the public selection from the native save when
hosting/joining. After a successful appearance preference save, a fixed
`room-appearance` operation re-reads that save natively; renderer-supplied
appearance data is ignored. A cosmetic refresh does not reset Ready or change
the selected map, team, room identity or run.

LAN uses its authenticated room channel. Internet rooms need the matching
gateway source, which advertises `appearanceProtocol: 1`. Without that
capability the new refresh action is not sent, so an older service cannot
disconnect the room for an unknown cosmetic message. Production deployment
and new game-digest admission are separate from this source change.

The source-only preview supports `appearance-preview&room-preview` and
`appearance-preview&expedition-preview`. The sample cosmetics and names exist
only in the preview's in-memory fixture. Obtain screenshot approval before the
focused tests or installer builds.
