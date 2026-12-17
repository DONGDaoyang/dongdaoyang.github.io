(() => {
  const printer = document.querySelector(".printer");
  const canvas = printer.querySelector('canvas[role="img"]');
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const clamp = (n) => Math.max(0, Math.min(1, n));
  const ease = (t) => t * t * (3 - 2 * t);
  const action = printer.querySelector(".print-action");
  const status = printer.querySelector(".printer-label");
  const power = printer.querySelector("#laser-power");
  const speed = printer.querySelector("#flight-speed");
  const guide = printer.querySelector("#power-guide");
  const duration = printer.querySelector("#scan-duration");
  let rate = 1,
    mode = "normal",
    severity = 0;
  const stages = [...printer.querySelectorAll(".stages button")];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const initialFraction = 0.5,
    meltEnd = 6500 * (1 - initialFraction),
    coolEnd = meltEnd + 2700,
    cutEnd = coolEnd + 700,
    dropStart = coolEnd,
    launchTime = cutEnd + 110,
    hitTime = launchTime + 520,
    end = hitTime + 1000;
  const keyframes = [0, meltEnd + 880, hitTime];
  let time = keyframes[0],
    playing = false,
    paused = false,
    lastTick,
    frame;

  // Use three samples per pixel of the 160 × 112 stage to preserve the thin webs.
  ctx.scale(3, 3);
  ctx.imageSmoothingEnabled = false;
  const palette = {
    k: "#080f20",
    n: "#16253e",
    b: "#2b4365",
    d: "#45628a",
    s: "#698bb3",
    l: "#98b9d8",
    c: "#c9e5f6",
    w: "#fffdf0",
    r: "#a53f2c",
    o: "#f5722e",
    a: "#ffad48",
    y: "#ffda87",
    v: "#3aa1ff",
  };
  function rect(color, x, y, w = 1, h = 1) {
    ctx.fillStyle = palette[color] || color;
    ctx.fillRect(x, y, w, h);
  }
  function sprite(x, y, rows) {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) if (row[i] !== ".") rect(row[i], x + i, y + j);
    });
  }
  function stroke(color, size, ...points) {
    for (let i = 2; i < points.length; i += 2) {
      const x = points[i - 2],
        y = points[i - 1],
        dx = points[i] - x,
        dy = points[i + 1] - y;
      const steps = Math.max(1, Math.abs(dx), Math.abs(dy));
      for (let j = 0; j <= steps; j++) {
        rect(color, Math.round(x + (dx * j) / steps) - (size >> 1), Math.round(y + (dy * j) / steps) - (size >> 1), size, size);
      }
    }
  }

  function bed() {
    ctx.save();
    ctx.translate(4, 0);
    rect("k", 12, 94, 128, 8);
    rect("b", 16, 102, 120, 2);
    rect("n", 21, 104, 14, 2);
    rect("n", 117, 104, 14, 2);
    rect("s", 13, 94, 126, 2);
    rect("c", 14, 94, 124);
    rect("d", 19, 95, 114);
    rect("n", 13, 97, 126, 4);
    rect("b", 14, 97, 124);
    for (const x of [16, 42, 107, 133]) {
      rect("k", x, 98, 3, 3);
      rect("l", x, 98, 2, 2);
      rect("d", x + 1, 99);
    }
    for (const x of [23, 114]) for (let i = 0; i < 3; i++) stroke("a", 2, x + i * 5, 100, x + i * 5 + 2, 98);
    rect("k", 52, 98, 48, 3);
    for (let x = 53; x < 100; x += 3) rect(x < 53 + (46 * time) / end ? "v" : "b", x, 99, 2);
    ctx.restore();
  }
  // Projected specimen viewed along its thickness, with a square gauge
  // section and a solid grip tab at each end.
  // Each row is a pixel sample of the projected unit cell (# = solid).
  const cell = [
    "##################",
    ".################.",
    "..##############..",
    "...############...",
    "....##########....",
    ".....###..###.....",
    "....###....###....",
    "#####........#####",
    "###............###",
    "###............###",
    "#####........#####",
    "....###....###....",
    ".....###..###.....",
    "....##########....",
    "...############...",
    "..##############..",
    ".################.",
    "##################",
  ];
  const scale = 3,
    pitch = cell.length,
    gauge = 10 * pitch,
    tab = 4 * pitch;
  const width = gauge + 2 * tab,
    center = 80,
    left = center - width / (2 * scale),
    top = 27;
  const sample = document.createElement("canvas");
  sample.width = width;
  sample.height = gauge;
  const metal = sample.getContext("2d");
  function occupied(x, y) {
    if (y < 0 || y >= gauge || x < 0 || x >= width) return false;
    return x < tab || x >= tab + gauge || cell[y % pitch][x % pitch] === "#";
  }
  // Fuse the raised initials into the source metal so the print path,
  // heat, defects and springback act on them along with the lattice.
  function embossInitials() {
    const letters = [
      "#####....#####....##...##",
      "######...######...##...##",
      "##..###..##..###..##...##",
      "##...##..##...##...##.##.",
      "##...##..##...##...#####.",
      "##...##..##...##....###..",
      "##..###..##..###....###..",
      "######...######.....###..",
      "#####....#####......###..",
    ];
    const unit = 5;
    const x0 = Math.floor((width - letters[0].length * unit) / 2);
    const y0 = Math.floor((gauge - letters.length * unit) / 2);
    const face = metal.createLinearGradient(x0, y0, x0 + 5, y0 + letters.length * unit);
    face.addColorStop(0, "#ffffff");
    face.addColorStop(0.46, "#c6e6ff");
    face.addColorStop(0.5, "#95bddd");
    face.addColorStop(1, "#edfaff");
    function layer(color, margin, dy) {
      metal.fillStyle = color;
      letters.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) {
          if (row[i] === "#") metal.fillRect(x0 + i * unit - margin, y0 + j * unit - margin + dy, unit + 2 * margin, unit + 2 * margin);
        }
      });
    }
    layer("#122740", 3, 1);
    layer("#345577", 1, 2);
    layer("#ffffff", 0, -1);
    layer(face, 0, 0);
  }
  function prepareSample() {
    const image = metal.createImageData(width, gauge);
    for (let y = 0; y < gauge; y++) {
      for (let x = 0; x < width; x++) {
        if (!occupied(x, y)) continue;
        const u = x + 0.42 * y;
        const reflection = 27 * Math.sin(u * 0.041) + 13 * Math.cos(u * 0.087) + 17 * Math.sin(y * 0.032);
        const brush = ((y * 53) % 19) - 9;
        let shade = 128 + reflection + brush;
        if (!occupied(x, y - 1)) shade = 236;
        else if (!occupied(x - 1, y)) shade = 198;
        else if (!occupied(x, y + 1)) shade = 55;
        else if (!occupied(x + 1, y)) shade = 86;
        const i = (y * width + x) * 4;
        image.data[i] = shade * 0.85 - 9;
        image.data[i + 1] = shade + 6;
        image.data[i + 2] = shade + 29;
        image.data[i + 3] = 255;
      }
    }
    metal.putImageData(image, 0, 0);
    embossInitials();
    // Engraved fiducials and alignment marks on the solid tabs.
    for (const x of [0, width - tab]) {
      metal.fillStyle = "#20395570";
      metal.fillRect(x + 5, 2, tab - 10, gauge - 4);
      metal.fillStyle = "#b9d8f2";
      metal.fillRect(x + 5, 2, 1, gauge - 4);
      for (let j = 0; j < 2; j++) {
        const y = j ? gauge - 21 : 20;
        metal.fillStyle = "#b4cde3";
        metal.fillRect(x + 27, y, 18, 1);
        metal.fillRect(x + 36, y - 9, 1, 19);
        metal.fillStyle = "#243951";
        metal.fillRect(x + 34, y - 2, 5, 5);
      }
      for (let y = 9; y < gauge; y += 9) {
        metal.fillStyle = "#152c48";
        metal.fillRect(x === 0 ? tab - 5 : 1 + width - tab, y, 4, 1);
      }
    }
  }
  prepareSample();

  // Each sweep deposits a band of the specimen one column at a time.
  // The opening half-pass starts under the visor at the center of the bed.
  const pristine = metal.getImageData(0, 0, width, gauge);
  const print = metal.createImageData(width, gauge);
  const base = Math.round(gauge * (1 - initialFraction));
  const passes = base / pitch;
  const lastColumn = width * (passes + 1);
  const defects = new Set();
  let column;
  function resetPrint() {
    clock = 0;
    column = width / 2;
    print.data.set(pristine.data);
    print.data.fill(0, 0, base * width * 4);
    metal.putImageData(print, 0, 0);
    defects.clear();
    drips.length = 0;
    spatter.length = 0;
  }
  function pathAt(t) {
    const sweep = 0.5 + (passes + 0.5) * clamp(t / meltEnd);
    const pass = Math.floor(sweep);
    const f = sweep - pass;
    // Slow down near the turnaround without dwelling at either end.
    return Math.round(width * (pass + 0.55 * f + 0.45 * ease(f)));
  }
  function scanX(n) {
    return Math.floor(n / width) % 2 ? width - 1 - (n % width) : n % width;
  }
  function edge(pass, x) {
    if (pass < 0) return base;
    if (pass === 0) return base - Math.round(8 * ease(clamp((x - width / 2) / 32)));
    return base - pass * pitch;
  }
  function noise(n) {
    const v = Math.sin(n * 78.233) * 43758.5453;
    return v - Math.floor(v);
  }
  // Mirror the cell onto its upper-left diagonal. Select one strut at
  // a time, exposing a bright fracture face opposite a shadowed stub.
  function fracture(x, y) {
    const i = x % pitch;
    const j = y % pitch;
    const lower = j >= pitch / 2;
    const right = i >= pitch / 2;
    const key = Math.floor(y / pitch) * 40 + Math.floor((x - tab) / pitch) * 4 + 2 * lower + Number(right);
    if (!broken(key)) return 0;
    const u = right ? pitch - 1 - i : i;
    const v = lower ? pitch - 1 - j : j;
    const joint = key - Number(right) + (right ? 4 : 0) - 2 * lower;
    if (v >= 6 && u < 5 && broken(joint - 3) && broken(joint - 1) && broken(joint) && broken(joint + 2)) return -1;
    const split = 5 + Math.floor(noise(key + 263) * 2) + (u < 4 ? 1 : 0);
    const gap = 1 + Math.round(severity * 3);
    const start = split - Math.floor(gap / 2);
    if (v >= start && v < start + gap) return -1;
    if (v === start - 1) return lower ? 225 : 58;
    if (v === start + gap) return lower ? 58 : 225;
    return 0;
  }
  // A weak joint with all four arms missing cannot leave a floating bead.
  function broken(key) {
    const joint = Math.floor(key / 4) + (key % 2);
    const weak = noise(joint + 361);
    return noise(key + 17) < severity * (0.24 + 0.46 * weak);
  }

  // Draw each molten tongue as adjacent columns. Its rounded lower edge
  // advances into an existing cell, then cools to a permanent metal bridge.
  const drips = [];
  function soften(x, start, bottom, sag, born) {
    const cellX = Math.floor((x - tab) / pitch);
    const key = cellX + 10 * Math.floor(start / pitch);
    const strength = noise(key + 71);
    if (strength < 0.78 - 0.46 * severity || bottom - start < pitch) return;
    const centerX = 5 + 8 * noise(key + 53);
    const radius = 1.8 + severity * (1.5 + 3.8 * noise(key + 61));
    const u = ((x % pitch) - centerX) / radius;
    if (Math.abs(u) > 1) return;
    const round = Math.sqrt(1 - u * u);
    const y = start + sag + 3;
    const stop = Math.min(bottom, y + Math.round((5 + 10 * strength) * severity * round));
    if (stop <= y) return;
    const shine = Math.max(0, 1 - 4 * Math.abs(u + 0.38));
    drips.push({ x, y, stop, born, shade: 75 + 51 * round - 32 * u + 85 * shine });
  }
  function flow(finish = false) {
    for (let i = drips.length - 1; i >= 0; i--) {
      const { x, y, stop, born, shade } = drips[i];
      const age = finish ? 1 : (clock - born) / 680;
      const tip = y + Math.round((stop - y) * ease(clamp(age * 2.4)));
      drips[i].tip = tip;
      drips[i].glow = 1 - ease(clamp(age));
      for (let row = y; row < tip; row++) {
        const k = (row * width + x) * 4;
        const steel = row === tip - 1 ? 57 : shade + 18 * Math.sin((row - y) * 0.6);
        print.data[k] = steel * 0.84;
        print.data[k + 1] = steel;
        print.data[k + 2] = steel + 26;
        print.data[k + 3] = 255;
      }
      if (age >= 1) drips.splice(i, 1);
    }
  }
  function deposit(stop, elapsed, finish = false) {
    if (column >= stop && !drips.length) return;
    const first = column;
    for (; column < stop; column++) {
      const pass = Math.floor(column / width);
      const x = scanX(column);
      const start = edge(pass, x);
      const bottom = edge(pass - 1, x);
      const u = (x - tab) / gauge;
      const lattice = u >= 0 && u < 1;
      const hot = lattice && mode === "high";
      const cold = lattice && mode === "low";
      // Deflect the webs downward, keeping the tabs and ball contact fixed.
      const sag = hot ? severity * (10 + 5 * Math.sin(x * 0.19)) * Math.sin(2 * Math.PI * u) ** 2 : 0;
      if (hot && bottom > start) {
        defects.add("high");
        soften(x, start, bottom, Math.round(sag * (1 - start / base)), clock - (elapsed * (stop - column)) / (stop - first));
      }
      for (let y = start; y < bottom; y++) {
        const sourceY = y - Math.round(sag * (1 - y / base));
        if (sourceY < 0) continue;
        const to = (y * width + x) * 4;
        const from = (sourceY * width + x) * 4;
        if (!pristine.data[from + 3]) continue;
        const face = cold ? fracture(x, y) : 0;
        if (face < 0) {
          defects.add("low");
          continue;
        }
        print.data[to] = face ? face * 0.8 : pristine.data[from];
        print.data[to + 1] = face || pristine.data[from + 1];
        print.data[to + 2] = face ? face + 24 : pristine.data[from + 2];
        print.data[to + 3] = 255;
      }
    }
    flow(finish);
    metal.putImageData(print, 0, 0, 0, 0, width, base);
  }

  function supports(release) {
    for (let x = left + 3; x < left + width / scale; x += 6) {
      const fixed = Math.abs(x - center) > 30;
      const height = fixed ? 7 : 7 - Math.round(7 * clamp(2 * release - Math.abs(x - center) / 30));
      if (!height) continue;
      rect("b", x - 2, 94 - height, 4, height);
      rect("s", x - 1, 94 - height, 1, height);
      rect("l", x - 2, 94 - height, 4);
    }
  }

  const view = printer.querySelector(".print-view");
  const raccoon = view.querySelector(".pixel-raccoon");
  const laser = view.querySelector(".visor-beam");
  const beam = laser.querySelector("#beam-axis");
  function placeRaccoon(x, y, pose, sinceHit) {
    if (pose !== "flight") beam.removeAttribute("d");
    raccoon?.dispatchEvent(new CustomEvent("raccoonpose", { detail: { pose, sinceHit, mode, elapsed: time - meltEnd } }));
    view.style.setProperty("--raccoon-x", (x / 160) * 100 + "%");
    view.style.setProperty("--raccoon-y", (y / 112) * 100 + "%");
  }

  // Droplets keep the origin and velocity they had when ejected. The
  // physical clock stops on pause and runs independently of scan speed.
  const spatter = [];
  let clock = 0;
  function poolAt(t) {
    const n = Math.min(lastColumn - 1, pathAt(t));
    const pass = Math.floor(n / width);
    const x = scanX(n);
    const depth = (edge(pass, x) + edge(pass - 1, x)) / 2;
    return [left + Math.floor(x / scale), top + Math.floor(depth / scale)];
  }
  function eject(scan) {
    if (mode !== "high" || !scan) return;
    // Sample between frames so fast passes still leave a continuous spray.
    for (let i = Math.floor(clock / 12) + 1; i * 12 <= clock + scan; i++) {
      const born = i * 12;
      const [x, y] = poolAt(time + (born - clock) * rate);
      const burst = i % 9 === 0 ? 4 : 1;
      for (let j = 0; j < burst; j++) {
        const seed = i * 7 + j;
        const speed = (0.52 + 0.48 * severity) * (0.5 + noise(seed) * 0.5);
        spatter.push({
          born,
          x,
          y,
          vx: (noise(seed + 1) - 0.5) * 158 * speed,
          vy: (70 + 71 * noise(seed + 2)) * speed,
          life: 0.18 + 0.3 * noise(seed + 3),
        });
      }
    }
  }
  function drawSpatter() {
    ctx.save();
    for (const drop of spatter) {
      const age = (clock - drop.born) / 1000;
      const fade = age / drop.life;
      if (fade >= 1) continue;
      const point = (t) => [Math.round(drop.x + drop.vx * t), Math.round(drop.y - drop.vy * t + 240 * t * t)];
      const [x, y] = point(age);
      if (y > drop.y) continue;
      const tail = point(Math.max(0, age - 0.051 * (1 - fade)));
      ctx.globalAlpha = 0.96 * (1 - fade ** 2);
      stroke(fade < 0.48 ? "#ff691c" : "#e5471a", 1, ...tail, x, y);
      ctx.globalAlpha = 1 - fade ** 3;
      rect(fade < 0.22 ? "w" : fade < 0.58 ? "y" : "a", x, y);
    }
    ctx.restore();
  }
  function scan(fraction, x, y) {
    if (raccoon?.getAttribute("aria-pressed") === "true") {
      placeRaccoon(11, y - 26, "perch");
      return;
    }
    const dx = Math.round(left + 3 + 82 * fraction + 11 * Math.sin(Math.PI * fraction));
    const dy = Math.round((y - top) * 0.3 + 1.3 * (1 + Math.sin(time / 210)));
    placeRaccoon(dx, dy, "flight");
    beam.setAttribute("d", `M${dx + 14} ${dy + 12}L${x + 0.5} ${y + 0.5}`);
    rect("#ff3b1740", x - 4, y - 1, 9, 3);
    rect("y", x - 3, y, 7);
    rect("w", x - 2, y, 5);
    const hot = mode === "high";
    const sparks = mode === "low" ? 5 : hot ? 18 : 13;
    for (let i = 0; i < sparks; i++) {
      const t = (i * 0.618 + clock / 280) % 1;
      const spread = hot ? 1 + severity : 1;
      const px = x + Math.round(Math.sin(i * 4) * 12 * t * spread);
      const py = y + Math.round(((-12 + 4 * Math.cos(i)) * t + 8 * t * t) * spread);
      rect(t < 0.4 ? "y" : "o", px, py);
    }
  }
  function build() {
    const [x, y] = poolAt(time);
    const heat = 1 - clamp((time - meltEnd) / (coolEnd - meltEnd));
    const pass = Math.floor(column / width);
    const front = column % width;
    ctx.save();
    ctx.translate(left, top);
    ctx.scale(1 / scale, 1 / scale);
    ctx.drawImage(sample, 0, 0);
    ctx.globalCompositeOperation = "source-atop";
    ctx.globalAlpha = heat;
    // Follow the two terrace heights on either side of the moving pool.
    const tint = ctx.createLinearGradient(0, 0, 0, 70);
    tint.addColorStop(0, "#ffcb65");
    tint.addColorStop(0.08, "#ff611ac7");
    tint.addColorStop(0.23, "#f7461499");
    tint.addColorStop(0.55, "#f6571d36");
    tint.addColorStop(1, "#f6581c00");
    for (let i = 0; i < width; i += scale) {
      const crossed = (pass % 2 ? width - 1 - i : i) < front;
      const surface = edge(crossed ? pass : pass - 1, i);
      ctx.translate(0, surface);
      rect(tint, i, 0, scale, 70);
      ctx.translate(0, -surface);
    }
    // Hot tips remain bright for a moment after the beam has moved on.
    for (const { x, y, tip, glow } of drips) {
      if (tip <= y) continue;
      ctx.globalAlpha = glow;
      rect("#ff701e", x, y, 1, tip - y);
      rect("#ffe295", x, tip - 1, 1, 1);
    }
    ctx.restore();
    if (time < meltEnd) scan((x - left) / (width / scale), x, y);
    drawSpatter();
  }

  // Illustrative springback. The shape and slope match the fixed tabs
  // at both boundaries. This is not a measured or simulated displacement.
  const amplitude = 5;
  const deflection = (t) => amplitude * ease(clamp((t - launchTime + 110) / 235));
  function releasedSample() {
    const lift = scale * deflection(time);
    ctx.save();
    ctx.translate(left, top);
    ctx.scale(1 / scale, 1 / scale);
    for (let x = 0; x < width; x++) {
      const u = (2 * x - width) / gauge;
      const dy = Math.round(lift * Math.max(0, 1 - u * u) ** 2);
      ctx.drawImage(sample, x, 0, 1, gauge, x, -dy, 1, gauge);
    }
    ctx.restore();
  }
  // The lift and first free flight are continuous at launch. After contact
  // the ball leaves the print area on a second, much faster arc.
  function bounceHeight(t) {
    if (t < launchTime) {
      const drop = clamp((t - dropStart) / 590);
      return (top - deflection(t)) * drop ** 2 - 4;
    }
    const u = (t - launchTime) / 740;
    return top - 4 - amplitude + (amplitude - deflection(launchTime)) * (1 - u) - 44 * u * (1 - u);
  }
  const contactY = Math.round(bounceHeight(hitTime));
  const tipAtHit = [center - 7, contactY + 2];
  function tableTennis() {
    const elapsed = Math.max(0, time - hitTime);
    const flight = elapsed / 1000;
    const x = center + 186 * flight;
    const y = time < hitTime ? bounceHeight(time) : contactY - 38 * flight + 61 * flight ** 2;
    if (x > 182) return;
    if (elapsed > 50) {
      const length = Math.min(15, Math.round((x - center) * 0.5));
      stroke("#75bdffbb", 1, Math.round(x - 5 - length), Math.round(y + 2), Math.round(x - 5), Math.round(y));
      stroke("#ffcc76", 1, Math.round(x - 6 - length * 0.6), Math.round(y + 4), Math.round(x - 6), Math.round(y + 3));
    }
    sprite(Math.round(x) - 3, Math.round(y) - 3, ["..lll..", ".cwwwc.", "lwwwwwl", "cwwwwwl", "lwwwwcl", ".lccls.", "..sss.."]);
  }
  function impact() {
    const t = (time - hitTime) / 175;
    if (t < 0 || t >= 1) return;
    const x = center - 3,
      y = contactY + 1;
    if (t < 0.35) sprite(x - 2, y - 2, ["..y..", "..w..", "ywwwy", "..w..", "..y.."]);
    for (const [vx, vy] of [
      [-5, -8],
      [2, -9],
      [8, 5],
      [1, 9],
    ]) {
      const at = (u) => [Math.round(x + vx * u), Math.round(y + vy * u)];
      stroke(t < 0.5 ? "y" : "a", 1, ...at(0.3 + t), ...at(0.66 + 0.7 * t));
    }
  }

  // A curved, ringed tail pivots at the hip. The tip and the outgoing
  // ball share one contact point, regardless of playback frame rate.
  function swingTail(hipX, hipY) {
    const t = time - hitTime;
    const load = ease(clamp((t + 365) / 230));
    const sweep = clamp((t + 135) / 135);
    const follow = clamp(t / 190);
    const tuck = ease(clamp((t - 180) / 130));
    const endX = hipX + 5 + 6 * load;
    const endY = hipY - 10 + 10 * load;
    const tx = endX + (tipAtHit[0] - endX) * sweep ** 2 - 9 * follow ** 2 - 6 * tuck;
    const ty = endY + (tipAtHit[1] - endY) * sweep ** 2 - 8 * (1 - (1 - follow) ** 2) + 9 * tuck;
    const cx = hipX + 12 + 4 * follow,
      cy = hipY - 9 * (1 - load) + 5 * load - 9 * follow;
    const stripes = ["n", "b", "l", "c", "l", "n", "b", "n", "l", "c", "l", "l", "d", "b", "n"];
    // Overlap the segments to keep the outline solid around tight bends.
    for (const outline of [true, false]) {
      stripes.forEach((color, i) => {
        const u = i / (stripes.length - 1),
          v = 1 - u;
        const x = Math.round(v * v * hipX + 2 * v * u * cx + u * u * tx);
        const y = Math.round(v * v * hipY + 2 * v * u * cy + u * u * ty);
        const r = (i < 4 ? 2 : 3) + (outline ? 1 : 0);
        const ink = outline ? "k" : color;
        rect(ink, x - r + 1, y - r, 2 * r - 1, 2 * r + 1);
        rect(ink, x - r, y - r + 1, 2 * r + 1, 2 * r - 1);
      });
    }
  }
  function animateRaccoon() {
    const landing = ease(clamp((time - meltEnd) / 600));
    const t = time - hitTime;
    const awake = raccoon?.getAttribute("aria-pressed") !== "true";
    if (awake && ((t >= -460 && t < -365) || (t >= 310 && t < 400))) {
      // Briefly face the viewer as the tail passes behind the body.
      placeRaccoon(20, 1, "turn", t);
    } else if (awake && t >= -365 && t < 310) {
      // The sprite turns around the head, so the hip moves toward the ball.
      const push = ease(clamp((t + 175) / 175));
      const settle = ease(clamp(t / 295));
      const x = 29 + 3 * push - 3 * settle;
      const y = 1 - 3 * Math.sin(Math.PI * clamp((t + 155) / 380));
      swingTail(x + 26, y + 18);
      placeRaccoon(x, y, "swing", t);
    } else {
      const landAfterHit = t > 0 ? Math.sin(Math.PI * clamp((t - 400) / 225)) : 0;
      placeRaccoon(29 - 18 * landing + 2 * landAfterHit, landing, "perch", t);
    }
  }
  function draw() {
    ctx.clearRect(0, 0, 160, 112);
    if (time <= coolEnd) build();
    else {
      releasedSample();
      if (time > dropStart) tableTennis();
    }
    if (time >= meltEnd) {
      animateRaccoon();
      impact();
    }
    supports(ease(clamp((time - coolEnd) / (cutEnd - coolEnd))));
    bed();
    printer.style.setProperty("--progress", (100 * time) / end + "%");
    const stage = time < meltEnd ? 0 : time < coolEnd ? 1 : 2;
    const labels = {
      low: [
        "Too little heat leaves struts disconnected. Raise the power or slow the raccoon down.",
        "As the metal cools, gaps remain where the thin struts failed to fuse.",
        "The lattice springs up, but the broken struts stay disconnected.",
      ],
      normal: [
        "The raccoon’s visor focuses a laser on the metal powder, melting one layer at a time.",
        "The supports restrict shrinkage as the metal cools, leaving residual stress in the print.",
        "",
      ],
      high: [
        "The struts are melting and dripping into the openings. Lower the power or fly faster.",
        "Molten metal sags into the openings and solidifies, closing some of the cells.",
        "The lattice springs up, but the collapsed cells stay closed.",
      ],
      mixed: [
        "",
        "Some struts failed to join. Elsewhere, molten metal flowed into the openings.",
        "The lattice springs up with both incomplete seams and heat damage still visible.",
      ],
    }[stage === 0 ? mode : defects.size > 1 ? "mixed" : defects.values().next().value || "normal"];
    if (status.textContent !== labels[stage]) {
      status.textContent = labels[stage];
      canvas.setAttribute(
        "aria-label",
        [
          "A flying raccoon uses its laser visor to print a metal lattice with DDY at its center.",
          "The metal lattice with raised DDY initials cools on temporary supports.",
          "The DDY lattice lifts a table tennis ball. The raccoon swings its striped tail and sends the ball flying.",
        ][stage] +
          (defects.has("high") ? " The overheated struts sag into the openings." : "") +
          (defects.has("low") ? " The layers have gaps." : "")
      );
      stages.forEach((button, i) => button.setAttribute("aria-pressed", i === stage));
    }
  }
  function updateControls() {
    const next = time < meltEnd ? "Cool" : time < coolEnd ? "Release" : "Restart";
    const title = reducedMotion.matches ? next : playing ? "Pause" : paused ? "Resume" : time === end ? "Replay" : "Start print";
    action.querySelector("span").textContent = title;
    action.classList.toggle("is-running", playing);
    view.classList.toggle("is-paused", paused);
    draw();
  }

  // Speed only affects the scan. Carry any leftover time in the frame
  // across the melt/cool boundary at the normal playback rate.
  function advance(now) {
    const delta = Math.max(0, now - lastTick);
    const scan = Math.min(delta, Math.max(0, meltEnd - time) / rate);
    eject(scan);
    clock += delta;
    while (spatter.length && clock - spatter[0].born >= 480) spatter.shift();
    time = Math.min(end, time + scan * rate + (delta - scan));
    deposit(pathAt(time), delta);
    lastTick = Math.max(lastTick, now);
  }
  function tick(now) {
    advance(now);
    if (time === end) {
      playing = false;
      updateControls();
      return;
    }
    draw();
    frame = requestAnimationFrame(tick);
  }

  function inspect(i) {
    cancelAnimationFrame(frame);
    playing = false;
    paused = false;
    time = keyframes[i];
    if (i === 0) resetPrint();
    else deposit(lastColumn, 0, true);
    spatter.length = 0;
    updateControls();
  }

  // Relative heat input for this illustration only, not machine settings.
  function updateSettings() {
    if (playing) advance(performance.now());
    rate = speed.valueAsNumber;
    const level = power.valueAsNumber;
    const low = Math.ceil(45 * rate);
    const high = Math.min(Number(power.max), Math.round(70 * rate));
    mode = level < low ? "low" : level > high ? "high" : "normal";
    const distance = Math.max(low - level, level - high, 0);
    severity = mode === "normal" ? 0 : 0.32 + 0.68 * clamp(distance / (30 * rate));
    const position = (n) => (100 * (n - power.min)) / (power.max - power.min) + "%";
    printer.style.setProperty("--low", position(low));
    printer.style.setProperty("--high", position(high));
    laser.style.opacity = mode === "low" ? 1 - severity * 0.6 : 1;
    printer.querySelector('output[for="laser-power"]').value = level + "%";
    printer.querySelector('output[for="flight-speed"]').value = rate.toFixed(1) + "×";
    power.setAttribute("aria-valuetext", level + "%, " + (mode === "normal" ? "recommended" : "too " + mode));
    speed.setAttribute("aria-valuetext", rate.toFixed(1) + " times normal speed");
    guide.textContent = `Recommended ${low}–${high}%`;
    duration.textContent = `Melt time ${(meltEnd / rate / 1000).toFixed(1)} s`;
    if (!printer.hidden) draw();
  }
  power.addEventListener("input", updateSettings);
  speed.addEventListener("input", updateSettings);
  stages.forEach((button, i) => button.addEventListener("click", () => inspect(i)));
  action.addEventListener("click", () => {
    if (reducedMotion.matches) return inspect(time < meltEnd ? 1 : time < coolEnd ? 2 : 0);
    if (playing) {
      cancelAnimationFrame(frame);
      paused = true;
    } else {
      if (raccoon?.getAttribute("aria-pressed") === "true") raccoon.click();
      if (!paused) {
        time = 0;
        resetPrint();
      }
      paused = false;
      lastTick = performance.now();
      frame = requestAnimationFrame(tick);
    }
    playing = !playing;
    updateControls();
  });
  view.addEventListener("raccoonchange", () => {
    if (playing && raccoon.getAttribute("aria-pressed") === "true") action.click();
    else draw();
  });
  reducedMotion.addEventListener("change", () => inspect(0));
  resetPrint();
  updateSettings();
  printer.hidden = false;
  updateControls();
})();
