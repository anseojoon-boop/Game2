import { connectVoting, voteKeys } from "./voting.js";

const room = new URLSearchParams(location.search).get("room");
const el = id => document.getElementById(id);
const status = el("ballot-status");

async function join() {
  const api = await connectVoting();
  let connected = false;
  let exists;
  let tracking = false;
  let roundId;
  let round;
  let unwatch;
  let pending = false;
  let error = "";

  function render() {
    const choices = el("ballot-choices");
    choices.replaceChildren();
    el("ballot-scene").textContent = round?.scene ?? "투표방";
    el("ballot-question").textContent = round?.question ?? "";
    if (round?.open) {
      for (const key of voteKeys) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = key + " · " + round.choices[key];
        button.disabled = !connected || pending;
        button.setAttribute("aria-pressed", String(round.votes?.[api.uid] === key));
        button.addEventListener("click", () => cast(key));
        choices.append(button);
      }
    }
    const selected = round?.votes?.[api.uid];
    if (error) status.textContent = error;
    else if (!connected) status.textContent = "서버 연결을 기다리는 중입니다.";
    else if (exists === false) status.textContent = "투표방을 찾을 수 없습니다. QR 코드를 확인해 주세요.";
    else if (pending) status.textContent = "투표를 보내는 중입니다…";
    else if (round?.open && selected) status.textContent = selected + "에 투표했습니다. 마감 전까지 변경할 수 있습니다.";
    else if (round?.open) status.textContent = "선택지를 하나 누르세요.";
    else if (round) status.textContent = "투표가 마감됐습니다. 이 화면에서 다음 투표를 기다려 주세요.";
    else status.textContent = "아직 열린 투표가 없습니다. 이 화면에서 기다려 주세요.";
  }

  async function cast(key) {
    if (!round?.open || !connected || pending) return;
    const current = roundId;
    pending = true;
    error = "";
    render();
    try {
      await api.castVote(room, current, key);
    } catch {
      if (current === roundId) error = "투표를 보내지 못했습니다. 연결 상태와 마감 여부를 확인해 주세요.";
    } finally {
      if (current === roundId) {
        pending = false;
        render();
      }
    }
  }

  function failed() {
    error = "투표방을 읽지 못했습니다. 링크와 Firebase 설정을 확인해 주세요.";
    render();
  }

  api.watchConnection(value => {
    connected = value === true;
    render();
  });
  api.watchRoom(room, owner => {
    exists = Boolean(owner);
    if (exists && !tracking) {
      tracking = true;
      api.trackAudience(room, error => console.warn("관객 접속 인원 등록 실패", error));
    }
    render();
  }, failed);
  api.watchActive(room, id => {
    unwatch?.();
    roundId = id;
    round = null;
    pending = false;
    error = "";
    if (id) unwatch = api.watchRound(room, id, value => {
      if (roundId !== id) return;
      round = value;
      if (!round?.open) error = "";
      render();
    }, failed);
    render();
  }, failed);
}

if (!/^[A-Za-z0-9_-]{20}$/.test(room ?? "")) {
  status.textContent = "발표 화면의 QR 코드나 투표방 링크로 입장해 주세요.";
} else if (!window.GAME2_FIREBASE_CONFIG) {
  status.textContent = "Firebase 설정 전에는 관객 투표를 사용할 수 없습니다.";
} else {
  join().catch(error => {
    console.warn("투표방 연결 실패", error);
    status.textContent = "투표방에 연결하지 못했습니다. 인터넷 연결과 Firebase 설정을 확인해 주세요.";
  });
}
