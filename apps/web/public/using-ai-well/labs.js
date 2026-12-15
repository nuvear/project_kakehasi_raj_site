(()=>{
const lab=$('#lab'),form=(h,fn)=>{
 lab.innerHTML='<form>'+h+'<button type="reset">Reset</button></form><div id="result" aria-live="polite"></div>'
 let f=$('#lab form'),r=$('#result');f.onsubmit=e=>e.preventDefault();f.oninput=()=>fn(f.elements,r);f.onreset=()=>requestAnimationFrame(f.oninput);f.oninput()
}
if(id==='c2')form('<p>Illustration only. This splits words, spaces and punctuation. Real models use their own encodings. Change the text and adjust the weights for three possible next tokens.</p><label>Text<input maxlength="240" value="The ferry leaves at"></label>'+[' noon',' 21',' the'].map((x,i)=>'<label>'+x+'<input type="range" min="0" max="100" value="'+[50,35,15][i]+'"></label>').join(''),(f,r)=>{
 let a=f[0].value.match(/\s+|[\p{L}\p{N}]+|[^\s]/gu)||[],v=[1,2,3].map(i=>+f[i].value),sum=v.reduce((a,b)=>a+b)
 r.innerHTML=a.length?a.map(t=>'<mark>'+esc(t.replaceAll(' ','␣'))+'</mark>').join('')+'<p>'+a.length+' illustrative token'+(a.length===1?'':'s')+' · ␣ indicates a space</p>'+(sum?v.map((x,i)=>'<div>'+['noon','21','the'][i]+' <meter value="'+x+'" max="'+sum+'"></meter> '+(100*x/sum).toFixed(1)+'%</div>').join('')+'<p>Each weight divided by '+sum+' gives its probability. The weights are hypothetical, independent of the sentence.</p>':'Raise at least one weight.'):'Enter some text.'
})
if(id==='c5')form('<p>Describe your task. Only Ask is required. Edit the assembled prompt below before copying it.</p>'+['Context','Role','Ask','Format','Tone'].map((x,i)=>'<label>'+x+'<input placeholder="'+['A launch date has changed','Project coordinator','Tell the team what changed','A short email','Calm and direct'][i]+'"></label>').join(''),(f,r)=>{
 let a=[...f].slice(0,5);r.innerHTML=a[2].value.trim()?'<div class="copybox"><label>Editable prompt<textarea rows="7"></textarea></label><button class="copy">Copy prompt</button></div><p>Check names, dates and assumptions against your original notes.</p>':'Fill in Ask to give the assistant a task.'
 if(r.querySelector('textarea'))r.querySelector('textarea').value=a.filter(i=>i.value.trim()).map(i=>i.parentElement.textContent+': '+i.value.trim()).join('\n')
})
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
