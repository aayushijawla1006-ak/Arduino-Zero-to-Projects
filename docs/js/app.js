"use strict";
const $=s=>document.querySelector(s);
const KEY="arduino-zero-progress-v1";
let progress={};try{progress=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){progress={}}
function saveProgress(){try{localStorage.setItem(KEY,JSON.stringify(progress))}catch(e){}}
function renderProgress(total){const done=Object.values(progress).filter(Boolean).length;
  const pct=total?Math.round(done/total*100):0;
  $("#progressFill").style.width=pct+"%";
  $("#progressText").textContent=`Progress: ${pct}% (${done}/${total} modules marked complete)`;}
function el(tag,text){const e=document.createElement(tag);if(text)e.textContent=text;return e}

fetch("data/course.json").then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(init)
 .catch(()=>{$("#cards").textContent="Could not load course data. Serve this folder over HTTP (GitHub Pages or a local server) — opening via file:// blocks fetch."});

function init(data){
  // roadmap
  const rl=$("#roadmapList");
  data.levels.forEach(l=>{const li=el("li");li.innerHTML=`<strong>Level ${l.n}</strong><br>`;li.append(l.name);rl.append(li)});
  $("#smartLink").href=data.smartHome.link;
  // module cards + search + progress
  const cards=$("#cards");
  function drawCards(filter=""){
    cards.innerHTML="";
    data.modules.filter(m=>(m.title+" "+m.summary).toLowerCase().includes(filter.toLowerCase()))
    .forEach(m=>{
      const c=el("article");c.className="card";
      const h=el("h3",`${String(m.id).padStart(2,"0")} · ${m.title}`);c.append(h);
      const meta=el("p",`${m.difficulty} · ~${m.minutes} min (estimate)`);meta.className="meta";c.append(meta);
      c.append(el("p",m.summary));
      const p=el("p");
      const a=el("a","▶ Simulate");a.href=m.link;a.target="_blank";a.rel="noopener";
      const d=el("a","Read module");d.href=m.doc;
      p.append(a,document.createTextNode(" · "),d);c.append(p);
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
  // quiz: first question of each module (11 questions)
  const questions=data.modules.map(m=>m.quiz[0]);
  let answered={};
  function drawQuiz(){
    answered={};const box=$("#quizBox");box.innerHTML="";$("#score").textContent="";
    questions.forEach((q,qi)=>{
      const div=el("div");div.className="q";div.append(el("p",`Q${qi+1}. ${q.q}`));
      q.options.forEach((opt,oi)=>{
        const lab=el("label");const r=document.createElement("input");
        r.type="radio";r.name="q"+qi;r.value=oi;
        r.addEventListener("change",()=>{
          const fb=div.querySelector(".feedback");
          const right=oi===q.answer;answered[qi]=right;
          fb.textContent=(right?"✓ Correct. ":"✗ Not quite. ")+q.why;
          fb.className="feedback "+(right?"ok":"bad");
          const done=Object.keys(answered).length;
          const score=Object.values(answered).filter(Boolean).length;
          $("#score").textContent=`Score: ${score}/${questions.length} · answered ${done}/${questions.length}`;
        });
        lab.append(r,document.createTextNode(" "+opt));div.append(lab);
      });
      const fb=el("p");fb.className="feedback";fb.setAttribute("aria-live","polite");div.append(fb);
      box.append(div);
    });
  }
  drawQuiz();$("#retryQuiz").addEventListener("click",drawQuiz);
  // generic MCQ block
  function mcqBlock(boxId,items,render){
    const box=$(boxId);
    items.forEach((it,i)=>{
      const div=el("div");div.className="q";render(div,it);
      it.options.forEach((opt,oi)=>{
        const b=el("button",opt);b.type="button";b.className="secondary";b.style.margin=".25rem";
        b.addEventListener("click",()=>{
          const fb=div.querySelector(".feedback");const right=oi===it.answer;
          fb.textContent=(right?"✓ Correct. ":"✗ Try again. ")+it.why;
          fb.className="feedback "+(right?"ok":"bad");
        });
        div.append(b);
      });
      const fb=el("p");fb.className="feedback";fb.setAttribute("aria-live","polite");div.append(fb);
      box.append(div);
    });
  }
  // guess the component (text clues until verified photos are added)
  const gb=$("#guessBox");
  data.guess.forEach(g=>{
    const div=el("div");div.className="q";div.append(el("p","Clue: "+g.clue));
    const input=document.createElement("input");input.type="text";input.placeholder="Your guess";
    input.setAttribute("aria-label","Your guess");
    const b=el("button","Check");b.type="button";
    const fb=el("p");fb.className="feedback";fb.setAttribute("aria-live","polite");
    b.addEventListener("click",()=>{
      const guess=input.value.trim().toLowerCase();
      const right=guess.length>2&&g.answer.toLowerCase().includes(guess);
      fb.textContent=right?`✓ Yes — ${g.answer}. ${g.why}`:`✗ Not yet. Hint: ${g.why}`;
      fb.className="feedback "+(right?"ok":"bad");
    });
    div.append(input,document.createTextNode(" "),b,fb);gb.append(div);
  });
  mcqBlock("#detectiveBox",data.detective,(div,it)=>div.append(el("p",it.q)));
  mcqBlock("#predictBox",data.predict,(div,it)=>{const pre=el("pre",it.code);div.append(pre,el("p",it.q))});
  // pin matching
  const pb=$("#pinBox");
  data.pins.forEach(p=>{
    const div=el("div");div.className="q";
    div.append(el("p","What does this pin do?  "+p.pin));
    const sel=document.createElement("select");sel.setAttribute("aria-label","Function of "+p.pin);
    sel.append(new Option("Choose…",""));
    [...data.pins].sort(()=>Math.random()-0.5).forEach(o=>sel.append(new Option(o.fn,o.fn)));
    const fb=el("p");fb.className="feedback";fb.setAttribute("aria-live","polite");
    sel.addEventListener("change",()=>{
      if(!sel.value)return;const right=sel.value===p.fn;
      fb.textContent=right?"✓ Correct match.":"✗ Not that one — think about the component.";
      fb.className="feedback "+(right?"ok":"bad");
    });
    div.append(sel,fb);pb.append(div);
  });
  // troubleshooting search
  const tl=$("#troubleList");
  function drawTrouble(f=""){
    tl.innerHTML="";
    data.trouble.filter(t=>(t.k+" "+t.v).toLowerCase().includes(f.toLowerCase()))
      .forEach(t=>{const li=el("li");const s=el("strong",t.k+" — ");li.append(s,document.createTextNode(t.v));tl.append(li)});
    if(!tl.children.length)tl.append(el("li","No matches. Try a component name."));
  }
  drawTrouble();
  $("#troubleSearch").addEventListener("input",e=>drawTrouble(e.target.value));
  // copy prompts
  const pr=$("#promptBox");
  data.prompts.forEach(p=>{
    const div=el("div");div.className="q";div.append(el("h3",p.t),el("p",p.p));
    const b=el("button","Copy prompt");b.type="button";
    b.addEventListener("click",async()=>{
      try{await navigator.clipboard.writeText(p.p);b.textContent="Copied ✓"}
      catch(e){b.textContent="Select & copy manually"}
      setTimeout(()=>b.textContent="Copy prompt",2000);
    });
    div.append(b);pr.append(div);
  });
}
