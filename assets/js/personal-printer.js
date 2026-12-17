(() => {
  const printer = document.querySelector(".printer");
  const canvas = printer.querySelector('canvas[role="img"]');
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const clamp = (n) => Math.max(0, Math.min(1, n));
  const ease = (t) => t * t * (3 - 2 * t);
  const action = printer.querySelector(".print-action");
  const status = printer.querySelector(".printer-label");
  const stages = [...printer.querySelectorAll(".stages button")];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const initialFraction = 0.5,
    meltEnd = 6500 * (1 - initialFraction),
    coolEnd = meltEnd + 2700,
    cutEnd = coolEnd + 700,
    dropStart = coolEnd,
    launchTime = cutEnd + 110,
    end = launchTime + 1520;
  const keyframes = [0, meltEnd + 880, end];
  let time = keyframes[0],
    playing = false,
    paused = false,
    start,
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
  const rows = Array.from({ length: gauge }, () => []);
  function occupied(x, y) {
    if (y < 0 || y >= gauge || x < 0 || x >= width) return false;
    return x < tab || x >= tab + gauge || cell[y % pitch][x % pitch] === "#";
  }
  function prepareSample() {
    const image = metal.createImageData(width, gauge);
    for (let y = 0; y < gauge; y++) {
      for (let x = 0; x < width; x++) {
        if (!occupied(x, y)) continue;
        rows[y].push(x);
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
  const beam = view.querySelector("#beam-axis");
  function placeRaccoon(x, y, pose) {
    if (pose !== "flight") beam.removeAttribute("d");
    if (view.dataset.pose !== pose) view.dataset.pose = pose;
    view.style.setProperty("--raccoon-x", (x / 160) * 100 + "%");
    view.style.setProperty("--raccoon-y", (y / 112) * 100 + "%");
  }

  // The beam stays attached to the center of the visor, even as its
  // target skips across a hole in the metal.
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
    for (let i = 0; i < 13; i++) {
      const t = (i * 0.618 + time / 480) % 1;
      rect(t < 0.4 ? "y" : "o", x + Math.round(Math.sin(i * 4) * 12 * t), y + Math.round((-12 + 4 * Math.cos(i)) * t + 8 * t * t));
    }
  }
  function build() {
    const surface = Math.round(gauge * (1 - initialFraction) * (1 - clamp(time / meltEnd)));
    const row = rows[surface];
    const fraction = 0.5 + 0.5 * Math.sin(Math.PI * 3.5 * clamp(time / meltEnd));
    const x = row[Math.round((row.length - 1) * fraction)];
    const heat = 1 - clamp((time - meltEnd) / (coolEnd - meltEnd));
    ctx.save();
    ctx.translate(left, top);
    ctx.scale(1 / scale, 1 / scale);
    ctx.drawImage(sample, 0, surface, width, gauge - surface, 0, surface, width, gauge - surface);
    ctx.globalCompositeOperation = "source-atop";
    ctx.globalAlpha = heat;
    for (const [height, tint] of [
      [96, "#f6581c16"],
      [48, "#ff692728"],
      [26, "#ff4a1666"],
      [13, "#ee441888"],
      [7, "#ff7e25ce"],
      [3, "#ffcc66"],
    ]) {
      rect(tint, 0, surface, width, height);
    }
    rect("w", x - 6, surface, 13, 2);
    ctx.restore();
    if (time < meltEnd) scan(fraction, left + Math.floor(x / scale), top + Math.floor(surface / scale));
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
  function tableTennis() {
    const restY = top - 4 - amplitude;
    let y = top - 4 - deflection(time);
    if (time < launchTime) {
      const drop = clamp((time - dropStart) / 590);
      y = (y + 4) * drop ** 2 - 4;
    } else {
      // Parabolic flights with successively lower rebounds.
      let elapsed = time - launchTime;
      y = restY;
      for (const [duration, height, offset = 0] of [
        [740, 11, amplitude - deflection(launchTime)],
        [420, 3.5],
        [240, 1.1],
      ]) {
        if (elapsed <= duration) {
          const t = elapsed / duration;
          y += offset * (1 - t) - 4 * height * t * (1 - t);
          break;
        }
        elapsed -= duration;
      }
    }
    sprite(center - 3, Math.round(y) - 3, ["..lll..", ".cwwwc.", "lwwwwwl", "cwwwwwl", "lwwwwcl", ".lccls.", "..sss.."]);
  }
  function draw() {
    ctx.clearRect(0, 0, 160, 112);
    if (time <= coolEnd) build();
    else {
      releasedSample();
      if (time > dropStart) tableTennis();
    }
    if (time >= meltEnd) {
      const landing = ease(clamp((time - meltEnd) / 600));
      placeRaccoon(29 - 18 * landing, landing, "perch");
    }
    supports(ease(clamp((time - coolEnd) / (cutEnd - coolEnd))));
    bed();
    printer.style.setProperty("--progress", (100 * time) / end + "%");
    const stage = time < meltEnd ? 0 : time < coolEnd ? 1 : 2;
    const labels = [
      "The raccoon’s visor focuses a laser on the metal powder, melting one layer at a time.",
      "The supports restrict shrinkage as the metal cools, leaving residual stress in the print.",
      "Removing supports redistributes residual stress. The bend is exaggerated to bounce the ball.",
    ];
    if (status.textContent !== labels[stage]) {
      status.textContent = labels[stage];
      canvas.setAttribute(
        "aria-label",
        [
          "A flying raccoon uses its laser visor to build a metal lattice",
          "The metal lattice cools on temporary supports",
          "The lattice springs up and bounces a table tennis ball, which settles in the center",
        ][stage]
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

  function tick(now) {
    time = Math.min(end, Math.max(0, now - start));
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
    updateControls();
  }

  stages.forEach((button, i) => button.addEventListener("click", () => inspect(i)));
  action.addEventListener("click", () => {
    if (reducedMotion.matches) return inspect(time < meltEnd ? 1 : time < coolEnd ? 2 : 0);
    if (playing) {
      cancelAnimationFrame(frame);
      paused = true;
    } else {
      if (raccoon?.getAttribute("aria-pressed") === "true") raccoon.click();
      if (!paused) time = 0;
      paused = false;
      start = performance.now() - time;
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
  printer.hidden = false;
  updateControls();
})();
