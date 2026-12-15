const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],on=(s,fn)=>$(s)?.addEventListener('click',fn)
const {id,base,rev}=document.body.dataset,root=new URL(base,document.baseURI),dlg=$('dialog'),modal=$('#modal'),key='uaw1'+root.pathname,prefix='uaw-note-'+root.pathname.replaceAll('/','-'),chapter=/^c\d+$/.test(id),book=chapter||['intro','about','reference'].includes(id)||/^[A-H]$|^[pn]\d$/.test(id)
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let state={done:[],saved:{},notes:{}},tmp={},timer,index,section='',active=''
function blocked(){$('#notice').textContent='Storage unavailable. Changes may be lost on navigation.'}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'));localStorage.setItem(key,JSON.stringify(state))}catch{blocked()}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{blocked()}}
function notify(t){$('#toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2800)}
function show(h,big=false){modal.innerHTML=h;dlg.classList.toggle('big',big);dlg.showModal();dlg.scrollTop=0}
on('.close',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target.closest('a'))dlg.close()})
function paint(){
 document.documentElement.classList.toggle('dark',state.theme==='dark'||(!state.theme&&matchMedia('(prefers-color-scheme: dark)').matches))
 document.documentElement.style.setProperty('--size',(state.size||18)/16+'rem')
 $('#theme').title='Theme · '+(state.theme||'system')
}
paint()
on('#theme',()=>{state.theme=document.documentElement.classList.contains('dark')?'light':'dark';save();paint();notify($('#theme').title)})
on('#type',()=>{show('<h2>Reading settings</h2><label>Text size <output></output><input type="range" min="16" max="36" value="'+(state.size||18)+'"></label><label>Theme <select><option>system</option><option>light</option><option>dark</option></select></label>')
 const s=$('dialog select'),i=$('dialog input'),o=$('dialog output');s.value=state.theme||'system';o.textContent=i.value+' px'
 s.onchange=i.oninput=()=>{state.size=+i.value;o.textContent=i.value+' px';state.theme=s.value==='system'?'':s.value;save();paint()}
})
on('#menu',()=>show('<h2>Menu</h2>'+$('header nav').innerHTML))
for(let name of ['tree','outline'])on('#'+name,()=>{const a=$('aside.'+name);if(matchMedia(name==='tree'?'(max-width:920px)':'(max-width:1140px)').matches)show(a.innerHTML);else a.classList.toggle('collapsed')})
async function copy(t){
 try{await navigator.clipboard.writeText(t);notify('Copied')}
 catch{show('<h2>Copy manually</h2><textarea rows="9" aria-label="Text to copy"></textarea>');$('dialog textarea').value=t;$('dialog textarea').select()}
}
document.addEventListener('click',e=>{
 const a=e.target.closest('.zoom'),btn=e.target.closest('.copy')
 if(a){e.preventDefault();show(a.innerHTML,true);$('dialog img').onclick=e=>e.target.classList.toggle('full')}
 if(btn){const p=btn.parentElement;copy(p.querySelector('textarea')?.value??p.querySelector('pre').textContent)}
 if(e.target.matches('.print'))print()
})
let opened=[]
window.onbeforeprint=()=>{opened=all('article details:not([open])');opened.forEach(d=>d.open=true);if($('article'))$('article').dataset.url=location.href;all('.notes textarea').forEach(t=>t.style.height=t.scrollHeight+'px')}
window.onafterprint=()=>{opened.forEach(d=>d.open=false);all('textarea').forEach(t=>t.style.height='')}
function search(){
 show('<h2>Search the book</h2><input type="search" id="q" placeholder="Search chapters, figures, prompts…" aria-label="Search book"><select aria-label="Filter results">'+['All content','Chapter','Figure','Prompt','Glossary','Platform','Source','Reference'].map(s=>'<option>'+s+'</option>').join('')+'</select> <button id="wipe">Clear</button><p role="status" id="count"></p><div id="results"></div>')
 const input=$('#q'),filter=$('dialog select'),list=$('#results'),count=$('#count')
 input.focus()
 let unavailable=false
 function update(){
  let q=input.value.trim().toLowerCase();list.innerHTML=''
  if(unavailable){count.innerHTML='Search unavailable. <a href="'+base+'contents/">Browse contents</a>';return}
  if(!q||!index){count.textContent=q?'Loading index…':'Try CRAFT, 21:50 or context window.';return}
  const rows=index.filter(r=>(!filter.selectedIndex||r[4]===filter.value)&&r.slice(1,4).join(' ').toLowerCase().includes(q))
  const rank=r=>r[3].toLowerCase()===q?0:r[3].toLowerCase().startsWith(q)?1:r[3].toLowerCase().includes(q)?2:3
  rows.sort((a,b)=>rank(a)-rank(b))
  count.textContent=rows.length?rows.length+' passages'+(rows.length>60?' · showing the first 60':''):'No results. Try fewer words or clear the filter.'
  list.innerHTML=rows.slice(0,60).map(([u,title,s,t])=>{let j=Math.max(0,t.toLowerCase().indexOf(q)-55);return '<a href="'+base+u+'"><strong>'+esc(title)+'</strong><small>'+esc(s)+'</small>'+esc((j?'…':'')+t.slice(j,j+170))+'</a>'}).join('')
 }
 input.oninput=filter.onchange=update;on('#wipe',()=>{input.value='';filter.selectedIndex=0;update();input.focus()})
 input.onkeydown=e=>{if(e.key==='Enter')list.firstChild?.click();if(e.key==='ArrowDown'){e.preventDefault();list.firstChild?.focus()}}
 list.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();(e.key==='ArrowDown'?e.target.nextElementSibling:e.target.previousElementSibling||input)?.focus()}}
 update()
 if(!index)fetch(base+'search.json').then(r=>r.json()).then(d=>{index=d;update()}).catch(()=>{unavailable=true;update()})
}
on('.search',search);document.addEventListener('keydown',e=>{if(e.key==='/'&&!dlg.open&&!e.target.matches('input,textarea,select')){e.preventDefault();search()}})
const rel=new URL(document.baseURI).pathname.slice(root.pathname.length),heads=all('article h2[id],article h3[id]'),label=document.title.split(' · Using AI Well')[0]
function loc(){return rel+(section?'#'+section:'')}
function progress(){
 all('.progress').forEach(p=>p.textContent=state.done.length+' / 18 completed')
 if($('#complete'))$('#complete').textContent=state.done.includes(id)?'Mark incomplete':'Mark chapter complete'
 $('#bookmark')?.setAttribute('aria-pressed',String(!!state.saved[loc()]))
}
function position(){
 let h=heads.filter(x=>x.getBoundingClientRect().top<180).at(-1)
 if($('#activity')&&$('#activity').getBoundingClientRect().top<innerHeight-70&&location.hash==='#activity')h=$('#activity h2')
 section=h?.id||''
 const h2=heads.filter(x=>x.tagName==='H2'&&x.getBoundingClientRect().top<180).at(-1)
 all('.outline a').forEach(a=>a.classList.toggle('active',a.hash==='#'+h2?.id))
 active=label+(h?' · '+h.textContent.replace(/#$/,''):'')
 if(book){state.last=loc();save()}
 if($('#report'))$('#report').href=base+'corrections/?page='+encodeURIComponent(loc())
 progress()
}
if(state.last&&$('.resume')){$('.resume').href=base+state.last;$('.resume').innerHTML=$('.resume svg').outerHTML+'Continue reading'}
if($('article')){
 position();window.addEventListener("load",position);window.addEventListener("hashchange",position);let scheduled;window.addEventListener('scroll',()=>{clearTimeout(scheduled);scheduled=setTimeout(position,110)});window.addEventListener('pagehide',()=>clearTimeout(scheduled))
 on('#bookmark',()=>{position();if(state.saved[loc()]){delete state.saved[loc()];notify('Bookmark removed')}else{state.saved[loc()]=active;notify('Section saved')}save();progress()})
 on('#share',()=>{position();copy(new URL(location.hash&&document.getElementById(location.hash.slice(1))?.getBoundingClientRect().top>0?location.href:loc(),root).href)})
 on('#complete',()=>{state.done=state.done.includes(id)?state.done.filter(x=>x!==id):[...state.done,id];save();progress()})
}
if(id==='saved'){
 function list(){
 $('.saved').innerHTML=(state.last?'<a href="'+base+esc(state.last)+'">Continue reading</a>':'')+'<h2>Bookmarks</h2>'+(Object.entries(state.saved).map(([u,v])=>'<div><a href="'+base+esc(u)+'">'+esc(v)+'</a><button data-remove="'+esc(u)+'">Remove</button></div>').join('')||'<p>Use the bookmark icon while reading to save a section.</p>')+'<h2>Completed chapters</h2>'+state.done.map(c=>'<a href="'+base+'chapters/'+c.slice(1).padStart(2,'0')+'/">Chapter '+c.slice(1)+'</a>').join('')
 all('[data-remove]').forEach(b=>b.onclick=()=>{delete state.saved[b.dataset.remove];save();list()})
 }list()
}
on('.reset',()=>{if(confirm('Clear all bookmarks, progress, preferences and notes on this browser?')){try{localStorage.removeItem(key);Object.keys(sessionStorage).filter(x=>x.startsWith(prefix)).forEach(x=>sessionStorage.removeItem(x))}catch{}location.reload()}})
for(let p of all('.notes')){
 const t=p.querySelector('textarea'),c=p.querySelector('input'),u=prefix+t.dataset.note
 c.checked=u in state.notes
 try{t.value=state.notes[u]??sessionStorage.getItem(u)??''}catch{blocked()}
 t.oninput=c.onchange=()=>{if(c.checked)state.notes[u]=t.value;else delete state.notes[u];save();try{sessionStorage.setItem(u,t.value)}catch{blocked()}}
 p.querySelector('.clear').onclick=()=>{if(confirm('Clear this note?')){t.value='';c.checked=false;t.oninput()}}
 p.querySelector('.export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t.value],{type:'text/plain'}));a.download=u+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
}
if(id==='corrections')$('article textarea').value='Using AI Well · '+rev+'\nLocation · '+(new URLSearchParams(location.search).get('page')||'')+'\nPassage\nSuggested correction\nSupporting source'
if($('#path')||chapter)fetch(base+'routes.json').then(r=>r.json()).then(paths=>{
 const path=$('#path'),route=c=>base+'chapters/'+c.slice(1).padStart(2,'0')+'/',title=c=>all('details a').find(a=>a.href===new URL(route(c),document.baseURI).href)?.querySelector('span')?.firstChild.textContent||c
 if(path){path.value=state.path||'Full book';path.onchange=()=>{state.path=path.value;save();$('#pathlinks').innerHTML=path.selectedIndex?'<ol>'+paths[path.value].map(c=>'<li><a href="'+route(c)+'">'+esc(title(c))+'</a></li>').join('')+'</ol>':''};path.onchange()}
 if(chapter&&state.path&&state.path!=='Full book'){const a=paths[state.path],i=a.indexOf(id);if(i>=0&&a[i+1])$('#suggest').innerHTML='<a href="'+route(a[i+1])+'">'+state.path+' · Next in path · '+esc(title(a[i+1]))+'</a>'}
}).catch(()=>{})
if($('#filters'))$('#filters').oninput=()=>{let [p,t,s]=all('#filters select,#filters input').map(i=>i.value.toLowerCase()),n=0
 all('[data-provider]').forEach(r=>{r.hidden=![r.dataset.provider,r.cells[0].textContent,r.cells[1].textContent].every((x,i)=>x.toLowerCase().includes([p,t,s][i]));if(!r.hidden)n++});$('#filters output').textContent=n+' records'}
if($('#lab')||$('.checks')||$('#selfintro')){let s=document.createElement('script');s.src=base+'labs.js';s.onerror=()=>notify('Activity unavailable. The worked example is in the lesson.');document.head.append(s)}
if($('#lab'))window.addEventListener('load',()=>{if(['#activity','#interactive'].includes(location.hash))document.querySelector(location.hash)?.scrollIntoView()})
