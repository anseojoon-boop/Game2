import { setupHostVoting } from "./host-voting.js";
import { voteKeys } from "./voting.js";

const data = window.GAME_DATA;
const el = id => document.getElementById(id);
const saveKey = "game2.firstDate.save.v4";
const previousKey = "game2.firstDate.save.v3";
const legacyKey = "game2.firstDate.save.v2";
const newState = () => ({ scene: 0, gender: null, affection: 0, phase: "gender", line: 0, hinted: [] });
let state = newState();
const voting = setupHostVoting(applyChoice);
document.title = data.title;
let countdown;
let deadline;

function stopCountdown() {
  clearInterval(countdown);
  deadline = null;
}

function expireChoice() {
  stopCountdown();
  el("choice-clock").textContent = "시간 종료";
  el("hint-button").disabled = true;
  if (!voting.expire()) applyChoice("timeout");
}

function startCountdown() {
  stopCountdown();
  deadline = performance.now() + data.choiceSeconds * 1000;
  el("choice-clock").textContent = data.choiceSeconds + "초";
  countdown = setInterval(() => {
    const seconds = Math.ceil((deadline - performance.now()) / 1000);
    if (seconds <= 0) expireChoice();
    else el("choice-clock").textContent = seconds + "초";
  }, 100);
}

function chooseInTime(key) {
  if (deadline && performance.now() >= deadline) expireChoice();
  else applyChoice(key);
}

function renderHint() {
  const usedHere = state.hinted.includes(state.scene);
  const remaining = data.hintCount - state.hinted.length;
  el("hint-button").textContent = "힌트 " + remaining + "회 남음";
  el("hint-button").disabled = usedHere || remaining === 0;
  el("hint-text").hidden = !usedHere || state.phase !== "choice";
  el("hint-text").textContent = usedHere ? data.scenes[state.scene].hint : "";
}

function choiceOutcome(scene, key, score) {
  if (key === "timeout") return data.timeout;
  const option = scene.choices[key];
  return score > 0 && option.positive ? { ...option, ...option.positive } : option;
}

function renderPhone(scene, partner, portrait, line, outcome) {
  el("phone-scene").hidden = !scene.chat;
  if (!scene.chat) return;
  el("phone-contact").textContent = partner.name;
  el("phone-kind").textContent = outcome?.channel === "call" ? "통화 연결" : "메시지";
  el("phone-time").textContent = scene.chat;
  showImage(el("phone-avatar"), portrait);
  const messages = el("phone-messages");
  messages.replaceChildren();
  function bubble(speaker, text) {
    const message = document.createElement("p");
    message.className = speaker === "player" ? "message-out" : "message-in";
    message.textContent = text;
    messages.append(message);
  }
  for (const entry of scene.dialogue.slice(0, state.line + 1)) {
    if (entry.speaker) bubble(entry.speaker, entry.text);
  }
  if (outcome && state.choice !== "timeout" && outcome.channel !== "call") {
    if (outcome.text.startsWith("“")) bubble("player", outcome.text.slice(1, -1));
    bubble("partner", outcome.reaction);
  }
  el("phone-status").textContent = outcome && state.choice !== "timeout" ? "" : line.receipt ?? "";
  const thread = messages.parentElement;
  thread.scrollTop = thread.scrollHeight;
}

function showImage(element, path, alt = "") {
  if (path) element.src = path;
  else element.removeAttribute("src");
  element.alt = alt;
  element.hidden = !path;
}

function setAffection(partner) {
  const meter = el("affection");
  const { min, max } = data.affectionGauge;
  meter.hidden = !partner;
  if (!partner) return;
  el("partner-label").textContent = partner.label + " 상대 · " + partner.name;
  el("affection-value").textContent = signed(state.affection);
  el("affection-positive").style.width = Math.max(0, state.affection) / max * 50 + "%";
  el("affection-negative").style.width = Math.max(0, -state.affection) / -min * 50 + "%";
  meter.setAttribute("aria-valuemin", min);
  meter.setAttribute("aria-valuemax", max);
  meter.setAttribute("aria-valuenow", state.affection);
  el("affection-min").textContent = min;
  el("affection-max").textContent = signed(max);
}

function signed(value) {
  return value > 0 ? "+" + value : String(value);
}

function addChoice(label, handler, key) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", handler);
  if (key) {
    button.dataset.choice = key;
    const share = document.createElement("span");
    share.className = "vote-share";
    button.append(share);
  }
  el("choices").append(button);
}

