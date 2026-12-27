'use strict';
const byId=id=>document.getElementById(id);
const labels={short:'Short',tutorial:'Tutorial',linkedin:'LinkedIn'};
const icons={short:'▶',tutorial:'▣',linkedin:'in'};
const tz='Europe/Paris';
const dateFormat=new Intl.DateTimeFormat('en-GB',{timeZone:tz,day:'numeric',month:'short',year:'numeric'});
const timeFormat=new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',hour12:false});
const parisMonth=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit'});
const pathTopics={
 network:['Networking','Service traffic','Services and DNS','Cluster DNS','Ingress and Gateway API','Network policies','Connection checks','TLS','Multi-zone clusters'],
 workload:['Workloads','Pod lifecycle','Health probes','Container health','Jobs and CronJobs','Scheduling','Resources','Rollouts','Workload controllers','Disruptions','Autoscaling','Pod placement','Priority and taints','Container runtimes','Pod shutdown','Sidecars','Batch failures','Metrics and scaling','Operators','Object ownership'],
 security:['Access control','Service accounts','Secret management','Pod security','Network policies','Admission','TLS','Multi-tenancy','Quotas'],
 operations:['kubectl diagnostics','Incident triage','Node pressure','Node diagnostics','Logs and events','Connection checks','API reliability','Control plane','Disaster recovery','Upgrades','Batch failures','Metrics and scaling','Architecture review','GitOps','Helm','Kustomize']
};
const pathNames={network:'Networking',workload:'Workloads',security:'Security',operations:'Troubleshooting'};
const aliases={'Access control':'RBAC roles rolebinding authorization permissions','Service accounts':'RBAC identity token permissions','Networking':'network service traffic connectivity','Services and DNS':'service clusterip nodeport loadbalancer discovery network','Service traffic':'service networking endpoints clusterip','Cluster DNS':'network coredns dns discovery','Ingress and Gateway API':'network ingress gateway http routing','Container health':'probes readiness liveness startup health','Health probes':'readiness liveness startup health','Pod lifecycle':'pod container restart termination','Rollouts':'deployment update rollback replicas','Workload controllers':'deployments replica sets statefulsets daemonsets','Node pressure':'eviction memorypressure diskpressure','Persistent storage':'volume pvc pv storage','kubectl diagnostics':'debug troubleshooting incident kubectl','GitOps':'argo cd argocd continuous delivery','Secret management':'secret security credentials'};
const diagramInfo={
 traffic:{nodes:[['Client','Request','client',''],['Service','Stable endpoint','service',''],['Ready Pod','Eligible backend','pod','']],notes:[
 ['Client','A client sends a request to a stable Service endpoint in this logical ClusterIP example.'],
 ['Service','The Service and cluster dataplane direct traffic toward eligible backends.'],
 ['Pod','The request reaches a selected ready Pod. Actual routing depends on the network implementation.']]},
 probes:{independent:true,nodes:[['Startup','Boot check','startup','↗'],['Readiness','Traffic check','readiness','✓'],['Liveness','Restart check','liveness','↻']],notes:[
 ['Startup','When configured, the startup probe delays readiness and liveness probes until it succeeds.'],
 ['Readiness','A failed readiness check normally removes a Pod from eligible Service traffic without restarting its container.'],
 ['Liveness','Repeated liveness failures can cause the kubelet to restart the container. These checks serve different purposes.']]},
 rollout:{nodes:[['Old Pods','Current version','old',''],['Old + new','Rolling update','mix',''],['New Pods','New version','new','']],notes:[
 ['Before','A Deployment maintains its desired replica count through its ReplicaSet.'],
 ['During','During a rolling update, old and new replicas may coexist within the configured surge and availability bounds.'],
 ['After','Once the new replicas are ready and the update completes, the old ReplicaSet is scaled down.']]}
};
let calendar=[],published=new Map(),kind='',activePath='',page=1,focus=false,loaded=false;
const storage={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{/* storage unavailable: keep current session */}}};
let learned=new Set();
try{const old=JSON.parse(storage.get('k8s-academy-learned-v1')||'[]');if(Array.isArray(old))learned=new Set(old.filter(x=>typeof x==='string'))}catch{}
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
let motionOff=motionPreference.matches||storage.get('k8s-academy-motion-v1')==='off';
let diagram='traffic',diagramStep=0,timer=null;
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
let activePlayerSlot=null;
function openPlayer(p,s){
 if(!validPublic(s,p)||s.kind==='linkedin')return;
 activePlayerSlot=s;byId('player-title').textContent=p.title||s.title;const iframe=el('iframe',s.kind==='short'?'short-player':'');
 iframe.src='https://www.youtube-nocookie.com/embed/'+p.videoId+'?rel=0';iframe.title=p.title||s.title;
 iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;
 iframe.referrerPolicy='strict-origin-when-cross-origin';byId('player-body').replaceChildren(iframe);byId('player-link').href=p.url;
 byId('player').showModal();byId('close-player').focus();
}
byId('player-practice').addEventListener('click',()=>{const s=activePlayerSlot;byId('player').close();if(s)AcademyPractice.open(s)});
byId('close-player').addEventListener('click',()=>byId('player').close());byId('player').addEventListener('close',()=>byId('player-body').replaceChildren());
function paintDiagram(){
 const info=diagramInfo[diagram],nodes=byId('diagram-nodes'),frag=document.createDocumentFragment();
 nodes.classList.toggle('independent',!!info.independent);
 info.nodes.forEach((v,i)=>{
  if(i){const line=el('span','connector'+(i<=diagramStep?' passed':'')+(i===diagramStep&&timer!==null?' active':''));line.setAttribute('aria-hidden','true');frag.append(line)}
  const n=el('div','diagram-node'+(i===diagramStep?' is-active':i<diagramStep?' is-done':''));n.append(el('span','node-badge '+v[2],v[3]),el('strong','',v[0]),el('small','',v[1]));n.firstChild.setAttribute('aria-hidden','true');frag.append(n);
 });
 nodes.replaceChildren(frag);
 const dots=document.createDocumentFragment();
 info.notes.forEach((v,i)=>{const b=el('button','step-dot'+(i===diagramStep?' active':''));b.type='button';b.setAttribute('aria-label','Step '+(i+1)+': '+v[0]);b.setAttribute('aria-pressed',String(i===diagramStep));b.addEventListener('click',()=>{pauseDiagram(false);diagramStep=i;paintDiagram()});dots.append(b)});
 byId('step-dots').replaceChildren(dots);const note=byId('diagram-note');note.replaceChildren(el('strong','',info.notes[diagramStep][0]+': '),document.createTextNode(info.notes[diagramStep][1]));
 byId('diagram-position').textContent='Step '+(diagramStep+1)+' of '+info.notes.length;
 byId('diagram-prev').disabled=diagramStep===0;byId('diagram-next').disabled=diagramStep===info.notes.length-1;
 const play=byId('diagram-play');play.disabled=motionOff||motionPreference.matches;play.textContent=timer!==null?'Ⅱ Pause':diagramStep===info.notes.length-1?'↻ Replay':'▶ Play';
 play.setAttribute('aria-label',timer!==null?'Pause infographic':diagramStep===info.notes.length-1?'Replay infographic':'Play infographic');
}
function pauseDiagram(repaint=true){if(timer!==null){clearInterval(timer);timer=null}if(repaint)paintDiagram()}
function playDiagram(){
 if(timer!==null){pauseDiagram();return}
 if(motionOff||motionPreference.matches)return;
 if(diagramStep===diagramInfo[diagram].notes.length-1)diagramStep=0;
 timer=setInterval(()=>{if(diagramStep<diagramInfo[diagram].notes.length-1){diagramStep++;paintDiagram()}else{pauseDiagram()}},2500);
 paintDiagram();
}
function updateMotion(){
 if(motionPreference.matches)motionOff=true;
 document.body.classList.toggle('reduced-motion',motionOff);
 const b=byId('motion-toggle');b.textContent=motionOff?'Motion off':'Motion on';b.setAttribute('aria-pressed',String(motionOff));b.disabled=motionPreference.matches;b.setAttribute('title',motionPreference.matches?'Reduced motion is enabled in your system settings':motionOff?'Turn motion on':'Turn motion off');
 if(motionOff)pauseDiagram(false);paintDiagram();
}
byId('motion-toggle').addEventListener('click',()=>{if(motionPreference.matches)return;motionOff=!motionOff;storage.set('k8s-academy-motion-v1',motionOff?'off':'on');updateMotion()});
motionPreference.addEventListener('change',()=>{motionOff=motionPreference.matches||storage.get('k8s-academy-motion-v1')==='off';updateMotion()});
byId('diagram-play').addEventListener('click',playDiagram);
byId('diagram-prev').addEventListener('click',()=>{pauseDiagram(false);diagramStep=Math.max(0,diagramStep-1);paintDiagram()});
byId('diagram-next').addEventListener('click',()=>{pauseDiagram(false);diagramStep=Math.min(diagramInfo[diagram].notes.length-1,diagramStep+1);paintDiagram()});
document.querySelectorAll('.diagram-tab').forEach(b=>b.addEventListener('click',()=>{pauseDiagram(false);diagram=b.dataset.diagram;diagramStep=0;document.querySelectorAll('.diagram-tab').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});paintDiagram()}));
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseDiagram()});updateMotion();
function learnedProgress(){
 const valid=[...learned].filter(id=>published.has(id)).length;byId('learned-count').textContent=String(valid);byId('learned-denom').textContent=' of 677 learned';byId('personal-progress').setAttribute('aria-valuenow',String(valid));byId('personal-fill').style.width=(valid/677*100)+'%';byId('personal-percent').textContent=(valid/677*100).toFixed(valid===0?0:1)+'%';
}
function toggleLearned(s){
 if(!published.has(s.id))return;
 if(learned.has(s.id))learned.delete(s.id);else learned.add(s.id);
 storage.set('k8s-academy-learned-v1',JSON.stringify([...learned]));learnedProgress();render();
}
function matchesPath(s,path){return !!pathTopics[path]?.some(x=>s.topics.includes(x))}
function filtered(){
 const q=byId('search').value.toLowerCase().trim().split(/\s+/).filter(Boolean),t=byId('topic').value,m=byId('month').value,v=byId('visibility').value;
 return calendar.filter(s=>{
  if(kind&&s.kind!==kind||t&&!s.topics.includes(t)||m&&monthKey(s)!==m||activePath&&!matchesPath(s,activePath))return false;
  const st=status(s);if(v==='not-learned'?(st!=='released'||learned.has(s.id)):(v&&st!==v))return false;
  const words=[s.title,published.get(s.id)?.title,...s.topics,...s.topics.map(x=>aliases[x]||'')].filter(Boolean).join(' ').toLowerCase();
  return q.every(w=>words.includes(w));
 })
}
function card(s){
 const item=el('article','lesson kind-'+s.kind),p=published.get(s.id),st=status(s);
 item.dataset.slot=s.id;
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
 body.append(meta,title,tags,foot);
 if(p){const b=el('button','learned-button',learned.has(s.id)?'✓ Learned · undo':'Mark as learned');b.type='button';b.setAttribute('aria-pressed',String(learned.has(s.id)));b.addEventListener('click',()=>toggleLearned(s));body.append(b)}
 const practice=el('button','practice-button lesson-practice');practice.type='button';const count=AcademyPractice.summary(s);practice.textContent=count===s.topics.length?'✓ Practice completed · revisit':count?'Practice · '+count+'/'+s.topics.length+' topics':'Visualize · quiz · practice →';practice.setAttribute('aria-label','Practice '+s.title);practice.addEventListener('click',()=>AcademyPractice.open(s));body.append(practice);
 item.append(body);return item;
}
function render(){
 if(!loaded)return;
 const list=filtered(),pageSize=focus?1:18,pages=Math.max(1,Math.ceil(list.length/pageSize));page=Math.max(1,Math.min(pages,page));const start=(page-1)*pageSize;
 const prefix=activePath?pathNames[activePath]+' · ':'';
 byId('results').textContent=prefix+(list.length?(focus?'Lesson '+(start+1)+' of '+list.length:(start+1)+'–'+Math.min(start+pageSize,list.length)+' of '+list.length+' lessons'):'No matching lessons');
 const frag=document.createDocumentFragment();list.slice(start,start+pageSize).forEach(s=>frag.append(card(s)));
 if(!list.length){const empty=el('div','empty','No lessons match these filters. Try another topic or reset your filters.');frag.append(empty)}
 byId('cards').replaceChildren(frag);
 byId('pagination').hidden=pages===1;byId('prev').disabled=page===1;byId('next').disabled=page===pages;byId('page-label').textContent=(focus?'Lesson ':'Page ')+page+' of '+pages;
 if(focus){const s=list[start];byId('focus-caption').textContent=s?(status(s)==='released'?'Watch the lesson, practice its topics, then mark it as learned.':'This video is '+(status(s)==='upcoming'?'not yet released.':'awaiting verified publication.')+' You can practice the topics now.'):'Reset filters to find another lesson.'}
}
document.addEventListener('academy-practice-changed',()=>{if(loaded)render()});
function change(){page=1;render()}
function selectKind(k){kind=k;document.querySelectorAll('.tab').forEach(b=>{b.classList.toggle('active',b.dataset.kind===kind);b.setAttribute('aria-pressed',String(b.dataset.kind===kind))})}
function selectPath(p){activePath=p;document.querySelectorAll('.path-card').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.path===p)))}
function resetFilters(){['search','topic','month','visibility'].forEach(id=>byId(id).value='');selectKind('');selectPath('')}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{selectKind(b.dataset.kind);change()}));
['search','topic','month','visibility'].forEach(id=>byId(id).addEventListener(id==='search'?'input':'change',()=>{if(id==='topic')selectPath('');change()}));
document.querySelectorAll('.path-card').forEach(b=>b.addEventListener('click',()=>{const p=b.dataset.path===activePath?'':b.dataset.path;resetFilters();selectPath(p);change();byId('lessons').scrollIntoView({block:'start'})}));
byId('reset').addEventListener('click',()=>{resetFilters();change()});
byId('prev').addEventListener('click',()=>{page--;render();byId('results').scrollIntoView({block:'start'})});byId('next').addEventListener('click',()=>{page++;render();byId('results').scrollIntoView({block:'start'})});
function setFocus(v){
 if(v===focus)return;
 const list=filtered();const oldPageSize=focus?1:18;const oldIndex=(page-1)*oldPageSize;
 focus=v;document.body.classList.toggle('focus-mode',focus);
 byId('focus-mode').setAttribute('aria-pressed',String(focus));byId('focus-mode-label').textContent=focus?'Exit focus':'Focus mode';byId('focus-banner').hidden=!focus;
 byId('lessons-title').textContent=focus?'Focus on one lesson':'Explore 677 lessons';byId('lesson-description').textContent=focus?'Learn at your own pace.':'Search or filter the curriculum, then take it at your own pace.';
 if(focus){pauseDiagram();let index=list.findIndex(s=>status(s)==='released'&&!learned.has(s.id));if(index<0)index=Math.min(oldIndex,Math.max(0,list.length-1));page=index+1}else page=Math.floor(oldIndex/18)+1;
 render();byId('lessons').scrollIntoView({block:'start'});
}
byId('focus-mode').addEventListener('click',()=>setFocus(!focus));byId('start-focus').addEventListener('click',()=>setFocus(true));byId('exit-focus').addEventListener('click',()=>setFocus(false));
byId('go-next').addEventListener('click',()=>{const s=calendar.find(x=>Date.parse(x.due)>Date.now());if(!s)return;resetFilters();const i=calendar.indexOf(s);page=Math.floor(i/(focus?1:18))+1;render();byId('lessons').scrollIntoView({block:'start'})});
(async()=>{
 try{
  const cr=await fetch('calendar.json',{cache:'no-cache'});if(!cr.ok)throw Error('calendar');
  const raw=await cr.json();if(raw.schema!==1||raw.entries.length!==677||new Set(raw.entries.map(s=>s.id)).size!==677)throw Error('calendar invalid');
  calendar=raw.entries.sort((a,b)=>a.due.localeCompare(b.due)||a.id.localeCompare(b.id));
  let publicData={entries:[]},availabilityUnknown=false;
  try{const r=await fetch('published.json',{cache:'no-cache'});if(!r.ok)throw Error();publicData=await r.json();if(publicData.schema!==1||!Array.isArray(publicData.entries))throw Error()}catch{availabilityUnknown=true;publicData={entries:[]}}
  const slots=new Map(calendar.map(s=>[s.id,s])),seen=new Set();
  for(const p of publicData.entries||[]){const s=slots.get(p.id);if(s&&validPublic(s,p)&&!seen.has(p.url)&&!published.has(p.id)){published.set(p.id,p);seen.add(p.url)}}
  const count=published.size;byId('released-total').textContent=availabilityUnknown?'—':String(count);
  byId('progress').setAttribute('aria-valuenow',String(count));byId('progress-fill').style.width=(count/677*100)+'%';byId('sync-info').textContent=availabilityUnknown?'Release data temporarily unavailable':'Verified releases only';
  const next=calendar.find(s=>Date.parse(s.due)>Date.now());
  const nextLabel=byId('next-release');nextLabel.replaceChildren();
  if(next){nextLabel.append(document.createTextNode(dueText(next)),el('strong','',next.title))}
  else{nextLabel.textContent='2027 curriculum complete'+(count<677?' · Some releases still awaiting confirmation.':'.');byId('go-next').disabled=true}
  const topics=[...new Set(calendar.flatMap(s=>s.topics))].sort();topics.forEach(t=>{const o=el('option','',t);o.value=t;byId('topic').append(o)});
  [...new Set(calendar.map(monthKey))].sort().forEach(m=>{const label=new Intl.DateTimeFormat('en-GB',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(m+'-01T12:00:00Z'));const o=el('option','',label);o.value=m;byId('month').append(o)});
  document.querySelectorAll('.path-count').forEach(e=>{e.textContent=calendar.filter(s=>matchesPath(s,e.dataset.count)).length+' lessons'});
  learnedProgress();loaded=true;render();
 }catch(e){byId('released-total').textContent='—';byId('sync-info').textContent='Temporarily unavailable';byId('results').textContent='Could not load the curriculum';byId('cards').append(el('div','empty','Please refresh or visit the YouTube channel.'))}
})();
