/* The late show: twelve films hidden behind the key on the paper swan.
   Click the key (front page), choose "The late show" in the command palette (full site), or type "showtime" anywhere to open the programme;
   or just type a title anywhere: redrum · rosebud · suspiria · vertigo · blackswan · psycho · matrix · monolith · jaws · redshoes · phantomthread · rosemary
   Each one plays for a few seconds over the page and then leaves it exactly as it was. Titles you have found are remembered on this device. */
(function () {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  let busy = false;

  const css = document.createElement("style");
  css.textContent =
    ".egg-layer{position:fixed;inset:0;z-index:2147483000;pointer-events:none;overflow:hidden;contain:strict}" +
    ".egg-layer *{position:absolute;pointer-events:none}" +
    ".egg-cap{position:fixed;left:50%;bottom:max(26px,env(safe-area-inset-bottom));z-index:2147483001;transform:translateX(-50%);pointer-events:none;white-space:nowrap;max-width:92vw;overflow:hidden;text-overflow:ellipsis;" +
    "padding:9px 16px;border-radius:999px;background:rgba(13,10,20,.86);border:1px solid rgba(241,235,226,.2);color:#f1ebe2;font:600 11px/1.2 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase}";
  document.head.appendChild(css);

  function layer(ms) { const l = document.createElement("div"); l.className = "egg-layer"; l.setAttribute("aria-hidden", "true"); document.body.appendChild(l); setTimeout(() => { l.remove(); busy = false; }, ms); return l; }
  function add(parent, style, text) { const e = document.createElement("div"); e.style.cssText = style; if (text) e.textContent = text; parent.appendChild(e); return e; }
  function caption(text, delay, ms) {
    const c = document.createElement("div"); c.className = "egg-cap"; c.setAttribute("role", "status"); c.textContent = text; c.style.opacity = 0;
    setTimeout(() => { document.body.appendChild(c); c.animate([{ opacity: 0, transform: "translateX(-50%) translateY(8px)" }, { opacity: 1, transform: "translateX(-50%)" }], { duration: 400, fill: "forwards", easing: "ease-out" });
      setTimeout(() => { c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).onfinish = () => c.remove(); }, ms); }, delay);
  }
  const fade = (el, ms, inMs = 500, outMs = 700, max = 1) => el.animate([{ opacity: 0 }, { opacity: max, offset: inMs / ms }, { opacity: max, offset: 1 - outMs / ms }, { opacity: 0 }], { duration: ms, fill: "both" });

  const FILMS = {
    // The Shining (1980): the word on the door only makes sense in the mirror
    redrum: { cap: "Murder, in the mirror · after The Shining (1980)", run() {
      const T = 5200, l = layer(T); fade(add(l, "inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(40,4,6,.72),rgba(8,2,3,.94))"), T);
      const w = add(l, "left:0;right:0;top:50%;text-align:center;font:700 clamp(70px,19vw,250px)/1 'Caveat','Bradley Hand','Segoe Script',cursive;color:#c8121f;letter-spacing:.04em;text-shadow:0 0 30px rgba(200,18,31,.45)", "REDRUM");
      w.animate([{ opacity: 0, transform: "translateY(-50%) rotate(-5deg) scale(.9)" }, { opacity: 1, transform: "translateY(-50%) rotate(-5deg) scale(1)", offset: .1 }, { opacity: 1, transform: "translateY(-50%) rotate(-5deg) scale(1)", offset: .34 },
        { opacity: 1, transform: "translateY(-50%) rotate(5deg) scaleX(-1)", offset: .5 }, { opacity: 1, transform: "translateY(-50%) rotate(5deg) scaleX(-1)", offset: .88 }, { opacity: 0, transform: "translateY(-50%) rotate(5deg) scaleX(-1) scale(1.05)" }], { duration: T, fill: "both", easing: "ease-in-out" });
      caption(this.cap, 2500, 2300);
    } },
    // Citizen Kane (1941): the snow globe, in black and white
    rosebud: { cap: "Rosebud · after Citizen Kane (1941)", run() {
      const T = 9000, l = layer(T);
      fade(add(l, "inset:0;-webkit-backdrop-filter:grayscale(1) contrast(1.15);backdrop-filter:grayscale(1) contrast(1.15);background:radial-gradient(ellipse at 50% 50%,transparent 45%,rgba(0,0,0,.6))"), T, 900, 1200);
      for (let i = 0; i < 90; i++) { const s = rnd(2, 7), f = add(l, `left:${rnd(-5, 100)}vw;top:-12px;width:${s}px;height:${s}px;border-radius:50%;background:#fff;opacity:${rnd(.5, 1)};filter:blur(${s > 5 ? 1 : 0}px)`);
        f.animate([{ transform: "translate(0,0)" }, { transform: `translate(${rnd(-60, 60)}px,${innerHeight * .5}px)` }, { transform: `translate(${rnd(-90, 90)}px,${innerHeight + 30}px)` }], { duration: rnd(3800, 7200), delay: rnd(0, 2600), easing: "linear", fill: "both" }); }
      caption(this.cap, 1400, 5200);
    } },
    // Suspiria (1977): the dance academy's red and blue gels
    suspiria: { cap: "The academy lights · after Suspiria (1977)", run() {
      const T = 6500, l = layer(T);
      const g = add(l, "inset:-20%;mix-blend-mode:hard-light;background:linear-gradient(105deg,rgba(255,0,45,.8) 10%,rgba(255,0,45,.25) 42%,rgba(30,20,255,.3) 58%,rgba(30,20,255,.85) 90%)");
      g.animate([{ opacity: 0, transform: "translateX(-12%)" }, { opacity: 1, transform: "translateX(-6%)", offset: .12 }, { opacity: .7, transform: "translateX(4%)", offset: .4 }, { opacity: 1, transform: "translateX(10%)", offset: .7 }, { opacity: 0, transform: "translateX(14%)" }], { duration: T, fill: "both", easing: "ease-in-out" });
      const fl = add(l, "inset:0;mix-blend-mode:screen;background:radial-gradient(circle at 50% 40%,rgba(0,255,120,.5),transparent 55%)");
      fl.animate([{ opacity: 0 }, { opacity: 0, offset: .44 }, { opacity: .9, offset: .47 }, { opacity: 0, offset: .53 }, { opacity: .6, offset: .56 }, { opacity: 0, offset: .62 }, { opacity: 0 }], { duration: T, fill: "both" });
      fade(add(l, "inset:0;background:radial-gradient(ellipse at 50% 50%,transparent 35%,rgba(0,0,0,.75))"), T);
      caption(this.cap, 900, 4200);
    } },
    // Vertigo (1958): the spiral that will not stop turning
    vertigo: { cap: "Don't look down · after Vertigo (1958)", run() {
      const T = 6000, l = layer(T); fade(add(l, "inset:0;background:radial-gradient(circle at 50% 50%,rgba(20,8,30,.55),rgba(8,4,14,.92))"), T);
      let d = ""; for (let i = 0; i <= 720; i++) { const t = i / 720 * Math.PI * 14, r = 4 + t * 10.5, x = 500 + Math.cos(t) * r * (1 + .12 * Math.sin(t * 3)), y = 500 + Math.sin(t) * r * (1 + .12 * Math.cos(t * 3)); d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); }
      const size = Math.max(innerWidth, innerHeight) * 1.5, s = add(l, `left:50%;top:50%;width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px`);
      s.innerHTML = '<svg viewBox="0 0 1000 1000" style="position:absolute;inset:0;width:100%;height:100%"><path d="' + d + '" fill="none" stroke="#f1ebe2" stroke-width="2.2" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#e381a8" stroke-width="1.1" transform="rotate(180 500 500)"/></svg>';
      s.animate([{ opacity: 0, transform: "rotate(0deg) scale(.35)" }, { opacity: 1, transform: "rotate(-200deg) scale(.7)", offset: .15 }, { opacity: 1, transform: "rotate(-900deg) scale(1.25)", offset: .85 }, { opacity: 0, transform: "rotate(-1080deg) scale(1.5)" }], { duration: T, fill: "both", easing: "cubic-bezier(.45,0,.55,1)" });
      caption(this.cap, 900, 3800);
    } },
    // Black Swan (2010): the white swan turns
    blackswan: { cap: "The white swan turns · after Black Swan (2010)", run() {
      const T = 7500, l = layer(T); fade(add(l, "inset:0;background:radial-gradient(ellipse at 50% 40%,transparent 30%,rgba(0,0,0,.7))"), T, 700, 1200);
      for (let i = 0; i < 44; i++) { const w = rnd(10, 22), f = add(l, `left:${rnd(-4, 100)}vw;top:-60px;width:${w}px;height:${w * 3.2}px;border-radius:80% 0 55% 50% / 55% 0 80% 50%;background:linear-gradient(160deg,#07060a,#2b2236 70%,#4a3d5c);box-shadow:inset 1px 0 0 rgba(255,255,255,.12)`);
        const sway = rnd(40, 130) * (Math.random() < .5 ? -1 : 1), r0 = rnd(-40, 40);
        f.animate([{ transform: `translate(0,0) rotate(${r0}deg)` }, { transform: `translate(${sway}px,${innerHeight * .35}px) rotate(${r0 + 70}deg)` }, { transform: `translate(${-sway * .6}px,${innerHeight * .7}px) rotate(${r0 - 40}deg)` }, { transform: `translate(${sway * .4}px,${innerHeight + 90}px) rotate(${r0 + 90}deg)` }], { duration: rnd(4200, 6800), delay: rnd(0, 1600), easing: "ease-in-out", fill: "both" }); }
      if (window.__swanDark) window.__swanDark(T - 600);   // the paper swan on the homepage goes black with it
      caption(this.cap, 900, 5200);
    } },
    // Psycho (1960): black and white, and the strings
    psycho: { clue: "A motel, a shower, and a mother who is never seen.", cap: "The shower is running · after Psycho (1960)", run() {
      const T = 5200, l = layer(T);
      fade(add(l, "inset:0;-webkit-backdrop-filter:grayscale(1) contrast(1.35);backdrop-filter:grayscale(1) contrast(1.35);background:rgba(0,0,0,.35)"), T, 300, 900);
      for (let i = 0; i < 11; i++) { const sl = add(l, `left:${rnd(8, 88)}vw;top:${rnd(-10, 40)}vh;width:${rnd(3, 9)}px;height:${rnd(45, 85)}vh;background:linear-gradient(180deg,transparent,#fff 20%,#fff 80%,transparent);transform:rotate(${rnd(18, 34)}deg);opacity:0`);
        sl.animate([{ opacity: 0, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, clipPath: "inset(0 0 0 0)", offset: .35 }, { opacity: 0, clipPath: "inset(100% 0 0 0)" }], { duration: 300, delay: 500 + i * 330, easing: "ease-in", fill: "both" }); }
      caption(this.cap, 1200, 3300);
    } },
    // The Matrix (1999): the rain
    matrix: { clue: "Red pill or blue pill?", cap: "Follow the white rabbit · after The Matrix (1999)", run() {
      const T = 7200, l = layer(T); fade(add(l, "inset:0;background:rgba(0,8,2,.84)"), T, 500, 900);
      const glyphs = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ0123456789ADVAITH", cols = Math.min(46, Math.floor(innerWidth / 22));
      for (let c = 0; c < cols; c++) { let t = ""; const n = Math.floor(rnd(10, 26)); for (let k = 0; k < n; k++) t += glyphs[Math.floor(Math.random() * glyphs.length)] + "\n";
        const col = add(l, `left:${(c + .5) / cols * 100}vw;top:0;white-space:pre;font:600 17px/1.1 'JetBrains Mono',monospace;color:#39ff7c;text-shadow:0 0 8px rgba(57,255,124,.7);-webkit-mask-image:linear-gradient(180deg,transparent,#000 70%);mask-image:linear-gradient(180deg,transparent,#000 70%)`, t);
        col.animate([{ transform: "translateY(-105%)" }, { transform: `translateY(${innerHeight + 40}px)` }], { duration: rnd(2200, 4200), delay: rnd(0, 2600), easing: "linear", fill: "both" }); }
      caption(this.cap, 1000, 4600);
    } },
    // 2001: A Space Odyssey (1968): the slab at dawn
    monolith: { clue: "A black slab, an ape, and a bone thrown at the sky.", cap: "The dawn of something · after 2001: A Space Odyssey (1968)", run() {
      const T = 7600, l = layer(T); fade(add(l, "inset:0;background:linear-gradient(180deg,#05040a 0%,#0d0a18 45%,#3a1d2c 78%,#c96a3a 100%)"), T, 700, 1000, .94);
      const sun = add(l, "left:50%;bottom:34vmin;width:26vmin;height:26vmin;margin-left:-13vmin;border-radius:50%;background:radial-gradient(circle,#fff 0%,#ffe9b8 30%,rgba(255,190,110,.5) 55%,transparent 72%)");
      sun.animate([{ opacity: 0, transform: "translateY(22vmin) scale(.7)" }, { opacity: 1, transform: "translateY(6vmin) scale(1)", offset: .45 }, { opacity: 1, transform: "translateY(0) scale(1.08)", offset: .85 }, { opacity: 0, transform: "translateY(-2vmin) scale(1.1)" }], { duration: T, fill: "both", easing: "ease-out" });
      const slab = add(l, "left:50%;bottom:0;width:15vmin;height:44vmin;margin-left:-7.5vmin;background:#000;box-shadow:0 0 0 1px rgba(255,220,170,.5),0 -20px 90px rgba(255,170,90,.3)");
      slab.animate([{ transform: "translateY(105%)", opacity: 1 }, { transform: "translateY(0)", opacity: 1, offset: .4 }, { transform: "translateY(0)", opacity: 1, offset: .88 }, { transform: "translateY(0)", opacity: 0 }], { duration: T, fill: "both", easing: "cubic-bezier(.2,.8,.2,1)" });
      caption(this.cap, 1500, 4600);
    } },
    // Jaws (1975): just the fin
    jaws: { clue: "You never see it coming. Only the fin.", cap: "You're going to need a bigger page · after Jaws (1975)", run() {
      const T = 7400, l = layer(T);
      const sea = add(l, "left:-5vw;right:-5vw;bottom:0;height:24vh;background:linear-gradient(180deg,rgba(60,120,170,.55),rgba(10,30,60,.92));border-radius:50% 50% 0 0 / 14px 14px 0 0;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)");
      sea.animate([{ transform: "translateY(100%)" }, { transform: "translateY(0)", offset: .12 }, { transform: "translateY(6px)", offset: .5 }, { transform: "translateY(0)", offset: .88 }, { transform: "translateY(100%)" }], { duration: T, fill: "both", easing: "ease-in-out" });
      const run = add(l, "left:0;bottom:22vh;width:0;height:0"); run.animate([{ transform: "translateX(-12vw)" }, { transform: "translateX(112vw)" }], { duration: T * .72, delay: T * .14, fill: "both", easing: "linear" });
      const fin = add(run, "left:0;bottom:-10px;width:70px;height:78px;background:linear-gradient(120deg,#565d68,#1f242c);clip-path:polygon(0 100%,58% 0,74% 38%,100% 100%)");
      fin.animate([{ transform: "translateY(26px) rotate(-4deg)" }, { transform: "translateY(0) rotate(3deg)" }, { transform: "translateY(26px) rotate(-4deg)" }], { duration: 1700, iterations: 4, easing: "ease-in-out" });
      caption(this.cap, 1300, 4500);
    } },
    // The Red Shoes (1948): put them on and they will not let you stop
    redshoes: { clue: "Put them on and you can never stop dancing.", cap: "They never stop dancing · after The Red Shoes (1948)", run() {
      const T = 6800, l = layer(T); fade(add(l, "inset:0;background:radial-gradient(ellipse at 50% 60%,transparent 30%,rgba(40,0,8,.6))"), T);
      const path = add(l, "left:0;top:58vh;width:0;height:0"); path.animate([{ transform: "translateX(-10vw)" }, { transform: "translateX(108vw)" }], { duration: T * .82, delay: 300, fill: "both", easing: "linear" });
      const shoe = side => `width:46px;height:20px;left:${side * 34}px;top:0;border-radius:60% 70% 70% 60% / 70% 80% 60% 60%;background:linear-gradient(180deg,#ff3b4f,#b00e22);box-shadow:inset 0 3px 0 rgba(255,255,255,.35),0 0 18px rgba(255,40,60,.5)`;
      [0, 1].forEach(k => { const sh = add(path, shoe(k)); add(sh, "left:8px;top:-9px;width:16px;height:12px;border:2px solid #ff6b7a;border-bottom:0;border-radius:50% 50% 0 0");
        sh.animate([{ transform: "translateY(0) rotate(0deg)" }, { transform: "translateY(-46px) rotate(-22deg)", offset: .5 }, { transform: "translateY(0) rotate(0deg)" }], { duration: 520, delay: k * 260, iterations: 11, easing: "ease-in-out" }); });
      caption(this.cap, 1000, 4300);
    } },
    // Phantom Thread (2017): something sewn into the hem
    phantomthread: { clue: "A dressmaker sews secrets into the hems.", cap: "Sewn into the hem · after Phantom Thread (2017)", run() {
      const T = 6800, l = layer(T); fade(add(l, "inset:0;background:rgba(13,10,20,.55)"), T);
      const W = innerWidth, H = innerHeight, y0 = H * .55, amp = H * .09; let d = ""; const pts = [];
      for (let i = 0; i <= 60; i++) { const x = i / 60 * W, y = y0 + Math.sin(i / 60 * Math.PI * 3) * amp; pts.push([x, y]); d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); }
      const st = add(l, "inset:0"); st.innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0;width:100%;height:100%"><path d="${d}" fill="none" stroke="#e9dcc4" stroke-width="3" stroke-dasharray="16 11" stroke-linecap="round"/></svg>`;
      st.animate([{ clipPath: "inset(0 100% 0 0)", opacity: 1 }, { clipPath: "inset(0 0 0 0)", opacity: 1, offset: .7 }, { clipPath: "inset(0 0 0 0)", opacity: 1, offset: .88 }, { clipPath: "inset(0 0 0 0)", opacity: 0 }], { duration: T, fill: "both", easing: "linear" });
      const needle = add(l, "left:0;top:0;width:54px;height:3px;margin:-1px 0 0 -6px;border-radius:2px;background:linear-gradient(90deg,#8d8d99,#fff 60%,#c9c9d6);box-shadow:0 0 10px rgba(255,255,255,.6);transform-origin:0 50%");
      needle.animate(pts.filter((_, i) => i % 5 === 0).map(([x, y], i, a) => ({ transform: `translate(${x}px,${y}px) rotate(${i % 2 ? 24 : -24}deg)`, opacity: 1, offset: i / (a.length - 1) * .7 })).concat([{ transform: `translate(${W + 80}px,${y0}px) rotate(0deg)`, opacity: 1, offset: .8 }, { transform: `translate(${W + 80}px,${y0}px)`, opacity: 0 }]), { duration: T, fill: "both", easing: "linear" });
      caption(this.cap, 1000, 4300);
    } },
    // Rosemary's Baby (1968): the Scrabble scene already lives in my name
    rosemary: { clue: "An anagram on a Scrabble board changes everything.", cap: "All of them witches · after Rosemary's Baby (1968)", still: true, run() {
      if (window.__tilesPlay) { window.__tilesPlay(); caption("Every name hides another · after Rosemary's Baby (1968)", 3200, 4200); }
      else caption("The tiles are on the front page: click my name there · after Rosemary's Baby (1968)", 0, 5200);
    } }
  };
  const CLUES = { redrum: "A word on a door that only a mirror can read.", rosebud: "A dying man's last word, and a sled.", suspiria: "A dance academy lit in red and blue.", vertigo: "A detective who cannot look down.", blackswan: "The white swan's other half." };
  const TITLES = { redrum: "The Shining", rosebud: "Citizen Kane", suspiria: "Suspiria", vertigo: "Vertigo", blackswan: "Black Swan", psycho: "Psycho", matrix: "The Matrix", monolith: "2001: A Space Odyssey", jaws: "Jaws", redshoes: "The Red Shoes", phantomthread: "Phantom Thread", rosemary: "Rosemary's Baby" };
  const names = Object.keys(FILMS);
  const ALIAS = { theshining: "redrum", shining: "redrum", citizenkane: "rosebud", "2001": "monolith", "2001aspaceodyssey": "monolith", thematrix: "matrix", theredshoes: "redshoes", rosemarysbaby: "rosemary" };   // the full titles work too
  const norm = w => { w = String(w || "").toLowerCase().replace(/[^a-z0-9]/g, ""); return ALIAS[w] || w; };

  // which titles this visitor has already screened (kept on the device)
  const seen = new Set(); try { JSON.parse(localStorage.getItem("late-show") || "[]").forEach(n => FILMS[n] && seen.add(n)); } catch (e) {}
  const remember = n => { seen.add(n); try { localStorage.setItem("late-show", JSON.stringify([...seen])); } catch (e) {} };

  function play(word) {
    word = norm(word); const f = FILMS[word]; if (!f) return false; if (busy) return true;
    remember(word);
    if (f.still) { f.run(); return true; }
    if (reduce) { caption(f.cap, 0, 3600); return true; }
    busy = true; try { f.run(); } catch (e) { busy = false; } return true;
  }
  window.filmEgg = play;

  // ---- the programme: a small box office behind the swan's key ----
  css.textContent +=
    ".ls{width:min(560px,calc(100vw - 28px));max-height:calc(100dvh - 28px);padding:0;border:1px solid rgba(241,235,226,.18);border-radius:16px;background:linear-gradient(180deg,#1b1428,#0f0b18);color:#f1ebe2;font:16px/1.5 'Bodoni Moda',Didot,serif;box-shadow:0 40px 120px rgba(0,0,0,.7);overflow:auto}" +
    ".ls::backdrop{background:rgba(8,5,14,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}" +
    ".ls[open]{animation:lsIn .35s cubic-bezier(.2,.9,.3,1)}@keyframes lsIn{from{opacity:0;transform:translateY(14px) scale(.97)}}" +
    ".ls-in{padding:26px 26px 22px}.ls-eye{margin:0;font:600 11px/1.3 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.26em;text-transform:uppercase;color:#b9a3e3}" +
    ".ls h2{margin:8px 0 4px;font:italic 600 30px/1.1 'Bodoni Moda',Didot,serif;color:#f1ebe2;text-align:left}.ls-sub{margin:0 0 16px;color:#c3bacb;font-size:16px}" +
    ".ls form{display:flex;gap:8px}.ls input{flex:1;min-width:0;padding:12px 14px;border-radius:999px;border:1px solid rgba(241,235,226,.25);background:rgba(0,0,0,.35);color:#f1ebe2;font:600 15px 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.08em}" +
    ".ls input:focus-visible,.ls button:focus-visible{outline:2px solid #b9a3e3;outline-offset:2px}" +
    ".ls-go{padding:12px 18px;border:0;border-radius:999px;cursor:pointer;color:#0d0a14;background:linear-gradient(100deg,#f1ebe2,#b9a3e3 55%,#e381a8);font:600 13px 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.06em;white-space:nowrap}" +
    ".ls-msg{min-height:20px;margin:8px 4px 6px;font:12px 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.06em;color:#e381a8}" +
    ".ls ol{list-style:none;margin:6px 0 0;padding:0;border-top:1px solid rgba(241,235,226,.14)}.ls li{display:grid;grid-template-columns:30px 1fr;gap:10px;align-items:baseline;padding:9px 2px;border-bottom:1px solid rgba(241,235,226,.1);font-size:15px;line-height:1.35;color:#c3bacb}" +
    ".ls li b{font:600 11px 'JetBrains Mono',ui-monospace,monospace;color:#8b8299;letter-spacing:.08em}.ls li.got{color:#f1ebe2}.ls li.got b{color:#8ec9b5}" +
    ".ls li button{all:unset;cursor:pointer;color:#f1ebe2;text-decoration:underline;text-decoration-color:rgba(185,163,227,.5);text-underline-offset:3px}.ls li small{display:block;font:11px 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.06em;color:#8b8299}" +
    ".ls-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:14px;font:11px 'JetBrains Mono',ui-monospace,monospace;letter-spacing:.08em;color:#8b8299}" +
    ".ls-x{all:unset;cursor:pointer;padding:6px 12px;border:1px solid rgba(241,235,226,.2);border-radius:999px;color:#c3bacb}" +
    ".ls.no .ls-in{animation:lsNo .36s}@keyframes lsNo{20%{transform:translateX(-7px)}50%{transform:translateX(6px)}80%{transform:translateX(-3px)}}" +
    "@media (prefers-reduced-motion:reduce){.ls[open],.ls.no .ls-in{animation:none}}";
  let dlg = null;
  function build() {
    dlg = document.createElement("dialog"); dlg.className = "ls"; dlg.setAttribute("aria-labelledby", "lsTitle");
    dlg.innerHTML = '<div class="ls-in"><p class="ls-eye">The late show · admit one</p><h2 id="lsTitle">What\'s playing tonight?</h2>' +
      '<p class="ls-sub">The key only opens the door. Name a film from the clues and it plays over the page.</p>' +
      '<form method="dialog" novalidate><input id="lsIn" type="text" inputmode="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="24" placeholder="one word, e.g. a title" aria-label="Film title or its secret word"><button class="ls-go" type="submit">Roll film</button></form>' +
      '<p class="ls-msg" role="status"></p><ol></ol><div class="ls-foot"><span class="ls-count"></span><button class="ls-x" type="button">Close</button></div></div>';
    document.body.appendChild(dlg);
    const input = dlg.querySelector("input"), msg = dlg.querySelector(".ls-msg");
    dlg.querySelector("form").addEventListener("submit", e => { e.preventDefault(); const w = norm(input.value); if (!w) return;
      if (FILMS[w]) { input.value = ""; msg.textContent = ""; dlg.close(); setTimeout(() => play(w), 250); }
      else { msg.textContent = "Not showing tonight. Read the clues again."; dlg.classList.remove("no"); void dlg.offsetWidth; dlg.classList.add("no"); input.select(); } });
    dlg.querySelector(".ls-x").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); const b = e.target.closest("button[data-film]"); if (b) { dlg.close(); setTimeout(() => play(b.dataset.film), 250); } });
  }
  function render() {
    dlg.querySelector("ol").innerHTML = names.map((n, i) => { const got = seen.has(n), no = String(i + 1).padStart(2, "0");
      return got ? `<li class="got"><b>${no} ✓</b><span><button type="button" data-film="${n}" aria-label="Play ${TITLES[n]} again">${TITLES[n]}</button><small>the word was “${n}” · press to watch again</small></span></li>`
                 : `<li><b>${no}</b><span>${FILMS[n].clue || CLUES[n]}</span></li>`; }).join("");
    dlg.querySelector(".ls-count").textContent = seen.size === names.length ? "Full programme: you have seen every film." : seen.size + " of " + names.length + " screened";
    dlg.querySelector(".ls-msg").textContent = "";
  }
  function open() { if (!dlg) build(); if (dlg.open) return; render(); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); const i = dlg.querySelector("input"); if (matchMedia("(hover: hover)").matches) i.focus(); }
  window.lateShow = { open, seen: () => [...seen], total: names.length };

  const words = names.concat("showtime"), longest = Math.max(...words.map(n => n.length)); let buf = "";
  addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
    const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    buf = (buf + e.key.toLowerCase()).slice(-longest); const hit = words.find(n => buf.endsWith(n)); if (!hit) return;
    buf = ""; if (hit === "showtime") open(); else play(hit);
  });
})();
