'use strict';
const byId=id=>document.getElementById(id);
const labels={short:'Short',tutorial:'Tutorial',linkedin:'LinkedIn'};
const icons={short:'▶',tutorial:'▣',linkedin:'in'};
const tz='Europe/Paris';
const dateFormat=new Intl.DateTimeFormat('en-GB',{timeZone:tz,day:'numeric',month:'short',year:'numeric'});
const timeFormat=new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',hour12:false});
const parisMonth=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit'});
const pageSize=18;
let calendar=[],published=new Map(),kind='',page=1;
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function monthKey(x){const v=parisMonth.formatToParts(new Date(x.due));return v.find(t=>t.type==='year').value+'-'+v.find(t=>t.type==='month').value}
function dueText(s){return dateFormat.format(new Date(s.due))+' · '+timeFormat.format(new Date(s.due))+' Paris'}
function validPublic(s,p){
 if(!p||p.id!==s.id||!Number.isFinite(Date.parse(p.verifiedAt))||Date.parse(p.verifiedAt)<Date.parse(s.due)||Date.now()<Date.parse(s.due))return false;
 if(s.kind==='linkedin'){
  if(p.evidence!=='buffer-sent'||p.videoId)return false;
  try{const u=new URL(p.url);return u.protocol==='https:'&&u.hostname==='www.linkedin.com'&&!u.search&&!u.hash&&( /^\/feed\/update\/urn:li:(activity|ugcPost|share):[0-9]+\/?$/.test(decodeURIComponent(u.pathname))||/^\/posts\/[A-Za-z0-9_%.-]+\/?$/.test(u.pathname));}catch{return false;}
 }
 return p.evidence==='youtube-public'&&/^[A-Za-z0-9_-]{11}$/.test(p.videoId||'')&&p.url==='https://www.youtube.com/watch?v='+p.videoId;
}
function status(s){return published.has(s.id)?'released':Date.now()<Date.parse(s.due)?'upcoming':'awaiting'}
function openPlayer(p,s){
 if(!validPublic(s,p)||s.kind==='linkedin')return;
 byId('player-title').textContent=p.title||s.title;const iframe=el('iframe',s.kind==='short'?'short-player':'');
 iframe.src='https://www.youtube-nocookie.com/embed/'+p.videoId+'?rel=0';iframe.title=p.title||s.title;
 iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;
 iframe.referrerPolicy='strict-origin-when-cross-origin';byId('player-body').replaceChildren(iframe);byId('player-link').href=p.url;
 byId('player').showModal();byId('close-player').focus();
}
byId('close-player').addEventListener('click',()=>byId('player').close());byId('player').addEventListener('close',()=>byId('player-body').replaceChildren());
function card(s){
 const item=el('article','lesson'),p=published.get(s.id),st=status(s);
 if(p&&s.kind!=='linkedin'){
  const th=el('button','thumbnail');th.type='button';th.setAttribute('aria-label','Play '+(p.title||s.title));const img=el('img');img.src='https://i.ytimg.com/vi/'+p.videoId+'/hqdefault.jpg';img.alt='';img.loading='lazy';const play=el('span','play','▶');play.setAttribute('aria-hidden','true');th.append(img,play);th.addEventListener('click',()=>openPlayer(p,s));item.append(th);
 }
 const body=el('div','lesson-body'),meta=el('div','lesson-meta'),k=el('span','kind');k.append(el('span','format-icon '+s.kind,icons[s.kind]),document.createTextNode(labels[s.kind]));
 meta.append(k,el('span','status '+st,{released:'Available',upcoming:'Upcoming',awaiting:'Awaiting release'}[st]));
 const title=el('h3','',p?.title||s.title),tags=el('div','tags');
 s.topics.slice(0,3).forEach(t=>tags.append(el('span','tag',t)));if(s.topics.length>3)tags.append(el('span','tag','+'+(s.topics.length-3)));
 const foot=el('div','lesson-footer');const date=el('time','',dueText(s));date.dateTime=s.due;foot.append(date);
 if(p){
  if(s.kind==='linkedin'){const a=el('a','external','View post ↗');a.href=p.url;a.target='_blank';a.rel='noopener';foot.append(a)}
  else{const b=el('button','watch','Watch ▶');b.type='button';b.addEventListener('click',()=>openPlayer(p,s));foot.append(b)}
 }
 body.append(meta,title,tags,foot);item.append(body);return item;
}
function render(){
 const q=byId('search').value.toLowerCase().trim(),t=byId('topic').value,m=byId('month').value,v=byId('visibility').value;
 let list=calendar.filter(s=>(!kind||s.kind===kind)&&(!t||s.topics.includes(t))&&(!m||monthKey(s)===m)&&(!v||status(s)===v)&&(!q||[s.title,published.get(s.id)?.title,...s.topics].filter(Boolean).join(' ').toLowerCase().includes(q)));
 const pages=Math.max(1,Math.ceil(list.length/pageSize));page=Math.min(pages,page);const start=(page-1)*pageSize;
 byId('results').textContent=list.length?(start+1)+'–'+Math.min(start+pageSize,list.length)+' of '+list.length+' lessons':'No matching lessons';
 const frag=document.createDocumentFragment();list.slice(start,start+pageSize).forEach(s=>frag.append(card(s)));
 if(!list.length){const empty=el('div','empty','No lessons match these filters. Try another topic or reset your filters.');frag.append(empty)}
 byId('cards').replaceChildren(frag);
 byId('pagination').hidden=pages===1;byId('prev').disabled=page===1;byId('next').disabled=page===pages;byId('page-label').textContent='Page '+page+' of '+pages;
}
function change(){page=1;render()}
function selectKind(k){kind=k;document.querySelectorAll('.tab').forEach(b=>{b.classList.toggle('active',b.dataset.kind===kind);b.setAttribute('aria-pressed',String(b.dataset.kind===kind))})}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{selectKind(b.dataset.kind);change()}));['search','topic','month','visibility'].forEach(id=>byId(id).addEventListener(id==='search'?'input':'change',change));
byId('reset').addEventListener('click',()=>{['search','topic','month','visibility'].forEach(id=>byId(id).value='');selectKind('');change()});
byId('prev').addEventListener('click',()=>{page--;render();byId('results').scrollIntoView({block:'start'})});byId('next').addEventListener('click',()=>{page++;render();byId('results').scrollIntoView({block:'start'})});
(async()=>{
 try{
  const cr=await fetch('calendar.json',{cache:'no-cache'});if(!cr.ok)throw Error('calendar');
  const raw=await cr.json();if(raw.schema!==1||raw.entries.length!==677||new Set(raw.entries.map(s=>s.id)).size!==677)throw Error('calendar invalid');
  calendar=raw.entries.sort((a,b)=>a.due.localeCompare(b.due)||a.id.localeCompare(b.id));
  let publicData={entries:[]},availabilityUnknown=false;
  try{const r=await fetch('published.json',{cache:'no-cache'});if(!r.ok)throw Error();publicData=await r.json();if(publicData.schema!==1||!Array.isArray(publicData.entries))throw Error()}catch{availabilityUnknown=true}
  const slots=new Map(calendar.map(s=>[s.id,s])),seen=new Set();
  for(const p of publicData.entries||[]){const s=slots.get(p.id);if(s&&validPublic(s,p)&&!seen.has(p.url)&&!published.has(p.id)){published.set(p.id,p);seen.add(p.url)}}
  const count=published.size;byId('released-total').textContent=availabilityUnknown?'Release data unavailable':count+' released';
  byId('progress').setAttribute('aria-valuenow',String(count));byId('progress-fill').style.width=(count/677*100)+'%';
  byId('sync-info').textContent=availabilityUnknown?'Release data temporarily unavailable':'Verified releases only';
  const next=calendar.find(s=>Date.parse(s.due)>Date.now());
  if(next){byId('next-release').append(document.createTextNode('Next scheduled lesson · '+dueText(next)),el('strong','',next.title))}
  else{byId('next-release').textContent='2027 curriculum complete'+(count<677?' · Some releases still awaiting confirmation.':'.')}
  const topics=[...new Set(calendar.flatMap(s=>s.topics))].sort();topics.forEach(t=>{const o=el('option','',t);o.value=t;byId('topic').append(o)});
  [...new Set(calendar.map(monthKey))].sort().forEach(m=>{const label=new Intl.DateTimeFormat('en-GB',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(m+'-01T12:00:00Z'));const o=el('option','',label);o.value=m;byId('month').append(o)});
  render();
 }catch(e){byId('released-total').textContent='Temporarily unavailable';byId('results').textContent='Could not load the curriculum';byId('cards').append(el('div','empty','Please refresh or visit the YouTube channel.'))}
})();
