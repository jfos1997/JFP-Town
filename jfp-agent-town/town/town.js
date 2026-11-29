// JFP Studios Agent Town: Phase 1 empty-town drafts.
// All art is drawn in code at 1 pixel = 1 pixel, then scaled up crisply.
// Follows STYLE-GUIDE.md: light from the upper left, 1px dark outlines, no text.

const CELL = 8;            // logic grid cell, in pixels
const HOUSE = { w: 14, h: 12, yard: 6 };   // cells
const HALL = { w: 26, h: 18 };

const C = {
  outline: '#1b1612',
  grass: ['#7a9e4c', '#86aa55', '#6f9344'], grassDark: '#5f8239', yardGrass: ['#86ab58', '#8fb35f'],
  sand: '#d9c59b', sandLight: '#e6d5ae', sandEdge: '#b9a275', pebble: '#c3ad82',
  stone: ['#cbc2b1', '#d6cebe', '#bfb5a3'], mortar: '#9f9583',
  // brand
  black: '#000000', charcoal: '#545454', lightGrey: '#a6a6a6', white: '#ffffff', red: '#8a1c2b',
  roofHi: '#6b6b6b', roofLo: '#3d3d3d', wall: '#f2efe9', wallLine: '#dcd7cd', wallShade: '#c9c3b7',
  glass: '#2b3440', glassHi: '#8197ad', redDark: '#5e111c', gold: '#c9a246', goldDark: '#8c6d24',
  water: '#4b86b4', waterHi: '#8cc0e0', waterDark: '#336a96',
  trunk: '#6b4a2b', trunkDark: '#4a311b', leaf: ['#4f7a34', '#3e652a', '#2f4f20', '#6b9643'],
  pine: ['#3f6a3a', '#2f5530', '#22402a', '#58844c'],
  shadow: 'rgba(34,40,20,0.32)'
};

function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const hash = (x, y, s = 0) => {
  let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const hex = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];

// ---------- the three layouts (all units in cells) ----------
const LAYOUTS = [
  {
    id: 'A', seed: 11, W: 120, H: 86,
    hall: { x: 47, y: 4 },
    plazas: [{ type: 'rect', x: 42, y: 27, w: 36, h: 25 }, { type: 'rect', x: 54, y: 22, w: 12, h: 5 }],
    fountain: { cx: 60, cy: 39.5, r: 4 },
    roads: [
      { type: 'rect', x: 4, y: 24, w: 112, h: 3 },
      { type: 'rect', x: 4, y: 52, w: 112, h: 3 },
      { type: 'rect', x: 57, y: 55, w: 6, h: 31 },
      { type: 'rect', x: 20, y: 78, w: 80, h: 3 }
    ],
    houses: [[8, 6], [26, 6], [80, 6], [98, 6], [8, 34], [26, 34], [80, 34], [98, 34], [34, 60], [72, 60]]
  },
  {
    id: 'B', seed: 23, W: 120, H: 86,
    hall: { x: 47, y: 3 },
    plazas: [{ type: 'rect', x: 46, y: 21, w: 28, h: 22 }],
    fountain: { cx: 60, cy: 32, r: 3.5 },
    roads: [
      { type: 'rect', x: 6, y: 21, w: 108, h: 2 },
      { type: 'rect', x: 4, y: 43, w: 112, h: 3 },
      { type: 'rect', x: 4, y: 68, w: 112, h: 3 },
      { type: 'rect', x: 56, y: 46, w: 8, h: 40 }
    ],
    houses: [[12, 3], [94, 3], [8, 25], [26, 25], [80, 25], [98, 25], [8, 50], [26, 50], [80, 50], [98, 50]]
  },
  {
    id: 'C', seed: 37, W: 120, H: 92,
    hall: { x: 47, y: 3 },
    plazas: [{ type: 'circle', cx: 60, cy: 45, r: 9 }, { type: 'rect', x: 54, y: 21, w: 12, h: 4 }],
    fountain: { cx: 60, cy: 45, r: 4 },
    roads: [
      { type: 'ring', cx: 60, cy: 45, rx: 31, ry: 19, t: 3 },
      { type: 'rect', x: 58, y: 25, w: 4, h: 12 },
      { type: 'rect', x: 58, y: 54, w: 4, h: 9 },
      { type: 'rect', x: 31, y: 43.5, w: 21, h: 3 },
      { type: 'rect', x: 68, y: 43.5, w: 21, h: 3 },
      { type: 'rect', x: 57, y: 63, w: 6, h: 23 },
      { type: 'rect', x: 10, y: 86, w: 100, h: 3 }
    ],
    houses: [[6, 6], [24, 6], [82, 6], [100, 6], [4, 36], [102, 36], [16, 68], [36, 68], [70, 68], [90, 68]]
  }
];

