const menu=document.querySelector('button'),links=document.querySelector('#links');
menu.onclick=()=>menu.setAttribute('aria-expanded',links.classList.toggle('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open'))menu.click()});
const journey=document.querySelector('#journey');
if(journey){
 const scene=document.querySelector('#scene'),photo=document.querySelector('#photo'),dusk=document.querySelector('#dusk'),night=document.querySelector('#night'),stars=document.querySelector('canvas'),clock=document.querySelector('#clock');
 const ctx=stars.getContext('2d');
 let distance,previous;
 function resize(){
  distance=Math.max(1,journey.offsetHeight-scene.offsetHeight);
  previous=undefined;
  stars.width=innerWidth*2;stars.height=scene.offsetHeight*2;
  for(let i=0;i<innerWidth*.55;i++){
   ctx.fillStyle='rgba(255,255,255,'+(Math.random()*.8+.2)+')';
   ctx.beginPath();ctx.arc(Math.random()*stars.width,Math.random()*stars.height*.38,Math.random()*1.6+.35,0,Math.PI*2);ctx.fill();
  }
  render();
 }
 function render(){
  const t=Math.min(1,Math.max(0,scrollY/distance));
  if(t===previous) return;
  previous=t;
  const sunset=Math.max(0,1-Math.abs(t-.65)/.34)**2;
  const n=Math.min(1,Math.max(0,(t-.62)/.38));
  const dark=n*n*(3-2*n);
  photo.style.filter='brightness('+(1+.12*Math.sin(t*5)-.18*sunset-.68*dark)+') sepia('+(.78*sunset+') saturate('+(1+sunset)+')');
  dusk.style.opacity=sunset;night.style.opacity=dark;stars.style.opacity=dark**2;
  scene.style.setProperty('--x',t*100+'%');
  const m=480+Math.round(t*840);
  clock.textContent=[Math.floor(m/60),m%60].map(x=>String(x).padStart(2,'0')).join(':');
 }
 addEventListener('resize',resize);addEventListener('scroll',render,{passive:true});resize();
}
const showroom=document.querySelector('.showroom');
if(showroom){
 const controls=showroom.querySelectorAll('[data-mode]');
 controls.forEach(button=>button.onclick=()=>{
  showroom.classList.toggle('dark',button.dataset.mode==='Dark');
  controls.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
 });
}

const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('main details').forEach(item=>{
 item.addEventListener('toggle',()=>{
  if(item.open && !reduceMotion.matches && Element.prototype.animate){
   item.querySelector('p').animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:360,easing:'ease-out'});
  }
 });
});
