const level = document.getElementById("level");
const levelOut = document.getElementById("levelOut");
const codeLevel = document.getElementById("codeLevel");
const speedOut = document.getElementById("speedOut");
const gapOut = document.getElementById("gapOut");
const difficultyOut = document.getElementById("difficultyOut");

function previewLevel() {
  const v = Number(level.value);
  levelOut.textContent = v;
  codeLevel.textContent = v;
  speedOut.textContent = (3 + v).toFixed(1);
  gapOut.textContent = v <= 2 ? "groß" : v <= 4 ? "mittel" : "klein";
  difficultyOut.textContent = ["","leicht","locker","mittel","schwer","boss"][v];
}
level.addEventListener("input", previewLevel);

document.getElementById("applyBtn").addEventListener("click", ()=>{
  LEVEL = Number(level.value);
  resetGame();
});

let deferredPrompt;
const installBtn = document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt", e=>{
  e.preventDefault(); deferredPrompt=e; installBtn.hidden=false;
});
installBtn.addEventListener("click", async()=>{
  if(!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt=null; installBtn.hidden=true;
});
if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
previewLevel();

const workshopConfig = window.WORKSHOP_CONFIG || {};
let selectedTeam = 1;

function setCopyButton(button, text) {
  navigator.clipboard.writeText(text).then(() => {
    const old = button.textContent;
    button.textContent = "Kopiert ✓";
    setTimeout(() => button.textContent = old, 1400);
  });
}

document.querySelectorAll("[data-copy]").forEach(button => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.copy);
    setCopyButton(button, target.innerText || target.textContent);
  });
});

function commandRow(command, id) {
  const row = document.createElement("div");
  row.className = "command-row";
  const code = document.createElement("code");
  code.id = id;
  code.textContent = command;
  const button = document.createElement("button");
  button.className = "copy-btn";
  button.textContent = "Kopieren";
  button.addEventListener("click", () => setCopyButton(button, command));
  row.append(code, button);
  return row;
}

function updateWorkshop(team) {
  selectedTeam = team;
  document.querySelectorAll(".team-btn").forEach(button => {
    button.classList.toggle("active", Number(button.dataset.team) === team);
  });
  const file = `teams/team${team}.js`;
  document.getElementById("teamFile").textContent = file;
  document.getElementById("nameExample").textContent = `name: "Team ${team}"`;
  document.getElementById("cloneCommand").textContent = `git clone ${workshopConfig.repoUrl}`;
  document.getElementById("cdCommand").textContent = `cd ${workshopConfig.projectFolder}/${workshopConfig.gameFolder}`;
  document.getElementById("aiPrompt").textContent = `Erzeuge für ein einfaches Jump Game ein originelles Hindernis für Gruppe ${team}.\n\nIch brauche ausschließlich JavaScript-Zeichenbefehle für diese vorhandene Funktion:\n\ndrawObstacle(ctx, x, y, w, h) {\n  // DEIN CODE\n}\n\nRegeln:\n- Verwende nur die Canvas-2D-API und die Variablen ctx, x, y, w und h.\n- Verwende kein HTML, CSS, SVG, Bild und keine externe Bibliothek.\n- Verändere weder Position noch Kollisionsgröße.\n- Der Shape muss ungefähr innerhalb von x bis x+w und y bis y+h bleiben.\n- Nutze beginPath() für neue Pfade.\n- Antworte nur mit dem Code, der anstelle von // DEIN CODE eingefügt wird.\n- Erkläre danach in höchstens drei kurzen Sätzen, was der Code zeichnet.`;

  const commands = [
    "git status",
    `git add ${file}`,
    `git commit -m "Hindernis und Name von Gruppe ${team}"`,
    "git pull --rebase",
    "git push"
  ];
  const container = document.getElementById("gitCommands");
  container.replaceChildren(...commands.map((command, index) => commandRow(command, `git${team}_${index}`)));
}

document.querySelectorAll(".team-btn").forEach(button => {
  button.addEventListener("click", () => updateWorkshop(Number(button.dataset.team)));
});
updateWorkshop(selectedTeam);
