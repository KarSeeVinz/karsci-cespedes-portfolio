const $=id=>document.getElementById(id)
const menu=$('menu'),nav=$('nav')
function toggle(open){
  nav.classList.toggle('open',open)
  menu.setAttribute('aria-expanded',open)
  menu.textContent=open?'×':'☰'
  if(open)nav.querySelector('a').focus()
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
const sections=[...nav.querySelectorAll('a')].filter(a=>$(a.hash.slice(1)))
function highlight(){
  const active=sections.filter(a=>$(a.hash.slice(1)).getBoundingClientRect().top<=130).pop()
  sections.forEach(a=>a.classList.toggle('active',a===active))
}
addEventListener('scroll',highlight,{passive:true})
highlight()

const demo=$('demo')
const stats=items=>'<div class="stats">'+items.map(([label,value])=>'<div>'+label+'<strong>'+value+'</strong></div>').join('')+'</div>'
const choices=(name,items)=>'<label>'+name+'<select id="choice">'+items.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')+'</select></label>'
const num=n=>n.toLocaleString('en-US')
const field=(label,max,value)=>'<label>'+label+'<input id="amount" type="number" required min="1" max="'+max+'" step="1" value="'+value+'"></label>'
const demos={
 marketing(){
   const posts=[
     [['Solar basics','Alex',8400,560],['Rooftop guide','Sam',6100,290],['Home Q&A','Alex & Jo',4200,380]],
     [['Site tour','Jo',5700,320],['Project spotlight','Sam & Jo',9200,630],['Team stories','Sam',7500,470]]
   ]
   demo.innerHTML=choices('Campaign',['Home energy','Inside the team'])+'<div id="chart" aria-live="polite"></div>'
   function draw(){
     const rows=posts[$('choice').value]
     const total=rows.reduce((sum,row)=>sum+row[3],0)
     $('chart').innerHTML=stats([['Posts',rows.length],['Interactions',num(total)],['Most interactions',rows.reduce((a,b)=>a[3]>b[3]?a:b)[0]]])+
       '<p>Share of campaign interactions by post</p>'+rows.map(([post,staff,reach,n])=>
       '<div class="line"><b>'+post+' · '+staff+'</b><small>'+num(reach)+' reached · '+n+' interactions ('+(100*n/total).toFixed(1)+'%)</small></div><div class="track"><i style="width:'+100*n/total+'%"></i></div>').join('')
   }
   $('choice').onchange=draw;draw()
 },
 accounting(){
   let balance=24000
   demo.innerHTML='<form id="payment">'+field('Payment in PHP',balance,6000)+' <button>Apply payment</button></form><div aria-live="polite" id="balances"></div>'
   function draw(){
     const paid=24000-balance,php=n=>'₱'+num(n)
     $('balances').innerHTML=stats([['Receivable',php(balance)],['Payable',php(9600)],['Net cash flow',php(4000+paid)]])+
       '<p>Opening net flow '+php(4000)+' + customer payments '+php(paid)+' = '+php(4000+paid)+'. '+(balance?'Outstanding invoice balance is '+php(balance)+'.':'Invoice paid in full.')+'</p>'
     $('amount').max=balance
     $('amount').value=Math.min(6000,balance)||''
     if(!balance){$('amount').disabled=true;$('payment').querySelector('button').disabled=true}
   }
   $('payment').onsubmit=e=>{e.preventDefault();balance-=Number($('amount').value);draw()};draw()
 },
 warehouse(){
   demo.innerHTML='<form id="request">'+choices('Item',['Cable rolls','Mounting rails','Junction boxes'])+field('Units',100,5)+' <button>Submit request</button></form><div id="status" role="status" class="result">Draft · Awaiting submission</div>'
   $('request').onsubmit=e=>{
     e.preventDefault()
     const item=$('choice').selectedOptions[0].text+' × '+Number($('amount').value)
     $('request').hidden=true
     $('status').innerHTML='<b>WH-014 · '+item+'</b><p>Submitted → Pending review</p><button id="yes">Approve</button><button id="no">Decline</button>'
     for(const id of ['yes','no'])$(id).onclick=()=>{$('status').textContent='WH-014 · '+item+' · Submitted → Reviewed → '+(id==='yes'?'Approved':'Declined');$('reset').focus()}
     $('yes').focus()
   }
 },
 procurement(){
   demo.innerHTML=choices('Material',['Cable rolls','Mounting rails','Junction boxes'])+field('Requested units',10000,25)+'<div aria-live="polite" id="stock"></div>'
   function draw(){
     const n=Number($('amount').value),have=[12,35,0][$('choice').value]
     $('stock').innerHTML=$('amount').validity.valid?stats([['In stock',have],['Use from stock',Math.min(n,have)],['Order',Math.max(n-have,0)]])+ (n<=have?'Stock covers this request.':'Purchase required for the remaining units.'):'Enter a whole number between 1 and 10,000.'
   }
   demo.oninput=draw;draw()
 },
 learning(){
   const lessons=[
     ['Filter views','In Google Sheets, a filter view lets you narrow the rows you see without changing everyone else’s view.','How can you review only overdue invoices without changing a colleague’s view?',['Sort the shared sheet','Create a filter view'],1],
     ['Drive permissions','A commenter can leave feedback without editing the source document. A viewer can only read it.','Which role lets someone leave feedback without editing the text?',['Commenter','Viewer'],0]]
   let index=0
   function show(){
     const [topic,tip,q,options,key]=lessons[index]
     demo.innerHTML='<div class="result"><h3>Module '+(index+1)+' of 2 · '+topic+'</h3><p>'+tip+'</p><b>'+q+'</b><div>'+options.map(t=>'<button>'+t+'</button>').join('')+'</div><div role="status" id="feedback"></div></div>'
     demo.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
       if(i!==key){$('feedback').textContent='Review the lesson above and try again.';return}
       if(++index<lessons.length){show();demo.querySelector('button').focus()}
       else{demo.innerHTML='<div class="result" tabindex="-1"><div class="micro">Sample certificate · Demo only</div><h3>Google Workspace essentials</h3><p>Sample learner completed both assessments (2 of 2).</p></div>';demo.firstChild.focus()}
     })
   }
   show()
 }
}
if(demo){
  const reset=demos[demo.dataset.id]
  reset()
  $('reset').onclick=()=>{reset();demo.querySelector('select,input,button').focus()}
}
