import db from "#db/client";

import { createPlaylist } from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { createTrack } from "#db/queries/tracks";
import { createUser } from "#db/queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const user1 = await createUser("alice", "password123");
  const user2 = await createUser("bob", "password123");

  for (let i = 1; i <= 20; i++) {
    await createTrack("Track " + i, i * 50000);
  }

  const playlist1 = await createPlaylist(
    "Alice's Favorites",
    "Top hits for Alice",
    user1.id,
  );

  const playlist2 = await createPlaylist(
    "Bob's Chill Mix",
    "Relaxing tracks for Bob",
    user2.id,
  );

  for (let trackId = 1; trackId <= 5; trackId++) {
    await createPlaylistTrack(playlist1.id, trackId);
  }

  for (let trackId = 6; trackId <= 10; trackId++) {
    await createPlaylistTrack(playlist2.id, trackId);
  }
}
