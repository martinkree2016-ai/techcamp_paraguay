window.JUMP_TEAMS = window.JUMP_TEAMS || [];
window.JUMP_TEAMS[2] = {
  name: "Entchen", // Maximal 10 Zeichen
  drawObstacle(ctx, x, y, w, h) {
    // ===== KI-BEREICH START =====
    ctx.fillStyle = "#a855f7";
    ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, w / 2, 0, Math.PI * 2); ctx.fill();
    // ===== KI-BEREICH ENDE =====
  }
};
