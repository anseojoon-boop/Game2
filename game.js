import { setupHostVoting } from "./host-voting.js";
import { voteKeys } from "./voting.js";

const data = window.GAME_DATA;
const el = id => document.getElementById(id);
const hintDialog = el("hint-dialog");
const saveDialog = el("save-dialog");
const slotCount = 4;
const saveKey = "game2.firstDate.save.v5";
const lastSaveKey = "game2.firstDate.save.v4";
const previousKey = "game2.firstDate.save.v3";
const legacyKey = "game2.firstDate.save.v2";
const newState = () => ({ scene: 0, affection: 0, phase: "line", line: 0, hinted: [], history: {} });
let state = newState();
const voting = setupHostVoting(applyChoice);
voting.setLobby(true);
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
  hintDialog.close();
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
  el("hint-button").textContent = usedHere ? "힌트 다시 보기" : "힌트 " + remaining + "회 남음";
  el("hint-button").disabled = !usedHere && remaining === 0;
  el("hint-text").textContent = data.scenes[state.scene].hint;
}

function choiceOutcome(scene, key, score) {
  if (key === "timeout") return data.timeout;
  const option = scene.choices[key];
  return score > 0 && option.positive ? { ...option, ...option.positive } : option;
}

function renderPhone(scene, partner, line, outcome) {
  el("phone-scene").hidden = !scene.chat;
  if (!scene.chat) return;
  el("phone-contact").textContent = partner.name;
  el("phone-kind").textContent = outcome?.channel === "call" ? "통화 연결" : "메시지";
  el("phone-time").textContent = scene.chat;
  const partnerExpression = outcome?.expression
    ?? scene.dialogue.slice(0, state.line + 1).findLast(entry => entry.speaker === "partner")?.expression;
  showImage(el("phone-avatar"), data.assets.avatars[partnerExpression] ?? data.assets.avatars.partner);
  const messages = el("phone-messages");
  messages.replaceChildren();
  function addMessage(speaker, text, expression) {
    const row = document.createElement("div");
    row.className = "message-row " + (speaker === "player" ? "message-out" : "message-in");
    const avatar = document.createElement("img");
    const avatars = data.assets.avatars;
    showImage(avatar, speaker === "partner" ? avatars[expression] ?? avatars.partner : avatars.player);
    const message = document.createElement("p");
    message.textContent = text;
    row.append(avatar, message);
    messages.append(row);
  }
  for (const entry of scene.dialogue.slice(0, state.line + 1)) {
    if (entry.speaker) addMessage(entry.speaker, entry.text, entry.expression);
  }
  if (outcome && state.choice !== "timeout" && outcome.channel !== "call") {
    if (outcome.text.startsWith("“")) addMessage("player", outcome.text.slice(1, -1));
    addMessage("partner", outcome.reaction, outcome.expression);
  }
  el("phone-status").textContent = outcome && state.choice !== "timeout" ? "" : line.receipt ?? "";
  const thread = messages.parentElement;
  thread.scrollTop = thread.scrollHeight;
}

function showImage(element, path, alt = "") {
  element.alt = alt;
  element.hidden = !path;
  if (!path) {
    element.removeAttribute("src");
    delete element.dataset.loading;
    return;
  }
  if (element.getAttribute("src") === path) return;

  // The browser can still paint the previous source while the new one loads.
  element.dataset.loading = "";
  element.src = path;
  element.decode().then(() => {
    if (element.getAttribute("src") === path) delete element.dataset.loading;
  }, () => {
    // Keep the placeholder visible if this request fails or is replaced.
  });
}

