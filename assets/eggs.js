/* The late show: type the name of a film anywhere on either page (or into the command palette on the full site).
   redrum · rosebud · suspiria · vertigo · blackswan
   Each one plays for a few seconds over the page and then leaves it exactly as it was. Nothing here is tracked as a clue. */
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
    } }
  };

  function play(word) {
    const f = FILMS[word]; if (!f) return false; if (busy) return true;
    if (reduce) { caption(f.cap, 0, 3600); return true; }
    busy = true; try { f.run(); } catch (e) { busy = false; } return true;
  }
  window.filmEgg = play;

  const names = Object.keys(FILMS), longest = Math.max(...names.map(n => n.length)); let buf = "";
  addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
    const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    buf = (buf + e.key.toLowerCase()).slice(-longest); const hit = names.find(n => buf.endsWith(n)); if (hit) { buf = ""; play(hit); }
  });
})();