function render(message = "") {
  const scene = data.scenes[state.scene];
  const phase = state.phase;
  const partnerId = data.playerGenders[state.gender]?.partner;
  const partner = data.partners[partnerId];
  const portrait = data.assets.portraits[partnerId];
  const line = phase === "epilogue" ? data.epilogue[state.line] : scene.dialogue[state.line];
  const outcome = phase === "reaction" ? choiceOutcome(scene, state.choice, state.beforeChoice) : null;
  const speaker = outcome ? outcome.speaker ?? "partner" : line.speaker;
  const thinking = phase === "choice" || phase === "reaction";
  el("scene").dataset.setting = scene.id;
  el("scene").classList.toggle("chat-scene", Boolean(scene.chat));
  el("scene-label").textContent = phase === "epilogue" ? "Part 2 · 사귄 뒤" : scene.title;
  showImage(el("background"), scene.background, scene.title);
  showImage(el("portrait"), !scene.chat && portrait, partner ? partner.label + " 소개팅 상대" : "");
  renderPhone(scene, partner, portrait, line, outcome);
  el("choice-tools").hidden = phase !== "choice";
  renderHint();
  el("thoughts").hidden = !thinking;
  el("player-thought").textContent = phase === "reaction"
    ? state.choice === "timeout" ? "다음엔 조금 더 일찍 내 마음을 표현하고 싶어." : "내 선택을 상대는 어떻게 받아들였을까?"
    : scene.thoughts[0];
  el("partner-thought").textContent = outcome?.thought ?? (speaker === "thought" ? outcome.reaction : scene.thoughts[1]);
  setAffection(partner);
  el("dialogue").hidden = phase === "ending";
  el("ending").hidden = phase !== "ending";
  el("choices").replaceChildren();
  el("choices").className = "choices " + (phase === "gender" ? "gender-options" : "letter-options");
  el("dialogue").classList.toggle("choice-mode", phase === "choice");
  el("next-button").hidden = phase !== "line" && phase !== "reaction" && phase !== "epilogue";
  const lastChapter = state.scene === data.scenes.length - 1;
  let next = "다음 ›";
  if (phase === "reaction") next = lastChapter ? (state.success ? "사귄 뒤 이야기 ›" : "결과 보기 ›") : "다음 장 ›";
  if (phase === "epilogue" && state.line === data.epilogue.length - 1) next = "결과 보기 ›";
  el("next-button").textContent = next;
  el("speaker").textContent = speaker === "partner" && partner ? partner.name : speaker === "player" ? "나" : "이야기";
  el("speaker").style.color = speaker === "partner" && partner ? partner.color : "#f6dfaa";
  el("status").textContent = message;

  switch (phase) {
    case "gender":
      el("line").textContent = "본인의 성별을 선택하세요.";
      for (const [gender, option] of Object.entries(data.playerGenders)) {
        addChoice(option.label, () => {
          state.gender = gender;
          state.phase = "line";
          render();
          el("next-button").focus();
        });
      }
      break;
    case "line":
    case "epilogue":
      el("line").textContent = scene.id === "park" && state.blocked && phase === "line"
        ? scene.blockedIntro[state.line] ?? line.text
        : line.text;
      break;
    case "choice":
      el("line").textContent = scene.question;
      for (const key of voteKeys) addChoice(key + " · " + scene.choices[key].text, () => chooseInTime(key), key);
      voting.start(scene);
      startCountdown();
      break;
    case "reaction":
      el("line").textContent = state.success && outcome.accepted ? outcome.accepted
        : speaker === "thought" ? scene.choices[state.choice].text : outcome.reaction;
      break;
    case "ending":
      el("ending-title").textContent = state.success ? data.confession.success : data.confession.failure;
      el("ending-text").textContent = "고백 직전 호감도 " + signed(state.beforeConfession);
      el("ending-menu-button").focus();
      break;
  }
}

function applyChoice(key, source = "직접 선택") {
  if (state.phase !== "choice") return;
  stopCountdown();
  voting.stop();
  const scene = data.scenes[state.scene];
  const previous = state.affection;
  const { affection } = choiceOutcome(scene, key, previous);
  state.beforeChoice = previous;
  if (scene.id === "dm") state.blocked = key === "B";
  if (state.scene === data.scenes.length - 1) {
    state.beforeConfession = previous;
    state.success = data.confession.choices.includes(key) && previous >= data.confession.minAffection;
  }
  const { min, max } = data.affectionGauge;
  state.affection = Math.max(min, Math.min(max, previous + affection));
  state.choice = key;
  state.phase = "reaction";
  const result = key === "timeout" ? "시간 종료" : source + " " + key;
  render(result + " · 호감도 " + signed(state.affection - previous) + " · 현재 " + signed(state.affection));
  el("next-button").focus();
}

function advance() {
  const scene = data.scenes[state.scene];
  if (state.phase === "line") {
    if (state.line < scene.dialogue.length - 1) {
      state.line++;
      if (scene.dialogue[state.line].chatOnly) state.line++;
    }
    else state.phase = "choice";
  } else if (state.phase === "reaction") {
    if (state.scene === data.scenes.length - 1) {
      state.phase = state.success ? "epilogue" : "ending";
      state.line = 0;
    }
    else {
      state.scene++;
      state.line = 0;
      state.phase = "line";
      delete state.choice;
    }
  } else if (state.phase === "epilogue") {
    if (state.line < data.epilogue.length - 1) state.line++;
    else {
      state.phase = "ending";
      state.line = 0;
    }
  } else return;
  render();
}