// ---------- ground classification ----------
const T = { GRASS: 0, PATH: 1, PLAZA: 2, YARD: 3 };

function shapeHit(s, px, py) {   // px,py in cells (float)
  if (s.type === 'rect') return px >= s.x && px < s.x + s.w && py >= s.y && py < s.y + s.h;
  if (s.type === 'circle') return Math.hypot(px - s.cx, py - s.cy) < s.r;
  if (s.type === 'ring') {
    const d = Math.hypot((px - s.cx) / s.rx, (py - s.cy) / s.ry);
    const inner = Math.hypot((px - s.cx) / (s.rx - s.t), (py - s.cy) / (s.ry - s.t));
    return d < 1 && inner >= 1;
  }
  return false;
}

function buildTown(L) {
  const W = L.W, H = L.H;
  const carved = new Uint8Array(W * H);        // door paths carved on the grid
  const solid = new Uint8Array(W * H);         // buildings, fountain, trees
  const reserved = new Uint8Array(W * H);      // keep clear of trees
  const yardOf = new Int16Array(W * H).fill(-1);
  const idx = (x, y) => y * W + x;

  const isRoadCell = (x, y) => {
    const px = x + 0.5, py = y + 0.5;
    return L.roads.some(s => shapeHit(s, px, py)) || L.plazas.some(s => shapeHit(s, px, py));
  };

  const buildings = [];
  buildings.push({ kind: 'hall', x: L.hall.x, y: L.hall.y, w: HALL.w, h: HALL.h, yard: 0 });
  L.houses.forEach(([x, y], i) => buildings.push({ kind: 'house', i, x, y, w: HOUSE.w, h: HOUSE.h, yard: HOUSE.yard }));

  buildings.forEach((b, bi) => {
    for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) solid[idx(x, y)] = 1;
    for (let y = b.y - 1; y < b.y + b.h + b.yard + 1; y++)
      for (let x = b.x - 1; x < b.x + b.w + 1; x++) if (x >= 0 && y >= 0 && x < W && y < H) reserved[idx(x, y)] = 1;
    for (let y = b.y + b.h; y < b.y + b.h + b.yard; y++)
      for (let x = b.x; x < b.x + b.w; x++) yardOf[idx(x, y)] = bi;
    b.door = { x: b.x + b.w / 2 - 1, y: b.y + b.h };   // left cell of a 2-wide door
  });

  const f = L.fountain;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++)
    if (Math.hypot(x + 0.5 - f.cx, y + 0.5 - f.cy) < f.r) solid[idx(x, y)] = 1;

  let owner = 1;
  const carve = (x, y) => {
    for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) {
      const X = x + dx, Y = y + dy;
      if (X >= 0 && Y >= 0 && X < W && Y < H && !solid[idx(X, Y)] && !carved[idx(X, Y)]) carved[idx(X, Y)] = owner;
    }
  };

  // Carve a path from every front door, through its yard, to the nearest road.
  buildings.forEach((b, bi) => {
    owner = bi + 1;
    let sx = b.door.x, sy = b.door.y;
    for (let y = sy; y < sy + b.yard; y++) carve(sx, y);
    sy = sy + b.yard;
    if (isRoadCell(sx, sy) || (carved[idx(sx, sy)] && carved[idx(sx, sy)] !== owner)) return;
    const prev = new Int32Array(W * H).fill(-2);
    const q = [idx(sx, sy)]; prev[q[0]] = -1;
    const ok = (x, y) => {
      if (x < 2 || y < 1 || x >= W - 3 || y >= H - 2) return false;
      for (let dy = -1; dy <= 2; dy++) for (let dx = -1; dx <= 2; dx++) {
        const X = x + dx, Y = y + dy;
        if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
        if (solid[idx(X, Y)]) return false;
        if (dx >= 0 && dx <= 1 && dy >= 0 && dy <= 1 && yardOf[idx(X, Y)] >= 0 && yardOf[idx(X, Y)] !== bi) return false;
      }
      return true;
    };
    let found = -1;
    for (let h = 0; h < q.length && found < 0; h++) {
      const c = q[h], cx = c % W, cy = (c / W) | 0;
      for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy, n = idx(nx, ny);
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || prev[n] !== -2 || !ok(nx, ny)) continue;
        prev[n] = c;
        if (isRoadCell(nx, ny) || (carved[n] && carved[n] !== owner)) { found = n; break; }
        q.push(n);
      }
    }
    for (let c = found; c >= 0; c = prev[c]) carve(c % W, (c / W) | 0);
  });

  // ground type per cell
  const ground = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = idx(x, y), px = x + 0.5, py = y + 0.5;
    if (L.plazas.some(s => shapeHit(s, px, py))) ground[i] = T.PLAZA;
    else if (carved[i] || L.roads.some(s => shapeHit(s, px, py))) ground[i] = T.PATH;
    else if (yardOf[i] >= 0) ground[i] = T.YARD;
    if (ground[i] !== T.GRASS) reserved[i] = 1;
  }

  // Reachability check: walk only on paths and plaza from the town hall door.
  const walk = (x, y) => x >= 0 && y >= 0 && x < W && y < H && !solid[idx(x, y)] && (ground[idx(x, y)] === T.PATH || ground[idx(x, y)] === T.PLAZA);
  const seen = new Uint8Array(W * H);
  const start = buildings[0].door;
  const q = [idx(start.x, start.y)]; seen[q[0]] = 1;
  for (let h = 0; h < q.length; h++) {
    const c = q[h], cx = c % W, cy = (c / W) | 0;
    for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) {
      const nx = cx + dx, ny = cy + dy;
      if (walk(nx, ny) && !seen[idx(nx, ny)]) { seen[idx(nx, ny)] = 1; q.push(idx(nx, ny)); }
    }
  }
  const reachable = buildings.map(b => !!seen[idx(b.door.x, b.door.y)]);

  // Trees: dense around the edge, scattered inside, never on paths, yards or doorsteps.
  const R = rng(L.seed);
  const trees = [];
  for (let gy = 1; gy < H; gy += 3) for (let gx = 1; gx < W; gx += 3) {
    const x = gx + Math.floor(R() * 3), y = gy + Math.floor(R() * 3);
    const edge = Math.min(x, y, W - 1 - x, H - 1 - y);
    const p = edge < 4 ? 0.95 : edge < 9 ? 0.55 : 0.16;
    if (R() > p) continue;
    let clear = true;
    for (let dy = -3; dy <= 1 && clear; dy++) for (let dx = -2; dx <= 2 && clear; dx++) {
      const X = x + dx, Y = y + dy;
      if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
      if (reserved[idx(X, Y)] || solid[idx(X, Y)]) clear = false;
    }
    if (!clear) continue;
    if (trees.some(t => Math.hypot(t.x - x, t.y - y) < 3.2)) continue;
    trees.push({ x, y, r: 11 + Math.floor(R() * 5), pine: R() < 0.22, s: Math.floor(R() * 1e6) });
    solid[idx(x, y)] = 1;
  }

  return { L, W, H, ground, buildings, trees, reachable, idx };
}

