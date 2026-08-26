window.JUMP_TEAMS = window.JUMP_TEAMS || [];
window.JUMP_TEAMS[1] = {
  name: "Team 2", // Maximal 10 Zeichen
  drawObstacle(ctx, x, y, w, h) {
    // ===== KI-BEREICH START =====
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath();
    ctx.moveTo(x, y + h); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w, y + h);
    ctx.closePath(); ctx.fill();
    // ===== KI-BEREICH ENDE =====
  }
};
