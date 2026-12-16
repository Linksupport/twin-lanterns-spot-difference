export default {
  name: "Harbor at Dusk",
  paint(ctx, w = 615, h = 532, flags = []) {
    const g = ctx;
    g.save();

    const sky = g.createLinearGradient(0, 0, 0, h * 0.5);
    sky.addColorStop(0, "#ff9e3d");
    sky.addColorStop(0.45, "#f26d4f");
    sky.addColorStop(0.75, "#a24f7f");
    sky.addColorStop(1, "#5a3d7a");
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h * 0.5);

    g.fillStyle = "#ffdf80";
    g.beginPath();
    g.arc(140, 150, 44, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#fff4c2";
    g.beginPath();
    g.arc(140, 150, 30, 0, Math.PI * 2);
    g.fill();
    if (flags[5]) {
      g.fillStyle = "rgba(255,170,110,0.95)";
      g.beginPath();
      g.arc(110, 178, 26, 0, Math.PI * 2);
      g.arc(140, 182, 30, 0, Math.PI * 2);
      g.arc(170, 176, 24, 0, Math.PI * 2);
      g.fill();
    }

    g.fillStyle = "rgba(255,190,140,0.55)";
    const cloud = (cx, cy, s) => {
      g.beginPath();
      g.arc(cx, cy, 22 * s, 0, Math.PI * 2);
      g.arc(cx + 24 * s, cy - 8 * s, 18 * s, 0, Math.PI * 2);
      g.arc(cx + 48 * s, cy, 20 * s, 0, Math.PI * 2);
      g.fill();
    };
    cloud(360, 90, 1);
    cloud(470, 170, 0.8);

    g.fillStyle = "#6b3a63";
    g.beginPath();
    g.moveTo(0, h * 0.5);
    g.quadraticCurveTo(w * 0.15, h * 0.4, w * 0.3, h * 0.48);
    g.quadraticCurveTo(w * 0.5, h * 0.38, w * 0.7, h * 0.47);
    g.quadraticCurveTo(w * 0.85, h * 0.42, w, h * 0.47);
    g.lineTo(w, h * 0.5);
    g.closePath();
    g.fill();

    const sea = g.createLinearGradient(0, h * 0.5, 0, h);
    sea.addColorStop(0, "#3d5f8a");
    sea.addColorStop(0.5, "#2a4670");
    sea.addColorStop(1, "#1a2f52");
    g.fillStyle = sea;
    g.fillRect(0, h * 0.5, w, h * 0.5);

    g.fillStyle = "rgba(255,220,120,0.5)";
    for (let i = 0; i < 9; i++) {
      const ry = h * 0.5 + i * 18;
      g.fillRect(138 - i * 2, ry, 6 + i * 4, 8);
    }

    g.strokeStyle = "rgba(255,255,255,0.18)";
    g.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const wy = h * 0.55 + i * 34;
      g.beginPath();
      g.moveTo(0, wy);
      for (let x = 0; x <= w; x += 20) {
        g.lineTo(x + 10, wy - (i % 2 ? 4 : -4));
        g.lineTo(x + 20, wy);
      }
      g.stroke();
    }
    g.fillStyle = "#7a5a3a";
    g.fillRect(w * 0.82, h * 0.34, 40, h * 0.2);
    g.beginPath();
    g.moveTo(w * 0.8, h * 0.35);
    g.lineTo(w * 0.84, h * 0.35);
    g.lineTo(w * 0.84, h * 0.55);
    g.lineTo(w * 0.8, h * 0.55);
    g.closePath();
    g.fill();

    g.fillStyle = "#f2f2f2";
    g.fillRect(w * 0.822, h * 0.36, 36, 10);
    g.fillStyle = "#d43a3a";
    g.fillRect(w * 0.822, h * 0.46, 36, 10);
    g.fillStyle = "#f2f2f2";
    g.fillRect(w * 0.822, h * 0.56, 36, 10);
    g.fillStyle = "#d43a3a";
    g.fillRect(w * 0.822, h * 0.66, 36, 10);

    g.fillStyle = "#2a2a2a";
    g.fillRect(w * 0.812, h * 0.24, 56, 14);
    g.fillStyle = "#333";
    g.fillRect(w * 0.84, h * 0.26, 2, 10);

    if (!flags[0]) {
      g.fillStyle = "rgba(255,255,160,0.9)";
      g.beginPath();
      g.moveTo(520, 120);
      g.lineTo(590, 96);
      g.lineTo(590, 144);
      g.closePath();
      g.fill();
      g.fillStyle = "#ffef80";
      g.beginPath();
      g.arc(520, 120, 7, 0, Math.PI * 2);
      g.fill();
    } else {
      g.fillStyle = "#555";
      g.beginPath();
      g.arc(520, 120, 7, 0, Math.PI * 2);
      g.fill();
    }

    const boat = (bx, by, sailCol) => {
      g.fillStyle = "#5a3d24";
      g.beginPath();
      g.moveTo(bx - 30, by);
      g.quadraticCurveTo(bx, by + 18, bx + 30, by);
      g.lineTo(bx + 18, by + 6);
      g.lineTo(bx - 18, by + 6);
      g.closePath();
      g.fill();
      g.fillStyle = "#3d2a1a";
      g.fillRect(bx - 1, by - 44, 3, 44);
      g.fillStyle = sailCol;
      g.beginPath();
      g.moveTo(bx + 1, by - 42);
      g.lineTo(bx + 1, by - 4);
      g.lineTo(bx + 26, by - 4);
      g.closePath();
      g.fill();
      g.beginPath();
      g.moveTo(bx - 1, by - 38);
      g.lineTo(bx - 22, by - 4);
      g.lineTo(bx - 1, by - 4);
      g.closePath();
      g.fill();
    };
    boat(180, 360, flags[1] ? "#ffd24d" : "#f5f0e0");
    boat(330, 320, flags[6] ? "#e05252" : "#dce6f2");

    if (flags[6]) {
      g.fillStyle = "#e05252";
      g.beginPath();
      g.moveTo(333, 278);
      g.lineTo(343, 286);
      g.lineTo(333, 294);
      g.closePath();
      g.fill();
    } else {
      g.fillStyle = "#3f7fd4";
      g.beginPath();
      g.moveTo(333, 278);
      g.lineTo(343, 286);
      g.lineTo(333, 294);
      g.closePath();
      g.fill();
    }

    g.fillStyle = "#4a2f1a";
    g.fillRect(0, h * 0.82, w * 0.36, 16);
    g.fillRect(0, h * 0.82 + 16, w * 0.36, 8);
    for (let i = 0; i < 4; i++) {
      g.fillStyle = "#3a2413";
      g.fillRect(20 + i * 50, h * 0.82 + 16, 10, h * 0.14);
    }
    g.fillStyle = "#8b5a2b";
    g.fillRect(w * 0.06, h * 0.72, 30, 30);
    g.fillRect(w * 0.06, h * 0.66, 30, 30);
    g.fillStyle = "#6b3f18";
    g.strokeStyle = "#6b3f18";
    g.lineWidth = 2;
    g.strokeRect(w * 0.06, h * 0.72, 30, 30);
    g.strokeRect(w * 0.06, h * 0.66, 30, 30);

    g.fillStyle = "#7a4f24";
    g.fillRect(420, 460, 34, 34);
    g.strokeStyle = "#5a3412";
    g.strokeRect(420, 460, 34, 34);

    if (!flags[4]) {
      g.fillStyle = "#9a6b2f";
      g.fillRect(420, 426, 34, 34);
      g.strokeStyle = "#6b4516";
      g.strokeRect(420, 426, 34, 34);
    }

    g.fillStyle = "#5a3412";
    g.beginPath();
    g.arc(w * 0.1, h * 0.62, 16, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.arc(w * 0.16, h * 0.62, 16, 0, Math.PI * 2);
    g.fill();

    g.strokeStyle = "#3a2413";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(10, h * 0.78);
    g.quadraticCurveTo(w * 0.12, h * 0.74, w * 0.3, h * 0.78);
    g.stroke();
    g.beginPath();
    g.moveTo(10, h * 0.82);
    g.quadraticCurveTo(w * 0.12, h * 0.78, w * 0.3, h * 0.82);
    g.stroke();

    const lanterns = [[90, 430], [150, 430], [210, 430]];
    for (let i = 0; i < lanterns.length; i++) {
      const lx = lanterns[i][0];
      const ly = lanterns[i][1];
      g.strokeStyle = "#3a2413";
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(lx, h * 0.78);
      g.lineTo(lx, ly);
      g.stroke();
      g.fillStyle = "#2a2a2a";
      g.fillRect(lx - 4, ly - 4, 8, 10);
      g.fillStyle = (i === 0 && flags[3]) ? "#3fbf5f" : "#ff9e3d";
      g.beginPath();
      g.arc(lx, ly + 4, 7, 0, Math.PI * 2);
      g.fill();
    }

    g.strokeStyle = "#2a2a2a";
    g.lineWidth = 2;
    const gull = (gx, gy) => {
      g.beginPath();
      g.moveTo(gx - 10, gy);
      g.quadraticCurveTo(gx - 5, gy - 6, gx, gy);
      g.quadraticCurveTo(gx + 5, gy - 6, gx + 10, gy);
      g.stroke();
    };
    gull(250, 100);
    gull(360, 140);
    gull(430, 100);
    if (!flags[2]) {
      gull(300, 110);
    }

    g.restore();
  },
  diffs: [
    { x: 520, y: 120, r: 28 },
    { x: 180, y: 360, r: 28 },
    { x: 300, y: 110, r: 28 },
    { x: 90, y: 430, r: 28 },
    { x: 420, y: 460, r: 28 },
    { x: 140, y: 150, r: 28 },
    { x: 330, y: 320, r: 28 },
  ],
};


