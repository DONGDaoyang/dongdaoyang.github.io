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
  };
  function stamp(x, y, rows) {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        if (row[i] !== ".") {
          ctx.fillStyle = colors[row[i]];
          ctx.fillRect(x + i, y + j, 1, 1);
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
  function draw(step) {
    const asleep = pet.getAttribute("aria-pressed") === "true";
    const flying = stage?.dataset.pose === "flight" && !asleep;
    const blink = asleep || step % 37 === 32;
    const sway = asleep ? 0 : Math.round(Math.sin(step * 0.45));
    ctx.clearRect(0, 0, art.width, art.height);
    ctx.save();
    if (stage?.dataset.pose === "perch") {
      ctx.translate(art.width, 0);
      ctx.scale(-1, 1);
    }
    stamp(25, (flying ? 10 : 11) + sway, tail);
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
    const headY = flying ? 0 : asleep ? 4 : 1;
    stamp(2, headY, head);
    if (flying) {
      stamp(3, 8, visor);
      stamp(10, 11, ["ssywwyss", "ooywwwyo", "..oyo..."]);
      stamp(0, 17, paw);
      stamp(26, 18, paw);
    } else {
      for (const x of [7, 18]) stamp(x, headY + 10, blink ? [".....", "d...d", ".ccc."] : [".kkk.", "kwwkk", "kwkkk", "kaook", ".kkk."]);
      stamp(3, headY + 4, [
        "..ldddddddddddddddl..",
        ".bbnnnnnnnnnnnnnnnnb.",
        "dbppppprrrrrrrpppppbd",
        "abrrrrrooooooorrrrrba",
        ".nbbbbbbbbbbbbbbbbbn.",
      ]);
      stamp(12, 21, paw);
      stamp(23, 21, paw);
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
  if (stage) new MutationObserver(refresh).observe(stage, { attributes: true, attributeFilter: ["class", "data-pose"] });
  document.addEventListener("visibilitychange", refresh);
  reduced.addEventListener("change", refresh);
  refresh();
})();
