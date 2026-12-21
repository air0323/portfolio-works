{
const N=5,HOLD=.32,SPC=1.4,PAD=40;
const root=document.getElementById('root'),track=document.getElementById('track'),stage=document.getElementById('stage');
const els=[...stage.querySelectorAll('.ch')];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const rng=seed=>{let a=seed>>>0||1;return()=>{a=(a+0x6d2b79f5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}};
const ease=x=>{const t=clamp(x,0,1);return t*t*(3-2*t)};
const fmt=n=>String(Math.round(n*100)/100);
const tornEdge=(seed,n,amp)=>{const r=rng(seed),a=r()*6.283,b=r()*6.283,out=[];for(let i=0;i<=n;i++){const x=i/n;let y=Math.sin(x*6.283*1.15+a)*amp*.55+Math.sin(x*6.283*3.4+b)*amp*.28+(r()-.5)*amp*.6;if(r()<.07)y+=(r()-.5)*amp*1.5;out.push(Math.round(y*10)/10)}return out};
const fiberDepth=(seed,n,min,max)=>{const r=rng(seed),a=r()*6.283,out=[];for(let i=0;i<=n;i++){const w=.5+.5*Math.sin((i/n)*6.283*2.3+a);out.push(Math.round((min+(max-min)*(w*.7+r()*.3))*10)/10)}return out};
const edgeY=(seam,off)=>'calc('+PAD+'px + (100% - '+PAD*2+'px) * '+fmt(seam)+(off<0?' - '+fmt(-off):' + '+fmt(off))+'px)';
const upperClip=(e,seam,d)=>{const n=e.length-1,p=['0 0','100% 0'];for(let i=n;i>=0;i--)p.push(fmt(i/n*100)+'% '+edgeY(seam,e[i]+(d?d[i]:0)));return'polygon('+p.join(',')+')'};
const lowerClip=(e,seam,d)=>{const n=e.length-1,p=[];for(let i=0;i<=n;i++)p.push(fmt(i/n*100)+'% '+edgeY(seam,e[i]-(d?d[i]:0)));p.push('100% 100%','0 100%');return'polygon('+p.join(',')+')'};

/* build the torn layers */
els.forEach((el,i)=>{
  const last=el.hasAttribute('data-last');
  const seam=last?1:Number(el.dataset.seam);
  el.dataset.seam=seam;el.style.setProperty('--seam',seam);el.style.zIndex=10-i;
  if(last)return;
  const seed=Number(el.dataset.seed),n=84,edge=tornEdge(seed,n,16),up=fiberDepth(seed+1,n,6,22),lo=fiberDepth(seed+2,n,4,16);
  const add=(host,cls,clip)=>{const d=document.createElement('div');d.className=cls;d.style.clipPath=clip;host.insertBefore(d,host.querySelector('.sh'));};
  const U=el.querySelector('.up'),L=el.querySelector('.lo');
  add(U,'shade',upperClip(edge,seam,up.map(v=>v+7)));add(U,'fib',upperClip(edge,seam,up));
  U.querySelector('.sh').style.clipPath=upperClip(edge,seam);
  add(L,'shade',lowerClip(edge,seam,lo.map(v=>v+5)));add(L,'fib',lowerClip(edge,seam,lo));
  L.querySelector('.sh').style.clipPath=lowerClip(edge,seam);
});

/* decorations */
const C=['#e60012','#ffe100','#00a0e9','#e4007f','#009944','#1d2088','#ffffff'];
const stars=(id,count,seed)=>{const r=rng(seed),h=document.getElementById(id);if(!h)return;h.innerHTML=Array.from({length:count},()=>'<span class="star" style="left:'+(r()*100).toFixed(1)+'%;top:'+(r()*80).toFixed(1)+'%;--s:'+(1.5+r()*2.5).toFixed(1)+'px;--d:'+(1.5+r()*2.5).toFixed(1)+'s;--l:'+(-r()*3).toFixed(1)+'s"></span>').join('')};
stars('stars',70,7);stars('stars2',40,8);stars('stars3',60,9);
{const r=rng(31),h=document.getElementById('confetti');h.innerHTML=Array.from({length:46},()=>'<span class="cf" style="--x:'+(r()*100).toFixed(1)+'%;--w:'+(5+r()*6).toFixed(1)+'px;--c:'+C[Math.floor(r()*6)]+';--d:'+(7+r()*9).toFixed(1)+'s;--l:'+(-r()*16).toFixed(1)+'s;--dx:'+((r()-.5)*160).toFixed(0)+'px;--r:'+((r()-.5)*1400).toFixed(0)+'deg"></span>').join('')}
{ // colourful garlands
  const g=document.getElementById('garland');let s='',k=0;
  const line=(y0,sag,cnt,w)=>{
    const pt=x=>y0+sag*(1-((x-800)/860)**2);
    s+='<path d="M-60 '+fmt(pt(-60))+' Q800 '+fmt(y0+sag*2)+' 1660 '+fmt(pt(1660))+'" fill="none" stroke="#fff8e6" stroke-opacity=".8" stroke-width="2.5"/>';
    for(let i=0;i<cnt;i++){const x=-40+(i+.5)*(1680/cnt),y=pt(x),c=C[k++%6];
      s+='<g class="fl" style="--l:'+(-(i*.37)%3.4).toFixed(2)+'s"><path d="M'+fmt(x-w/2)+' '+fmt(y)+' L'+fmt(x+w/2)+' '+fmt(y)+' L'+fmt(x)+' '+fmt(y+w*1.25)+' Z" fill="'+c+'"/><path d="M'+fmt(x-w/2)+' '+fmt(y)+' L'+fmt(x+w/2)+' '+fmt(y)+' L'+fmt(x+w*.36)+' '+fmt(y+w*.2)+' L'+fmt(x-w*.36)+' '+fmt(y+w*.2)+' Z" fill="#fff" fill-opacity=".3"/></g>'}};
  line(-6,70,22,48);line(-30,160,16,62);
  g.innerHTML=s;
}
{const v=document.getElementById('valance'),cols=['#00a0e9','#009944','#e4007f','#1d2088','#ffe100'];let d='<rect width="1000" height="34" fill="#1d2088"/>';
 for(let i=0;i<10;i++){const c=cols[i%5],x=i*100;d+='<path d="M'+x+' 0 H'+(x+100)+' V34 A50 46 0 0 1 '+x+' 34 Z" fill="'+c+'"/><path d="M'+(x+100)+' 34 A50 46 0 0 1 '+x+' 34" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>'}
 v.innerHTML='<svg viewBox="0 0 1000 84" preserveAspectRatio="none" style="display:block;width:100%;height:100%" aria-hidden="true">'+d+'</svg>';}
/* paper grain tile */
{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');if(g){const im=g.createImageData(128,128),r=rng(1);for(let i=0;i<im.data.length;i+=4){const v=r();im.data[i]=90;im.data[i+1]=60;im.data[i+2]=30;im.data[i+3]=Math.round(v*v*v*60)}g.putImageData(im,0,0);root.style.setProperty('--grain','url('+c.toDataURL()+')')}}

/* tearing */
const frame=(s)=>{const pos=clamp(s,0,N-1),k=Math.min(Math.floor(pos),N-1),split=k<N-1?ease((pos-k-HOLD)/(1-HOLD)):0;
  return{k,split,active:split>.55?k+1:k,ch:els.map((_,i)=>({s:i===k?split:0,p:i===k?1:i===k+1?split:0,on:i===k||(i===k+1&&split>0)}))}};
const snapTarget=(s,dir)=>{const pos=clamp(s,0,N-1),k=Math.floor(pos);if(k>=N-1)return null;const sp=ease((pos-k-HOLD)/(1-HOLD));if(sp<=.002||sp>=.998)return null;return(dir>0?sp>.12:sp>.88)?k+1:k+HOLD};
function paint(el,s,p,H){
  const seam=Number(el.dataset.seam)||1,inn=el.firstElementChild,lo=inn.querySelector(':scope>.lo'),up=inn.querySelector(':scope>.up');
  inn.style.transform=p<1?'translateY('+fmt((1-p)*3)+'%)':'';
  if(up)up.style.transform=s>0?'translateY('+fmt(-s*(seam*(H+80)+70))+'px) rotate('+(-1.4*s).toFixed(3)+'deg)':'';
  if(lo)lo.style.transform=s>0?'translateY('+fmt(s*((1-seam)*(H+80)+80))+'px) rotate('+(1*s).toFixed(3)+'deg)':'';
  el.querySelectorAll('.pop').forEach(n=>{const q=clamp((p-(Number(n.dataset.d)||0))*2.6,0,1);
    if(q>=1){n.style.opacity='';n.style.transform=''}else{n.style.opacity=q.toFixed(3);n.style.transform='translateY('+fmt((1-q)*46)+'px) rotate('+fmt((1-q)*(Number(n.dataset.r)||0))+'deg) scale('+(.94+.06*q).toFixed(3)+')'}});
}
{ /* invitation photos scattered around the text */
  const wall=document.getElementById('wall'),list=(typeof PHOTOS!=='undefined'?PHOTOS:[]),n=list.length;
  const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  /* [x%, y%, 基準の幅px, 縦横比(幅/高さ)] */
  const SLOTS={
    wide:[[9,26,130,.8],[23,15,96,1],[40,15,84,.8],[60,14,100,1],[76,25,110,.8],[92,33,96,1],[25,31,72,1],[7,58,104,.8],[93,58,118,.8],[78,44,74,1],[15,84,124,1],[31,80,88,1.25],[62,86,108,1.25],[80,80,96,.8],[47,92,72,1]],
    narrow:[[13,18,74,.8],[37,15,62,1],[61,19,66,.8],[86,17,74,1],[50,7,46,1],[11,78,66,1],[33,84,78,.8],[58,79,62,1],[84,81,74,.8],[20,94,58,1.25],[47,95,58,1],[72,95,60,1],[93,93,46,1],[4,90,40,1]]
  };
  let mode='';
  const build=()=>{
    const W=wall.clientWidth,H=wall.clientHeight;if(!W||!H)return;
    const m=W<700?'narrow':'wide',k=m==='narrow'?Math.min(W/390,H/690):Math.min(W/1366,H/730);
    wall.style.setProperty('--k',k.toFixed(3));
    if(m===mode)return;mode=m;
    const r=rng(42),sl=SLOTS[m];let h='';
    for(let i=0;i<Math.min(n,sl.length);i++){const [x,y,w,ar]=sl[i],p=list[i];
      h+='<div class="ph pop" data-d="'+(.02+(i%6)*.05).toFixed(2)+'" data-r="'+((r()-.5)*16).toFixed(0)+'" style="--x:'+x+'%;--y:'+y+'%;--w:'+w+'px"><div class="par" data-dp="'+Math.round((r()-.5)*28)+'"><div class="pf" style="--ar:'+ar+';--r:'+((r()-.5)*6).toFixed(1)+'deg;--sd:'+(3+r()*3).toFixed(1)+'s;--sl:'+(-r()*5).toFixed(1)+'s"><img src="'+esc(p.src)+'" alt="" loading="lazy" decoding="async"></div>'+(p.cap&&m==='wide'?'<span class="ph-c">'+esc(p.cap)+'</span>':'')+'</div></div>'}
    wall.innerHTML=h;
  };
  build();new ResizeObserver(build).observe(wall);

}
{ /* schedule tabs (phone) */
  const tix=document.getElementById('tix'),tabs=[...document.querySelectorAll('.tab')];let sel=0,sx=0,sy=0;
  const pick=i=>{i=(i+3)%3;tix.style.setProperty('--from',(i>sel?24:-24)+'px');sel=i;tix.dataset.sel=i;tabs.forEach((t,j)=>t.setAttribute('aria-selected',String(j===i)))};
  tabs.forEach(t=>t.addEventListener('click',()=>pick(Number(t.dataset.t))));
  tix.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
  tix.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3)pick(sel+(dx<0?1:-1))},{passive:true});
}
const vid=document.getElementById('vid'),count=document.getElementById('count');
const navBtns=[...document.querySelectorAll('[data-go]')];
function setActive(a){
  navBtns.forEach(b=>{if(b.classList.contains('lk')||b.classList.contains('dot'))b.setAttribute('aria-current',String(Number(b.dataset.go)===a))});
  count.textContent='0'+(a+1)+' / 0'+N;
  if(a!==2&&vid&&!vid.paused)vid.pause();
}
const stack=matchMedia('(prefers-reduced-motion: reduce)').matches;
const unit=()=>stage.offsetHeight*SPC;
function go(i){
  if(stack){els[i].scrollIntoView({block:'start'});return}
  const top=track.getBoundingClientRect().top+scrollY+i*unit();
  scrollTo({top:Math.ceil(top)+1,behavior:'smooth'});
}
navBtns.forEach(b=>b.addEventListener('click',()=>go(Number(b.dataset.go))));

