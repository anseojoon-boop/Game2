import { setupHostVoting } from "./host-voting.js";
import { voteKeys } from "./voting.js";

const data = window.GAME_DATA;
const el = id => document.getElementById(id);
const saveKey = "game2.firstDate.save.v3";
const legacyKey = "game2.firstDate.save.v2";
const newState = () => ({ scene: 0, gender: null, affection: 0, phase: "gender", line: 0 });
let state = newState();
const voting = setupHostVoting(applyChoice);
document.title = data.title;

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
  const phone = scene.id === "call" || scene.id === "dm";
  const line = scene.dialogue[state.line];
  el("scene").dataset.setting = scene.id;
  el("scene-label").textContent = scene.title;
  showImage(el("background"), scene.background, scene.title);
  showImage(el("portrait"), !phone && portrait, partner ? partner.label + " 소개팅 상대" : "");
  el("phone-scene").hidden = !phone;
  if (phone) {
    el("phone-kind").textContent = scene.id === "call" ? "통화 중" : "다이렉트 메시지";
    el("phone-contact").textContent = partner.name;
    showImage(el("phone-avatar"), portrait);
    const isDm = scene.id === "dm";
    el("phone-message").hidden = isDm && phase === "line" && line.speaker !== "partner";
    el("phone-message").textContent = isDm ? scene.dialogue.at(-1).text : "☎";
    el("phone-reply").hidden = !isDm || phase !== "reaction";
    el("phone-reply").textContent = isDm && phase === "reaction" ? scene.choices[state.choice].text : "";
  }
  setAffection(partner);
  el("dialogue").hidden = phase === "ending";
  el("ending").hidden = phase !== "ending";
  el("choices").replaceChildren();
  el("choices").className = "choices " + (phase === "gender" ? "gender-options" : "letter-options");
  el("dialogue").classList.toggle("choice-mode", phase === "choice");
  el("next-button").hidden = phase !== "line" && phase !== "reaction";
  el("next-button").textContent = phase === "reaction" ? (state.scene === data.scenes.length - 1 ? "결과 보기 ›" : "다음 씬 ›") : "다음 ›";
  el("speaker").textContent = phase === "line" && line.speaker === "partner" ? partner.name : "이야기";
  el("speaker").style.color = phase === "line" && line.speaker === "partner" ? partner.color : "#f6dfaa";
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
      el("line").textContent = line.text;
      break;
    case "choice":
      el("line").textContent = scene.question;
      for (const key of voteKeys) addChoice(key + " · " + scene.choices[key].text, () => applyChoice(key), key);
      voting.start(scene);
      break;
    case "reaction":
      el("line").textContent = scene.choices[state.choice].reaction;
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
  voting.stop();
  const { affection } = data.scenes[state.scene].choices[key];
  if (state.scene === data.scenes.length - 1) {
    state.beforeConfession = state.affection;
    state.success = key === data.confession.correctChoice && state.beforeConfession >= data.confession.minAffection;
  }
  const { min, max } = data.affectionGauge;
  const previous = state.affection;
  state.affection = Math.max(min, Math.min(max, previous + affection));
  state.choice = key;
  state.phase = "reaction";
  render(source + " " + key + " · 호감도 " + signed(state.affection - previous) + " · 현재 " + signed(state.affection));
  el("next-button").focus();
}

function advance() {
  const scene = data.scenes[state.scene];
  if (state.phase === "line") {
    if (state.line < scene.dialogue.length - 1) state.line++;
    else state.phase = "choice";
  } else if (state.phase === "reaction") {
    if (state.scene === data.scenes.length - 1) state.phase = "ending";
    else {
      state.scene++;
      state.line = 0;
      state.phase = "line";
      delete state.choice;
    }
  } else return;
  render();
}

function showTitle() {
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
  if (!scene || !Number.isInteger(s.line) || !scene.dialogue[s.line]) return null;
  if (s.phase === "gender") return s.gender === null ? newState() : null;
  if (!Object.hasOwn(data.playerGenders, s.gender)) return null;
  if (s.phase === "line" || s.phase === "choice") return s;
  if (s.phase !== "reaction" && s.phase !== "ending") return null;
  if (!voteKeys.includes(s.choice)) return null;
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
  voting.stop();
  state = saved;
  const { min, max } = data.affectionGauge;
  state.affection = Math.max(min, Math.min(max, state.affection));
  el("title-screen").hidden = true;
  render("저장한 장면을 불러왔어요.");
}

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
  if (!el("title-screen").hidden || event.target.closest("button, .dialogue, .topbar, .hud, .vote-panel")) return;
  advance();
});
document.addEventListener("keydown", event => {
  if (!el("title-screen").hidden || event.key !== "Enter" || event.target.closest("button, a, summary")) return;
  advance();
});
showImage(el("title-background"), data.assets.title);
