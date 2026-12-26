const $=s=>document.querySelector(s);
const col=$('#col'), zoom=$('#zoom');
function fit(){ if(col) col.style.zoom = innerWidth>=960 ? '' : Math.min(innerWidth,430)/390 }
if(col){
 fit(); addEventListener('resize',()=>{fit();meter()});
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.2});
 document.querySelectorAll('.planet').forEach(s=>io.observe(s));
 var stops=[...document.querySelectorAll('#col section')];
 function meter(){ const y=innerHeight*.5; let a=stops[0],b=null;
  for(const s of stops){if(s.getBoundingClientRect().top<y)a=s;else{b=s;break}}
  let km=+a.dataset.km;
  if(b){const ab=a.getBoundingClientRect().bottom,bt=b.getBoundingClientRect().top;if(y>ab&&bt>ab)km+=(b.dataset.km-km)*Math.min(1,(y-ab)/(bt-ab))}
  const pc=Math.min(100,km/4500*100)+'%';$('#fill').style.width=pc;$('#dot').style.right=pc;
  $('#km').textContent=km<1?'אתם בשמש':Math.round(km).toLocaleString('en-US')+' מיליון ק״מ מהשמש'}
 addEventListener('scroll',meter,{passive:true});meter();
 document.querySelectorAll('.ill').forEach(b=>b.onclick=()=>{$('#zname').textContent=b.dataset.name;$('#zart').replaceChildren(b.querySelector('svg').cloneNode(true));zoom.classList.add('on')});
 zoom.onclick=()=>zoom.classList.remove('on');
 $('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
 document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));
  $('#sv-orb').hidden=b.dataset.sv!=='orb'; $('#sv-siz').hidden=b.dataset.sv!=='siz'});
}
const cf=$('#cf');
if(cf){cf.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,err=$('#cerr'),btn=f.querySelector('.send');
  err.hidden=true;
  if(!f.name.value.trim()||!/.+@.+\..+/.test(f.email.value)||!f.msg.value.trim()){err.textContent='אנא מלאו שם, כתובת מייל והודעה.';err.hidden=false;return}
  btn.disabled=true;btn.textContent='שולחים...';
  try{
    const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:f.name.value.trim(),email:f.email.value.trim(),msg:f.msg.value.trim(),website:f.website.value})});
    if(!r.ok)throw 0;
    f.hidden=true;$('#thanks').hidden=false;
  }catch(_){err.textContent='לא הצלחנו לשלוח כרגע. אפשר לנסות שוב מאוחר יותר.';err.hidden=false;btn.disabled=false;btn.textContent='שליחה'}
 })}