if(stack){
  root.dataset.mode='stack';
  els.forEach(el=>{paint(el,0,1,0);el.setAttribute('data-on','')});
  setActive(0);
}else{
  let target=0,cur=0,raf=0,last=performance.now(),shown=-1,lastY=scrollY,dir=1,touching=false,timer=0;
  const prev=els.map(()=>({s:-1,p:-1}));
  const measure=()=>{target=clamp(-track.getBoundingClientRect().top/unit(),0,N-1)};
  const apply=s=>{const f=frame(s),H=stage.offsetHeight;
    f.ch.forEach((c,i)=>{const el=els[i];
      if(c.on)el.setAttribute('data-on','');else el.removeAttribute('data-on');
      if(!c.on&&prev[i].s===0&&prev[i].p===0)return;
      const sv=c.on?c.s:0,pv=c.on?c.p:0;if(prev[i].s===sv&&prev[i].p===pv)return;
      prev[i]={s:sv,p:pv};paint(el,sv,pv,H)});
    if(f.active!==shown){shown=f.active;els.forEach((el,i)=>{el.inert=i!==shown;if(i!==shown)el.setAttribute('aria-hidden','true');else el.removeAttribute('aria-hidden')});setActive(shown)}
  };
  const tick=now=>{const dt=Math.min(64,now-last);last=now;cur=cur+(target-cur)*(1-Math.exp(-dt/110));if(Math.abs(target-cur)<.0004)cur=target;apply(cur);raf=cur!==target?requestAnimationFrame(tick):0};
  const kick=()=>{measure();if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};
  const settle=()=>{if(touching)return;const g=snapTarget(target,dir);if(g===null)return;const top=track.getBoundingClientRect().top+scrollY+g*unit();scrollTo({top:Math.ceil(top)+1,behavior:'smooth'})};
  /* SCROLL button: hides while scrolling, comes back after a pause */
  const sb=document.getElementById('scrollbtn');let idle=0;
  const sbShow=()=>{if(shown>=N-1)sb.setAttribute('data-hide','');else sb.removeAttribute('data-hide')};
  const sbWait=()=>{sb.setAttribute('data-hide','');clearTimeout(idle);idle=setTimeout(function again(){if(raf){idle=setTimeout(again,400);return}sbShow()},2500)};
  sb.addEventListener('click',()=>{go(Math.min(N-1,shown+1));sbWait()});
  addEventListener('scroll',()=>{sbWait()},{passive:true});
  addEventListener('scroll',()=>{const y=scrollY;if(y!==lastY)dir=y>lastY?1:-1;lastY=y;kick();clearTimeout(timer);timer=setTimeout(settle,170)},{passive:true});
  addEventListener('resize',()=>{prev.forEach(p=>{p.s=-1;p.p=-1});kick()});
  addEventListener('touchstart',()=>{touching=true},{passive:true});
  addEventListener('touchend',()=>{touching=false;clearTimeout(timer);timer=setTimeout(settle,260)},{passive:true});
  addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('video'))return;if(e.key==='ArrowDown'||e.key==='PageDown'){e.preventDefault();go(Math.min(N-1,shown+1))}else if(e.key==='ArrowUp'||e.key==='PageUp'){e.preventDefault();go(Math.max(0,shown-1))}});
  measure();cur=target;apply(cur);if(shown>=N-1)sb.setAttribute('data-hide','');
  /* pointer parallax on the cover */
  let pr=0,mx=0,my=0;
  root.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;
    if(!pr)pr=requestAnimationFrame(()=>{pr=0;root.querySelectorAll('.ch[data-on] .par').forEach(n=>{const dp=Number(n.dataset.dp)||0;n.style.transform='translate3d('+fmt(mx*dp)+'px,'+fmt(my*dp*.5)+'px,0)'})})});
}
}