// ---------- drawing ----------
function drawGround(ctx, town) {
  const { W, H, ground, buildings } = town;
  const PW = W * CELL, PH = H * CELL;
  const img = ctx.createImageData(PW, PH), d = img.data;
  const g = (px, py) => {
    const x = Math.floor(px / CELL), y = Math.floor(py / CELL);
    if (x < 0 || y < 0 || x >= W || y >= H) return T.GRASS;
    return ground[y * W + x];
  };
  const pal = {
    grass: C.grass.map(hex), grassDark: hex(C.grassDark), yard: C.yardGrass.map(hex),
    sand: hex(C.sand), sandL: hex(C.sandLight), edge: hex(C.sandEdge), pebble: hex(C.pebble),
    stone: C.stone.map(hex), mortar: hex(C.mortar),
    fl: ['#e9e4d6', '#d9b44a', '#b54a4a'].map(hex)
  };
  for (let py = 0; py < PH; py++) for (let px = 0; px < PW; px++) {
    const t = g(px, py);
    let col;
    const n = hash(px, py, 1);
    if (t === T.GRASS || t === T.YARD) {
      const isWalk = (a, b) => { const v = g(a, b); return v === T.PATH || v === T.PLAZA; };
      if (t === T.YARD) {
        col = pal.yard[(Math.floor(px / 6) % 2)];   // soft mowing stripes mark each yard
        if (n < 0.03) col = pal.grass[0];
      } else {
        const blob = hash(Math.floor(px / 12), Math.floor(py / 12), 2);
        col = pal.grass[blob < 0.5 ? 0 : blob < 0.8 ? 1 : 2];
        if (n < 0.035) col = pal.grassDark;
        else if (n < 0.06) col = pal.grass[1];
        // grass tufts
        const tx = px % 9, ty = py % 11, tk = hash(Math.floor(px / 9), Math.floor(py / 11), 3);
        if (tk < 0.25 && ((tx === 3 && ty === 4) || (tx === 5 && ty === 4) || (tx === 4 && ty === 5))) col = pal.grassDark;
        if (tk > 0.985 && tx === 4 && ty === 4) col = pal.fl[Math.floor(hash(px, py, 9) * 3)];
      }
      // soft shadow line where grass meets a path below/right (light from upper left)
      if (isWalk(px, py + 1) && !isWalk(px, py)) col = pal.grassDark;
    } else if (t === T.PATH) {
      col = pal.sand;
      if (n < 0.05) col = pal.pebble; else if (n > 0.97) col = pal.sandL;
      const nb = [g(px - 1, py), g(px + 1, py), g(px, py - 1), g(px, py + 1)];
      if (nb.some(v => v === T.GRASS || v === T.YARD)) col = pal.edge;
      else if (g(px, py - 2) === T.GRASS || g(px - 2, py) === T.GRASS) col = pal.pebble;
    } else {
      const row = Math.floor(py / 5), off = (row % 2) * 3;
      const sx = Math.floor((px + off) / 7);
      if (py % 5 === 0 || (px + off) % 7 === 0) col = pal.mortar;
      else {
        col = pal.stone[Math.floor(hash(sx, row, 4) * 3)];
        if (py % 5 === 1 && (px + off) % 7 === 1) col = pal.stone[1];
      }
      const nb = [g(px - 1, py), g(px + 1, py), g(px, py - 1), g(px, py + 1)];
      if (nb.some(v => v === T.GRASS || v === T.YARD)) col = pal.mortar;
    }
    const o = (py * PW + px) * 4;
    d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}

const rect = (ctx, c, x, y, w, h) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
const box = (ctx, fill, x, y, w, h) => { rect(ctx, C.outline, x, y, w, h); rect(ctx, fill, x + 1, y + 1, w - 2, h - 2); };

function drawWindow(ctx, x, y, w, h) {
  box(ctx, C.white, x, y, w, h);
  rect(ctx, C.glass, x + 2, y + 2, w - 4, h - 4);
  rect(ctx, C.glassHi, x + 3, y + 3, 2, 1); rect(ctx, C.glassHi, x + 3, y + 4, 1, 2);
  rect(ctx, C.white, x + Math.floor(w / 2), y + 2, 1, h - 4);
  rect(ctx, C.white, x + 2, y + Math.floor(h / 2), w - 4, 1);
  rect(ctx, C.wallShade, x + 1, y + h, w - 1, 1);   // sill shadow
}

function drawHouse(ctx, b) {
  const x = b.x * CELL, y = b.y * CELL, w = b.w * CELL, h = b.h * CELL;
  const roofH = 52, wallY = y + roofH;
  // cast shadow to lower right
  ctx.fillStyle = C.shadow; ctx.fillRect(x + 6, y + 8, w, h - 6);
  // wall
  box(ctx, C.wall, x, wallY - 2, w, h - roofH + 2);
  for (let ly = wallY + 3; ly < y + h - 1; ly += 4) rect(ctx, C.wallLine, x + 1, ly, w - 2, 1);
  rect(ctx, C.white, x + 1, wallY - 1, 2, h - roofH);                 // lit left edge
  rect(ctx, C.wallShade, x + w - 4, wallY - 1, 3, h - roofH);          // shaded right edge
  // windows and door
  drawWindow(ctx, x + 12, wallY + 9, 18, 16);
  drawWindow(ctx, x + w - 30, wallY + 9, 18, 16);
  const dx = x + w / 2 - 8, dy = y + h - 26;
  box(ctx, C.outline, dx - 2, dy - 2, 20, 28);
  rect(ctx, C.red, dx, dy, 16, 26);
  rect(ctx, C.redDark, dx + 2, dy + 3, 5, 8); rect(ctx, C.redDark, dx + 9, dy + 3, 5, 8);
  rect(ctx, C.redDark, dx + 2, dy + 14, 5, 9); rect(ctx, C.redDark, dx + 9, dy + 14, 5, 9);
  rect(ctx, '#a8323f', dx, dy, 1, 26);
  rect(ctx, C.gold, dx + 12, dy + 13, 2, 2);
  box(ctx, C.lightGrey, dx - 4, y + h - 1, 24, 4);                    // doorstep
  rect(ctx, '#c4c4c4', dx - 3, y + h, 22, 1);
  // roof (south slope faces the viewer)
  const rx = x - 3, rw = w + 6;
  box(ctx, C.charcoal, rx, y, rw, roofH);
  for (let ly = y + 6; ly < y + roofH - 4; ly += 5) {
    rect(ctx, C.roofLo, rx + 1, ly, rw - 2, 1);
    for (let sx = rx + 3 + ((ly / 5) % 2) * 4; sx < rx + rw - 2; sx += 8) rect(ctx, C.roofLo, sx, ly - 4, 1, 4);
  }
  rect(ctx, C.roofHi, rx + 1, y + 1, rw - 2, 3);                        // ridge catches the light
  rect(ctx, C.roofHi, rx + 1, y + 1, 3, roofH - 2);                     // lit left end
  rect(ctx, C.roofLo, rx + rw - 4, y + 1, 3, roofH - 2);                // shaded right end
  rect(ctx, C.black, rx + 1, y + roofH - 4, rw - 2, 3);                 // eave
  rect(ctx, 'rgba(0,0,0,0.25)', x + 1, wallY + 1, w - 2, 3);             // eave shadow on wall
  // chimney
  const cx = x + w - 28;
  box(ctx, C.lightGrey, cx, y - 10, 12, 20);
  rect(ctx, '#c2c2c2', cx + 1, y - 9, 3, 18);
  rect(ctx, '#8a8a8a', cx + 9, y - 9, 2, 18);
  box(ctx, C.charcoal, cx - 1, y - 12, 14, 4);
}

function drawHall(ctx, b) {
  const x = b.x * CELL, y = b.y * CELL, w = b.w * CELL, h = b.h * CELL;
  const roofH = 58, wallY = y + roofH;
  ctx.fillStyle = C.shadow; ctx.fillRect(x + 8, y + 6, w, h - 4);
  // stone facade
  box(ctx, '#e6e2da', x, wallY - 2, w, h - roofH + 2);
  for (let ly = wallY + 4; ly < y + h - 1; ly += 6) {
    rect(ctx, '#cfc9be', x + 1, ly, w - 2, 1);
    for (let sx = x + 4 + ((ly / 6) % 2) * 8; sx < x + w - 2; sx += 16) rect(ctx, '#cfc9be', sx, ly - 5, 1, 5);
  }
  rect(ctx, C.white, x + 1, wallY - 1, 2, h - roofH);
  rect(ctx, '#bdb7ab', x + w - 4, wallY - 1, 3, h - roofH);
  // tall windows between columns
  for (const wx of [x + 18, x + 50, x + w - 66, x + w - 34]) drawWindow(ctx, wx, wallY + 10, 16, 30);
  // columns
  for (const cx of [x + 8, x + 40, x + 72, x + w - 80, x + w - 48, x + w - 16]) {
    box(ctx, C.white, cx, wallY + 2, 8, h - roofH - 8);
    rect(ctx, '#d9d5cc', cx + 5, wallY + 3, 2, h - roofH - 10);
    box(ctx, C.lightGrey, cx - 1, wallY + 1, 10, 4);
    box(ctx, C.lightGrey, cx - 1, y + h - 8, 10, 4);
  }
  // grand double door
  const dx = x + w / 2 - 16, dy = y + h - 38;
  box(ctx, C.outline, dx - 3, dy - 3, 38, 41);
  rect(ctx, C.red, dx, dy, 32, 38);
  rect(ctx, C.redDark, dx + 15, dy, 2, 38);
  for (const px of [dx + 3, dx + 20]) { rect(ctx, C.redDark, px, dy + 4, 9, 12); rect(ctx, C.redDark, px, dy + 20, 9, 14); }
  rect(ctx, C.gold, dx + 12, dy + 19, 2, 3); rect(ctx, C.gold, dx + 18, dy + 19, 2, 3);
  rect(ctx, C.gold, dx - 3, dy - 4, 38, 1);
  // steps
  box(ctx, C.lightGrey, dx - 12, y + h - 1, 56, 5);
  box(ctx, '#bcbcbc', dx - 18, y + h + 3, 68, 5);
  rect(ctx, '#d0d0d0', dx - 11, y + h, 54, 1); rect(ctx, '#d6d6d6', dx - 17, y + h + 4, 66, 1);
  // roof
  const rx = x - 4, rw = w + 8;
  box(ctx, '#2a2a2a', rx, y, rw, roofH);
  for (let ly = y + 7; ly < y + roofH - 4; ly += 6) rect(ctx, C.black, rx + 1, ly, rw - 2, 1);
  rect(ctx, C.charcoal, rx + 1, y + 1, rw - 2, 3);
  rect(ctx, C.charcoal, rx + 1, y + 1, 3, roofH - 2);
  rect(ctx, C.black, rx + rw - 4, y + 1, 3, roofH - 2);
  rect(ctx, C.gold, rx + 1, y + roofH - 5, rw - 2, 1);
  rect(ctx, C.black, rx + 1, y + roofH - 4, rw - 2, 3);
  rect(ctx, 'rgba(0,0,0,0.25)', x + 1, wallY + 1, w - 2, 3);
  // pediment over the door
  const pw = 92, px = x + w / 2 - pw / 2, py = y + roofH - 30;
  for (let i = 0; i < 26; i++) {
    const half = Math.round((i / 26) * (pw / 2));
    rect(ctx, C.outline, x + w / 2 - half - 1, py + i, half * 2 + 2, 1);
    rect(ctx, i < 2 ? C.white : '#ece9e2', x + w / 2 - half, py + i, half * 2, 1);
  }
  rect(ctx, C.outline, px - 1, py + 26, pw + 2, 4);
  rect(ctx, C.white, px, py + 26, pw, 2);
  box(ctx, C.gold, x + w / 2 - 5, py + 12, 10, 10);    // gold medallion (no text)
  rect(ctx, '#e6c46a', x + w / 2 - 3, py + 14, 3, 2);
  // bell tower
  const tx = x + w / 2 - 14, ty = y - 30;
  box(ctx, C.white, tx, ty + 10, 28, 30);
  rect(ctx, '#d9d5cc', tx + 22, ty + 11, 5, 28);
  box(ctx, C.glass, tx + 9, ty + 16, 10, 14);
  rect(ctx, C.gold, tx + 13, ty + 24, 2, 4);
  for (let i = 0; i < 14; i++) {
    const half = 16 - i;
    rect(ctx, C.outline, tx + 14 - half - 1, ty + 10 - i, half * 2 + 2, 1);
    rect(ctx, i < 2 ? '#2a2a2a' : C.charcoal, tx + 14 - half, ty + 10 - i, half * 2, 1);
  }
  rect(ctx, C.gold, tx + 13, ty - 9, 2, 5);
}

function drawFountain(ctx, f) {
  const cx = f.cx * CELL, cy = f.cy * CELL, r = f.r * CELL;
  ctx.fillStyle = 'rgba(40,36,28,0.28)';
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++)
    if (Math.hypot(x, y * 1.15) <= r) ctx.fillRect(cx + x + 5, cy + y + 5, 1, 1);
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const d = Math.hypot(x, y * 1.15);
    if (d > r) continue;
    let c;
    if (d > r - 1) c = C.outline;
    else if (d > r - 6) c = (x + y < -r * 0.5) ? '#e2dccf' : (x + y > r * 0.5 ? '#a9a090' : '#cbc2b1');
    else if (d > r - 7) c = C.outline;
    else {
      c = C.water;
      const rip = (Math.floor(d) % 6 === 0) && hash(x, y, 7) < 0.6;
      if (rip) c = C.waterHi;
      if (x + y > r * 0.6) c = C.waterDark;
    }
    rect(ctx, c, cx + x, cy + y, 1, 1);
  }
  // centre pedestal and spout
  box(ctx, '#cbc2b1', cx - 6, cy - 12, 12, 16);
  rect(ctx, '#e2dccf', cx - 5, cy - 11, 3, 14);
  box(ctx, '#d6cebe', cx - 9, cy - 16, 18, 6);
  rect(ctx, C.waterHi, cx - 2, cy - 22, 4, 6);
  rect(ctx, C.white, cx - 1, cy - 24, 2, 3);
}