function setAffection(partner) {
  const meter = el("affection");
  const { min, max } = data.affectionGauge;
  el("partner-label").textContent = partner.name;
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

function currentLine() {
  return state.phase === "epilogue" ? data.epilogue[state.line] : data.scenes[state.scene].dialogue[state.line];
}

function pendingCutscene() {
  let key;
  if (state.phase === "line" || state.phase === "epilogue") key = currentLine().cutscene;
  if (state.phase === "reaction") {
    const scene = data.scenes[state.scene];
    const outcome = choiceOutcome(scene, state.choice, state.beforeChoice);
    key = state.success ? outcome.acceptedCutscene ?? outcome.cutscene : outcome.cutscene;
  }
  const event = data.assets.cutscenes[key];
  const position = [state.scene, state.phase, state.line].join(":");
  return event && position !== state.lastCutscene ? { ...event, position } : null;
}

function renderEnding() {
  el("ending-title").textContent = state.success ? data.confession.success : data.confession.failure;
  const sections = el("ending-review");
  sections.replaceChildren();
  const strengths = [];
  const mistakes = [];
  for (const [index, { key, before }] of Object.entries(state.history)) {
    const scene = data.scenes[index];
    const feedback = scene.feedback[key];
    const positive = before > 0 && feedback?.positiveReview;
    const summary = positive || feedback?.review.text || "시간 안에 선택하지 못했어요.";
    const group = positive || feedback?.review.strength ? strengths : mistakes;
    group.push({ title: scene.title, key, summary });
  }
  const groups = state.success
    ? [["잘한 선택", strengths], ["다음에 돌아볼 선택", mistakes]]
    : [["실수와 아쉬운 선택", mistakes], ["잘한 선택", strengths]];
  for (const [title, entries] of groups) {
    if (!entries.length) continue;
    const section = document.createElement("section");
    const heading = document.createElement("h3");
    heading.textContent = title;
    const list = document.createElement("ul");
    for (const entry of entries) {
      const item = document.createElement("li");
      const label = document.createElement("strong");
      label.textContent = entry.title + " · " + (entry.key === "timeout" ? "시간 초과" : entry.key);
      item.append(label, document.createTextNode(entry.summary));
      list.append(item);
    }
    section.append(heading, list);
    sections.append(section);
  }
  const note = el("ending-note");
  const notes = [];
  if (!state.success && data.confession.choices.includes(state.choice)) {
    notes.push("고백하기 전까지 서로를 조금 더 알아갈 시간이 필요했어요.");
  }
  if (Object.keys(state.history).length < data.scenes.length) {
    notes.push("이전 저장에서 확인할 수 있는 선택만 표시했어요.");
  }
  note.hidden = notes.length === 0;
  note.textContent = notes.join(" ");
  el("ending").scrollTop = 0;
  el("ending-title").focus({ preventScroll: true });
}

function render(message = "") {
  const scene = data.scenes[state.scene];
  const phase = state.phase;
  const cutsceneButton = el("event-cutscene");
  const cutscene = pendingCutscene();
  cutsceneButton.hidden = !cutscene;
  const transition = el("scene-transition");
  transition.hidden = phase !== "transition";
  if (phase === "transition") {
    el("transition-line").textContent = state.blocked && scene.blockedTransition
      ? scene.blockedTransition : scene.transition;
    transition.focus();
    return;
  }
  el("scene").dataset.setting = scene.id;
  el("scene").classList.toggle("chat-scene", Boolean(scene.chat));
  if (cutscene) {
    showImage(el("event-art"), cutscene.image, cutscene.alt);
    const selection = phase === "reaction" ? scene.choices[state.choice] : null;
    const caption = el("event-choice");
    caption.hidden = !selection;
    caption.textContent = selection ? state.choice + " · " + selection.text : "";
    cutsceneButton.setAttribute("aria-label", [cutscene.alt, caption.textContent, "계속하기"].filter(Boolean).join(" "));
    cutsceneButton.focus();
    return;
  }
  const partner = data.partner;
  const line = currentLine();
  const outcome = phase === "reaction" || phase === "feedback"
    ? choiceOutcome(scene, state.choice, state.beforeChoice) : null;
  const feedback = phase === "feedback" ? scene.feedback[state.choice] : null;
  const speaker = outcome ? outcome.speaker ?? "partner" : line.speaker;
  const expression = outcome ? (state.success ? outcome.acceptedExpression ?? outcome.expression : outcome.expression)
    : phase === "line" || phase === "epilogue" ? line.expression : undefined;
  const portrait = data.assets.portraits[expression] ?? data.assets.portraits.neutral;
  el("scene-label").textContent = phase === "epilogue" ? "Part 2 · 사귄 뒤" : scene.title;
  const sceneArt = phase === "choice" ? scene.choiceBackground : phase === "line" ? line.background : null;
  showImage(el("background"), sceneArt ?? scene.background, scene.title);
  showImage(el("portrait"), !sceneArt && !scene.chat && portrait, "소개팅 상대");
  renderPhone(scene, partner, line, outcome);
  el("choice-tools").hidden = phase !== "choice";
  el("vote-actions").hidden = phase !== "choice";
  renderHint();
  el("scene-tools").hidden = phase === "ending";
  setAffection(partner);
  el("dialogue").hidden = phase === "ending";
  el("ending").hidden = phase !== "ending";
  el("choices").replaceChildren();
  el("dialogue").classList.toggle("choice-mode", phase === "choice");
  el("dialogue").classList.toggle("feedback-mode", phase === "feedback");
  el("next-button").hidden = phase !== "line" && phase !== "reaction" && phase !== "feedback" && phase !== "epilogue";
  const lastChapter = state.scene === data.scenes.length - 1;
  let next = "다음 ›";
  if (phase === "reaction" && scene.feedback[state.choice]) next = "선택 해설 ›";
  else if (phase === "reaction" || phase === "feedback") next = lastChapter ? (state.success ? "사귄 뒤 이야기 ›" : "결과 보기 ›") : "다음 장 ›";
  if (phase === "epilogue" && state.line === data.epilogue.length - 1) next = "결과 보기 ›";
  el("next-button").textContent = next;
  el("speaker").textContent = feedback ? "선택 해설 · " + feedback.title : speaker === "partner" && partner ? partner.name : speaker === "player" ? "나" : "이야기";
  el("speaker").style.color = !feedback && speaker === "partner" && partner ? partner.color : "#f6dfaa";
  el("status").textContent = message;
  el("feedback-reference").hidden = !feedback;
  el("feedback-reference").textContent = feedback
    ? "수업 자료 · " + feedback.reference + "\n" + feedback.subtitle : "";

  switch (phase) {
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
      el("line").textContent = state.success && outcome.accepted ? outcome.accepted : outcome.reaction;
      break;
    case "feedback":
      el("line").textContent = feedback.text;
      break;
    case "ending":
      renderEnding();
      break;
  }
}

function applyChoice(key) {
  if (state.phase !== "choice") return;
  hintDialog.close();
  stopCountdown();
  voting.stop();
  const scene = data.scenes[state.scene];
  const previous = state.affection;
  const { affection } = choiceOutcome(scene, key, previous);
  state.beforeChoice = previous;
  state.history[state.scene] = { key, before: previous };
  if (scene.id === "dm") state.blocked = key === "B";
  if (state.scene === data.scenes.length - 1) {
    state.beforeConfession = previous;
    state.success = data.confession.choices.includes(key) && previous >= data.confession.minAffection;
  }
  const { min, max } = data.affectionGauge;
  state.affection = Math.max(min, Math.min(max, previous + affection));
  state.choice = key;
  state.phase = "reaction";
  render();
}

function advance() {
  const cutscene = pendingCutscene();
  if (cutscene) {
    state.lastCutscene = cutscene.position;
    render();
    return;
  }
  const scene = data.scenes[state.scene];
  if (state.phase === "line") {
    if (state.line < scene.dialogue.length - 1) {
      state.line++;
      if (scene.dialogue[state.line].chatOnly) state.line++;
    }
    else state.phase = "choice";
  } else if (state.phase === "reaction" && scene.feedback[state.choice]) {
    state.phase = "feedback";
  } else if (state.phase === "reaction" || state.phase === "feedback") {
    state.phase = state.scene === data.scenes.length - 1 && !state.success ? "ending" : "transition";
    state.line = 0;
  } else if (state.phase === "transition") {
    if (state.scene === data.scenes.length - 1) {
      state.phase = "epilogue";
    } else {
      state.scene++;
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
  hintDialog.close();
  stopCountdown();
  voting.stop();
  el("ending").hidden = true;
  el("dialogue").hidden = true;
  el("scene-transition").hidden = true;
  el("event-cutscene").hidden = true;
  el("scene-tools").hidden = true;
  el("title-status").textContent = "";
  voting.setLobby(true);
  el("title-screen").hidden = false;
  el("title-start-button").focus();
}

function slotKey(slot) {
  return saveKey + ".slot." + slot;
}

function save(slot) {
  try {
    localStorage.setItem(slotKey(slot), JSON.stringify({ version: data.version, state, savedAt: Date.now() }));
  } catch {
    el("slot-status").textContent = "저장에 실패했어요. 브라우저의 저장 설정을 확인해 주세요.";
    return;
  }
  saveDialog.close();
  el("status").textContent = slot + "번 슬롯에 저장했어요.";
}

function readSave(saved, allowLegacy) {
  if (!saved && !allowLegacy) return null;
  if (!saved) {
    const previousSave = JSON.parse(localStorage.getItem(previousKey));
    const previous = previousSave?.state;
    if (previousSave?.version === 3 && previous && Number.isFinite(previous.affection)) {
      if (previous.phase === "gender" && previous.gender === null) return newState();
      if (["male", "female"].includes(previous.gender) && data.scenes[previous.scene]) {
        return { ...newState(), scene: previous.scene, affection: previous.affection };
      }
    }
    const legacy = JSON.parse(localStorage.getItem(legacyKey));
    const old = legacy?.state;
    if (legacy?.version !== 2 || !old || !Number.isFinite(old.affection)) return null;
    if (old.node === "choose_gender" && old.gender === null) return newState();
    if (!["male", "female"].includes(old.gender)) return null;
    return { ...newState(), affection: old.affection };
  }
  const s = saved.state;
  if (![4, data.version].includes(saved.version) || !s || !Number.isInteger(s.scene) || !Number.isFinite(s.affection)) return null;
  const scene = data.scenes[s.scene];
  const lines = s.phase === "epilogue" ? data.epilogue : scene?.dialogue;
  if (!scene || !Number.isInteger(s.line) || !lines[s.line]) return null;
  if (saved.version === 4 && s.phase === "gender") return newState();
  if (saved.version === 4 && s.scene === 0 && s.phase === "line" && s.line >= 5) {
    s.line += 2;
  }
  delete s.gender;
  const savedHistory = s.history ?? {};
  s.history = {};
  for (const [index, record] of Object.entries(savedHistory)) {
    if (!/^[0-9]+$/.test(index) || Number(index) > s.scene || !data.scenes[index]) continue;
    if (record && (voteKeys.includes(record.key) || record.key === "timeout") && Number.isFinite(record.before)) {
      s.history[index] = { key: record.key, before: record.before };
    }
  }
  if (!Array.isArray(s.hinted) || s.hinted.length > data.hintCount) return null;
  if (s.phase === "line" || s.phase === "choice") return s;
  if (s.phase !== "reaction" && s.phase !== "feedback" && s.phase !== "ending" && s.phase !== "epilogue") return null;
  if ((!voteKeys.includes(s.choice) && s.choice !== "timeout") || !Number.isFinite(s.beforeChoice)) return null;
  s.history[s.scene] ??= { key: s.choice, before: s.beforeChoice };
  if (s.phase === "epilogue" && !s.success) return null;
  if (s.phase === "feedback" && !scene.feedback[s.choice]) return null;
  if (s.scene === data.scenes.length - 1) {
    return Number.isFinite(s.beforeConfession) && typeof s.success === "boolean" ? s : null;
  }
  return s.phase === "reaction" || s.phase === "feedback" ? s : null;
}

function openSaveSlots(mode, fromTitle = false) {
  el("slot-heading").textContent = mode === "save" ? "저장할 슬롯 선택" : "불러올 슬롯 선택";
  el("slot-status").textContent = "";
  const slots = el("save-slots");
  slots.replaceChildren();

  for (let slot = 1; slot <= slotCount; slot++) {
    const button = document.createElement("button");
    button.type = "button";
    const label = document.createElement("strong");
    label.textContent = "슬롯 " + slot;
    const details = document.createElement("span");
    let occupied = false;
    let saved;
    try {
      const entry = localStorage.getItem(slotKey(slot));
      occupied = entry !== null || (slot === 1 && [saveKey, lastSaveKey, previousKey, legacyKey]
        .some(key => localStorage.getItem(key) !== null));
      const record = JSON.parse(entry ?? (slot === 1
        ? localStorage.getItem(saveKey) ?? localStorage.getItem(lastSaveKey) : null));
      saved = readSave(record, slot === 1 && entry === null);
      if (saved) {
        const stamp = new Date(record?.savedAt);
        details.textContent = data.scenes[saved.scene].title + " · 호감도 " + signed(saved.affection)
          + (Number.isFinite(stamp.getTime()) ? " · " + stamp.toLocaleString("ko-KR") : " · 기존 저장");
      } else {
        details.textContent = occupied ? "읽을 수 없는 기록" : "빈 슬롯";
      }
    } catch {
      details.textContent = "저장 기록을 읽을 수 없어요.";
    }
    button.disabled = mode === "load" && !saved;
    button.append(label, details);
    button.addEventListener("click", () => {
      if (mode === "load") {
        saveDialog.close();
        load(saved, fromTitle);
      } else if (!occupied || window.confirm(slot + "번 슬롯의 저장 기록을 덮어쓸까요?")) {
        save(slot);
      }
    });
    slots.append(button);
  }
  saveDialog.showModal();
}

function load(saved, fromTitle) {
  hintDialog.close();
  stopCountdown();
  voting.stop();
  state = saved;
  const { min, max } = data.affectionGauge;
  state.affection = Math.max(min, Math.min(max, state.affection));
  el(fromTitle ? "title-load-button" : "load-button").blur();
  voting.setLobby(false);
  el("title-screen").hidden = true;
  render("저장한 장면을 불러왔어요.");
}

el("hint-button").addEventListener("click", () => {
  if (state.phase !== "choice" || !deadline) return;
  if (performance.now() >= deadline) {
    expireChoice();
    return;
  }
  if (!state.hinted.includes(state.scene)) {
    if (state.hinted.length >= data.hintCount) return;
    state.hinted.push(state.scene);
  }
  renderHint();
  hintDialog.showModal();
});
el("title-start-button").addEventListener("click", () => {
  el("title-start-button").blur();
  state = newState();
  voting.setLobby(false);
  el("title-screen").hidden = true;
  render();
});
el("title-load-button").addEventListener("click", () => openSaveSlots("load", true));
el("load-button").addEventListener("click", () => openSaveSlots("load"));
el("save-button").addEventListener("click", () => openSaveSlots("save"));
el("next-button").addEventListener("click", advance);
el("scene-transition").addEventListener("click", advance);
el("event-cutscene").addEventListener("click", advance);
el("menu-button").addEventListener("click", showTitle);
el("ending-menu-button").addEventListener("click", showTitle);
el("scene").addEventListener("click", event => {
  if (hintDialog.open || !el("title-screen").hidden || event.target.closest("button, .dialogue, .topbar, .scene-tools, .vote-panel, .phone-scene")) return;
  advance();
});
document.addEventListener("keydown", event => {
  if (!el("title-screen").hidden || hintDialog.open || saveDialog.open || event.defaultPrevented) return;
  if (event.key !== " " && event.key !== "Enter") return;
  const control = event.target.closest("button, a, summary, input, select, textarea, [contenteditable]");
  const next = event.key === " " && control === el("next-button");
  const overlay = control === el("event-cutscene") || control === el("scene-transition");
  if (control && !next && !overlay) return;
  event.preventDefault();
  if (event.repeat) return;
  if (next) control.blur();
  advance();
});
showImage(el("title-background"), data.assets.title);
