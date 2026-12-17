(()=>{
const lab=$('#lab'),form=(h,fn)=>{
 lab.innerHTML='<form>'+h+'<button type="reset">Reset</button></form><div id="result" aria-live="polite"></div>'
 let f=$('#lab form'),r=$('#result');f.onsubmit=e=>e.preventDefault();f.oninput=()=>fn(f.elements,r);f.onreset=()=>requestAnimationFrame(f.oninput);f.oninput()
}
if(id==='c2'){
 const P=[
  {t:'The Toa Payoh alumni dinner is on',c:[[' Friday',62],[' Saturday',21],[' the',9],[' Sunday',5]],o:3,n:'These match Figure 2.2.'},
  {t:'The last ferry to Batam leaves at',c:[[' 21',48],[' 9',22],[' 8',14],[' around',9]],o:7,n:'The model ranks times that fit the pattern; none of them is looked up.'},
  {t:'17 × 23 =',c:[[' 391',71],[' 381',12],[' 401',9],[' 361',4]],o:4,n:'The likeliest token here is also correct, but nothing was calculated (Chapter 11).'}
 ]
 lab.innerHTML='<form id="tok"><h3>1 · Text becomes tokens</h3><label>Type or paste any text<textarea rows="2" maxlength="600">The Toa Payoh alumni dinner is on Friday at 7pm.</textarea></label><p class="tstatus" role="status">Loading OpenAI’s o200k_base tokenizer (about 1 MB)…</p><div class="toks" aria-live="polite"></div></form>'+
 '<form id="pred"><h3>2 · The model predicts the next token</h3><label>Text so far<select style="display:block;width:100%">'+P.map(p=>'<option>'+esc(p.t)+'</option>').join('')+'<option>Your own text: ask a real model (live)</option></select></label><div class="live" hidden><label>Your text (up to 200 characters)<input maxlength="200" value="The ferry leaves at"></label><p><small>Live mode sends this text to OpenAI’s gpt-4o-mini, which returns its eight likeliest next tokens with their probabilities. Nothing else is sent, and nothing is stored by this book.</small></p><button type="button" class="ask">Ask the model</button><p class="lstatus" role="status"></p></div><label>Temperature: <b class="tv">1.0</b><input type="range" min="0" max="2" step="0.1" value="1"></label><p><small>0 to 2 is the range OpenAI’s API accepts, the one live mode uses; Google’s Gemini API is the same. Anthropic’s Claude API uses 0 to 1. Chat apps set temperature for you.</small></p><div class="probs" aria-live="polite"></div><button type="button" class="pick">Pick the next token</button> <button type="button" class="clear">Clear picks</button><output class="picked"></output><p class="pnote"></p></form>'
 const show=t=>esc(t).replaceAll(' ','␣'),words=t=>(t.match(/\S+/g)||[]).length
 // Fallback split if the tokenizer file cannot load: a space joins the word after it, as in Figure 2.1.
 const rough=t=>t.match(/ ?[\p{L}\p{M}]+| ?\p{N}{1,3}| ?[^\s\p{L}\p{N}]+|\s+/gu)||[]
 const tf=$('#tok'),ta=tf.querySelector('textarea'),st=tf.querySelector('.tstatus'),out=tf.querySelector('.toks')
 let split=null
 const draw=()=>{const t=ta.value,a=t?(split||rough)(t):[]
  out.innerHTML=a.length?'<p>'+a.map(x=>'<mark>'+show(x)+'</mark>').join('')+'</p><p><b>'+words(t)+' word'+(words(t)===1?'':'s')+' → '+a.length+' token'+(a.length===1?'':'s')+'</b>'+(split?'':' (illustrative)')+'. ␣ marks a space that belongs to the token. OpenAI’s rule of thumb for English: 100 tokens ≈ 75 words.</p>':'<p>Type some text to see its tokens.</p>'}
 ta.oninput=draw;draw()
 const s=document.createElement('script');s.src=base+'assets/tokenizer/o200k.js'
 s.onload=()=>{split=window.UAWTokenizer.split;st.textContent='Split by OpenAI’s o200k_base tokenizer, the one used for Figure 2.1. Other models’ tokenizers split differently.';draw()}
 s.onerror=()=>{st.textContent='The tokenizer could not load, so this is an illustrative split: a space joins the word after it, and long numbers break into groups of three digits.';draw()}
 document.head.append(s)
 const pf=$('#pred'),sel=pf.querySelector('select'),tr=pf.querySelector('input[type=range]'),pr=pf.querySelector('.probs'),pk=pf.querySelector('.picked'),pn=pf.querySelector('.pnote')
 let tally={}
 let live=null
 const cur=()=>sel.selectedIndex<P.length?P[sel.selectedIndex]:live
 const dist=()=>{const p=cur(),T=+tr.value,c=[...p.c,['everything else',p.o]]
  if(T===0){const top=c.slice(0,-1).reduce((a,b)=>b[1]>a[1]?b:a);return c.map(x=>[x[0],x===top?100:0])}
  const w=c.map(x=>Math.pow(x[1]/100,1/T)),s=w.reduce((a,b)=>a+b);return c.map((x,i)=>[x[0],100*w[i]/s])}
 const drawP=()=>{const p=cur(),T=+tr.value;pf.querySelector('.tv').textContent=T.toFixed(1);lv.hidden=sel.selectedIndex<P.length
  pf.querySelector('.pick').disabled=!p
  if(!p){pr.innerHTML='<p>Type some text and press “Ask the model”.</p>';pn.textContent='';drawK();return}
  pr.innerHTML='<p>Likelihood of each next token ('+(p.live?'from '+esc(p.model)+', live':'illustrative')+')</p><div role="list">'+dist().map(x=>'<div role="listitem" style="display:grid;grid-template-columns:minmax(6rem,9rem) 1fr;gap:.6rem;align-items:center;margin:.3rem 0"><span>'+(x[0]==='everything else'?'everything else':show(x[0]))+'</span><span><span style="display:inline-block;vertical-align:middle;height:.8rem;border-radius:4px;background:var(--blue,#2f6fde);width:'+(x[1]*0.7).toFixed(1)+'%"></span> '+x[1].toFixed(1)+'%</span></div>').join('')+'</div>'
  pn.textContent=(p.live?'These are the model’s real probabilities for its first token. ':p.n+' ')+(T===0?'At temperature 0 the top token is always taken, so every run gives the same answer.':T<1?'Lower temperature makes the top token more likely.':T>1?'Higher temperature spreads the chances out, so unlikely tokens appear more often. In a real model “everything else” is thousands of tokens, so its share grows much faster than shown here; near 2, output often turns to nonsense.':'At temperature 1 the likelihoods are used as they are.')+' A real model scores every token in its vocabulary, about 200,000 for o200k_base.'
  drawK()}
 const drawK=()=>{const n=Object.values(tally).reduce((a,b)=>a+b,0);pk.innerHTML=n?'Picked '+n+' time'+(n===1?'':'s')+': '+Object.entries(tally).sort((a,b)=>b[1]-a[1]).map(x=>esc(x[0]==='everything else'?'something else':x[0].trim())+' '+x[1]).join(' · '):'Press “Pick the next token” a few times. Each pick is one run of the same question.'}
 pf.querySelector('.pick').onclick=()=>{const d=dist();let r=Math.random()*100,k=d[d.length-1][0];for(const x of d){if(r<x[1]){k=x[0];break}r-=x[1]}tally[k]=(tally[k]||0)+1;drawK()}
 pf.querySelector('.clear').onclick=()=>{tally={};drawK()}
 const lv=pf.querySelector('.live'),ls=pf.querySelector('.lstatus')
 pf.querySelector('.ask').onclick=async()=>{const t=lv.querySelector('input').value.trim();if(!t){ls.textContent='Type some text first.';return}
  ls.textContent='Asking the model…'
  try{const r=await fetch('/api/book/next-token',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({text:t})}),j=await r.json()
   if(!r.ok)throw new Error(j.error||'The model did not answer.')
   const c=j.candidates.map(x=>[x.token,x.probability]),sum=c.reduce((a,x)=>a+x[1],0)
   live={live:true,model:j.model,t,c,o:Math.max(0,Math.round((100-sum)*10)/10)};tally={};ls.textContent='Next tokens after: “'+t+'”';drawP()}
  catch(e){ls.textContent=(e&&e.message)||'Live mode is not available right now. The examples above still work.'}}
 sel.onchange=()=>{tally={};drawP()};tr.oninput=drawP;pf.onsubmit=tf.onsubmit=e=>e.preventDefault();drawP()
}
if(id==='c3'){
 const box=$('#selfintro');if(box){
 const K=['It is a large file of numbers (parameters)','Its knowledge stops at a training cutoff date','It recalls common things well and rare things vaguely, and can’t tell which is which','Its helpful manner was taught afterwards, with example conversations and people’s ratings','On its own it can’t look things up, run a calculation or see your files'],
  L={intro:'Without the chapter',shown:'After seeing a summary of this chapter'}
 box.innerHTML='<h3>Try it live: ask a real model</h3><p>Each button sends one fixed question to OpenAI’s gpt-4o-mini, with no tools and no instructions. Nothing you type is sent. Ask more than once: the answer changes each time.</p><button type="button" data-q="intro">Ask the model to introduce itself</button> <button type="button" data-q="shown">Now show it the chapter first</button><p class="sstatus" role="status"></p><div class="sanswers" aria-live="polite"></div>'
 const st=box.querySelector('.sstatus'),out=box.querySelector('.sanswers'),btns=box.querySelectorAll('button[data-q]')
 btns.forEach(b=>b.onclick=async()=>{
  btns.forEach(x=>x.disabled=true);st.textContent='Asking gpt-4o-mini…'
  try{
   const r=await fetch('/api/book/ask-model',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({question:b.dataset.q})}),j=await r.json()
   if(!r.ok)throw new Error(j.error||'Live mode is not available.')
   const d=document.createElement('div');d.className='answer'
   d.innerHTML='<p><strong>'+esc(L[b.dataset.q])+'</strong> · '+esc(j.model)+'</p><p style="white-space:pre-wrap">'+esc(j.answer)+'</p><details><summary>Question sent</summary><pre>'+esc(j.question)+'</pre></details><p>Which of the book’s five points did it get right?</p>'+K.map(k=>'<label><input type="checkbox">'+esc(k)+'</label>').join('')+'<p class="score">0 of 5</p>'
   d.oninput=()=>{d.querySelector('.score').textContent=d.querySelectorAll('input:checked').length+' of 5'}
   out.prepend(d);st.textContent=''
  }catch(e){st.textContent=e.message||'The model did not answer. Try again later.'}
  btns.forEach(x=>x.disabled=false)
 })}
}
if(id==='c5'){
 const F=[
  ['role','Role','Who should the assistant act as?','an experienced project coordinator',0],
  ['context','Context','Who you are, the situation and the facts it can’t guess','I lead a small team at an engineering firm. Yesterday we agreed to move our product launch from 15 January to 29 January because a supplier is late.',1],
  ['ask','Ask (required)','What exactly should it do, and for whom?','Write an email to the wider team explaining the change and what it means for them.',1],
  ['format','Format','Length, structure, layout','Keep it under 150 words, with a three-bullet “What this means for you” section.',0],
  ['tone','Tone','How it should sound','Calm and positive, no blame.',0],
  ['good','What good looks like (optional)','Finish the sentence “A good answer must…”','include every action with an owner and fit on one screen',0],
  ['example','An example (optional)','Paste a past message you liked; the model will copy its style','',1]
 ]
 lab.innerHTML='<form id="craft"><p>Fill in the parts that matter. Only Ask is required. The prompt below is written as plain sentences, ready to paste, and you can edit it before copying.</p><button type="button" class="demo">Try the book’s example</button>'+
  F.map(([k,l,h,p,big])=>'<label>'+l+'<small style="display:block">'+esc(h)+'</small>'+(big?'<textarea name="'+k+'" rows="'+(k==='example'?4:2)+'" placeholder="'+esc(p)+'"></textarea>':'<input name="'+k+'" placeholder="'+esc(p)+'">')+'</label>').join('')+
  '<button type="reset">Reset</button></form><div id="result" aria-live="polite"><p class="need">Fill in Ask to give the assistant a task.</p><div class="copybox" hidden><label>Your prompt<textarea class="out" rows="9"></textarea></label><button type="button" class="copy">Copy prompt</button> <button type="button" class="rebuild" hidden>Rebuild from the fields</button><p class="editnote"></p></div><div class="try" hidden><h3>Try it live</h3><p><small>Sends your Ask on its own, and then your full prompt, to OpenAI’s gpt-4o-mini, so you can compare the two answers. Only these two texts are sent, and only when you press the button. Don’t include anything private (rule 1 above).</small></p><button type="button" class="tryb">Try both</button><p class="tstatus" role="status"></p><div class="both"></div></div><p>Check names, dates and assumptions against your original notes.</p></div>'
 const f=$('#craft'),out=$('#result .out'),box=$('#result .copybox'),need=$('#result .need'),rb=$('#result .rebuild'),note=$('#result .editnote'),tryd=$('#result .try')
 let edited=false
 const v=k=>f.elements[k].value.trim(),sent=t=>{t=t.trim();if(!t)return'';t=t[0].toUpperCase()+t.slice(1);return /[.!?…”"’)]$/.test(t)?t:t+'.'}
 const build=()=>{
  const r=v('role'),g=v('good'),ex=v('example'),parts=[]
  if(r)parts.push(/^(you are|act as)\b/i.test(r)?sent(r):'You are '+r.replace(/[.]$/,'')+'.')
  ;['context','ask','format','tone'].forEach(k=>{if(v(k))parts.push(sent(v(k)))})
  if(g)parts.push(/^a good answer/i.test(g)?sent(g):'A good answer must '+g.replace(/^must\s+/i,'').replace(/[.]$/,'')+'.')
  let t=parts.join(' ');if(ex)t+='\n\nHere is an example in the style I want:\n\n'+ex
  return t
 }
 const update=()=>{
  const has=!!v('ask');need.hidden=has;box.hidden=!has;tryd.hidden=!has
  if(!has)return
  if(edited){rb.hidden=false;note.textContent='You have edited the prompt, so changes to the fields above are not applied. Rebuild to apply them (this replaces your edits).';return}
  out.value=build()
 }
 f.oninput=update;f.onsubmit=e=>e.preventDefault()
 f.onreset=()=>requestAnimationFrame(()=>{edited=false;rb.hidden=true;note.textContent='';$('#result .both').innerHTML='';update()})
 out.oninput=()=>{edited=true}
 rb.onclick=()=>{edited=false;rb.hidden=true;note.textContent='';update()}
 $('#craft .demo').onclick=()=>{F.forEach(([k,,,p])=>{f.elements[k].value=k==='good'||k==='example'?'':p});edited=false;rb.hidden=true;note.textContent='';update()}
 $('#result .tryb').onclick=async()=>{
  const b=$('#result .tryb'),st=$('#result .tstatus'),both=$('#result .both')
  b.disabled=true;st.textContent='Asking gpt-4o-mini twice…'
  try{
   const r=await fetch('/api/book/compare',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({weak:v('ask'),built:out.value})}),j=await r.json()
   if(!r.ok)throw new Error(j.error||'Live mode is not available.')
   both.innerHTML=[['Ask on its own',j.weak],['Your full prompt',j.built]].map(([h,a])=>'<div class="answer"><p><strong>'+h+'</strong> · '+esc(j.model)+'</p><p style="white-space:pre-wrap">'+esc(a)+'</p></div>').join('')+'<p>Which answer needs less editing? Which details did the first one have to guess?</p>'
   st.textContent=''
  }catch(e){st.textContent=e.message||'The model did not answer. Try again later.'}
  b.disabled=false
 }
 update()
}
if(id==='c11')form('<p>Start at US$852 billion in 2026. Change each annual rule to see four projected steps. These are conditional examples, not forecasts. The missing 2015 value is excluded.</p><label>Add each year (US$ billions)<input type="number" min="0" max="10000" value="552"></label><label>Multiply each year by<input type="number" min="0.01" max="10" step="0.01" value="2.84"></label><label>Chart scale <select><option>Linear</option><option>Logarithmic</option></select></label>',(f,r)=>{
 const a=+f[0].value,b=+f[1].value
 if(!f[0].value||!f[1].value||a<0||a>10000||b<.01||b>10){r.textContent='Enter an addition from 0 to 10,000 and a factor from 0.01 to 10.';return}
 const rows=Array.from({length:5},(_,i)=>[2026+i,852+a*i,852*b**i]),g=f[2].selectedIndex?Math.log:x=>x,vals=rows.flatMap(x=>x.slice(1).map(g)),hi=Math.max(...vals),lo=f[2].selectedIndex?Math.min(...vals):0
 r.innerHTML='<output>2030 · US$'+(rows[4][1]/1000).toFixed(2)+' trillion versus US$'+(rows[4][2]/1000).toFixed(2)+' trillion</output><svg viewBox="0 0 400 170" role="img" aria-label="Add in blue and multiply in orange. Values follow in the table.">'+[1,2].map(i=>'<polyline stroke="'+(i===1?'#3684d9':'#e27e29')+'" points="'+rows.map((v,j)=>(10+j*95)+','+(155-140*(g(v[i])-lo)/(hi-lo||1))).join(' ')+'"/>').join('')+'</svg><div class="scroll" tabindex="0" role="region" aria-label="Projection"><table><caption>US$ billions</caption><thead><tr><th>Year</th><th>Add · blue</th><th>Multiply · orange</th></tr></thead><tbody>'+rows.map(v=>'<tr><td>'+v[0]+'</td><td>'+v[1].toFixed(2)+'</td><td>'+v[2].toFixed(2)+'</td></tr>').join('')+'</tbody></table></div>'
})
if($('.checks')){
 const c=$('.checks'),items=all('.checks input')
 c.oninput=()=>{$('.checks output').textContent=items.filter(x=>x.checked).length+' of 17';all('fieldset').forEach((x,i)=>x.classList.toggle('highlight',$('#claim').selectedIndex===i+1));$('.evidence').textContent=$('.checks textarea').value}
 on('#resetchecks',()=>{items.forEach(i=>i.checked=false);$('#claim').selectedIndex=0;$('.checks textarea').value='';c.oninput()})
}
})()
