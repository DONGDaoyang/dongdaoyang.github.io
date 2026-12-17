// The raccoon flies over the build on Research and rests beside the
// site name on Publications and Software.
(() => {
  const stage = document.querySelector(".print-view");
  const toggle = document.querySelector("#navbar [data-nav-toggle]");
  if (!stage && !toggle) return;
  const pet = document.createElement("button");
  pet.className = "pixel-raccoon";
  pet.type = "button";
  const art = document.createElement("canvas");
  art.width = 48;
  art.height = 26;
  art.setAttribute("aria-hidden", "true");
  const ctx = art.getContext("2d");
  if (!ctx) return;
  pet.append(art);
  if (stage) stage.append(pet);
  else toggle.before(pet);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const colors = {
    k: "#090f20",
    n: "#1c2940",
    b: "#3a506d",
    d: "#657f9b",
    l: "#99b2cc",
    c: "#d3e8f5",
    w: "#fffaf1",
    h: "#ffc0ac",
    a: "#ffb546",
    y: "#fff09e",
    p: "#842135",
    r: "#d52d38",
    o: "#ff5a42",
    s: "#ff9290",
    v: "#398ee8",
    i: "#75dfff",
  };
  function stamp(x, y, rows, target = ctx) {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        if (row[i] !== ".") {
          target.fillStyle = colors[row[i]];
          target.fillRect(x + i, y + j, 1, 1);
        }
      }
    });
  }

  // A broad striped tail, silver cheeks and a dark eye mask.
  const tail = [
    "................nnnn...",
    "..............nbdddnn..",
    ".............cllnnnbnk.",
    "............wclldnnnnk.",
    "...........ndcllddnnnk.",
    "..........nnnlldddbkk..",
    ".......cclnnnnbbdbk....",
    ".....bdwwlbnnnnkkk.....",
    "...nbnldclbbnkk........",
    "..ndnnblddbkk..........",
    ".ndnnnnlbbk............",
    ".bnnnnbkk..............",
    ".nnnnkk................",
    "..kkk..................",
  ];
  const head = [
    "...llll...........llll...",
    "..lccccd.........dcccll..",
    ".lcnnnnld..llll.dlnnnncl.",
    ".dnhhhnnllcccccllnnhhhnd.",
    ".dnhhnblddddlldddlbnhhnd.",
    ".dnnblddbbbdlddbbddlbnnd.",
    "..nbldbbdddlcldddbbdlbn..",
    "..dlcccccblcwcbdcccccld..",
    ".dlwwcnnnnbcwcbnnnncwwld.",
    ".dlcnnnnnnncwcnnnnnnncld.",
    "dlcnnnnnnnncwcnnnnnnnncld",
    "dcbnnnnnnnncwcnnnnnnnnbcd",
    "dcbnnnnnnnlcwwcnnnnnnnbcd",
    "dcwnnnnnnlcwwwwclnnnnnwcd",
    ".dcwnnnnccwwwwwccnnnnwcd.",
    ".blcwhhcwwwkkkwwwchhwclb.",
    "..bdccwwwwwknkwwwwwccdb..",
    "...nbdlcwwwwkwwwwcldbn...",
    "....nbdlcwwkkkwwcldbn....",
    ".......nnbbllllbbnn......",
    "..........nnnnn..........",
  ];
  const openEye = [".kkk.", "kwwkk", "kwkkk", "kaook", ".kkk."];
  const smile = ["kwwkwwk", ".kkkkk.", "..ppp.."];
  const raisedVisor = ["..ldddddddddddddddl..", ".bbnnnnnnnnnnnnnnnnb.", "dbppppprrrrrrrpppppbd", "abrrrrrooooooorrrrrba", ".nbbbbbbbbbbbbbbbbbn."];
  // Reuse the pet's face without running an animation for each paper.
  const bandana = ["bblllllllllllllbb", "ndccwwwwwwwwwccdn", ".nbdddcccccdddbn.", "...nbddlccldbn...", ".....nnbdbnn.....", ".......nnn......."];
  const winkEye = [".....", "...cc", ".www.", "cc...", "....."];
  for (const badge of document.querySelectorAll(".first-author-raccoon, .coauthor-raccoon")) {
    const face = badge.getContext("2d");
    if (!face) continue;
    const coauthor = badge.classList.contains("coauthor-raccoon");
    if (coauthor) stamp(4, 18, bandana, face);
    stamp(0, 0, head, face);
    if (!coauthor) stamp(1, 4, raisedVisor, face);
    stamp(5, 10, openEye, face);
    stamp(16, 10, coauthor ? winkEye : openEye, face);
    stamp(9, 17, smile, face);
  }
  const cape = [
    [
      "...................oorrr",
      ".....oooooo......oorrrp.",
      "...oosooorrrooooorrrpp..",
      "..oorrrrrrrrrrrrrrrp....",
      ".orrrrrrrppprrrrppp.....",
      "orrrppppp...pppp........",
      "rppp....................",
    ],
    [
      "......ooooo.............",
      "....oosoooroooo.........",
      "...oorrroorrrrrooooooorr",
      "..orrrprrrrrrrrrrrrrpp..",
      ".orrppppprrrrrrrpppp....",
      "orrpp....ppppppp........",
      "rpp.....................",
    ],
  ];
  // One continuous lens with a recessed emitter. Lift it when the job ends.
  const visor = [
    "...cllllllllllllllc...",
    ".ldbbnnnnnnnnnnnnbbdl.",
    "dbkppppppppppppppppkbd",
    "akroooooooooooooooorka",
    "bkrssssssssssssssssrkb",
    ".nbppppppppppppppppbn.",
    "..dbbbbbbnnnnbbbbbbd..",
  ];
  const paw = ["..bbbn.", ".bdllbn", "nbdddbn", "knbbbnk", ".knnnk."];
  // Drive the timed gestures from the print clock, keeping idle animation
  // independent so the raccoon can blink before the visitor starts printing.
  let pose = "perch",
    mode = "normal",
    sinceHit = Infinity,
    elapsed = Infinity;
  function pulse(ms, duration) {
    return ms > 0 && ms < duration ? Math.sin((Math.PI * ms) / duration) : 0;
  }
  function draw(step) {
    const asleep = pet.getAttribute("aria-pressed") === "true";
    const hot = !asleep && mode === "high";
    const cold = !asleep && mode === "low";
    const flying = pose === "flight" && !asleep;
    const swinging = pose === "swing" && !asleep;
    const turning = pose === "turn" && !asleep;
    const watching = sinceHit > -1350 && sinceHit < 650;
    const blink = asleep || (!watching && step % 37 === 32);
    const sway = asleep ? 0 : Math.round(Math.sin(step * 0.45));
    const wave = asleep ? 0 : pulse(elapsed - 910, 1080);
    const landing = pulse(elapsed - 480, 310) + pulse(sinceHit - 400, 225);
    const windup = pulse(sinceHit + 365, 300);
    const cheer = asleep ? 0 : pulse(sinceHit - 515, 475);
    const earLift = stage && !asleep ? Math.round(2 * pulse(sinceHit + 1250, 520)) : 0;
    ctx.clearRect(0, 0, art.width, art.height);
    ctx.save();
    if (stage && !flying && !swinging && !turning) {
      ctx.translate(art.width, 0);
      ctx.scale(-1, 1);
    }
    if (turning) {
      ctx.translate(9, 0);
      // Keep the head centered while the shoulders turn underneath it.
      stamp(6, 16, [
        ".orrrrrrrrrrrrrro.",
        "oorrrrrrrrrrrrrroo",
        "..ppppoooooopppp..",
        "...bbbrraarrbbb...",
        "...bbllroorllbb...",
        "...bbllcllcllbb...",
        "....kblddddlbk....",
        ".....knbbbbnk.....",
        "......kkkkkk......",
      ]);
    } else {
      if (!swinging) stamp(25, (flying ? 10 : 11) + sway - earLift, tail);
      if (flying) stamp(23, 3 + sway, cape[Math.floor(step / 2) % 2]);
      else stamp(21, 12, ["...oorrrrpp.", "..orrrrroopp", ".orrrppprrrp", "orrpp...pppp", "rpp........."]);
      stamp(16, 12, [
        "....nnnnnnnnnn...",
        "...dbbbbbbbdddn..",
        "..nbbbbbbdddldbn.",
        ".nbbbbbbdlllldbn.",
        "nbbbbbbdddllldbbn",
        "nblccllbddllldbnk",
        "nbcwwwcbbddddbnnk",
        "knlwwwclbbddbbnk.",
        ".kncccllbnnbnnk..",
        "..knblllbnnnnk...",
        "...knnnnnnkkk....",
        ".....kkkkk.......",
      ]);
      stamp(14, 15, [
        "...orrrrrroooo.",
        "..orrrroooorrp.",
        ".orrrroooorrp..",
        "orrrrrryarrp...",
        "prrrrraayrp....",
        ".pprrrrap......",
        "...pppp........",
      ]);
    }
    const headY = flying ? 0 : asleep ? 4 : turning ? 2 : swinging ? 2 + Math.round(2 * windup) : 1 + Math.round(2 * landing + wave - earLift * 0.5);
    stamp(2, headY, head);
    if (hot) {
      stamp(6, headY + 14, [
        ".sss.........sss.",
        "sooss.......ssoos",
        ".sss..wwwww..sss.",
        "......kkkkk......",
        "......kpppk......",
        ".......rsr.......",
        ".......nkn.......",
      ]);
    } else if (cold) {
      stamp(6, headY + 15, ["iii...........iii", ".cc...........cc.", ".....wwkkkww.....", ".....wkwwwkw....."]);
    } else if (stage && !asleep) {
      stamp(11, headY + 17, smile);
    }
    if (flying) {
      stamp(3, 8, visor);
      stamp(10, 11, ["ssywwyss", "ooywwwyo", "..oyo..."]);
      stamp(0, 17 + sway, paw);
      stamp(26, 18 - sway, paw);
    } else {
      const look = watching && !asleep ? (swinging || turning ? 1 : -1) : 0;
      for (const x of [7, 18]) {
        const wink = (x === 7 && cheer > 0.45) || (swinging && Math.abs(sinceHit) < 65);
        const eye = hot ? ["c....", ".wc..", "...ww", ".wc..", "c...."] : cold ? [".....", "..ccc", "cckkk", "kwkkk", ".kvik"] : openEye;
        if (x === 18 && (hot || cold)) eye.forEach((row, i) => (eye[i] = [...row].reverse().join("")));
        stamp(x + look, headY + 10, blink || wink ? [".....", "d...d", ".ccc."] : eye);
      }
      const visorY = asleep ? 4 : 4 + Math.round(4 * Math.max(0, 1 - elapsed / 370));
      stamp(3, headY + visorY, raisedVisor);
      if (turning) {
        stamp(5, 21, paw);
        stamp(18, 21, paw);
      } else if (swinging) {
        stamp(9, 20 + Math.round(windup), paw);
        stamp(23, 19 + Math.round(2 * windup), paw);
      } else {
        const reach = Math.max(wave, cheer);
        const px = 12 - Math.round(reach * (11 + Math.sin(elapsed / 78)));
        const py = 21 - Math.round(5 * reach);
        if (reach > 0.15) {
          stamp(Math.round((px + 12) / 2), 19, ["bbddbb", "bllldb", "bbbbbn"]);
          if (reach > 0.8) stamp(px, py - 3, [".a.", "aya", ".a."]);
        }
        stamp(px, py, paw);
        stamp(23, 21, paw);
      }
    }
    // Keep the reactions visible beside the visor during the scan.
    if (hot) {
      stamp(25, headY + 4 + sway, ["..v..", ".viv.", ".viv.", "viwiv", "viwiv", "viiiv", ".vvv."]);
      stamp(0, headY + 1, ["o..a", ".o.a", "....", "aa.."]);
    } else if (cold) {
      stamp(26, headY + 2 + sway, ["...i...", ".i.i.i.", "..ici..", "iicwcii", "..ici..", ".i.i.i.", "...i..."]);
      stamp(0, headY + 4 - sway, [".i.", "ici", ".i."]);
    }
    ctx.restore();
  }
  let step = 0,
    timer;
  function refresh() {
    clearInterval(timer);
    const asleep = pet.getAttribute("aria-pressed") === "true";
    pet.title = asleep ? "Wake the raccoon" : "Let the raccoon sleep";
    pet.setAttribute("aria-label", "Raccoon sleep mode");
    draw(step);
    if (!asleep && !reduced.matches && !document.hidden && !stage?.classList.contains("is-paused")) {
      timer = setInterval(() => draw(++step), 120);
    }
  }
  pet.setAttribute("aria-pressed", "false");
  pet.addEventListener("click", () => {
    pet.setAttribute("aria-pressed", pet.getAttribute("aria-pressed") === "true" ? "false" : "true");
    refresh();
    stage?.dispatchEvent(new Event("raccoonchange"));
  });
  if (stage) {
    pet.addEventListener("raccoonpose", ({ detail }) => {
      const changed = pose !== detail.pose || mode !== detail.mode;
      ({ pose, sinceHit, elapsed, mode } = detail);
      if (changed || pose !== "flight") draw(step);
    });
    new MutationObserver(refresh).observe(stage, { attributes: true, attributeFilter: ["class"] });
  }
  document.addEventListener("visibilitychange", refresh);
  reduced.addEventListener("change", refresh);
  refresh();
})();
