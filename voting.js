export const voteKeys = ["A", "B", "C", "D"];

export function tallyVotes(votes) {
  const counts = { A: 0, B: 0, C: 0, D: 0 };
  for (const vote of Object.values(votes ?? {})) {
    if (Object.hasOwn(counts, vote)) counts[vote]++;
  }
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  const highest = Math.max(...Object.values(counts));
  const leaders = voteKeys.filter(key => counts[key] === highest);
  return { counts, total, winner: total && leaders.length === 1 ? leaders[0] : null };
}

export async function connectVoting() {
  const config = window.GAME2_FIREBASE_CONFIG;
  if (!config?.apiKey || !config?.databaseURL) throw new Error("Firebase 설정이 필요합니다.");

  const base = "https://www.gstatic.com/firebasejs/11.10.0/";
  const [appSdk, authSdk, dbSdk] = await Promise.all([
    import(base + "firebase-app.js"),
    import(base + "firebase-auth.js"),
    import(base + "firebase-database.js")
  ]);
  const app = appSdk.initializeApp(config);
  const auth = authSdk.getAuth(app);
  const db = dbSdk.getDatabase(app);
  const { user } = await authSdk.signInAnonymously(auth);
  const path = (...parts) => dbSdk.ref(db, parts.join("/"));
  const watch = (location, receive, fail) => dbSdk.onValue(location, snap => receive(snap.val()), fail);

  return {
    watchConnection: callback => watch(path(".info/connected"), callback),
    async createRoom() {
      const room = dbSdk.push(path("rooms"));
      await dbSdk.set(room, { owner: user.uid });
      return room.key;
    },
    watchAudience: (room, callback, fail) => watch(path("rooms", room, "audience"),
      members => callback(Object.keys(members ?? {}).length), fail),
    trackAudience(room, fail) {
      let generation = 0;
      watch(path(".info/connected"), async connected => {
        const current = ++generation;
        if (!connected) return;
        const connection = dbSdk.push(path("rooms", room, "audience", user.uid));
        try {
          // Register cleanup before advertising this connection.
          await dbSdk.onDisconnect(connection).remove();
          if (current !== generation) return;
          await dbSdk.set(connection, true);
          if (current !== generation) await dbSdk.remove(connection);
        } catch (error) {
          fail(error);
        }
      });
    },
    watchRoom: (room, callback, fail) => watch(path("rooms", room, "owner"), callback, fail),
    watchActive: (room, callback, fail) => watch(path("rooms", room, "active"), callback, fail),
    watchRound: (room, id, callback, fail) => watch(path("rooms", room, "rounds", id), callback, fail),
    openRound(room, round) {
      const id = dbSdk.push(path("rooms", room, "rounds")).key;
      const written = dbSdk.update(path("rooms", room), { active: id, ["rounds/" + id]: { ...round, open: true } });
      return { id, written };
    },
    discardRound: (room, id) => dbSdk.set(path("rooms", room, "rounds", id, "open"), false),
    async closeRound(room, id) {
      const result = await dbSdk.runTransaction(path("rooms", room, "rounds", id),
        round => round?.open ? { ...round, open: false } : undefined, { applyLocally: false });
      return result.committed ? tallyVotes(result.snapshot.val().votes) : null;
    },
    castVote: (room, id, choice) => dbSdk.set(path("rooms", room, "rounds", id, "votes", user.uid), choice),
    uid: user.uid
  };
}
