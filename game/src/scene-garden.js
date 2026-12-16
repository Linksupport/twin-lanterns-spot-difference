export default {
  name: "Cottage Garden",
  paint(ctx, w, h, flags) {
    const g = ctx;
    g.save();
    // sky gradient
    const sky = g.createLinearGradient(0, 0, 0, h * 0.62);
    sky.addColorStop(0, "#7ec8f0");
    sky.addColorStop(0.6, "#b8e4ff");
    sky.addColorStop(1, "#eaf8ff");
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h * 0.62);
    // sun top-right
    g.fillStyle = flags[0] ? "#ff4500" : "#ffd700";
    g.beginPath();
    g.arc(520, 70, 34, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = flags[0] ? "#b33000" : "#ffe680";
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      g.beginPath();
      g.arc(520 + Math.cos(a) * 46, 70 + Math.sin(a) * 46, 5, 0, Math.PI * 2);
      g.fill();
    }
    // clouds
    g.fillStyle = "#ffffff";
    for (let i = 0; i < 3; i++) {
      const cx = 90 + i * 210;
      const cy = 60 + i * 28;
      g.beginPath();
      g.arc(cx, cy, 22, 0, Math.PI * 2);
      g.arc(cx + 24, cy - 8, 26, 0, Math.PI * 2);
      g.arc(cx + 50, cy, 20, 0, Math.PI * 2);
      g.fill();
    }
    // birds
    g.strokeStyle = "#444";
    g.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const bx = 300 + i * 80;
      const by = 40 + i * 22;
      g.beginPath();
      g.moveTo(bx, by);
      g.quadraticCurveTo(bx + 8, by - 7, bx + 16, by);
      g.quadraticCurveTo(bx + 8, by - 2, bx + 24, by + 6);
      g.stroke();
    }
    // grass ground
    g.fillStyle = "#7fb24a";
    g.fillRect(0, h * 0.42, w, h * 0.58);
    g.fillStyle = "#8fc45a";
    g.fillRect(0, h * 0.42, w, h * 0.1);
    // bushes
    g.fillStyle = "#3e7d32";
    for (let i = 0; i < 5; i++) {
      g.beginPath();
      g.arc(30 + i * 130, h * 0.62, 24, 0, Math.PI * 2);
      g.fill();
    }
    // cottage wall
    g.fillStyle = "#e8d5b0";
    g.fillRect(40, h * 0.28, 200, h * 0.3);
    g.fillStyle = "#c9a86c";
    g.fillRect(40, h * 0.28, 200, 14);
    // roof
    g.fillStyle = "#a34a2a";
    g.beginPath();
    g.moveTo(20, h * 0.28);
    g.lineTo(140, h * 0.12);
    g.lineTo(260, h * 0.28);
    g.closePath();
    g.fill();
    // door
    g.fillStyle = "#6b4226";
    g.fillRect(180, h * 0.4, 34, h * 0.18);
    g.fillStyle = "#f4c542";
    g.beginPath();
    g.arc(209, h * 0.49, 3, 0, Math.PI * 2);
    g.fill();
    // wreath
    if (!flags[6]) {
      g.strokeStyle = "#2e7d32";
      g.lineWidth = 5;
      g.beginPath();
      g.arc(70, 320, 14, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = "#e53935";
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI / 2.5;
        g.beginPath();
        g.arc(70 + Math.cos(a) * 14, 320 + Math.sin(a) * 14, 3, 0, Math.PI * 2);
        g.fill();
      }
    }
    // window with curtains
    g.fillStyle = "#8fd8ff";
    g.fillRect(120, 210, 46, 40);
    g.strokeStyle = "#6b4226";
    g.lineWidth = 4;
    g.strokeRect(120, 210, 46, 40);
    g.beginPath();
    g.moveTo(143, 210);
    g.lineTo(143, 250);
    g.moveTo(120, 230);
    g.lineTo(166, 230);
    g.stroke();
    g.fillStyle = flags[2] ? "#ff8fb3" : "#4a90d9";
    g.fillRect(116, 206, 12, 48);
    g.fillRect(158, 206, 12, 48);
    // chimney
    g.fillStyle = "#8b5a3a";
    g.fillRect(210, h * 0.14, 22, 40);
    // tree trunk and canopy
    g.fillStyle = "#7a4a24";
    g.fillRect(480, 200, 30, 160);
    g.fillStyle = "#2e7d32";
    for (let i = 0; i < 5; i++) {
      g.beginPath();
      g.arc(495, 150 - i * 22, 58, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = "#3e9a3e";
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.arc(450 + i * 18, 110, 20, 0, Math.PI * 2);
      g.fill();
    }
    // sunflower bed
    g.fillStyle = "#f6c344";
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.arc(520 + i * 22, 330, 12, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = "#5a3a12";
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.arc(520 + i * 22, 330, 5, 0, Math.PI * 2);
      g.fill();
    }
    // tall sunflower
    if (!flags[5]) {
      g.fillStyle = "#3e7d32";
      g.fillRect(538, 300, 4, 70);
      g.fillStyle = "#f6c344";
      g.beginPath();
      g.arc(540, 300, 16, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#5a3a12";
      g.beginPath();
      g.arc(540, 300, 7, 0, Math.PI * 2);
      g.fill();
    }
    // stone path
    g.fillStyle = "#cfc4b0";
    for (let i = 0; i < 6; i++) {
      g.beginPath();
      g.ellipse(200 + i * 30, 350 + i * 22, 26, 13, 0, 0, Math.PI * 2);
      g.fill();
    }
    // white picket fence
    g.fillStyle = "#f8f8f8";
    g.fillRect(0, h * 0.68, w, 10);
    g.fillRect(0, h * 0.76, w, 10);
    for (let i = 0; i < 16; i++) {
      g.fillRect(10 + i * 40, h * 0.64, 12, h * 0.16);
      g.beginPath();
      g.moveTo(10 + i * 40, h * 0.64);
      g.lineTo(16 + i * 40, h * 0.6);
      g.lineTo(22 + i * 40, h * 0.64);
      g.closePath();
      g.fill();
    }
    // flower beds
    const cols = ["#ff6b81", "#ff9ff3", "#feca57", "#48dbfb", "#ff5e57"];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 6; c++) {
        g.fillStyle = cols[(r + c) % cols.length];
        g.beginPath();
        g.arc(60 + c * 30, 460 + r * 24, 8, 0, Math.PI * 2);
        g.fill();
      }
    }
    // watering can
    g.fillStyle = flags[4] ? "#e53935" : "#26c6da";
    g.fillRect(180, 450, 30, 22);
    g.fillRect(150, 456, 12, 12);
    g.beginPath();
    g.moveTo(210, 448);
    g.lineTo(238, 430);
    g.lineTo(242, 434);
    g.lineTo(214, 454);
    g.closePath();
    g.fill();
    g.beginPath();
    g.arc(130, 452, 7, 0, Math.PI * 2);
    g.fill();
    // cat
    if (!flags[3]) {
      g.fillStyle = "#ff9800";
      g.beginPath();
      g.arc(430, 430, 16, Math.PI, Math.PI * 2);
      g.fill();
      g.fillRect(416, 428, 28, 20);
      g.beginPath();
      g.moveTo(422, 430);
      g.lineTo(414, 410);
      g.lineTo(426, 424);
      g.closePath();
      g.fill();
      g.beginPath();
      g.moveTo(438, 430);
      g.lineTo(446, 410);
      g.lineTo(434, 424);
      g.closePath();
      g.fill();
      g.fillStyle = "#222";
      g.beginPath();
      g.arc(426, 424, 2, 0, Math.PI * 2);
      g.arc(434, 424, 2, 0, Math.PI * 2);
      g.fill();
    }
    // butterflies
    g.fillStyle = "#ff7eb3";
    g.beginPath();
    g.arc(400, 120, 6, 0, Math.PI * 2);
    g.arc(412, 120, 6, 0, Math.PI * 2);
    g.fill();
    if (!flags[1]) {
      g.beginPath();
      g.arc(300, 150, 6, 0, Math.PI * 2);
      g.arc(312, 150, 6, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  },
  diffs: [
    { x: 520, y: 70, r: 28 },
    { x: 300, y: 150, r: 28 },
    { x: 120, y: 210, r: 28 },
    { x: 430, y: 430, r: 28 },
    { x: 180, y: 450, r: 28 },
    { x: 540, y: 360, r: 28 },
    { x: 70, y: 320, r: 28 },
  ],
};