function showTitle() {
  stopCountdown();
  voting.stop();
  el("ending").hidden = true;
  el("dialogue").hidden = true;
  el("title-status").textContent = "";
  el("title-screen").hidden = false;
  el("title-start-button").focus();
}

function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify({ version: data.version, state }));
    el("status").textContent = "현재 장면을 이 브라우저에 저장했어요.";
  } catch {
    el("status").textContent = "저장에 실패했어요. 브라우저의 저장 설정을 확인해 주세요.";
  }
}

function readSave() {
  const saved = JSON.parse(localStorage.getItem(saveKey));
  if (!saved) {
    const previousSave = JSON.parse(localStorage.getItem(previousKey));
    const previous = previousSave?.state;
    if (previousSave?.version === 3 && previous && Number.isFinite(previous.affection)) {
      if (previous.phase === "gender" && previous.gender === null) return newState();
      if (Object.hasOwn(data.playerGenders, previous.gender) && data.scenes[previous.scene]) {
        return { ...newState(), scene: previous.scene, gender: previous.gender, affection: previous.affection, phase: "line" };
      }
    }
    const legacy = JSON.parse(localStorage.getItem(legacyKey));
    const old = legacy?.state;
    if (legacy?.version !== 2 || !old || !Number.isFinite(old.affection)) return null;
    if (old.node === "choose_gender" && old.gender === null) return newState();
    if (!Object.hasOwn(data.playerGenders, old.gender)) return null;
    return { ...newState(), gender: old.gender, affection: old.affection, phase: "line" };
  }
  const s = saved.state;
  if (saved.version !== data.version || !s || !Number.isInteger(s.scene) || !Number.isFinite(s.affection)) return null;
  const scene = data.scenes[s.scene];
  const lines = s.phase === "epilogue" ? data.epilogue : scene?.dialogue;
  if (!scene || !Number.isInteger(s.line) || !lines[s.line]) return null;
  if (s.phase === "gender") return s.gender === null ? newState() : null;
  if (!Object.hasOwn(data.playerGenders, s.gender)) return null;
  if (!Array.isArray(s.hinted) || s.hinted.length > data.hintCount) return null;
  if (s.phase === "line" || s.phase === "choice") return s;
  if (s.phase !== "reaction" && s.phase !== "ending" && s.phase !== "epilogue") return null;
  if ((!voteKeys.includes(s.choice) && s.choice !== "timeout") || !Number.isFinite(s.beforeChoice)) return null;
  if (s.phase === "epilogue" && !s.success) return null;
  if (s.scene === data.scenes.length - 1) {
    return Number.isFinite(s.beforeConfession) && typeof s.success === "boolean" ? s : null;
  }
  return s.phase === "reaction" ? s : null;
}

function load(fromTitle = false) {
  let saved;
  try {
    saved = readSave();
  } catch {
    saved = null;
  }
  if (!saved) {
    el(fromTitle ? "title-status" : "status").textContent = "불러올 수 있는 저장 기록이 없어요.";
    return;
  }
  stopCountdown();
  voting.stop();
  state = saved;
  const { min, max } = data.affectionGauge;
  state.affection = Math.max(min, Math.min(max, state.affection));
  el("title-screen").hidden = true;
  render("저장한 장면을 불러왔어요.");
}

el("hint-button").addEventListener("click", () => {
  if (state.phase !== "choice" || !deadline || state.hinted.length >= data.hintCount || state.hinted.includes(state.scene)) return;
  if (performance.now() >= deadline) {
    expireChoice();
    return;
  }
  state.hinted.push(state.scene);
  renderHint();
});
el("title-start-button").addEventListener("click", () => {
  state = newState();
  el("title-screen").hidden = true;
  render();
  el("choices").querySelector("button").focus();
});
el("title-load-button").addEventListener("click", () => load(true));
el("load-button").addEventListener("click", () => load());
el("save-button").addEventListener("click", save);
el("next-button").addEventListener("click", advance);
el("menu-button").addEventListener("click", showTitle);
el("ending-menu-button").addEventListener("click", showTitle);
el("scene").addEventListener("click", event => {
  if (!el("title-screen").hidden || event.target.closest("button, .dialogue, .topbar, .hud, .vote-panel, .phone-scene")) return;
  advance();
});
document.addEventListener("keydown", event => {
  if (!el("title-screen").hidden || event.key !== "Enter" || event.target.closest("button, a, summary")) return;
  advance();
});
showImage(el("title-background"), data.assets.title);
