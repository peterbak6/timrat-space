const $=s=>document.querySelector(s), col=$('#col'), zoom=$('#zoom');
function fit(){col.style.zoom=Math.min(innerWidth,430)/390}
fit();addEventListener('resize',fit);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.2});
document.querySelectorAll('.planet').forEach(s=>io.observe(s));
const stops=[...document.querySelectorAll('#col section')];
function meter(){const y=innerHeight*.5;let a=stops[0],b=null;
 for(const s of stops){if(s.getBoundingClientRect().top<y)a=s;else{b=s;break}}
 let km=+a.dataset.km;
 if(b){const ab=a.getBoundingClientRect().bottom,bt=b.getBoundingClientRect().top;if(y>ab&&bt>ab)km+=(b.dataset.km-km)*Math.min(1,(y-ab)/(bt-ab))}
 const pc=Math.min(100,km/4500*100)+'%';$('#fill').style.width=pc;$('#dot').style.right=pc;
 $('#km').textContent=km<1?'אתם בשמש':Math.round(km).toLocaleString('en-US')+' מיליון ק״מ מהשמש'}
addEventListener('scroll',meter,{passive:true});meter();
document.querySelectorAll('.ill').forEach(b=>b.onclick=()=>{$('#zname').textContent=b.dataset.name;$('#zart').replaceChildren(b.querySelector('svg').cloneNode(true));zoom.classList.add('on')});
zoom.onclick=()=>zoom.classList.remove('on');
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
