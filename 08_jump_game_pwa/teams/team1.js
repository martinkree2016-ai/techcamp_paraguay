window.JUMP_TEAMS = window.JUMP_TEAMS || [];
window.JUMP_TEAMS[0] = {
  name: "Team 1", // Maximal 10 Zeichen
  drawObstacle(ctx, x, y, w, h) {
    // ===== KI-BEREICH START =====
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#7f1d1d";
    ctx.fillRect(x + 8, y - 12, 18, 12);
    // ===== KI-BEREICH ENDE =====
  }
};
