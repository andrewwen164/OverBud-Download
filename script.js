"use strict";

// Meet the buddies: what each one says and does, in turn. Both come from the app.
// A sheet has six drawings in a row. Each step is [drawings, how many milliseconds each one stays].
const BUDDIES = {
  pip: { rows: 8, blink: 1, acts: [
    ["Systems cozy. Friendship online. Hello again!", [[[32,33,34,35,36,37,38,39,40,41,42],80],[[43],1200]]],
    ["Daily system check: lights on, hover on, friend found.", [[[16,17,18,19,20,21,22,23,24,25],125],[[26],1250],[[25,27,28,29,30,31],125]]],
    ["You're my favorite player. Small sample, strong result.", [[[2,3,4,5,6,7,8,9,10,11,12,13,14,15],111],[[43],1200]]],
  ] },
  mochi: { rows: 3, blink: 1, acts: [
    ["I'm blinking at you slowly. It means I love you.", [[[2,3,4],120],[[1],750],[[4,3,2],120],[[0],1100],[[2,3,4],120],[[1],750],[[4,3,2],120]]],
    ["I'm kneading this. I don't know why.", [[[5],420],[[6],100],[[7],420],[[6],100],[[5],420],[[6],100],[[7],420],[[6],100],[[5],420],[[6],100],[[7],420],[[6],100],[[8],420],[[9],100],[[10],500],[[9],100],[[8],420],[[6],100],[[7],420]]],
    ["I put my face on you. Now you smell like me. Good.", [[[11],160],[[12],500],[[13],90],[[14],500],[[13],90],[[12],550],[[11],400]]],
  ] },
  rock: { rows: 4, blink: null, acts: [
    ["A bird sat on me once. We don't talk about it.", [[[1],350],[[2],800],[[3],140],[[2],200],[[3],140],[[2],500],[[4],1300],[[5],300],[[6],700]]],
    ["A snail overtook me. I let it.", [[[7,8,9,10,11,12,13],750]]],
    ["A pebble left me this morning. They grow up so fast.", [[[14],500],[[15],120],[[16],100],[[17],1600],[[18],600],[[19],500]]],
  ] },
  owl: { rows: 2, blink: null, acts: [
    ["Let me turn that over in my head. It turns quite far.", [[[1,2],120],[[3],900],[[4],120],[[5],500],[[4],120],[[3],160],[[2,1],120]]],
    ["I'm always up for a late game. I'm an owl.", [[[6,7,8,7,6,7,9],200]]],
    ["People say I'm a good listener. These aren't even my ears.", [[[10],1100],[[0],120],[[11],1100]]],
  ] },
};
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const bubbles = document.querySelectorAll(".pal .bubble");

for (const pal of document.querySelectorAll(".pal")) {
  const { rows, blink, acts } = BUDDIES[pal.dataset.who];
  const sheet = pal.querySelector(".sprite img");
  const bubble = pal.querySelector(".bubble");
  let next = 0;
  let timer = 0;

  const show = (drawing) => {
    sheet.style.transform = `translate(${(drawing % 6) * (-100 / 6)}%, ${Math.floor(drawing / 6) * (-100 / rows)}%)`;
  };
  const play = (steps) => {
    clearTimeout(timer);
    const [step, ...later] = steps;
    show(step ? step[0] : 0);
    timer = step ? setTimeout(play, step[1], later) : setTimeout(idle, 3000 + Math.random() * 4000);
  };
  const idle = () => {
    if (blink !== null && !calm.matches) play([[blink, 150]]);
  };

  pal.querySelector("button").addEventListener("click", () => {
    const [line, act] = acts[next];
    next = (next + 1) % acts.length;
    for (const other of bubbles) other.classList.toggle("quiet", other !== bubble);
    bubble.textContent = line;
    const steps = act.flatMap(([drawings, time]) => drawings.map((drawing) => [drawing, time]));
    // Without motion, only the drawing that stays longest.
    play(calm.matches ? [[steps.reduce((a, b) => (b[1] > a[1] ? b : a))[0], 2500]] : steps);
  });
  play([]);
}

// In game: the lines come from the app.
const moments = document.getElementById("moments");
moments.addEventListener("click", (event) => {
  const chosen = event.target.closest("button");
  if (!chosen) return;
  for (const button of moments.children) button.setAttribute("aria-pressed", button === chosen);
  document.getElementById("line").textContent = chosen.dataset.line;
  document.getElementById("line").parentElement.className = `bubble ${chosen.dataset.look}`;
  document.getElementById("mood").src = `img/pip_${chosen.dataset.mood}.webp`;
});
