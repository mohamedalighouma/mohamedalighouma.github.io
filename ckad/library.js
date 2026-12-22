let group='All',query='',saved=JSON.parse(localStorage.orbitStars||'[]')
function library(){
 main.innerHTML='<section style="grid-column:1/-1;min-width:0"><small>STUDY LIBRARY / 20 FILES</small><h1>What do you need?</h1><div class=row><a href="cards/">Practice cards ↗</a><a href="https://github.com/mohamedalighouma/mohamedalighouma.github.io/blob/main/ckad/notes/practice.md">162 exercises ↗</a><a href="https://github.com/mohamedalighouma/mohamedalighouma.github.io/blob/main/ckad/notes/patterns.md">5 study paths ↗</a><a href="https://github.com/mohamedalighouma/mohamedalighouma.github.io/blob/main/ckad/notes/README.md">Markdown index ↗</a></div><input type=search aria-label="Search documents" placeholder="Search pages, e.g. CrashLoopBackOff" id=lookup><div class=row id=filters></div><p id=matches role=status></p><div class=grid id=shelf></div></section>'
 lookup.value=query;lookup.oninput=()=>{query=lookup.value;paint()};paint()
}
function paint(){
 filters.replaceChildren()
 for(const g of ['All','★ Saved',...new Set(catalog.map(x=>x.group))]){
 let b=document.createElement('button');b.textContent=g;b.className=g===group?'on':'';b.onclick=()=>{group=g;paint()};filters.append(b)}
 const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean)
 shelf.replaceChildren()
 for(const id of [13,9,2,10,3,16,11,14,4,12,6,5,7,8,1,15,18,17,0,19]){
 const d=catalog[id]
 if(group!=='All'&&(group==='★ Saved'?!saved.includes(id):group!==d.group))continue
 const test=t=>words.every(w=>t.toLowerCase().includes(w))
 const hits=words.length?d.terms.flatMap((s,i)=>test(s)?[i+1]:[]):[]
 if(!hits.length&&!test([d.title,d.group,d.desc,d.url].join(' ')))continue
 const card=document.createElement('article')
 card.style.animationDelay=Math.min(shelf.childElementCount,6)*45+'ms'
 const url=id===15?'https://github.com/mohamedalighouma/mohamedalighouma.github.io/blob/main/ckad/'+d.url:d.url
 card.innerHTML='<div class=row style="justify-content:space-between"><small>'+d.group.toUpperCase()+' · '+(d.pages?d.pages+' pp.':id===15?'MD':'SVG')+'</small><button aria-label="Bookmark '+d.title+'" aria-pressed="'+saved.includes(id)+'">'+(saved.includes(id)?'★':'☆')+'</button></div><h2>'+d.title+'</h2><p>'+d.desc+'</p><div class=row><a target=_blank rel=noopener href="'+url+'">Open ↗</a><a href="'+d.url+'" download>Download ↓</a></div>'
 if(id===0){
 const links=card.querySelectorAll('.row')[1]
 links.innerHTML=''
 for(let k=0;k<6;k++)links.innerHTML+='<a target=_blank href="docs/part'+(k+1)+'.pdf">Pages '+(k*130+1)+'–'+Math.min(779,(k+1)*130)+' ↗</a><a download href="docs/part'+(k+1)+'.pdf">Part '+(k+1)+' ↓</a>'
 }
 if(hits.length&&d.pages)card.innerHTML+='<p>Matching pages</p><div class=row>'+hits.slice(0,6).map(p=>'<a target=_blank href="'+(id===0?'docs/part'+Math.ceil(p/130)+'.pdf#page='+((p-1)%130+1):url+'#page='+p)+'">'+p+'</a>').join('')+'</div>'
 if(d.pages)card.querySelectorAll('.row')[1].insertAdjacentHTML('afterbegin','<a target=_blank rel=noopener href="https://github.com/mohamedalighouma/mohamedalighouma.github.io/blob/main/ckad/notes/source-'+String(id).padStart(2,'0')+'.md">Read Markdown ↗</a>')
 if(d.pages)card.querySelectorAll('.row')[1].insertAdjacentHTML('beforeend','<a target=_blank rel=noopener href="https://github.com/mohamedalighouma/mohamedalighouma.github.io/blob/main/ckad/notes/exercises/pages-'+String(id).padStart(2,'0')+'.md">Find exercises ↗</a>')
 const star=card.querySelector('button')
 star.onclick=()=>{saved=saved.includes(id)?saved.filter(v=>v!==id):[...saved,id];localStorage.orbitStars=JSON.stringify(saved);if(group==='★ Saved')paint();else{star.textContent=saved.includes(id)?'★':'☆';star.setAttribute('aria-pressed',saved.includes(id));if(!document.body.classList.contains('quiet'))star.animate([{transform:'scale(1.5) rotate(25deg)'},{transform:'scale(1)'}],300)}}
 shelf.append(card)}
 matches.textContent=shelf.childElementCount+' files · '+(shelf.childElementCount?'Search uses titles and indexed page words. Stars stay on this device.':'Try another word or filter.')
}
