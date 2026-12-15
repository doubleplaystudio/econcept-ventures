/*!
 * eConcept Ventures – Intro
 * Logo Bloom (einmal) → Idle Loop (7 s) + Text Reveal mit Bounce
 * Animation 1:1 aus Figma Motion übernommen (Frames „Bloom“ und „Idle Loop 7s“).
 * Double Play Studio
 */
(() => {
  if (window.EconceptIntro) return;

  const root = document.documentElement;
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Timing ---------- */
  const TEXT_AFTER_LOGO = 700;  // ms nach Start des Blooms startet der Text (Default, je Logo über data-text-after)
  const TEXT_START = 150;       // ms Startverzögerung Text ohne Logo
  const TEXT_STAGGER = 120;     // ms Versatz pro Textelement
  const TEXT_DURATION = 900;    // ms Animationsdauer Text
  const BLOOM_FALLBACK = 2400;  // ms, falls animationend nicht feuert

  /* ---------- Easing (aus Figma) ---------- */
  // Custom Spring, Bounce 0.15 – von Figma als linear() exportiert
  const SPRING = 'linear(0, 0.0154, 0.0556, 0.1126, 0.1802, 0.2536, 0.3291, 0.4038, 0.4759, 0.5439, 0.6068, 0.6644, 0.7162, 0.7623, 0.803, 0.8385, 0.8691, 0.8953, 0.9175, 0.9361, 0.9515, 0.9643, 0.9746, 0.9829, 0.9894, 0.9945, 0.9984, 1.0013, 1.0033, 1.0047, 1.0056, 1.0061, 1.0063, 1.0062, 1.006, 1.0057, 1.0052, 1.0048, 1.0043, 1.0038, 1.0034, 1.003, 1.0026, 1.0022, 1.0019, 1.0016, 1.0013, 1.0011, 1.0009, 1.0007, 1.0005)';
  const SPRING_FALLBACK = 'cubic-bezier(.34, 1.2, .64, 1)'; // Browser ohne linear()-Support
  // Custom Spring, Bounce 0.35 (Figma) – verspielter, nur für die Interaktion
  const POP = 'linear(0, 0.0242, 0.0871, 0.1757, 0.2793, 0.3892, 0.4987, 0.6028, 0.6982, 0.7827, 0.8552, 0.9156, 0.9641, 1.0017, 1.0295, 1.0486, 1.0606, 1.0666, 1.068, 1.0659, 1.0613, 1.0551, 1.048, 1.0405, 1.0331, 1.026, 1.0197, 1.014, 1.0092, 1.0052, 1.002, 0.9996, 0.9978, 0.9965, 0.9958, 0.9954, 0.9954, 0.9955, 0.9959, 0.9963, 0.9968, 0.9973, 0.9978, 0.9983, 0.9987, 0.9991, 0.9994, 0.9997, 0.9999, 1.0001, 1.0002)';
  const POP_FALLBACK = 'cubic-bezier(.34, 1.56, .64, 1)';
  const OUT_EXPO = 'cubic-bezier(.16, 1, .3, 1)';
  const OUT_SINE = 'cubic-bezier(.33, 1, .68, 1)';
  const IN_OUT_SINE = 'cubic-bezier(.37, 0, .63, 1)';

  /* ---------- Logo (Pfade aus Figma, viewBox 1457) ---------- */
  const PATHS = {
    p1: 'M840.033 399.443C868.325 358.051 897.548 314.798 913.283 266.739C937.545 192.403 910.803 83.961 814.841 88.3018C738.954 91.7124 698.647 177.055 682.291 240.617C663.146 315.263 668.184 393.087 669.734 469.438C670.044 485.949 658.805 504.707 644.077 485.096C608.421 437.425 582.608 380.917 550.44 330.688C517.187 278.754 481.608 228.292 441.843 181.241C371.228 97.6034 263.018 -19.3652 141.088 3.19134C80.2399 14.4309 31.4836 63.7298 11.0974 121.09C-5.95571 168.839 -3.24272 223.254 18.4612 269.065C40.9403 316.658 81.7902 353.167 125.508 382.545C180.388 419.442 240.849 447.037 302.55 470.524C365.492 494.553 429.441 516.489 494.63 533.93C529.666 543.309 565.013 551.681 600.437 559.742C623.458 565.013 646.868 570.207 670.664 569.742C694.074 569.354 711.049 558.269 728.102 542.767C764.921 509.126 791.509 467.19 820.577 427.116C827.191 417.969 833.676 408.745 840.033 399.443Z',
    p2: 'M1057.54 840.033C1098.93 868.325 1142.18 897.548 1190.24 913.283C1264.58 937.545 1373.02 910.803 1368.68 814.841C1365.35 738.954 1280 698.647 1216.36 682.291C1141.72 663.146 1063.89 668.184 987.62 669.734C971.109 670.044 952.273 658.805 971.884 644.077C1019.56 608.421 1076.14 582.608 1126.37 550.44C1178.23 517.187 1228.69 481.608 1275.82 441.843C1359.38 371.228 1476.35 263.018 1453.87 141.088C1442.63 80.2399 1393.25 31.4836 1335.89 11.0974C1288.14 -5.95571 1233.73 -3.24272 1187.92 18.4612C1140.32 40.9403 1103.89 81.7902 1074.51 125.508C1037.54 180.388 1009.94 240.849 986.457 302.55C962.428 365.492 940.569 429.441 923.128 494.63C913.749 529.666 905.3 565.013 897.238 600.437C891.967 623.458 886.774 646.868 887.239 670.664C887.704 694.074 898.789 711.049 914.291 728.102C947.855 764.921 989.868 791.509 1029.86 820.577C1039.06 827.191 1048.29 833.676 1057.54 840.033Z',
    p3: 'M616.947 1057.54C588.732 1098.93 559.431 1142.18 543.774 1190.24C519.434 1264.58 546.254 1373.02 642.139 1368.68C718.103 1365.35 758.41 1280 774.688 1216.36C793.911 1141.72 788.795 1063.89 787.245 987.619C786.935 971.109 798.252 952.273 812.902 971.884C848.559 1019.55 874.371 1076.14 906.539 1126.37C939.793 1178.23 975.449 1228.69 1015.21 1275.82C1085.75 1359.38 1193.96 1476.35 1315.97 1453.87C1376.74 1442.63 1425.5 1393.25 1445.96 1335.89C1462.93 1288.14 1460.22 1233.73 1438.6 1187.92C1416.12 1140.32 1375.19 1103.89 1331.55 1074.51C1276.59 1037.54 1216.13 1009.94 1154.43 986.457C1091.49 962.427 1027.54 940.568 962.427 923.128C927.313 913.748 891.967 905.299 856.543 897.238C833.599 891.967 810.112 886.773 786.392 887.239C762.983 887.704 745.93 898.788 728.955 914.291C692.058 947.854 665.471 989.867 636.48 1029.86C629.814 1039.06 623.303 1048.29 616.947 1057.54Z',
    p4: 'M399.443 616.947C358.051 588.732 314.798 559.432 266.739 543.774C192.403 519.434 83.961 546.254 88.3018 642.139C91.7124 718.103 177.055 758.41 240.617 774.688C315.263 793.912 393.087 788.796 469.438 787.245C485.949 786.935 504.707 798.252 485.096 812.903C437.425 848.559 380.917 874.371 330.688 906.539C278.754 939.793 228.292 975.449 181.241 1015.21C97.6034 1085.75 -19.3652 1193.96 3.19134 1315.97C14.4309 1376.74 63.7298 1425.5 121.09 1445.96C168.839 1462.94 223.254 1460.22 269.065 1438.6C316.658 1416.12 353.167 1375.19 382.545 1331.55C419.442 1276.59 447.037 1216.13 470.524 1154.43C494.553 1091.49 516.489 1027.54 533.93 962.427C543.309 927.313 551.681 891.967 559.742 856.543C565.013 833.599 570.207 810.112 569.742 786.393C569.354 762.983 558.269 745.93 542.767 728.955C509.126 692.058 467.19 665.471 427.116 636.481C417.969 629.814 408.745 623.303 399.443 616.947Z',
    star: 'M542.223 621.443L687.639 640.744C696.786 641.907 706.01 639.116 712.909 632.915L822.204 535.17C827.785 530.131 836.544 534.782 835.614 542.224L816.313 687.64C815.073 696.787 817.941 706.011 824.064 712.91L921.887 822.204C926.848 827.785 922.197 836.544 914.756 835.614L769.417 816.313C760.27 815.073 750.968 817.941 744.147 824.065L634.852 921.887C629.194 926.848 620.435 922.197 621.442 914.756L640.743 769.417C641.906 760.271 639.116 750.969 632.915 744.148L535.169 634.853C530.131 629.194 534.782 620.435 542.223 621.443Z'
  };

  const svgMarkup = (label) =>
    '<svg class="ecb" viewBox="0 0 1457 1457" xmlns="http://www.w3.org/2000/svg" ' +
    (label ? 'role="img" aria-label="' + label.replace(/"/g, '&quot;') + '"' : 'aria-hidden="true"') +
    ' focusable="false"><g class="ecb-logo">' +
    // Je Element eine innere .ecb-fx-Gruppe: Interaktion (Hover, Klick, Magnet) läuft dort,
    // Bloom und Loop außen – so überschreiben sie sich nicht gegenseitig.
    ['p1', 'p2', 'p3', 'p4'].map(k => '<g class="ecb-petal ecb-' + k + '"><g class="ecb-fx"><path pathLength="1" d="' + PATHS[k] + '"/></g></g>').join('') +
    '<g class="ecb-star"><g class="ecb-fx ecb-star-fx"><path d="' + PATHS.star + '"/></g></g></g></svg>';

  /* ---------- CSS ---------- */
  // Bloom:  Stern ploppt auf, Blätter wachsen im Uhrzeigersinn aus der Mitte, Logo läuft wie ein Windrad aus.
  // Idle:   Atemwelle im Uhrzeigersinn durch die Blätter, Stern dreht pro Loop 90° (= nahtlos, 4 Zacken).
  // Beide starten/enden im Ruhezustand → Wechsel Bloom → Idle ohne Sprung.
  const CSS = `
.ecb{--ecb-spring:${SPRING_FALLBACK};display:block;width:100%;height:auto;overflow:visible}
@supports (animation-timing-function: linear(0, 1)){.ecb{--ecb-spring:${SPRING}}}
svg.ecb{overflow:visible!important} /* Webflow-Normalize setzt svg:not(:root){overflow:hidden} → würde Bloom, Loop und Hover beschneiden */
.ecb g{transform-box:view-box;transform-origin:50% 50%}
.ecb-petal path{fill:var(--logo-petal,#223306)}
.ecb-star path{fill:var(--logo-star,#8f9880)}
.ecb-p1{--ecb-d:0s}.ecb-p2{--ecb-d:1.75s}.ecb-p3{--ecb-d:3.5s}.ecb-p4{--ecb-d:5.25s}

/* Interaktion – Stern + Blätter (innere Gruppen) */
.ecb{--ecb-pop:${POP_FALLBACK}}
@supports (animation-timing-function: linear(0, 1)){.ecb{--ecb-pop:${POP}}}
.ecb-fx{transition:scale .8s var(--ecb-pop),rotate 1.2s var(--ecb-pop),translate .9s ${OUT_EXPO}}
/* Nur die sichtbaren Formen reagieren, nicht das umgebende Quadrat (Klicks gehen dort durch) */
[data-logo-bloom].is-interactive{pointer-events:none;-webkit-tap-highlight-color:transparent}
[data-logo-bloom].is-interactive .ecb path{pointer-events:visiblePainted;cursor:pointer;touch-action:manipulation}

/* Stil „draw“ (Lovable-Vorlage, data-logo-style="draw") – 1:1 übernommen, umgerechnet auf viewBox 1457
   Blätter fliegen diagonal ein (±201 Einheiten ≙ ±26 px im Original, ±8°), Kontur zeichnet sich (pathLength 1),
   dann füllen sie sich und die Kontur blendet aus. Stern dreht ab 1,7 s ein. Danach dreht das ganze Logo
   in 900 s einmal herum (ab 2,6 s, endlos). Kein Hover/Klick (wie im Original). */
.ecb-p1{--ecb-dx:-201px;--ecb-dy:-201px;--ecb-r:-8deg;--ecb-dl:.15s}
.ecb-p2{--ecb-dx:201px;--ecb-dy:-201px;--ecb-r:8deg;--ecb-dl:.3s}
.ecb-p3{--ecb-dx:201px;--ecb-dy:201px;--ecb-r:-8deg;--ecb-dl:.45s}
.ecb-p4{--ecb-dx:-201px;--ecb-dy:201px;--ecb-r:8deg;--ecb-dl:.6s}
.ecb.is-draw .ecb-petal{animation:ecb-converge 2s cubic-bezier(.23,1,.32,1) var(--ecb-dl) both}
.ecb.is-draw .ecb-petal path{stroke:var(--logo-stroke,#5a7a22);stroke-width:3.1;stroke-dasharray:1;animation:ecb-draw 1.5s cubic-bezier(.77,0,.175,1) var(--ecb-dl) both,ecb-fill-in 1s cubic-bezier(.23,1,.32,1) calc(var(--ecb-dl) + .9s) both,ecb-stroke-out 1s cubic-bezier(.23,1,.32,1) calc(var(--ecb-dl) + .9s) both}
.ecb.is-draw .ecb-star{animation:ecb-star-in 1s cubic-bezier(.23,1,.32,1) 1.7s both}
.ecb.is-draw .ecb-logo{animation:ecb-spin 900s linear 2.6s infinite}
@keyframes ecb-converge{from{translate:var(--ecb-dx) var(--ecb-dy);rotate:var(--ecb-r)}to{translate:0 0;rotate:0deg}}
@keyframes ecb-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes ecb-fill-in{from{fill-opacity:0}to{fill-opacity:1}}
@keyframes ecb-stroke-out{from{stroke-opacity:1}to{stroke-opacity:0}}
@keyframes ecb-star-in{from{opacity:0;scale:.6;rotate:-45deg}to{opacity:1;scale:1;rotate:0deg}}
@keyframes ecb-spin{to{rotate:360deg}}

/* Bloom – 2,05 s */
.ecb.is-bloom .ecb-logo{animation:ecb-logo-turn 2.05s ${OUT_EXPO} both}
.ecb.is-bloom .ecb-star{animation:ecb-star-grow .75s var(--ecb-spring) both,ecb-star-twist .85s ${OUT_EXPO} both,ecb-fade .3s ${OUT_SINE} both}
.ecb.is-bloom .ecb-petal{animation:ecb-petal-grow .95s var(--ecb-spring) both,ecb-petal-twist .95s ${OUT_EXPO} both,ecb-fade .35s ${OUT_SINE} both;animation-delay:calc(.3s + var(--ecb-i) * .13s)}
.ecb-p1{--ecb-i:0}.ecb-p2{--ecb-i:1}.ecb-p3{--ecb-i:2}.ecb-p4{--ecb-i:3}
@keyframes ecb-logo-turn{from{rotate:-25deg}to{rotate:0deg}}
@keyframes ecb-star-grow{from{scale:.4}to{scale:1}}
@keyframes ecb-star-twist{from{rotate:-45deg}to{rotate:0deg}}
@keyframes ecb-petal-grow{from{scale:.2}to{scale:1}}
@keyframes ecb-petal-twist{from{rotate:-15deg}to{rotate:0deg}}
@keyframes ecb-fade{from{opacity:0}to{opacity:1}}

/* Idle – 7 s Loop */
.ecb.is-idle .ecb-petal{animation:ecb-breathe 7s linear var(--ecb-d) infinite}
/* Stern: konstante Drehung ohne Stopp (90° je 7 s, 4 Zacken → nahtlos, Abweichung < 0,1 Einheiten).
   Anlauf nach dem Bloom: erste Vierteldrehung über 14 s mit quadratischem Ease-In (t²) – das Tempo steigt
   gleichmäßig von 0 auf exakt 90°/7 s, danach läuft die Drehung linear weiter. Kein Stopp, kein Sprung. */
.ecb.is-idle .ecb-star{animation:ecb-star-turn 14s cubic-bezier(.333,0,.667,.333),ecb-star-turn 7s linear 14s infinite,ecb-star-breathe 7s linear infinite}
.ecb.is-paused *{animation-play-state:paused!important}
/* Blätter: durchgehende Welle ohne Pause. Jedes Blatt atmet über die vollen 7 s (Sinus: Ruhe → 104,5 % / 3° → Ruhe),
   um je 1,75 s versetzt – so ist immer ein Blatt in Bewegung, die Welle läuft endlos im Uhrzeigersinn ohne Neustart.
   Positive Delays: vor ihrem Einsatz stehen die Blätter in Ruhe → nahtloser Übergang vom Bloom. */
@keyframes ecb-breathe{
  0%{scale:1;rotate:0deg;animation-timing-function:${IN_OUT_SINE}}
  50%{scale:1.045;rotate:3deg;animation-timing-function:${IN_OUT_SINE}}
  100%{scale:1;rotate:0deg}
}
@keyframes ecb-star-turn{from{rotate:0deg}to{rotate:90deg}}
@keyframes ecb-star-breathe{
  0%{scale:1;animation-timing-function:${IN_OUT_SINE}}
  50%{scale:.92;animation-timing-function:${IN_OUT_SINE}}
  100%{scale:1}
}

/* Text Reveal – Bounce */
html.ec-js [data-load]:not(.is-done){transition:opacity .5s ease-out,transform .9s cubic-bezier(.34,1.45,.64,1);transition-delay:var(--ld-delay,0ms)}
/* ec-ready: Script läuft → Fallback (Head-Snippet nach 4 s) darf das Verstecken nicht mehr abschalten,
   sonst fehlt bei späteren Sprachwechseln der Ausgangszustand und die Animation */
html.ec-js:is(.ec-ready,:not(.ec-fallback)) [data-load]:not(.is-in){opacity:0!important;transform:translate3d(0,2rem,0)}
span[data-load]{display:inline-block}

/* Hover-Link (wie Lovable): 1px-Linie in Textfarbe; Hover → Grün, Linie zieht sich nach rechts zurück,
   beim Verlassen wächst sie von links nach. Attribut: data-hover-link (oder hover-link). Farbe: --hover-link-color */
:is([data-hover-link],[hover-link]){text-decoration:none;background-image:linear-gradient(currentColor,currentColor);background-position:0 100%;background-repeat:no-repeat;background-size:100% 1px;padding-bottom:.13em;transition:background-size .3s cubic-bezier(.23,1,.32,1),color .15s ease}
@media (hover: hover) and (pointer: fine){:is([data-hover-link],[hover-link]):hover{color:var(--hover-link-color,#aed649);background-position:100% 100%;background-size:0% 1px}}
@media (hover: none){:is([data-hover-link],[hover-link]):active{color:var(--hover-link-color,#aed649)}}
:is([data-hover-link],[hover-link]):focus-visible{color:var(--hover-link-color,#aed649);outline:1px solid currentColor;outline-offset:4px}

/* Copy Email (Baseline) – Copied-Zustand in eConcept-Grün statt Baseline-Blau */
.copy-email-button[data-copy-button="copied"] .copy-email-icon__wrap{background:var(--copy-active,#628508)!important}
/* Hover/Focus: Mitte zwischen Default (≈ #222c13 auf dem Hintergrund) und Active #628508 */
@media (hover: hover){.copy-email-wrapper .copy-email-button:hover .copy-email-icon__wrap{background:var(--copy-hover,#42590e)}}
.copy-email-wrapper .copy-email-button:focus .copy-email-icon__wrap{background:var(--copy-hover,#42590e)}

/* Sprache – Sicherheitsnetz, falls das Head-Snippet fehlt */
html[lang^="de"] [data-lang="en"],html[lang^="en"] [data-lang="de"],html:not([lang]) [data-lang="en"]{display:none!important}
[data-lang-toggle],[data-lang-option]{cursor:pointer}

/* UI Reveal – Nav, Footer: ruhig, ohne Bounce */
html.ec-js [data-load-ui]:not(.is-done){transition:opacity .8s ${OUT_SINE},translate 1.1s ${OUT_EXPO};transition-delay:var(--ld-delay,0ms)}
html.ec-js:is(.ec-ready,:not(.ec-fallback)) [data-load-ui]:not(.is-in){opacity:0!important;translate:0 var(--ui-from,-.75rem)}
[data-load-ui="bottom"]{--ui-from:.75rem}
`;

  const injectCSS = () => {
    if (document.getElementById('ec-intro-css')) return;
    const s = document.createElement('style');
    s.id = 'ec-intro-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  };

  const fontsReady = () => Promise.race([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise(r => setTimeout(r, 1000))
  ]);

  /* ---------- Logo ---------- */
  const logos = [];

  const playLogo = (item) => {
    const { svg, mode } = item;
    clearTimeout(item.timer);
    svg.classList.remove('is-bloom', 'is-idle', 'is-draw');
    item.ready = false;
    if (REDUCED || mode === 'static') return 0;

    // Stil „draw“ (Lovable): eine durchgehende Animation inkl. Dauer-Rotation, kein Bloom/Idle-Wechsel
    if (item.style === 'draw') {
      void svg.getBoundingClientRect();
      svg.classList.add('is-draw');
      item.timer = setTimeout(() => {
        item.ready = true;
        item.host.dispatchEvent(new CustomEvent('logo-bloom:done', { bubbles: true }));
      }, 2700);
      const afterD = parseFloat(item.host.getAttribute('data-text-after'));
      return isNaN(afterD) ? TEXT_AFTER_LOGO : afterD;
    }
    if (mode === 'idle') { svg.classList.add('is-idle'); item.ready = true; return 0; }

    void svg.getBoundingClientRect(); // Neustart erzwingen (Replay)
    svg.classList.add('is-bloom');

    const toIdle = () => {
      if (!svg.classList.contains('is-bloom')) return;
      svg.classList.remove('is-bloom');
      if (mode !== 'bloom') svg.classList.add('is-idle');
      item.ready = true;
      item.host.dispatchEvent(new CustomEvent('logo-bloom:done', { bubbles: true }));
    };
    const turn = svg.querySelector('.ecb-logo');
    const onEnd = (e) => {
      if (e.target !== turn || e.animationName !== 'ecb-logo-turn') return;
      turn.removeEventListener('animationend', onEnd);
      toIdle();
    };
    turn.addEventListener('animationend', onEnd);
    item.timer = setTimeout(toIdle, BLOOM_FALLBACK);

    const after = parseFloat(item.host.getAttribute('data-text-after'));
    return isNaN(after) ? TEXT_AFTER_LOGO : after;
  };

  /* ---------- Interaktion ----------
     Hover:  Stern dreht 90° weiter (Feder), Blätter gehen im Uhrzeigersinn leicht auf
     Magnet: Stern folgt dem Cursor ein Stück, sobald er in der Nähe ist
     Klick:  Stern dreht eine ganze Runde, Blätter ploppen kurz auf (auch Touch)
     Erst nach dem Bloom aktiv. Der Stern dreht immer weiter im Uhrzeigersinn –
     dank 4 Zacken sieht jede Endposition aus wie die Ruheposition. */
  const HOVER_SPIN = 90, CLICK_SPIN = 360;
  const HOVER_SCALE = 1.06, CLICK_SCALE = 1.14;
  const MAGNET = 70;          // max. Versatz des Sterns in Logo-Einheiten (viewBox 1457 → ca. 5 % der Logobreite)
  const MAGNET_RADIUS = 2.5;  // Reichweite als Vielfaches der Sternbreite (min. 120 px)

  const initInteraction = (item) => {
    const { host, svg } = item;
    const inter = host.getAttribute('data-logo-interactive');
    if (REDUCED || item.mode === 'static' || inter === 'false') return;
    if (item.style === 'draw' && inter !== 'true') return; // Lovable-Stil: wie im Original ohne Interaktion
    host.classList.add('is-interactive');

    const star = svg.querySelector('.ecb-star-fx');
    const petals = [...svg.querySelectorAll('.ecb-petal .ecb-fx')];
    let spin = 0, hovering = false, popTimer = 0;

    const turn = (deg) => { spin += deg; star.style.rotate = spin + 'deg'; };
    const petalScale = (s, step) => petals.forEach((p, i) => {
      p.style.transitionDelay = (i * step) + 'ms';
      p.style.scale = s === 1 ? '' : String(s);
    });

    // Hover nur auf dem Stern selbst – nicht auf der ganzen Logofläche, sonst löst jede
    // Mausbewegung über das (große) Logo eine Drehung aus
    const starShape = star.querySelector('path');
    starShape.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !item.ready) return;
      hovering = true;
      turn(HOVER_SPIN);
      petalScale(HOVER_SCALE, 60);
    });
    starShape.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      hovering = false;
      petalScale(1, 60);
    });
    host.addEventListener('click', () => {
      if (!item.ready) return;
      turn(CLICK_SPIN);
      clearTimeout(popTimer);
      petalScale(CLICK_SCALE, 50);
      popTimer = setTimeout(() => petalScale(hovering ? HOVER_SCALE : 1, 50), 260);
    });

    // Magnet: nur mit Maus, gedrosselt auf einen Frame
    if (!matchMedia('(pointer: fine)').matches) return;
    let raf = 0, px = 0, py = 0;
    const update = () => {
      raf = 0;
      const r = host.getBoundingClientRect();
      if (!r.width || !item.ready) return;
      const dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height / 2);
      // Reichweite am Stern gemessen (Stern ≈ 27 % der Logobreite), nicht am ganzen Logo
      const reach = Math.max(r.width * 0.27 * MAGNET_RADIUS, 120), dist = Math.hypot(dx, dy);
      if (dist > reach || !dist) { star.style.translate = ''; return; }
      // Zug wächst mit der Nähe und läuft am Rand der Reichweite weich aus (0 → max → 0)
      const pull = MAGNET * Math.sin(Math.PI * dist / reach);
      // px in SVG-Transforms = Logo-Einheiten (viewBox), unabhängig von der Darstellungsgröße
      star.style.translate = (dx / dist * pull).toFixed(1) + 'px ' + (dy / dist * pull).toFixed(1) + 'px';
    };
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      px = e.clientX; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    }, { passive: true });
  };

  const urlLogo = () => { try { const v = new URLSearchParams(location.search).get('logo'); return v === 'draw' || v === 'bloom' ? v : null; } catch (e) { return null; } };

  const initLogos = () => {
    document.querySelectorAll('[data-logo-bloom]').forEach(host => {
      if (host.__ecb) return;
      host.__ecb = true;
      host.innerHTML = svgMarkup(host.getAttribute('data-logo-label') ?? 'eConcept Ventures');
      // Farben optional per Attribut (sonst CSS-Variablen --logo-petal / --logo-star bzw. Default)
      const petal = host.getAttribute('data-logo-petal'), star = host.getAttribute('data-logo-star');
      if (petal) host.style.setProperty('--logo-petal', petal);
      if (star) host.style.setProperty('--logo-star', star);
      const item = {
        host,
        svg: host.querySelector('svg'),
        mode: (host.getAttribute('data-logo-bloom') || 'auto').toLowerCase(), // auto | bloom | idle | static
        // bloom (Double Play) | draw (Lovable). ?logo=draw / ?logo=bloom in der URL überschreibt – zum Vergleichen
        style: (urlLogo() || host.getAttribute('data-logo-style') || 'bloom').toLowerCase(),
        timer: 0
      };
      logos.push(item);
      initInteraction(item);

      // Idle pausieren, wenn das Logo nicht sichtbar ist (spart CPU/Akku)
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => item.svg.classList.toggle('is-paused', !e.isIntersecting))
          .observe(host);
      }
    });
  };

  /* ---------- Text Reveal ---------- */
  const textEls = () => [...document.querySelectorAll('[data-load]')]
    .map((el, i) => ({ el, o: parseFloat(el.getAttribute('data-load')) || i + 1 }))
    .sort((a, b) => a.o - b.o)
    .map(x => x.el);

  // Timer je Element merken: ein alter Timer aus einem früheren Durchlauf darf
  // eine neue Animation nicht mittendrin mit is-done beenden
  const show = (el, d, dur) => {
    clearTimeout(el.__ecDone);
    el.style.setProperty('--ld-delay', d + 'ms');
    el.classList.add('is-in');
    el.__ecDone = setTimeout(() => el.classList.add('is-done'), d + dur + 100);
  };

  // gibt den Startzeitpunkt des letzten Textelements zurück
  // Ausgeblendete Elemente (z. B. die andere Sprache) zählen nicht in die Staffelung,
  // sie bekommen ihren Endzustand sofort – sonst entstehen Lücken im Ablauf.
  const visible = (el) => el.getClientRects().length > 0;
  const showHidden = (els) => els.filter(el => !visible(el)).forEach(el => show(el, 0, 0));

  const revealText = (base) => {
    const all = textEls(), els = all.filter(visible);
    showHidden(all);
    els.forEach((el, i) => show(el, base + i * TEXT_STAGGER, TEXT_DURATION));
    return base + Math.max(0, els.length - 1) * TEXT_STAGGER;
  };

  /* ---------- UI Reveal (Nav, Footer) ----------
     data-load-ui         Richtung automatisch: obere Bildschirmhälfte von oben, untere von unten
     data-load-ui="top"   / "bottom" erzwingt die Richtung
     Oben läuft mit dem Logo-Start, unten nach dem letzten Textelement. Mehrere Elemente je Seite
     laufen in DOM-Reihenfolge gestaffelt (z. B. Footer-Text links, Links rechts). */
  const UI_TOP_AT = 250;      // ms nach Start
  const UI_AFTER_TEXT = 300;  // ms nach dem Start des letzten Textelements
  const UI_STAGGER = 90;
  const UI_DURATION = 1100;

  const uiDir = (el) => {
    const v = el.getAttribute('data-load-ui');
    if (v === 'top' || v === 'bottom') return v;
    const r = el.getBoundingClientRect();
    return r.top + r.height / 2 > innerHeight / 2 ? 'bottom' : 'top';
  };
  const uiEls = (dir) => [...document.querySelectorAll('[data-load-ui]')].filter(el => el.__ecDir === dir);
  const prepareUI = () => document.querySelectorAll('[data-load-ui]').forEach(el => {
    el.__ecDir = uiDir(el);
    if (el.__ecDir === 'bottom') el.style.setProperty('--ui-from', '.75rem');
  });
  const revealUI = (dir, base) => {
    const all = uiEls(dir);
    showHidden(all);
    all.filter(visible).forEach((el, i) => show(el, base + i * UI_STAGGER, UI_DURATION));
  };

  /* ---------- Sprache DE / EN ----------
     Sprache steht in <html lang>, gesetzt vom Head-Snippet vor dem ersten Paint
     (Reihenfolge: ?lang=en → gespeicherte Wahl → Browsersprache → Deutsch).

     data-lang="de" / "en"       ganze Blöcke je Sprache (z. B. zwei H1). Die andere Sprache ist ausgeblendet.
     data-en="…" / data-de="…"   nur Text tauschen, für einfache Elemente ohne Kindelemente
                                 (Footer-Links, Button-Texte). Fehlt ein Attribut, gilt der Text aus dem Designer.
     data-lang-option="de"/"en"  setzt die Sprache (Klasse is-active am aktiven Eintrag)
     data-lang-toggle            wechselt bei Klick zwischen beiden */
  const LANG_KEY = 'ec-lang';
  const getLang = () => (root.lang || '').toLowerCase().startsWith('en') ? 'en' : 'de';

  // Zielsprache während eines laufenden Wechsels (verhindert Doppel-Auslösung durch Klick + OSMO-Observer)
  let wantLang = null, switchId = 0;
  const currentLang = () => wantLang || getLang();

  const setLangState = (lang) => {
    root.lang = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    document.querySelectorAll('[data-en],[data-de]').forEach(el => {
      const t = el.getAttribute('data-' + lang);
      el.textContent = t != null ? t : el.__ecOrig;
    });
    const title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
  };

  const setToggleState = (lang) => document.querySelectorAll('[data-lang-option]').forEach(o => {
    const on = o.getAttribute('data-lang-option') === lang;
    o.classList.toggle('is-active', on);
    o.setAttribute('aria-pressed', String(on));
    // OSMO Toggle Switch: dessen Startzustand (data-toggle-active) und Pill-Position mitziehen
    if (o.hasAttribute('data-toggle-btn')) {
      o.toggleAttribute('data-toggle-active', on);
      o.tabIndex = on ? 0 : -1;
      const sw = o.closest('[data-toggle-init]');
      if (on && sw) sw.style.setProperty('--toggle-active', [...sw.querySelectorAll('[data-toggle-btn]')].indexOf(o));
    }
  });

  /* Wechsel mit Animation: die Inhaltsgruppe (alle [data-load]: Headline, Subline, Copy-Button)
     blendet kurz aus, dann kommt die neue Sprache mit genau dem Reveal wie beim Laden (Bounce, 120 ms gestaffelt).
     Toggle, Nav, Footer und das große Logo bleiben stehen. */
  const SWITCH_OUT = 180;   // ms Ausblenden
  const SWITCH_START = 60;  // ms bis zum ersten Element nach dem Wechsel

  const applyLang = async (lang, animate) => {
    const id = ++switchId;
    setToggleState(lang);
    const canAnimate = animate && !REDUCED && root.classList.contains('ec-js');

    if (canAnimate) {
      wantLang = lang;
      // Die Inhaltsgruppe (alle [data-load]: Headline, Subline, Copy-Button) animiert neu –
      // der Sprach-Toggle selbst nicht, auch wenn er versehentlich data-load trägt
      const langEls = () => textEls().filter(el => !el.querySelector('[data-lang-option],[data-lang-toggle]') && !el.matches('[data-lang-option],[data-lang-toggle]'));
      const out = langEls().filter(visible);
      const fades = out.map(el => el.animate(
        [{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 -.5rem' }],
        { duration: SWITCH_OUT, easing: 'cubic-bezier(.5, 0, .75, 0)', fill: 'forwards' }));
      await new Promise(r => setTimeout(r, SWITCH_OUT));
      if (id !== switchId) { fades.forEach(f => f.cancel()); return; } // schneller Doppelklick: nur der letzte zählt

      // Neue Sprache einsetzen, Reveal-Ausgangszustand ohne Transition setzen
      setLangState(lang);
      const els = langEls();
      els.forEach(el => { clearTimeout(el.__ecDone); el.style.transition = 'none'; el.classList.remove('is-in', 'is-done'); });
      void document.body.offsetWidth;
      els.forEach(el => { el.style.transition = ''; });
      fades.forEach(f => f.cancel());
      wantLang = null;
      showHidden(els);
      els.filter(visible).forEach((el, i) => show(el, SWITCH_START + i * TEXT_STAGGER, TEXT_DURATION)); // inkl. Logo-o
    } else {
      setLangState(lang);
    }
    document.dispatchEvent(new CustomEvent('ec:lang', { detail: lang }));
  };

  const initLang = () => {
    document.querySelectorAll('[data-en],[data-de]').forEach(el => {
      if (el.__ecOrig == null) el.__ecOrig = el.textContent;
    });
    applyLang(getLang(), false);
    // OSMO wechselt auch per Pfeiltaste (ohne Klick) → auf data-toggle-active hören
    const mo = new MutationObserver(ms => ms.forEach(m => {
      const o = m.target, l = o.getAttribute('data-lang-option');
      if (o.hasAttribute('data-toggle-active') && l !== currentLang()) applyLang(l, true);
    }));
    document.querySelectorAll('[data-lang-option][data-toggle-btn]')
      .forEach(o => mo.observe(o, { attributes: true, attributeFilter: ['data-toggle-active'] }));
    document.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-lang-option]');
      const tog = e.target.closest('[data-lang-toggle]');
      if (!opt && !tog) return;
      e.preventDefault();
      const next = opt ? opt.getAttribute('data-lang-option') : (currentLang() === 'de' ? 'en' : 'de');
      if (next !== currentLang()) applyLang(next, true);
    });
  };

  // Inline-Elemente (z. B. <span> in der H1) laufen als inline-block. Ein <br> am Anfang oder Ende
  // würde dann eine Leerzeile *im* Block erzeugen – deshalb Umbrüche vor/hinter das Element ziehen.
  const hoistBreaks = () => document.querySelectorAll('span[data-load]').forEach(el => {
    const edge = n => n && (n.nodeName === 'BR' || (n.nodeType === 3 && !n.textContent.trim()));
    while (edge(el.firstChild)) el.parentNode.insertBefore(el.firstChild, el);
    while (edge(el.lastChild)) el.parentNode.insertBefore(el.lastChild, el.nextSibling);
  });

  // Ausgangszustand ohne Transition setzen (sonst läuft der Weg nach unten/oben schon unsichtbar ab
  // und das Einblenden wird kürzer, als es sein soll)
  const resetText = () => {
    const els = document.querySelectorAll('[data-load],[data-load-ui]');
    els.forEach(el => { clearTimeout(el.__ecDone); el.style.transition = 'none'; el.classList.remove('is-in', 'is-done'); });
    void document.body.offsetWidth;
    els.forEach(el => { el.style.transition = ''; });
  };

  /* ---------- Ablauf ---------- */
  const run = async () => {
    // Logo startet sofort, der Text wartet auf Fonts und auf den Bloom
    const t0 = performance.now();
    const textAfter = logos.reduce((m, l) => Math.max(m, playLogo(l)), 0);
    if (!root.classList.contains('ec-js')) return; // reduced motion / kein Head-Snippet
    await fontsReady();
    const waited = performance.now() - t0;
    const base = textAfter ? Math.max(0, textAfter - waited) : TEXT_START;
    requestAnimationFrame(() => {
      revealUI('top', Math.max(0, UI_TOP_AT - waited));
      const lastText = revealText(base);
      revealUI('bottom', lastText + UI_AFTER_TEXT);
    });
  };

  const start = () => {
    if (root.classList.contains('ec-js')) root.classList.add('ec-ready');
    initLang();
    prepareUI();
    hoistBreaks();
    injectCSS();
    resetText(); // Ausgangszustand sofort, ohne Transition
    initLogos();
    run();
  };

  window.EconceptIntro = {
    replay() { resetText(); run(); },
    setLang(lang) { if (lang === 'de' || lang === 'en') applyLang(lang, true); },
    refresh() { initLogos(); }
  };

  document.readyState === 'loading'
    ? document.addEventListener('DOMContentLoaded', start, { once: true })
    : start();
})();
