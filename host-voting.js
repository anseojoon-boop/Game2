import { connectVoting, tallyVotes, voteKeys } from "./voting.js";

export function setupHostVoting(applyChoice) {
  const el = id => document.getElementById(id);
  const panel = el("vote-panel");
  const scene = panel.parentElement;
  const count = el("audience-count");
  const roomError = el("vote-room-error");
  const invite = el("vote-invite");
  const actions = el("vote-actions");
  const create = el("vote-room-button");
  const close = el("vote-close");
  const manualButton = el("vote-manual");
  const status = el("vote-status");

  let driver;
  let room;
  let connected = false;
  let audience;
  let question;
  let round;
  let unwatch;
  let manual = false;
  let closing = false;
  let message = "";
  let totals = tallyVotes();

  function refresh() {
    count.hidden = !room;
    if (room) {
      count.textContent = !connected ? "접속 인원 연결 대기 중"
        : audience === undefined ? "접속 인원 확인 중" : "현재 접속 " + audience + "명";
    }
    const visible = Boolean(question && room);
    actions.hidden = !visible;
    close.disabled = !connected || !round?.ready || manual || closing;
    manualButton.disabled = manual;
    status.textContent = visible
      ? message || (connected ? "관객 투표 · " + totals.total + "표" : "연결이 끊겼습니다. 선택지를 직접 누를 수 있습니다.")
      : "";
    el("choices").querySelectorAll("[data-choice]").forEach(button => {
      button.disabled = visible && connected && !manual;
      const share = button.querySelector(".vote-share");
      const percent = totals.total ? Math.round(totals.counts[button.dataset.choice] / totals.total * 100) : 0;
      share.textContent = visible ? percent + "%" : "";
    });
  }

  function open() {
    if (!question || !room || !connected || round || manual) return;
    const pending = driver.openRound(room, question);
    const current = { id: pending.id, ready: false };
    round = current;
    unwatch = driver.watchRound(room, current.id, snapshot => {
      if (round !== current) return;
      totals = tallyVotes(snapshot?.votes);
      refresh();
    }, () => {
      if (round === current) useManual("투표를 읽지 못했습니다. 선택지를 직접 누르세요.");
    });
    pending.written.then(() => {
      if (round !== current) return;
      current.ready = true;
      refresh();
    }).catch(() => {
      if (round === current) useManual("투표를 열지 못했습니다. 선택지를 직접 누르세요.");
    });
  }

  function discard() {
    if (!round) return;
    driver.discardRound(room, round.id).catch(() => {});
  }

  function useManual(text) {
    manual = true;
    closing = false;
    message = text;
    discard();
    refresh();
  }

  panel.hidden = !window.GAME2_FIREBASE_CONFIG;
  create.addEventListener("click", async () => {
    roomError.hidden = true;
    create.disabled = true;
    create.textContent = "투표방 연결 중…";
    let timer;
    try {
      const connection = connectVoting().then(async api => ({ api, id: await api.createRoom() }));
      const { api, id } = await Promise.race([
        connection,
        new Promise((_, reject) => { timer = setTimeout(() => reject(new Error("연결 시간 초과")), 12000); })
      ]);
      const url = new URL("vote.html", location.href);
      url.searchParams.set("room", id);
      const qr = window.qrcode(0, "M");
      qr.addData(url.href);
      qr.make();
      el("vote-qr").src = qr.createDataURL(5);
      el("vote-link").href = url.href;
      invite.hidden = false;
      invite.open = true;
      create.hidden = true;
      driver = api;
      room = id;
      driver.watchAudience(room, value => {
        audience = value;
        refresh();
      }, () => {
        roomError.textContent = "접속 인원을 읽지 못했습니다. Firebase 규칙을 확인해 주세요.";
        roomError.hidden = false;
      });
      driver.watchConnection(value => {
        connected = value === true;
        open();
        refresh();
      });
    } catch (error) {
      console.warn("투표방 연결 실패", error);
      create.textContent = "연결 실패 · 다시 시도";
      roomError.textContent = error.code === "auth/admin-restricted-operation" || error.code === "auth/operation-not-allowed"
        ? "Firebase에서 익명 로그인을 사용 설정해 주세요."
        : "투표방을 열지 못했습니다. 인터넷 연결과 Firebase 설정을 확인해 주세요.";
      roomError.hidden = false;
    } finally {
      clearTimeout(timer);
      create.disabled = false;
    }
  });

  manualButton.addEventListener("click", () => useManual("직접 선택할 답을 누르세요."));
  close.addEventListener("click", async () => {
    const current = round;
    if (close.disabled || !current) return;
    closing = true;
    message = "투표 마감 중…";
    refresh();
    try {
      const result = await driver.closeRound(room, current.id);
      if (round !== current || manual) return;
      if (result) totals = result;
      if (result?.winner) {
        applyChoice(result.winner, "관객 투표");
      } else {
        useManual(!result ? "투표가 이미 마감됐습니다. 직접 선택해 주세요."
          : result.total ? "최다 득표 동률입니다. 직접 선택해 주세요."
            : "0표로 마감됐습니다. 직접 선택해 주세요.");
      }
    } catch (error) {
      if (round === current && !manual) useManual("투표 마감에 실패했습니다. 직접 선택해 주세요.");
      console.warn("투표 마감 실패", error);
    }
  });

  return {
    setLobby(active) {
      if (active) el("lobby-vote").append(panel);
      else scene.insertBefore(panel, el("dialogue"));
      if (room) invite.open = active;
    },
    expire() {
      if (closing) return true;
      if (close.disabled) return false;
      close.click();
      return true;
    },
    start(scene) {
      question = {
        scene: scene.title,
        question: scene.question,
        choices: Object.fromEntries(voteKeys.map(key => [key, scene.choices[key].text]))
      };
      open();
      refresh();
    },
    stop() {
      discard();
      unwatch?.();
      unwatch = null;
      round = null;
      question = null;
      manual = false;
      closing = false;
      message = "";
      totals = tallyVotes();
      refresh();
    }
  };
}
