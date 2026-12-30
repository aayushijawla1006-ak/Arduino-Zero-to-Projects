"use strict";
const $=s=>document.querySelector(s);
const KEY="arduino-zero-progress-v1";
const MODE_KEY="arduino-zero-mode-v1";
let progress={};try{progress=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){progress={}}
function saveProgress(){try{localStorage.setItem(KEY,JSON.stringify(progress))}catch(e){}}
function renderProgress(total){const done=Object.values(progress).filter(Boolean).length;
  const pct=total?Math.round(done/total*100):0;
  $("#progressFill").style.width=pct+"%";
  $("#progressText").textContent=`Progress: ${pct}% (${done}/${total} modules marked complete)`;}
function el(tag,text){const e=document.createElement(tag);if(text)e.textContent=text;return e}
function link(text,href,external){const a=el("a",text);a.href=href;
  if(external){a.target="_blank";a.rel="noopener"}return a}

fetch("data/course.json").then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(init)
 .catch(()=>{$("#cards").textContent="Could not load course data. Serve this folder over HTTP (GitHub Pages or a local server) — opening via file:// blocks fetch."});

function init(data){
  // mode switcher: beginner / intermediate (persisted in this browser)
  let mode="beginner";
  try{const saved=localStorage.getItem(MODE_KEY);if(data.modes[saved])mode=saved}catch(e){}
  function drawMode(){
    ["beginner","intermediate"].forEach(m=>{
      const b=document.querySelector(`[data-mode="${m}"]`);
      if(b){b.setAttribute("aria-pressed",String(m===mode));
        b.className=m===mode?"":"secondary";}
    });
    const info=data.modes[mode],panel=$("#modePanel");panel.innerHTML="";
    panel.append(el("h3",info.label),el("p",info.blurb));
    const ol=el("ol");
    info.steps.forEach(s=>{const li=el("li");
      li.append(link(s.label,s.href,s.external));
      if(s.note)li.append(document.createTextNode(" — "+s.note));
      ol.append(li)});
    panel.append(ol);
    // intermediate learners land on integration challenges; beginners on tweaks
    const sel=$("#challengeLevel");
    if(sel&&!sel.dataset.touched){sel.value=mode==="intermediate"?"C":"A";drawChallenges(sel.value)}
  }
  document.querySelectorAll("[data-mode]").forEach(b=>
    b.addEventListener("click",()=>{mode=b.dataset.mode;
      try{localStorage.setItem(MODE_KEY,mode)}catch(e){}
      drawMode();}));

  // roadmap
  const rl=$("#roadmapList");
  data.levels.forEach(l=>{const li=el("li");
    li.append(el("strong",`Level ${l.n}`),el("br"));
    li.append(l.href?link(l.name,l.href):document.createTextNode(l.name));
    rl.append(li)});
  $("#smartLink").href=data.smartHome.link;
  if(data.smartHome.summary)$("#smartSummary").textContent=data.smartHome.summary;

  // module cards + search + progress
  const cards=$("#cards");
  function drawCards(filter=""){
    cards.innerHTML="";
    data.modules.filter(m=>(m.title+" "+m.summary).toLowerCase().includes(filter.toLowerCase()))
    .forEach(m=>{
      const c=el("article");c.className="card";
      c.append(el("h3",`${String(m.id).padStart(2,"0")} · ${m.title}`));
      const meta=el("p",`${m.difficulty} · ~${m.minutes} min (estimate)`);meta.className="meta";c.append(meta);
      c.append(el("p",m.summary));
      const p=el("p");
      p.append(link("▶ Simulate",m.link,true),document.createTextNode(" · "),link("Read module",m.doc));
      c.append(p);
      const lab=el("label");const cb=document.createElement("input");cb.type="checkbox";
      cb.checked=!!progress[m.slug];cb.setAttribute("aria-label","Mark "+m.title+" complete");
      cb.addEventListener("change",()=>{progress[m.slug]=cb.checked;saveProgress();renderProgress(data.modules.length)});
      lab.append(cb,document.createTextNode(" Mark complete"));c.append(lab);
      cards.append(c);
    });
    if(!cards.children.length)cards.append(el("p","No modules match that search."));
  }
  drawCards();renderProgress(data.modules.length);
  $("#search").addEventListener("input",e=>drawCards(e.target.value));

  // mini challenges (the practice core of the course)
  function drawChallenges(level=""){
    const box=$("#challengeBox");box.innerHTML="";
    data.challenges.filter(c=>!level||c.level===level).forEach(c=>{
      const div=el("div");div.className="q";
      div.append(el("h3",`${c.id} · ${c.title}`));
      div.append(el("p","🎯 Goal: "+c.goal));
      div.append(el("p","✅ Verify: "+c.verify));
      const p=el("p");p.append(link("Start from: "+c.startLabel,c.start));
      div.append(p);box.append(div);
    });
    if(!box.children.length)box.append(el("p","No challenges at this level yet."));
  }
  const levelSel=$("#challengeLevel");
  levelSel.addEventListener("change",()=>{levelSel.dataset.touched="1";drawChallenges(levelSel.value)});
  drawMode(); // also sets the default challenge level for the mode

  // resources: YouTube playlist + segregated library
  const rb=$("#resourceBox");
  data.resources.forEach(r=>{
    const div=el("div");div.className="q";
    div.append(el("h3",r.title),el("p",r.note));
    const p=el("p");p.append(link(r.linkLabel,r.href,r.external));
    div.append(p);rb.append(div);
  });
}
