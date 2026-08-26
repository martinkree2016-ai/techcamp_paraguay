let LEVEL = 1;

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");

let player, obstacle, score, running, lastTime, obstacleIndex;
const teams = window.JUMP_TEAMS || [];

function safeTeamName(team, index) {
  const value = String(team?.name || `Team ${index + 1}`).trim().slice(0, 10);
  return value || `Team ${index + 1}`;
}

document.getElementById("teamNames").textContent = teams
  .map((team, index) => `<${safeTeamName(team, index)}>`).join(" ");

function getSettings() {
  return {
    speed: 3 + LEVEL,
    minGap: 260 - LEVEL * 25
  };
}

function resetGame() {
  player = { x: 95, y: 220, w: 38, h: 38, vy: 0, onGround: true };
  obstacle = { x: canvas.width + 80, y: 225, w: 34, h: 45 };
  score = 0;
  running = true;
  obstacleIndex = 0;
  lastTime = performance.now();
  scoreEl.textContent = score;
}

function jump() {
  if (!running) resetGame();
  if (player.onGround) {
    player.vy = -12.5;
    player.onGround = false;
  }
}

function collide(a,b){
  return a.x < b.x+b.w && a.x+a.w > b.x && a.y < b.y+b.h && a.y+a.h > b.y;
}

function drawScene() {
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // clouds
  ctx.fillStyle = "rgba(255,255,255,.8)";
  for (const c of [[180,55],[520,80],[760,45]]) {
    ctx.beginPath(); ctx.arc(c[0],c[1],22,0,Math.PI*2); ctx.arc(c[0]+22,c[1]+4,17,0,Math.PI*2); ctx.arc(c[0]-20,c[1]+6,15,0,Math.PI*2); ctx.fill();
  }

  // ground
  ctx.fillStyle = "#5b8c46"; ctx.fillRect(0,216,canvas.width,84);
  ctx.fillStyle = "#d9f99d"; ctx.fillRect(0,210,canvas.width,8);

  // player
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(player.x,player.y,player.w,player.h);
  ctx.fillStyle = "#5eead4";
  ctx.fillRect(player.x+7,player.y+8,8,8);
  ctx.fillRect(player.x+24,player.y+8,8,8);

  // Jede Gruppe zeichnet ihr Hindernis in ihrer eigenen Datei.
  const activeTeam = teams[obstacleIndex % teams.length];
  if (activeTeam && typeof activeTeam.drawObstacle === "function") {
    ctx.save();
    activeTeam.drawObstacle(ctx, obstacle.x, obstacle.y, obstacle.w, obstacle.h);
    ctx.restore();
  }

  ctx.fillStyle="#071522"; ctx.font="bold 18px system-ui";
  ctx.fillText("LEVEL "+LEVEL,20,30);
}

function loop(now) {
  const dt = Math.min(2, (now-lastTime)/16.67);
  lastTime = now;

  if (running) {
    player.vy += 0.72 * dt;
    player.y += player.vy * dt;
    if (player.y >= 220) {
      player.y = 220; player.vy = 0; player.onGround = true;
    }

    const s = getSettings();
    obstacle.x -= s.speed * dt;

    if (obstacle.x < -obstacle.w) {
      score++;
      obstacleIndex = (obstacleIndex + 1) % teams.length;
      scoreEl.textContent = score;
      const randomExtra = Math.random() * 160;
      obstacle.x = canvas.width + s.minGap + randomExtra;
    }

    if (collide(player, obstacle)) {
      running = false;
    }
  }

  drawScene();

  if (!running) {
    ctx.fillStyle="rgba(3,11,18,.72)";
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="#fff"; ctx.textAlign="center";
    ctx.font="bold 32px system-ui"; ctx.fillText("GAME OVER",canvas.width/2,125);
    ctx.font="18px system-ui"; ctx.fillText("Klick oder Leertaste zum Neustart",canvas.width/2,165);
    ctx.textAlign="start";
  }

  requestAnimationFrame(loop);
}

document.getElementById("jumpBtn").addEventListener("click", jump);
document.getElementById("restartBtn").addEventListener("click", resetGame);
canvas.addEventListener("click", jump);
window.addEventListener("keydown", e=>{
  if(e.code==="Space" || e.code==="ArrowUp"){e.preventDefault(); jump();}
});

resetGame();
requestAnimationFrame(loop);
