window.JUMP_TEAMS = window.JUMP_TEAMS || [];
window.JUMP_TEAMS[3] = {
  name: "Team 4", // Maximal 10 Zeichen
  drawObstacle(ctx, x, y, w, h) {
    // ===== KI-BEREICH START =====
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(x, y + 8, w, h - 8);
    ctx.fillStyle = "#e0f2fe";
    ctx.fillRect(x + 7, y, 6, 14); ctx.fillRect(x + 21, y, 6, 14);
    // ===== KI-BEREICH ENDE =====
  }
};