function drawTree(ctx, t) {
  const bx = t.x * CELL + 4, by = t.y * CELL + 7;
  const r = t.r;
  ctx.fillStyle = C.shadow;
  for (let y = -6; y <= 6; y++) for (let x = -r; x <= r; x++)
    if ((x * x) / (r * r) + (y * y) / 36 <= 1) ctx.fillRect(bx + x + 6, by + y + 1, 1, 1);
  box(ctx, C.trunk, bx - 3, by - 12, 7, 13);
  rect(ctx, C.trunkDark, bx + 1, by - 11, 2, 11);
  const P = t.pine ? C.pine : C.leaf;
  if (t.pine) {
    const top = by - 12 - r * 2.4;
    for (let y = 0; y < r * 2.4; y++) {
      const tier = (y % Math.round(r * 0.8)) / (r * 0.8);
      const half = Math.max(1, Math.round((y / (r * 2.4)) * r * 0.9 + tier * 3));
      for (let x = -half; x <= half; x++) {
        let c = Math.abs(x) === half ? C.outline : (x < -half * 0.3 ? P[3] : x > half * 0.4 ? P[1] : P[0]);
        if (Math.abs(x) < half && hash(x + t.s, y, 5) < 0.08) c = P[2];
        rect(ctx, c, bx + x, top + y, 1, 1);
      }
    }
    rect(ctx, C.outline, bx - 1, top - 1, 3, 1);
    return;
  }
  const cy = by - 12 - r + 3;
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const bump = 1.2 * Math.sin(Math.atan2(y, x) * 5 + t.s);
    const d = Math.hypot(x, y * 1.08) - bump * 0.6;
    if (d > r) continue;
    let c;
    if (d > r - 1) c = C.outline;
    else {
      const lit = (-x - y) / (r * 1.4);
      const n = hash(x + t.s, y, 6) * 0.35;
      const v = lit + n;
      c = v > 0.55 ? P[3] : v > -0.05 ? P[0] : v > -0.6 ? P[1] : P[2];
    }
    rect(ctx, c, bx + x, cy + y, 1, 1);
  }
}

function renderTown(canvas, layout) {
  const town = buildTown(layout);
  canvas.width = town.W * CELL; canvas.height = town.H * CELL;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  drawGround(ctx, town);
  const objs = [];
  town.buildings.forEach(b => objs.push({ y: (b.y + b.h) * CELL, draw: () => (b.kind === 'hall' ? drawHall : drawHouse)(ctx, b) }));
  town.trees.forEach(t => objs.push({ y: t.y * CELL + 7, draw: () => drawTree(ctx, t) }));
  objs.push({ y: (layout.fountain.cy + layout.fountain.r) * CELL, draw: () => drawFountain(ctx, layout.fountain) });
  objs.sort((a, b) => a.y - b.y).forEach(o => o.draw());
  return town;
}

if (typeof window !== 'undefined') window.JFPTown = { LAYOUTS, renderTown };
