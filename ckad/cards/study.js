'use strict';
const $=id=>document.getElementById(id),root='https://github.com/mohamedalighouma/mohamedalighouma.github.io/blob/main/ckad/notes/',storeKey='orbit.deck.v1';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let db={};try{db=JSON.parse(localStorage.getItem(storeKey)||'{}')}catch{}
let limit=3;
try{limit=localStorage.orbitSetSize==='5'?5:3}catch{}
let quiet=matchMedia('(prefers-reduced-motion: reduce)').matches;
try{if(localStorage.orbitCardMotion)quiet=localStorage.orbitCardMotion==='off'}catch{}
function motion(){document.body.classList.toggle('still',quiet);$('motion').textContent=quiet?'Motion off':'Motion on';$('motion').setAttribute('aria-pressed',String(!quiet))}
motion();$('motion').onclick=()=>{quiet=!quiet;motion();try{localStorage.orbitCardMotion=quiet?'off':'on'}catch{}};
let mode='All' ,queue=[],index=0,openAnswer=false,undo=null,last='',persistent=true;
const state=t=>db[t.id]||{},due=t=>state(t).due<=Date.now(),modes={'All':()=>true,'Due':due,'New':t=>!state(t).due,'★ Saved':t=>state(t).star,'Mastered':t=>state(t).level>=3};
function save(){try{localStorage.setItem(storeKey,JSON.stringify(db))}catch{persistent=false}}
for(const p of new Set(deck.map(t=>t.path))){
 const g=document.createElement('optgroup');g.label=p;
 for(const t of deck.filter(t=>t.path===p))if(!Array.from(g.children).some(o=>o.value===t.slug))g.append(new Option(t.topic,t.slug));
 $('topic').append(g)
}
$('browse').open=innerWidth>760;
const searchText=deck.map(t=>[t.path,t.topic,t.q,t.a,JSON.stringify(t.code),...t.sources.map(n=>n[0]+' '+n[1])].join(' ').toLowerCase());
function pool(){
 const words=$('search').value.toLowerCase().trim().split(/\s+/);
 return deck.filter((t,i)=>(!$('topic').value||$('topic').value===t.slug)&&words.every(w=>searchText[i].includes(w)))
}
function order(t){return due(t)?0:!state(t).due?1:2}
function start(first){
 let items=pool().filter(modes[mode]).sort((a,b)=>order(a)-order(b)||(state(a).due||0)-(state(b).due||0));
 if(!first&&!$('topic').value&&!$('search').value&&mode==='All'&&items.length&&order(items[0])===1){
  const intro=['pod-design-1','pod-design-2','pod-design-3'].map(id=>items.find(x=>x.id===id&&!state(x).due)).filter(Boolean);
  items=[...intro,...items.filter(x=>!intro.includes(x))]
 }
 if(first)items=[first,...items.filter(x=>x!==first)];
 queue=items.slice(0,limit);index=0;openAnswer=false;undo=null;last='';draw()
}
function route(){
 const id=location.hash.slice(1),selected=deck.find(t=>t.id===id||t.sources.some(n=>n[0]===id));
 $('topic').value=selected?.slug||deck.find(t=>t.slug===id)?.slug||'';
 $('search').value='';mode='All';start(selected)
}
function cleanHash(){history.replaceState(null,'',location.pathname)}
function reset(){cleanHash();$('topic').value='';$('search').value='';mode='All';start()}
function pick(t){document.body.classList.add('focus');$('focus').textContent='Browse cards';history.replaceState(null,'','#'+t.id);start(t);if(innerWidth<=760)$('browse').open=false}
function draw(){
 $('quick').className=limit===3?'active':'';
 $('normal').className=limit===5?'active':'';
 $('steps').innerHTML=queue.map((x,j)=>'<i class="'+(j<index?'done':j===index?'current':'')+'"></i>').join('')+'<span>'+(queue.length?(index===queue.length?'Set complete':'Card '+(index+1)+' of '+queue.length):'No cards')+'</span>';

 const t=queue[index],p=pool(),items=p.filter(modes[mode]);
 $('filters').replaceChildren();
 for(const [name,fn] of Object.entries(modes)){
  const b=document.createElement('button');b.textContent=name+' · '+p.filter(fn).length;
  b.className=mode===name?'active':'';b.onclick=()=>{mode=name;cleanHash();start()};$('filters').append(b)
 }
 $('total').textContent='Browse questions · '+items.length;
 const scroll=$('list').scrollTop;$('list').replaceChildren();
 for(const x of items){
  const b=document.createElement('button');b.setAttribute('aria-current',x===t?'true':'false');
  b.innerHTML='<span>'+esc(x.topic)+(state(x).star?' ★':'')+'</span>'+esc(x.q);
  b.onclick=()=>pick(x);$('list').append(b)
 }
 $('list').scrollTop=scroll;
 $('note').textContent=(persistent?'':'Storage unavailable. Progress is temporary. ')+last;
 if(undo){const b=document.createElement('button');b.textContent='Undo';b.onclick=()=>{db[undo.id]=undo.old;index--;openAnswer=true;undo=null;last='';save();draw()};$('note').append(b)}
 if(!t){
 const done=queue.length>0;
 if(!done&&document.body.classList.contains('focus')){document.body.classList.remove('focus');$('focus').textContent='Focus mode'}
 $('view').innerHTML='<article class="fade"><small>CKAD / FLASHCARDS</small><h1>'+(done?queue.length+' reviewed':mode==='Due'?'No reviews due here':'No matching cards')+'</h1><p>'+(done?'Take a break. Your next reviews are scheduled.':'Try another topic or clear the filters.')+'</p><div class=row>'+(done&&items.length?'<button id="more" class="primary">Another short set →</button>':'')+'<button id="clear">All topics</button></div></article>';
 $('clear').onclick=reset;if($('more'))$('more').onclick=()=>start();return
 }
 const s=state(t);
 $('view').innerHTML='<article class="fade"><div class="row space"><small>'+esc(t.path.toUpperCase())+'</small><button aria-pressed="'+!!s.star+'" id="star">'+(s.star?'★ Saved':'☆ Save')+'</button></div><div class="row space"><strong>'+esc(t.topic)+'</strong><span id="badge">'+(index+1)+' / '+queue.length+'</span></div><div class="progress"><div style="width:'+100*(index+1)/queue.length+'%"></div></div><h1>'+esc(t.q)+'</h1><div id="action" class="row"><button id="reveal" class="primary">Show answer ↓</button><button id="skip">Skip</button></div><div id="answer" hidden></div></article>';
 $('star').onclick=()=>{db[t.id]={...s,star:!s.star};save();draw()};
 $('skip').hidden=queue.length-index<2;$('skip').onclick=()=>{if(queue.length-index>1){queue.push(queue.splice(index,1)[0]);draw()}else $('note').textContent='Last card in this set. Choose another from Browse questions.'};
 $('reveal').onclick=reveal;if(openAnswer)reveal()
}
function reveal(){
 const t=queue[index];if(!t)return;
 openAnswer=true;$('action').hidden=true;$('action').style.display='none';
 const a=$('answer');a.hidden=false;a.className='fade';
 a.innerHTML='<small>SOLUTION</small><p>'+esc(t.a)+'</p>'+t.code.map(([lang,code],i)=>'<div class="row space"><small>'+lang.toUpperCase()+'</small><button data-copy="'+i+'">Copy</button></div><pre><code>'+esc(code)+'</code></pre>').join('')+'<h2>Can you recall it?</h2><div class=row><button id="r0">Again · 10 min</button><button id="r1">Unsure · 1 day</button><button class="primary" id="r2">Got it · '+interval(t)+' days</button></div><p id="hint">Choose when to review this card. Two “Got it” ratings in a row mark it mastered.</p><details><summary>Exercise and related notes ('+t.sources.length+')</summary><a target="_blank" rel="noopener" href="'+root+'exercises/'+t.url+'">GitHub exercise ↗</a>'+t.sources.map(n=>'<a target="_blank" rel="noopener" href="'+root+n[2]+'">'+n[0]+' · '+esc(n[1])+'</a>').join('')+'</details>';
 a.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(t.code[+b.dataset.copy][1]);b.textContent='Copied ✓'}catch{b.textContent='Select code manually'}});
 [0,1,2].forEach(i=>$('r'+i).onclick=()=>rate(i))
}
function interval(t){return [3,7,14,30][Math.min(3,state(t).streak||0)]}
function rate(i){
 if(!openAnswer)return;
 const t=queue[index],s=state(t),streak=i===2?(s.streak||0)+1:0;
 undo={id:t.id,old:s};
 const next=Date.now()+[600000,86400000,interval(t)*86400000][i];
 db[t.id]={...s,due:next,streak,level:streak>=2?3:i};save();
 last='Next review · '+new Date(next).toLocaleString();index++;openAnswer=false;cleanHash();draw();
 if($('panel').getBoundingClientRect().top<0)$('panel').scrollIntoView()
}
$('topic').onchange=()=>{cleanHash();start()};$('search').oninput=()=>{cleanHash();start()};
$('focus').onclick=()=>{$('focus').textContent=document.body.classList.toggle('focus')?'Browse cards':'Focus mode'};
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.target.matches('input,select,textarea'))return;
 if(e.key.toLowerCase()==='f')$('focus').click();
 if(e.code==='Space'&&!openAnswer&&queue[index]&&!e.target.matches('button,summary,a')){e.preventDefault();reveal()}
 if(openAnswer&&['1','2','3'].includes(e.key))rate(Number(e.key)-1)
});
function size(n){
 if(n===limit)return;
 limit=n;try{localStorage.orbitSetSize=String(n)}catch{}
 const current=queue[index];
 if(!current||index>=limit){start(current);return}
 const rest=pool().filter(modes[mode]).filter(x=>!queue.includes(x)).sort((a,b)=>order(a)-order(b));
 queue=queue.concat(rest).slice(0,limit);draw()
}
$('quick').onclick=()=>size(3);$('normal').onclick=()=>size(5);
window.addEventListener('hashchange',route);route();
