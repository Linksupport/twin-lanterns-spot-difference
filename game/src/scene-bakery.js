export default {
  name: "Night Bakery",
  paint(ctx, w = 615, h = 532, flags = []) {
    const g = ctx;
    g.save();
    // night sky
    const sky = g.createLinearGradient(0, 0, 0, h * 0.5);
    sky.addColorStop(0, "#050a2a");
    sky.addColorStop(0.55, "#101a4a");
    sky.addColorStop(1, "#1a2a5e");
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h * 0.5);
    // deterministic stars
    g.fillStyle = "#fff";
    for (let i = 0; i < 40; i++) {
      const sx = (i * 137 + 41) % w;
      const sy = (i * 89 + 17) % (h * 0.42);
      const sr = (i % 3) * 0.5 + 0.6;
      g.globalAlpha = 0.4 + ((i * 7) % 6) / 10;
      g.beginPath();
      g.arc(sx, sy, sr, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
    // moon at (530,70): full or crescent
    g.fillStyle = "#f5e6c4";
    g.beginPath();
    g.arc(530, 70, 26, 0, Math.PI * 2);
    g.fill();
    if (flags[0]) {
      g.fillStyle = "#101a4a";
      g.beginPath();
      g.arc(520, 63, 22, 0, Math.PI * 2);
      g.fill();
    }
    // building facade
    g.fillStyle = "#6b4a3a";
    g.fillRect(30, h * 0.28, w - 60, h * 0.72);
    g.fillStyle = "#7d5745";
    g.fillRect(30, h * 0.28, w - 60, 12);
    // striped awning
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 === 0 ? (flags[6] ? "#2e7d32" : "#c0392b") : "#f7f3e8";
      g.fillRect(140 + i * 42, h * 0.24, 42, 26);
    }
    g.fillStyle = "#8a6a55";
    g.fillRect(140, h * 0.28, 336, 6);
    // big lit window
    g.fillStyle = "#ffe9b0";
    g.fillRect(180, 170, 260, 210);
    g.strokeStyle = "#5a3a28";
    g.lineWidth = 8;
    g.strokeRect(180, 170, 260, 210);
    g.beginPath();
    g.moveTo(310, 170);
    g.lineTo(310, 380);
    g.moveTo(180, 275);
    g.lineTo(440, 275);
    g.stroke();
    // shelves
    g.fillStyle = "#8a5a3a";
    g.fillRect(190, 190, 240, 6);
    g.fillRect(190, 285, 240, 6);
    g.fillRect(190, 360, 240, 6);
    // top shelf cakes (pink or blue at (250,240))
    g.fillStyle = flags[2] ? "#5b9bd5" : "#f48fb1";
    g.beginPath();
    g.arc(250, 240, 16, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#fff";
    g.beginPath();
    g.arc(250, 238, 4, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#f48fb1";
    g.beginPath();
    g.arc(330, 240, 14, 0, Math.PI * 2);
    g.fill();
    // middle shelf jars (one missing at (380,300))
    g.fillStyle = "#d9a066";
    for (let i = 0; i < 4; i++) {
      if (flags[3] && i === 2) continue;
      g.fillRect(225 + i * 50, 295, 20, 24);
      g.fillStyle = "#c46a3a";
      g.fillRect(225 + i * 50, 291, 20, 5);
      g.fillStyle = "#d9a066";
    }
    // bottom shelf bread loaves
    g.fillStyle = "#c98a4b";
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.ellipse(240 + i * 60, 368, 26, 12, 0, 0, Math.PI * 2);
      g.fill();
    }
    // door
    g.fillStyle = "#4a2c1a";
    g.fillRect(470, 330, 70, 200);
    g.fillStyle = "#f4c542";
    g.beginPath();
    g.arc(528, 430, 5, 0, Math.PI * 2);
    g.fill();
    // hanging sign
    g.fillStyle = "#2a2a2a";
    g.fillRect(86, 150, 4, 46);
    g.fillStyle = "#7d4a2a";
    g.fillRect(60, 120, 56, 34);
    g.fillStyle = "#f7e8c4";
    g.beginPath();
    if (flags[1]) {
      g.arc(88, 137, 8, 0, Math.PI * 2);
      g.fill();
    } else {
      g.moveTo(88, 128);
      g.lineTo(94, 136);
      g.lineTo(104, 136);
      g.lineTo(96, 143);
      g.lineTo(99, 152);
      g.lineTo(88, 147);
      g.lineTo(77, 152);
      g.lineTo(80, 143);
      g.lineTo(72, 136);
      g.lineTo(82, 136);
      g.closePath();
      g.fill();
    }
    // street lamp at (60,330)
    g.fillStyle = "#222";
    g.fillRect(56, 300, 8, 140);
    g.fillStyle = "#333";
    g.beginPath();
    g.arc(60, 330, 10, 0, Math.PI * 2);
    g.fill();
    if (!flags[5]) {
      g.globalAlpha = 0.5;
      g.fillStyle = "#ffe9a0";
      g.beginPath();
      g.arc(60, 330, 18, 0, Math.PI * 2);
      g.fill();
      g.globalAlpha = 1;
    }
    // cat on step at (500,460)
    if (!flags[4]) {
      g.fillStyle = "#2e2e2e";
      g.beginPath();
      g.arc(500, 450, 14, Math.PI, Math.PI * 2);
      g.fill();
      g.fillRect(488, 448, 24, 16);
      g.beginPath();
      g.moveTo(492, 450);
      g.lineTo(486, 436);
      g.lineTo(498, 446);
      g.closePath();
      g.fill();
      g.beginPath();
      g.moveTo(508, 450);
      g.lineTo(514, 436);
      g.lineTo(502, 446);
      g.closePath();
      g.fill();
      g.fillStyle = "#e9e1c0";
      g.beginPath();
      g.arc(496, 444, 2, 0, Math.PI * 2);
      g.arc(504, 444, 2, 0, Math.PI * 2);
      g.fill();
    }
    // cobblestone street
    g.fillStyle = "#4a4238";
    g.fillRect(0, h * 0.82, w, h * 0.18);
    g.fillStyle = "#5a5248";
    for (let i = 0; i < 14; i++) {
      g.beginPath();
      g.ellipse(20 + i * 44, 445 + (i % 2) * 20, 20, 9, 0, 0, Math.PI * 2);
      g.fill();
    }
    // potted plants
    g.fillStyle = "#8a4a2a";
    g.fillRect(140, 400, 40, 36);
    g.fillRect(420, 400, 40, 36);
    g.fillStyle = "#3e7d32";
    g.beginPath();
    g.arc(160, 398, 18, 0, Math.PI * 2);
    g.arc(440, 398, 18, 0, Math.PI * 2);
    g.fill();
    g.restore();
  },
  diffs: [
    { x: 530, y: 70, r: 28 },
    { x: 90, y: 150, r: 28 },
    { x: 250, y: 240, r: 28 },
    { x: 380, y: 300, r: 28 },
    { x: 500, y: 460, r: 28 },
    { x: 60, y: 330, r: 28 },
    { x: 300, y: 170, r: 28 },
  ],
};
