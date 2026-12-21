/* ぬいちゃんのアトリエ */
const hdr=()=>{const h=document.getElementById('siteHeader');document.querySelector('.n-app')?.style.setProperty('--hdh',(h&&getComputedStyle(h).position!='static'?h.offsetHeight:0)+'px')};hdr();addEventListener('resize',hdr);
{
const toApp=()=>{const a=document.querySelector('.n-app');if(a)scrollTo({top:Math.max(0,a.getBoundingClientRect().top+scrollY-(document.getElementById('siteHeader')?.offsetHeight||0)-12)})};
const $=i=>document.getElementById('n-'+i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const lum=c=>{const[r,g,b]=hx(c);return(r*.3+g*.59+b*.11)/255};
const COL=[['きなり','#fbf3e4'],['ピンク','#f7a8b8'],['あか','#d2483f'],['きいろ','#f4cb5c'],['ミント','#9bd8c3'],['みずいろ','#93c5ea'],['あお','#34579c'],['むらさき','#b3a0dd'],['ちゃいろ','#a3714c'],['くろ','#3b3944']];
const THR=[['マスタード','#D9A03F'],['しろ','#ffffff'],['レンガ','#C0533A'],['ピンク','#ff8fa8'],['そら','#4d9fe0'],['ネイビー','#1F3B66']];
const DEC=['なし','リボン','ボタン','ハート','ほし','お花'];
// ---- 生地20種 vm=最高速 ac=加速 slip=すべり str=のび snag=ひっかかり hide=線の見えにくさ ----
const F=[
['cotton','コットン',1,'すなおで縫いやすい',{}],['gingham','ギンガム',1,'すなおで縫いやすい',{}],['dots','水玉',1,'すなおで縫いやすい',{}],['flower','小花柄',1,'すなおで縫いやすい',{}],['stripe','ストライプ',1,'すなおで縫いやすい',{}],['felt','フェルト',1,'しっかりして動きがゆっくり',{vm:.9}],
['gauze','ダブルガーゼ',2,'ふわふわで少しのびる',{str:.35}],['tartan','タータン',2,'少し厚め',{ac:.8,str:.15}],['denim','デニム',2,'厚くて加速しにくい',{ac:.65,vm:.95}],['sweat','スウェット',2,'のびて左右にゆれる',{str:.5}],
['cord','コーデュロイ',3,'うねにひっかかる',{snag:.6,ac:.85}],['knit','ニット',3,'よくのびて線がにげる',{str:.95}],['tweed','ツイード',3,'厚くてひっかかる',{snag:.7,ac:.7}],
['satin','サテン',4,'つるつるすべる',{slip:.75}],['velvet','ベルベット',4,'重たいのにすべる',{slip:.6,ac:.7}],['tulle','チュール',4,'うすくてすべる、のびる',{slip:.5,str:.6}],['lace','レース',4,'穴に針がひっかかる',{snag:1,str:.35}],['boa','ボア',4,'もこもこで線が見えにくい',{hide:1,ac:.7,str:.25}],
['leather','レザー',5,'かたい、重い、すべる',{slip:.55,ac:.5,snag:.8}],['sequin','スパンコール',5,'きらきらで見えにくく、ひっかかる',{snag:1.2,hide:.7,slip:.35}]
].map(([id,n,s,t,p])=>({id,n,s,t,m:[1,1.2,1.5,1.8,2.2][s-1],vm:1,ac:1,slip:0,str:0,snag:0,hide:0,...p}));
const FI=Object.fromEntries(F.map(f=>[f.id,f])),S=160,cache={};
const tile=(id,ci,n=S)=>{const key=id+ci+'_'+n;if(cache[key])return cache[key];if(n>512)for(const k in cache)if(cache[k].width>512)delete cache[k];const c=COL[ci][1],t=document.createElement('canvas');t.width=t.height=n;const g=t.getContext('2d');g.scale(n/S,n/S);let q=11;const r=()=>(q=q*16807%2147483647)/2147483647;
 const D1=mix(c,'#2a2036',.22),D2=mix(c,'#2a2036',.42),L1=mix(c,'#ffffff',.35),L2=mix(c,'#ffffff',.7),W='#fffaf0',dark=lum(c)<.45;
 const R=(f,x,y,w,h)=>{g.fillStyle=f;g.fillRect(x,y,w,h)},wr=(x,y,fn)=>{for(const a of[-S,0,S])for(const b of[-S,0,S]){g.save();g.translate(x+a,y+b);fn();g.restore()}},O=(f,x,y,a)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,a,0,7);g.fill()};
 const weave=(a=.1)=>{g.globalAlpha=a;for(let i=0;i<S;i+=4){R(D2,0,i,S,1);R('#fff',i,0,1,S)}g.globalAlpha=1};
 R(c,0,0,S,S);const pale=ci==0;
 if(id=='cotton')weave(.16);
 if(id=='gingham'){const k=pale?'#c9ab80':c;R(W,0,0,S,S);g.globalAlpha=.5;for(const i of[0,80]){R(k,i,0,40,S);R(k,0,i,S,40)}g.globalAlpha=1;weave(.1)}
 if(id=='dots'){weave(.08);for(const[x,y]of[[40,40],[120,120]])O(pale?'#D9A03F':W,x,y,15)}
 if(id=='flower'){weave(.08);const pc=dark?['#f7a8b8','#fbf3e4','#f4cb5c']:['#ffffff','#e8657f','#5c7fc4'];[[36,40,0],[112,66,1],[58,122,2],[138,138,0]].forEach(([x,y,k],n)=>wr(x,y,()=>{g.rotate(n);g.strokeStyle=dark?'#9fd0ae':'#4f8a63';g.lineWidth=3;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(14,14,12,30);g.stroke();O(dark?'#9fd0ae':'#4f8a63',19,20,5);for(let i=0;i<5;i++)O(pc[k],Math.cos(i*1.257)*9,Math.sin(i*1.257)*9,7.5);O(k==2?'#fff':'#f0b63c',0,0,5.5)}))}
 if(id=='stripe'){const k=pale?'#7f9cc4':c;R(W,0,0,S,S);for(let i=0;i<S;i+=32)R(k,i,0,14,S);weave(.08)}
 if(id=='felt')for(let i=0;i<900;i++){const x=r()*S,y=r()*S,a=r()*6.3;g.globalAlpha=.3;g.strokeStyle=i%2?L2:D1;g.lineWidth=1.4;wr(x,y,()=>{g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*8,Math.sin(a)*8);g.stroke()})}
 if(id=='gauze'){for(let y=0;y<4;y++)for(let x=0;x<4;x++){const gr=g.createRadialGradient(x*40+17,y*40+15,2,x*40+20,y*40+20,27);gr.addColorStop(0,L2);gr.addColorStop(1,D1);g.globalAlpha=.6;g.fillStyle=gr;g.fillRect(x*40,y*40,40,40)}g.globalAlpha=1;weave(.16)}
 if(id=='tartan'){g.globalAlpha=.4;for(const i of[10,64]){R(dark?L1:D2,i,0,40,S);R(dark?L1:D2,0,i,S,40)}g.globalAlpha=.85;for(const i of[132]){R('#f4cb5c',i,0,5,S);R('#f4cb5c',0,i,S,5)}for(const i of[56,118]){R('#fff',i,0,3,S);R('#fff',0,i,S,3)}g.globalAlpha=1;weave(.14)}
 if(id=='denim')for(let y=0;y<S;y+=2)for(let x=0;x<S;x+=2){const m=(x+y)%16;g.globalAlpha=.25+r()*.4;if(m<5)R(D1,x,y,2,2);else if(m<9&&r()>.3)R(L1,x,y,2,2)}
 if(id=='sweat')for(let i=0;i<1500;i++){g.globalAlpha=.35;R(i%2?L2:D1,r()*S,r()*S,6,1.6)}
 if(id=='cord')for(let i=0;i<S;i+=20){const gr=g.createLinearGradient(i,0,i+20,0);gr.addColorStop(0,D2);gr.addColorStop(.3,c);gr.addColorStop(.5,L1);gr.addColorStop(.8,c);gr.addColorStop(1,D2);g.fillStyle=gr;g.fillRect(i,0,20,S);for(let y=0;y<S;y+=5){g.globalAlpha=.16;R(D2,i,y,20,1.5);g.globalAlpha=1}}
 if(id=='knit'){R(D1,0,0,S,S);g.lineCap='round';for(let y=-20;y<S+20;y+=20)for(let x=0;x<S;x+=32)for(const[k,w]of[[D2,13],[c,10],[L1,3]]){g.strokeStyle=k;g.lineWidth=w;g.beginPath();g.moveTo(x+4,y);g.lineTo(x+13,y+14);g.moveTo(x+28,y);g.lineTo(x+19,y+14);g.stroke()}}
 if(id=='tweed'){g.lineWidth=5;for(let y=0;y<S;y+=10)for(let x=0;x<S;x+=40){g.strokeStyle=y%20?D1:L1;g.globalAlpha=.7;g.beginPath();g.moveTo(x,y);g.lineTo(x+20,y+12);g.lineTo(x+40,y);g.stroke()}g.globalAlpha=.9;const k=['#f4cb5c','#fbf3e4','#f7a8b8','#93c5ea',D2];for(let i=0;i<210;i++)R(k[i%5],r()*S,r()*S,5,3);g.globalAlpha=1}
 if(id=='satin'||id=='velvet')for(let y=0;y<S;y+=2)for(let x=0;x<S;x+=2){const v=id=='satin'?Math.sin((x+y*2)/S*6.283)*.5+Math.sin((x*2+y)/S*6.283+1)*.5:Math.sin(x/S*6.283+Math.sin(y/S*6.283)*.8)*.6-.45;g.globalAlpha=Math.min(.8,Math.abs(v)*.75);R(v>0?L2:D2,x,y,2,2)}
 if(id=='tulle'){g.clearRect(0,0,S,S);g.globalAlpha=.42;R(c,0,0,S,S);g.globalAlpha=.85;g.strokeStyle=L1;g.lineWidth=1.8;for(let i=-S;i<S*2;i+=10){g.beginPath();g.moveTo(i,0);g.lineTo(i+S,S);g.moveTo(i,0);g.lineTo(i-S,S);g.stroke()}g.globalAlpha=1;O(L2,40,40,4);O(L2,120,120,4)}
 if(id=='lace'){g.clearRect(0,0,S,S);g.globalAlpha=.6;R(c,0,0,S,S);g.globalAlpha=1;g.strokeStyle=L1;g.lineWidth=2;for(let i=0;i<=S;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i,S);g.moveTo(0,i);g.lineTo(S,i);g.stroke()}for(const[x,y]of[[40,40],[120,120]])wr(x,y,()=>{for(let i=0;i<6;i++)O(L2,Math.cos(i*1.047)*19,Math.sin(i*1.047)*19,13);O(D1,0,0,8);for(let i=0;i<6;i++)O(D1,Math.cos(i*1.047)*19,Math.sin(i*1.047)*19,4)});for(const[x,y]of[[120,40],[40,120]])wr(x,y,()=>{O(L2,0,0,10);O(D1,0,0,4)})}
 if(id=='boa'){R(D1,0,0,S,S);for(let i=0;i<150;i++){const x=r()*S,y=r()*S,a=9+r()*6;wr(x,y,()=>{O(D1,1,3,a);O(c,0,0,a);g.strokeStyle=L2;g.lineWidth=2.5;g.beginPath();g.arc(0,0,a*.55,3,5.4);g.stroke()})}}
 if(id=='leather'){for(let i=0;i<120;i++){const x=r()*S,y=r()*S,a=5+r()*7;g.globalAlpha=.35;wr(x,y,()=>{g.strokeStyle=D2;g.lineWidth=1.6;g.beginPath();g.ellipse(0,0,a,a*.7,i,0,7);g.stroke();g.fillStyle=L1;g.beginPath();g.ellipse(-1,-2,a*.4,a*.2,i,0,7);g.fill()})}}
 if(id=='sequin'){R(D2,0,0,S,S);for(let y=S+20;y>=-20;y-=20)for(let x=-20;x<=S+20;x+=20){const o=(y/20&1)*10,h=((x+S)/20*7+(y+S)%S/20*5|0)%4,xx=((x+S)%S)/20,v=(xx*3+((y+S)%S)/20*5)%4;O(D2,x+o,y+2,12);O([c,L1,mix(c,'#fff',.15),D1][v],x+o,y,11);if(v==1){g.globalAlpha=.9;O('#fff',x+o-3,y-3,3);g.globalAlpha=1}}}
 g.globalAlpha=1;return cache[key]=t};
// 画面の解像度に合わせた大きさで布を描く。u=布1枚の幅（いまの座標系）
const cloth=(g,id,ci,u)=>{const m=g.getTransform(),n=Math.max(64,Math.min(1280,Math.ceil(u*Math.hypot(m.a,m.b)*1.25/64)*64)),p=g.createPattern(tile(id,ci,n),'repeat');p.setTransform(new DOMMatrix().scale(u/n));return p};
// ---- 服6タイプ（ぬい本体 200×280 の座標）k=拡大率 ----
const T={
top:{n:'トップス',slot:'top',p:['M76 130Q100 144 124 130L140 135Q156 148 164 168L147 181L142 166L143 205Q100 213 57 205L58 166L53 181L36 168Q44 148 60 135Z'],box:[30,120,140,96],dc:[100,166],
 s:[['わき','そで下の角で止まろう',12,1,'M55 177L61 164L60 203'],['えりぐり','なめらかなカーブ',12,0,'M74 134Q100 150 126 134'],['すそ','ゆるいカーブ',9,0,'M60 201Q100 209 140 201']]},
one:{n:'ワンピース',slot:'one',p:['M76 130Q100 144 124 130L138 134Q154 142 159 157L144 169L140 161L141 172Q154 196 157 221Q100 234 43 221Q46 196 59 172L60 161L56 169L41 157Q46 142 62 134Z'],box:[34,120,132,114],dc:[100,160],
 s:[['ウエスト','ゆるいカーブ',10,0,'M60 174Q100 182 140 174'],['えりぐり','なめらかなカーブ',12,0,'M74 134Q100 150 126 134'],['すそフリル','くねくね波もよう',9,0,'M47 218Q55 209 65 218T83 220T101 221T119 220T137 218T153 216']]},
out:{n:'アウター',slot:'out',p:['M92 134L74 129L58 134Q40 148 30 176L49 188L60 170L57 215Q74 220 90 218Z','M108 134L126 129L142 134Q160 148 170 176L151 188L140 170L143 215Q126 220 110 218Z'],box:[24,118,152,106],dc:[133,164],
 s:[['そでつけ','カーブをていねいに',13,1,'M62 136Q75 152 61 171'],['前たて','まっすぐ、飛ばしどころ',9,1,'M87 140L86 214'],['ポケット','角で止まって向きをかえる',14,1,'M63 183L63 202L82 203L82 184']]},
pan:{n:'パンツ',slot:'bot',p:['M60 183Q100 191 140 183L144 235Q122 240 104 237L100 212L96 237Q78 240 56 235Z'],box:[50,176,100,70],dc:[77,212],
 s:[['わき','まっすぐ、飛ばしどころ',13,1,'M63 188L59 233'],['また上','小さなUターン',15,0,'M92 234C96 206 104 206 108 234'],['ウエスト','ゆるいカーブ',10,0,'M63 189Q100 197 137 189']]},
ski:{n:'スカート',slot:'bot',p:['M60 181Q100 189 140 181Q151 200 156 219Q100 232 44 219Q49 200 60 181Z'],box:[38,172,124,64],dc:[124,204],
 s:[['ウエスト','ゆるいカーブ',10,0,'M61 186Q100 194 139 186'],['わき','ななめにまっすぐ',15,1,'M61 190Q54 203 50 218'],['かざり縫い','くねくね波もよう',9,0,'M51 213Q59 204 69 213T87 215T105 215T123 214T141 211T150 208']]},
hat:{n:'ぼうし',slot:'hat',p:['M50 52C32 18 82 0 122 6C166 12 170 42 150 52Q100 36 50 52Z'],box:[34,-12,134,70],dc:[70,30],
 s:[['ふち','大きなカーブ',9,0,'M54 47Q100 32 146 47'],['はぎ合わせ','ゆるいカーブ',15,0,'M100 8Q76 18 72 38'],['ハートの刺しゅう','とがったところで止まろう',21,0,'M124 35C106 26 112 12 124 20C136 12 142 26 124 35']]}};
// ---- 丈：すそ側だけ縦にのばす／ちぢめる [y0, 短い倍率, 長い倍率] ----
const LEN={top:[170,.62,1.55],one:[172,.6,1.35],out:[170,.66,1.5],pan:[205,.42,1.25],ski:[190,.62,1.45]};
const LN={top:['ショート丈','ふつう','ロング丈'],one:['ミニ丈','ひざ丈','ロング丈'],out:['ショート丈','ふつう','ロング丈'],pan:['ショート','ふつう','ロング'],ski:['ミニ','ひざ丈','ロング']};
const RAW={};for(const id in T)RAW[id]={...T[id]};
const mkT=(id,L)=>{const r=RAW[id],z=LEN[id],my=y=>!z||L==1||y<=z[0]?y:z[0]+(y-z[0])*(L?z[2]:z[1]),tf=d=>!z||L==1?d:d.replace(/([MLQCTS])([^MLQCTSZz]*)/g,(m,c,a)=>{const n=a.trim().split(/[\s,]+/).filter(Boolean).map(Number);return c+n.map((v,i)=>i%2?+my(v).toFixed(2):v).join(' ')}),t={...r,id,L,my,tf};
 t.P=r.p.map(d=>new Path2D(tf(d)));t.box=[r.box[0],r.box[1],r.box[2],my(r.box[1]+r.box[3])-r.box[1]];t.dc=[r.dc[0],my(r.dc[1])];
 t.s=r.s.map(([n,h,k,mir,d0])=>{const d=tf(d0);const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);const L=e.getTotalLength(),s={n,h,k,mir,path:new Path2D(d),len:L*k,p:[]};s.n2=Math.ceil(s.len/3);for(let i=0;i<=s.n2;i++){const q=e.getPointAtLength(L*i/s.n2);s.p.push([q.x,q.y])}s.ds=s.len/s.n2;s.max=s.len/11*75;return s});return t};
for(const id in RAW)T[id]=mkT(id,1);
const TV={},TT=o=>{const L=LEN[o.type]&&o.len!=null?o.len:1;return L==1?T[o.type]:(TV[o.type+L]||=mkT(o.type,L))};

const nameOf=o=>FI[o.fab].n+'の'+(LEN[o.type]&&o.len!=null&&o.len!=1?LN[o.type][o.len]:'')+T[o.type].n+(o.type=='top'&&o.tuck=='in'?'（イン）':'');
const mirr=g=>{g.translate(200,0);g.scale(-1,1)};
const ln=(g,d,c,w,dash=[])=>{g.strokeStyle=c;g.lineWidth=w;g.setLineDash(dash);g.stroke(typeof d=='string'?new Path2D(d):d);g.setLineDash([])};
const deco=(g,i,x,y,c,s=1)=>{if(!i)return;g.save();g.translate(x,y);g.scale(s,s);const d=mix(c,'#1b1430',.35),P=p=>{const q=new Path2D(p);g.save();g.translate(.5,1);g.fillStyle='#1b143040';g.fill(q);g.restore();g.fillStyle=c;g.fill(q);ln(g,q,d,.7)};
 if(i==1){P('M-2 1L-7 11L-3 10L0 3L3 10L7 11L2 1Z');P('M0 0C-6 -7 -13 -7 -12 0C-13 7 -6 6 0 0C6 6 13 7 12 0C13 -7 6 -7 0 0Z');g.fillStyle=mix(c,'#fff',.3);g.beginPath();g.arc(0,0,2.8,0,7);g.fill();ln(g,'M-9 -1L-4 0M9 -1L4 0',d,.6)}
 if(i==2)for(const y of[-9,3]){g.fillStyle=c;g.beginPath();g.arc(0,y,4.2,0,7);g.fill();g.strokeStyle=d;g.lineWidth=.8;g.stroke();g.fillStyle=d;for(const[a,b]of[[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]]){g.beginPath();g.arc(a,y+b,.65,0,7);g.fill()}}
 if(i==3)P('M0 9C-14 0 -9 -10 0 -4C9 -10 14 0 0 9Z');
 if(i==4)P('M0 -10L3 -3.5L10 -3L4.6 1.6L6.4 8.6L0 5L-6.4 8.6L-4.6 1.6L-10 -3L-3 -3.5Z');
 if(i==5){for(let k=0;k<5;k++){g.fillStyle=c;g.beginPath();g.arc(Math.cos(k*1.257-1.57)*5,Math.sin(k*1.257-1.57)*5,4.2,0,7);g.fill();g.strokeStyle=d;g.lineWidth=.6;g.stroke()}g.fillStyle=lum(c)>.75?'#D9A03F':'#fff4d0';g.beginPath();g.arc(0,0,3.2,0,7);g.fill()}
 g.restore()};
// o={type,fab,col,th,dec,st} px=1単位の画面px cur=縫っている場所
const garment=(g,o,px,cur=null,chalk=false)=>{const t=TT(o),D=t.tf,c=COL[o.col][1],th=THR[o.th][1],d=mix(c,'#231b33',.62),pat=cloth(g,o.fab,o.col,24),big=px>5,lw=big?3/px:1.15;
 g.save();g.lineJoin=g.lineCap='round';
 if(o.type=='out'){g.save();g.fillStyle=mix(c,'#231b33',.4);if(!big){g.globalAlpha=.5}g.restore()}
 g.save();g.translate(big?1:.8,big?1.4:1.6);g.fillStyle='rgba(31,45,90,.2)';t.P.forEach(p=>g.fill(p));g.restore();
 if(o.fab=='boa')t.P.forEach(p=>{ln(g,p,d,6.6,[0,5]);ln(g,p,c,5.4,[0,5])});
 t.P.forEach((p,i)=>{g.fillStyle=pat;g.fill(p);g.save();g.clip(p);
  const gr=g.createLinearGradient(40,0,160,0);gr.addColorStop(0,'rgba(255,255,255,.2)');gr.addColorStop(.35,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(30,20,60,.2)');g.fillStyle=gr;g.fillRect(0,-20,200,280);
  if(o.fab=='leather'||o.fab=='satin'){g.globalAlpha=.35;ln(g,D('M52 150Q60 180 56 224M112 150Q120 190 116 226M72 24Q90 12 112 14'),'#fff',4);g.globalAlpha=1}
  const sh='rgba(30,20,60,.18)';
  if(o.type=='top')ln(g,D('M76 196Q82 190 81 180M120 197Q116 188 118 178'),sh,1.4);
  if(o.type=='one'){ln(g,D('M78 178Q70 200 66 228M92 180Q89 205 88 232M108 180Q111 205 112 232M122 178Q130 200 134 228'),sh,1.8)}
  if(o.type=='ski')ln(g,D('M80 188Q72 206 68 228M100 190L100 230M120 188Q128 206 132 228'),sh,1.8);
  if(o.type=='pan')ln(g,D('M100 186L100 214M74 226Q82 228 88 222M126 226Q118 228 112 222'),sh,1.4);
  if(o.type=='hat'){ln(g,D('M50 52Q100 36 150 52'),'rgba(30,20,60,.2)',12);ln(g,D('M128 10Q142 20 140 40'),sh,1.6)}
  g.restore();ln(g,p,d,lw)});
 // 仕立て
 const part=(p,a=.14)=>{const q=new Path2D(p);g.fillStyle=pat;g.fill(q);g.fillStyle=lum(c)>.45?`rgba(30,20,60,${a})`:`rgba(255,255,255,${a})`;g.fill(q);ln(g,q,d,lw)};
 if(o.type=='top'&&!big){for(const m of[0,1]){g.save();if(m)mirr(g);ln(g,D('M55 178L39 166'),d,.6);g.restore()}}
 if(o.type=='one')for(const m of[0,1]){g.save();if(m)mirr(g);part('M76 130Q86 140 100 139L92 151Q76 148 70 133Z',.1);g.restore()}
 if(o.type=='out'){for(const m of[0,1]){g.save();if(m)mirr(g);part('M92 134L74 129L66 133L74 152L84 148L89 158Z');part('M30 176L49 188L52 182L33 170Z');g.restore()}for(const y of[172,190,206].map(t.my)){g.fillStyle=mix(THR[o.th][1],'#1b1430',.3);g.beginPath();g.arc(113.6,y+.5,3.2,0,7);g.fill();g.fillStyle=THR[o.th][1];g.beginPath();g.arc(113,y,3,0,7);g.fill()}}
 if(o.type=='hat'){g.lineWidth=5;ln(g,D('M100 6Q100 0 105 -5'),d,5.6);ln(g,D('M100 6Q100 0 105 -5'),c,4)}
 // 縫い目
 t.s.forEach((s,i)=>{if(i===cur)return;for(const m of s.mir?[0,1]:[0]){g.save();if(m)mirr(g);const a=o.st?.[i];
  if(a){const p=new Path2D();a.forEach((v,j)=>j%2||v===null||(a[j-1]===null||!j?p.moveTo(v,a[j+1]):p.lineTo(v,a[j+1])));const w=big?.5:1.1;g.lineCap='butt';ln(g,p,lum(th)>.6?mix(c,'#231b33',.5):mix(c,'#ffffff',.5),w*1.7);ln(g,p,th,w,big?[.9,.35]:[2.4,1])}
  else if(chalk||!o.st)ln(g,s.path,o.st?(lum(c)>.5?'#1F3B6699':'#ffffffaa'):th,big?.25:1.1,big?[.8,.7]:[2.4,1.4]);g.restore()}});
 if(!big||cur===null){const[x,y]=t.dc;deco(g,o.dec,x,y,th,o.type=='pan'||o.type=='hat'?.85:1)}
 g.restore()};
// ---- ぬいちゃん ----
const KIND=[['bear','くま'],['bun','うさぎ'],['cat','ねこ'],['dog','いぬ'],['girl','ひと'],['boy','ひと']];
const FUR=['#d9a877','#fbf0e0','#8f6247','#f3b7c1','#a9bfd6','#4a4350','#f0c766','#b9a5d8'];
const el=(g,c,x,y,a,b,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};
const nui=(g,kind,fur,worn,px,drop)=>{const c=FUR[fur],hum=kind=='girl'||kind=='boy',sk=hum?'#ffe3cf':c,d=mix(sk,hum?'#b0583f':'#2a1c30',hum?.35:.35),hd=mix(c,'#2a1c30',.35),lo=mix(sk,'#ffffff',.55);g.lineJoin=g.lineCap='round';
 const both=f=>{for(const m of[0,1]){g.save();if(m)mirr(g);f(m);g.restore()}},OL=1.6;
 const blob=(p,f=sk,o=d)=>{const q=new Path2D(p);g.fillStyle=f;g.fill(q);ln(g,q,o,OL)};
 const tube=(p,w)=>{ln(g,p,d,w+OL*2);ln(g,p,sk,w)};
 el(g,'rgba(31,45,90,.2)',100,252,58,8);
 // 頭のうしろ
 if(kind=='girl'){blob('M100 16C52 16 30 46 30 86C30 128 20 164 27 206Q34 203 38 210Q48 203 56 211Q78 206 100 211Q122 206 144 211Q152 203 162 210Q166 203 173 206C180 164 170 128 170 86C170 46 148 16 100 16Z',c,hd);both(()=>ln(g,'M38 120Q34 160 38 200M50 136Q46 170 49 202',hd,1))}
 if(kind=='boy'){el(g,hd,100,76,62,54)}
 if(kind=='bear')both(()=>{el(g,d,52,42,21.6,21.6);el(g,c,52,42,20,20);el(g,lo,54,44,11,11)});
 if(kind=='bun')both(()=>{blob('M62 46C40 8 50 -34 66 -30C84 -26 88 14 84 40Z');g.fillStyle='#f6a9b5';g.fill(new Path2D('M66 32C54 4 58 -20 66 -19C75 -17 78 12 76 32Z'))});
 if(kind=='cat')both(()=>{blob('M42 66L44 14Q46 8 52 12L88 36Z');g.fillStyle='#f6a9b5';g.fill(new Path2D('M51 48L52 25L72 38Z'))});
 // 体
 if(!hum)tube(kind=='cat'?'M128 206Q162 214 160 182':kind=='dog'?'M130 200Q150 196 152 182':'M130 206L136 206',kind=='cat'?10:14);
 both(()=>{tube('M82 206L80 236',26);el(g,lo,79,243,10,6)});
 both(()=>tube('M66 146L45 180',15));
 blob('M68 136Q60 170 64 200Q68 216 100 216Q132 216 136 200Q140 170 132 136Z',hum?'#fbf6ea':sk,hum?'#cdbb9c':d);if(!hum)el(g,lo,100,178,24,28);else ln(g,'M100 150L100 206',mix(sk,'#b0583f',.18),.8,[2.5,2]);
 const W=s=>worn.find(o=>T[o.type].slot==s),Dr=o=>{if(!o)return;g.save();if(drop&&drop.o==o){g.translate(0,drop.y);g.translate(100,180);g.rotate(drop.r);g.scale(1+drop.s,1-drop.s);g.translate(-100,-180)}garment(g,o,px);g.restore()};
 {const tp=W('top'),bt=W('bot');if(tp&&bt&&tp.tuck=='in'){g.save();g.beginPath();g.rect(-60,-80,320,272);g.clip();Dr(tp);g.restore();ln(g,'M66 186Q100 194 134 186','rgba(30,20,60,.16)',3);Dr(bt)}else{Dr(bt);Dr(tp)}}Dr(W('one'));Dr(W('out'));
 // 頭
 el(g,d,100,84,64,55.6);el(g,sk,100,84,62.4,54);
 const gr=g.createRadialGradient(78,58,8,100,84,66);gr.addColorStop(0,'rgba(255,255,255,.35)');gr.addColorStop(.6,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(60,20,50,.12)');g.fillStyle=gr;g.beginPath();g.ellipse(100,84,62.4,54,0,0,7);g.fill();
 if(!hum)ln(g,'M100 32L100 66',mix(c,'#2a1c30',.2),.9,[3,2.4]);
 if(kind=='dog'){both(()=>blob('M58 42C34 34 22 62 28 94C32 112 50 108 54 90C56 74 62 58 70 44Z',mix(c,'#4a2c24',.35),mix(c,'#2a1c30',.6)))}
 const ey=96,dk=lum(c)<.4&&!hum;
 if(!hum){el(g,lo,100,113,20,14.5);el(g,'#3a2630',100,106,6,4.2);el(g,'#fff9',98,104.6,1.8,1.1);ln(g,kind=='cat'||kind=='bun'?'M92 114Q96 119 100 114Q104 119 108 114':'M100 110L100 115M93 116Q100 122 107 116','#3a2630',1.7)}
 else ln(g,'M94 116Q100 122 106 116','#b0483f',2);
 both(()=>{if(hum){el(g,'#3a2630',73,ey,9.5,13);el(g,mix(c,'#3a2630',.45),73,ey+3,7,8.6);el(g,'#1d1420',73,ey,4.2,6);ln(g,'M61 91Q65 81 81 84','#3a2630',2.6)}else{if(dk)el(g,lo,70,ey-1,10.5,11.5);el(g,'#2a1c26',70,ey-1,8,9)}});
 for(const x of hum?[73,127]:[70,130]){el(g,'#fff',x-3,ey-5,3,3.4);el(g,'#fffc',x+3,ey+3,1.6,1.8)}
 both(()=>{el(g,'#f2808e80',56,111,9,5.6);ln(g,'M52 112l2 -3M56 113l2 -3M60 112l2 -3','#e0667a',1)});
 if(kind=='girl'){ // 前髪と顔まわりの毛束はひとつながり。外側は後ろ髪と同じ輪郭
  const fr='C51 126 51 102 50 82Q56 81 61 78Q80 78 96 62Q98 68 94 78Q116 76 128 60Q132 68 130 78Q141 76 147 65Q148 74 150 82C149 102 149 126 161 154';
  g.fillStyle=c;g.fill(new Path2D('M39 154'+fr+'Q170 130 170 86C170 46 148 16 100 16C52 16 30 46 30 86Q30 130 39 154Z'));
  ln(g,'M39 154'+fr,hd,OL);ln(g,'M30 86C30 46 52 16 100 16C148 16 170 46 170 86',hd,OL);both(()=>ln(g,'M40 92Q39 114 42 134',hd,.9))}
 if(kind=='boy')blob('M35 100C24 44 58 16 100 16C142 16 176 44 165 100Q156 84 154 70Q146 78 138 76Q138 66 130 58Q122 74 104 74Q110 66 106 58Q88 76 70 74Q72 68 70 64Q56 72 50 78Q46 86 35 100Z',c,hd);
 if(hum)ln(g,'M58 46Q76 30 104 30',mix(c,'#fff',.55),4);
 Dr(W('hat'))};
// ---- 保存 ----
// ---- 型を体に合わせて広げる前に縫った服：縫い目を新しい型のふちに移す ----
const OLDS={top:{0:['M55 177L67 163L66 203',12],2:['M65 199Q100 207 135 199',9]},one:{0:['M69 173Q100 181 131 173',10]},pan:{0:['M70 189L62 233',13],2:['M70 190Q100 197 130 190',10]},ski:{0:['M69 187Q100 194 131 187',10],1:['M68 191Q58 202 51 218',15]}};
const samp=(d,k)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);const L=e.getTotalLength(),n=Math.ceil(L*k/3),a=[];for(let i=0;i<=n;i++){const q=e.getPointAtLength(L*i/n);a.push([q.x,q.y])}return a};
const migrate=o=>{if(o.v>=2)return;const M=OLDS[o.type];if(M&&o.st){const t=TT(o);for(const i in M){const a=o.st[i];if(!a)continue;const op=samp(t.tf(M[i][0]),M[i][1]),np=t.s[i].p,md=(P)=>{let sm=0,n=0;for(let j=0;j<a.length;j+=2){if(a[j]===null)continue;let b=1e9;for(const[px,py]of P)b=Math.min(b,(px-a[j])**2+(py-a[j+1])**2);sm+=Math.sqrt(b);n++}return n?sm/n:0};if(md(op)>=md(np))continue; // もう新しい型で縫ってある
  for(let j=0;j<a.length;j+=2){if(a[j]===null)continue;const x=a[j],y=a[j+1];let b=1e9,bi=0;op.forEach(([px,py],m)=>{const dd=(px-x)**2+(py-y)**2;if(dd<b){b=dd;bi=m}});const nj=Math.round(bi/(op.length-1)*(np.length-1)),[ox,oy]=op[bi],[nx,ny]=np[nj];a[j]=Math.round((nx+x-ox)*100)/100;a[j+1]=Math.round((ny+y-oy)*100)/100}}}o.v=2};
let Z={c:[],w:[],kind:'bear',fur:0,pick:{type:'one',fab:'gingham',col:1,th:1,dec:1,len:1,tuck:'out'},mute:false,id:1};
const okG=o=>o&&T[o.type]&&(o.len==null||[0,1,2].includes(o.len))&&FI[o.fab]&&COL[o.col]&&THR[o.th]&&DEC[o.dec]!=null;
const load=o=>{if(!o||!Array.isArray(o.c))return;Z={...Z,...o};Z.c=o.c.filter(okG);Z.w=(o.w||[]).filter(i=>Z.c.some(x=>x.id==i));if(!KIND.some(k=>k[0]==Z.kind))Z.kind='bear';if(!FUR[Z.fur])Z.fur=0;if(!okG(Z.pick))Z.pick={type:'one',fab:'gingham',col:1,th:1,dec:1};let ch=0;Z.c.forEach(c=>{if(!(c.v>=2)){migrate(c);ch=1}});if(ch)try{localStorage.setItem('nui-atelier',JSON.stringify(Z))}catch{}};
let saved=true;try{load(JSON.parse(localStorage.getItem('nui-atelier')))}catch{}
const save=()=>{try{localStorage.setItem('nui-atelier',JSON.stringify(Z));saved=true}catch{saved=false}};
const worn=()=>Z.w.map(i=>Z.c.find(o=>o.id==i)).filter(Boolean);
const clash={top:['top','one'],one:['one','top','bot'],bot:['bot','one'],out:['out'],hat:['hat']};
const putOn=o=>{const k=clash[T[o.type].slot];Z.w=worn().filter(w=>!k.includes(T[w.type].slot)).map(w=>w.id).concat(o.id)};
// ---- 画面の絵 ----
const fit=c=>{const r=Math.min(3,Math.max(1.5,devicePixelRatio||1)),w=c.clientWidth,h=c.clientHeight;if(c.width!=Math.round(w*r)||c.height!=Math.round(h*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}const g=c.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);return[g,w,h]};
let now=0;
const room=(g,w,h,top=0,flags=true)=>{const fl=h-Math.max(46,h*.15);g.fillStyle='#DDE6EE';g.fillRect(0,0,w,h);
 g.fillStyle='#D0DCE7';for(let x=(w/2)%56-56;x<w;x+=56)g.fillRect(x,0,28,fl);
 // 窓
 const ww=Math.min(330,w*.8),wh=fl-top-34,wx=w/2-ww/2,wy=top+26;if(wh>90){g.fillStyle='#FBF9F4';g.beginPath();g.roundRect(wx,wy,ww,wh,[ww/2,ww/2,6,6]);g.fill();g.save();g.beginPath();g.roundRect(wx+10,wy+10,ww-20,wh-16,[ww/2,ww/2,2,2]);g.clip();const s=g.createLinearGradient(0,wy,0,wy+wh);s.addColorStop(0,'#8fc0e4');s.addColorStop(1,'#e6f1f4');g.fillStyle=s;g.fillRect(wx,wy,ww,wh);g.fillStyle='#ffffffd0';for(const[a,b,q]of[[.2,.42,1],[.76,.3,.8]]){const x=wx+ww*a,y=wy+wh*b;el(g,'#ffffffe0',x,y,24*q,12*q);el(g,'#ffffffe0',x+18*q,y+4*q,20*q,9*q);el(g,'#ffffffe0',x-18*q,y+5*q,16*q,8*q)}el(g,'#a8cfb5',wx+ww*.12,wy+wh+8,ww*.42,wh*.2);el(g,'#8fbf9f',wx+ww*.9,wy+wh+14,ww*.46,wh*.25);g.fillStyle='#FBF9F4';g.fillRect(w/2-3,wy,6,wh);g.fillRect(wx,wy+wh*.62,ww,6);g.restore()}
 if(flags){const n=Math.ceil(w/58)+1,y0=top+4;g.strokeStyle='#A9764A';g.lineWidth=2;g.beginPath();const Y=x=>y0+Math.sin((x/w)*Math.PI)*20;for(let x=0;x<=w;x+=8)g.lineTo(x,Y(x));g.stroke();for(let i=0;i<n;i++){const x=i*58+8;g.save();g.translate(x,Y(x+20));g.fillStyle=cloth(g,F[(i*3+1)%20].id,[1,5,3,4,2,6][i%6],42);g.beginPath();g.moveTo(0,0);g.lineTo(40,0);g.lineTo(20,36);g.fill();g.restore()}}
 // 棚板
 g.fillStyle='#A9764A';g.fillRect(0,fl,w,h-fl);g.fillStyle='#c08c5c';g.fillRect(0,fl,w,12);g.strokeStyle='#8f613b';g.lineWidth=1.5;for(let i=1;i<3;i++){g.beginPath();g.moveTo(0,fl+12+i*16);g.lineTo(w,fl+12+i*16);g.stroke()}
 // ソーイング小物
 if(w>330){const sp=(x,c)=>{g.fillStyle='#f0ddbb';g.fillRect(x,fl-28,24,5);g.fillRect(x,fl-4,24,6);g.fillStyle=c;g.fillRect(x+3,fl-23,18,19);g.fillStyle='#0002';for(let i=0;i<4;i++)g.fillRect(x+3,fl-20+i*5,18,1.5)};sp(16,'#C0533A');sp(46,'#D9A03F');g.save();g.translate(w-46,fl-8);el(g,'#1F3B66',0,-6,24,16);el(g,'#34579c',-4,-9,16,9);for(const[a,c]of[[-.5,'#C0533A'],[0,'#fff'],[.5,'#D9A03F']]){g.strokeStyle='#8f99b0';g.lineWidth=1.5;g.beginPath();g.moveTo(a*18,-16);g.lineTo(a*30,-36);g.stroke();el(g,c,a*30,-37,3.6,3.6)}g.restore()}
 return fl};
const doll=(g,w,h,top,list,drop,hop=0,sx=0)=>{const fl=h-Math.max(46,h*.15),ear=Z.kind=='bun'?-34:-8,k=Math.min((fl-top+14)/(252-ear),w/215),b=calm?0:Math.sin(now*2.2)*.008;g.save();g.translate(w/2+sx,fl+10-hop);g.scale(k*(1-b),k*(1+b));g.translate(-100,-252);nui(g,Z.kind,Z.fur,list,k,drop);g.restore()};
const icon=(c,o,w,h)=>{c.width=w*3;c.height=h*3;const g=c.getContext('2d'),b=TT(o).box,k=Math.min(w*3/b[2],h*3/b[3])*.96;g.translate(w*1.5-(b[0]+b[2]/2)*k,h*1.5-(b[1]+b[3]/2)*k);g.scale(k,k);garment(g,o,Math.min(k,4))};
// ---- 部屋 ----
let mode='home',del=false,arm=null;
const btn=(p,label,on,fn,cv)=>{const b=document.createElement('button');if(cv)b.append(cv);if(label){const s=document.createElement('span');s.textContent=label;b.append(s)}if(on!=null)b.setAttribute('aria-pressed',on);b.onclick=fn;p.append(b);return b};
const show=m=>{mode=m;for(const i of['home','make','play','res','fin'])$(i).hidden=i!=m&&!(m=='res'&&i=='play');document.documentElement.classList.toggle('n-lock',m=='play'||m=='res'||m=='fin')};
const home=(sc=true)=>{show('home');$('cn').textContent=Z.c.length?Z.c.length+'着':'';$('emp').hidden=Z.c.length>0;$('del').hidden=!Z.c.length;if(!Z.c.length)del=false;$('del').textContent=del?'おわる':'かたづける';const L=$('clo');L.className=del?'del':'';L.replaceChildren();
 [...Z.c].reverse().forEach(o=>{const c=document.createElement('canvas');icon(c,o,84,84);const b=btn(L,del&&arm==o.id?'もう一度で消す':nameOf(o),del?null:Z.w.includes(o.id),()=>{if(del){if(arm!=o.id)arm=o.id;else{Z.c=Z.c.filter(x=>x!=o);Z.w=Z.w.filter(i=>i!=o.id);arm=null;save()}}else{Z.w.includes(o.id)?Z.w=Z.w.filter(i=>i!=o.id):putOn(o);save();wake();tone(660,.08,.05)}home(false)},c);const r=document.createElement('b');r.className='num';r.textContent=o.rank;b.append(r)});
 const K=$('kind');K.replaceChildren();KIND.forEach(([id,n])=>{const c=document.createElement('canvas');c.width=c.height=174;const g=c.getContext('2d');g.scale(1.5,1.5);g.translate(0,id=='bun'?26:8);g.scale(.58,.58);const kk=id=='bun'?.83:1;g.translate(100*(1-kk),0);g.scale(kk,kk);g.beginPath();g.rect(-20,-50,240,206);g.clip();nui(g,id,Z.fur,[],1);btn(K,n,Z.kind==id,()=>{Z.kind=id;save();home(false)},c)});
 const U=$('fur');U.replaceChildren();FUR.forEach((c,i)=>{const b=btn(U,'',Z.fur==i,()=>{Z.fur=i;save();home(false)});b.style.backgroundColor=c;b.setAttribute('aria-label','ぬいちゃんの色 '+(i+1))});if(sc)toApp()};
// ---- えらぶ ----
const star=n=>'★'.repeat(n)+'☆'.repeat(5-n);
const make=(sc=true)=>{show('make');const p=Z.pick,f=FI[p.fab];$('pn').textContent=nameOf(p);$('pf').textContent=`${f.t}（得点 ×${f.m}）`;
 const set=(k,v)=>()=>{p[k]=v;save();make(false)};
 const keep=(el,fn)=>{const i=[...el.children].indexOf(document.activeElement);el.replaceChildren();fn(el);if(i>=0)el.children[i]?.focus({preventScroll:true})};
 keep($('typ'),e=>{for(const id in T){const c=document.createElement('canvas');icon(c,{...p,type:id,st:null},74,66);btn(e,T[id].n,p.type==id,set('type',id),c)}});
 keep($('len'),e=>(LN[p.type]||[]).forEach((n,i)=>{const c=document.createElement('canvas');icon(c,{...p,len:i,st:null},58,52);btn(e,n,(p.len??1)==i,set('len',i),c)}));$('lenS').hidden=!LEN[p.type];
 keep($('tuck'),e=>[['out','アウト（すそを出す）'],['in','イン（すそを入れる）']].forEach(([v,n])=>btn(e,n,(p.tuck||'out')==v,set('tuck',v))));$('tuckS').hidden=p.type!='top';
 keep($('fab'),e=>F.forEach(f=>{const c=document.createElement('canvas');const W=e.clientWidth/Math.max(1,Math.floor((e.clientWidth+8)/106))-8;c.width=Math.round(W*3);c.height=162;const g=c.getContext('2d');g.scale(3,3);g.fillStyle='#DDE6EE';g.fillRect(0,0,W+2,54);g.fillStyle=cloth(g,f.id,p.col,50);g.fillRect(0,0,W+2,54);const b=btn(e,f.n,p.fab==f.id,set('fab',f.id),c),s=document.createElement('span');s.className='st';s.textContent='★'.repeat(f.s);s.setAttribute('aria-label','むずかしさ'+f.s);b.append(s)}));
 keep($('col'),e=>COL.forEach(([n,c],i)=>{const b=btn(e,'',p.col==i,set('col',i));b.style.backgroundColor=c;b.setAttribute('aria-label',n)}));
 keep($('thr'),e=>THR.forEach(([n,c],i)=>{const b=btn(e,'',p.th==i,set('th',i));b.style.backgroundColor=c;b.setAttribute('aria-label',n)}));
 keep($('dec'),e=>DEC.forEach((n,i)=>{let c=null;if(i){c=document.createElement('canvas');c.width=c.height=60;c.style.cssText='width:30px;height:30px;margin:auto';const g=c.getContext('2d');g.translate(30,30);g.scale(2.1,2.1);deco(g,i,0,i==2?3:0,mix(THR[p.th][1],'#1F3B66',p.th==1?.12:0),.9)}btn(e,n,p.dec==i,set('dec',i),c)}));
 if(sc)toApp()};
// ---- 音 ----
let ac,nb;const wake=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume();if(!nb){nb=ac.createBuffer(1,2205,44100);const d=nb.getChannelData(0);for(let i=0;i<2205;i++)d[i]=(Math.random()*2-1)*(1-i/2205)**3}}catch{}};
const tone=(f,d,v=.06,ty='triangle',at=0)=>{if(!ac||Z.mute)return;const o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime+at;o.type=ty;o.frequency.value=f;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d)};
const tick=q=>{if(!ac||Z.mute||!nb)return;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),a=ac.createGain();s.buffer=nb;f.type='bandpass';f.frequency.value=900+G.v*3;a.gain.value=.22;s.connect(f).connect(a).connect(ac.destination);s.start();tone(95,.05,.1,'square');if(q==2)tone(880+G.v*1.5,.05,.018)};
// ---- 縫う ----
const NUD=Math.PI/90; // ちょいボタン1回=2度
const VM=345,SL=11,OK=16,PF=5.5,rank=r=>r>=.6?'S':r>=.47?'A':r>=.33?'B':r>=.18?'C':'D';
const G=window.nuiGame={};let keys=new Set(),padX=0,pedOn=false,cvOn=false,cvX=0,held=0,nud=0,nHold=0,nT=0,work=null,fin=null;
const tan=(s,i)=>{const a=s.p[Math.max(0,Math.min(s.n2-1,i))],b=s.p[Math.min(s.n2,Math.max(1,i+1))];return Math.atan2(b[1]-a[1],b[0]-a[0])};
const msg=(c,t)=>{if($('msg').textContent!=t){$('msg').textContent=t;$('msg').className=c}};
const begin=i=>{clearIn();show('play');const s=TT(work).s[i],f=FI[work.fab],h=tan(s,0);Object.assign(G,{n:i,s,f,vm:VM*f.vm,x:s.p[0][0],y:s.p[0][1],h,mh:h,v:0,w:0,i:0,d:0,acc:0,score:0,show:0,pts:[],all:0,on:0,tm:0,lock:0,done:0,pop:[],pend:0,q:1,aw:-9,ph:0,moved:false,sn:120,jerk:0});
 $('nm').textContent=`${i+1}/3 ${s.n}`;$('hint').hidden=false;$('hint').innerHTML=(i==0?`<b>${f.n}</b>：${f.t}<br>ペダルで進み、「向き」で線をたどろう。<br>${matchMedia('(hover:hover)').matches?'キー：スペースと ← →。短く押すと少し回る':'少しだけ回すときは「ちょい」'}`:`<b>${s.n}</b>：${s.h}`);$('snd').textContent=Z.mute?'音 切':'音 入';msg('',s.h);document.activeElement?.blur()};
const near=()=>{const s=G.s;let b=1e9,bi=G.i;for(let i=Math.max(0,G.i-12),e=Math.min(s.n2,G.i+18);i<=e;i++){const d=Math.hypot(s.p[i][0]-G.x,s.p[i][1]-G.y)*s.k;if(d<b-.01){b=d;bi=i}}G.d=b;G.i=Math.max(G.i,bi)};
const mul=()=>1+4*G.v/G.vm;
const stitch=()=>{const adv=G.i*G.s.ds-G.aw,q=G.d<=PF?2:G.d<=OK?1:0;G.all++;if(q)G.on++;G.q=q;G.pts.push(G.x,G.y);
 if(q&&adv>=SL*.5){const p=Math.round(10*mul()*(q==2?1.5:1)*G.f.m);G.score+=p;G.aw=G.i*G.s.ds;G.pend+=p;if(!G.pop.some(o=>o.t>.42)){G.pop.push({t:.7,p:'+'+G.pend,q});G.pend=0}}
 if(!(G.jerk>0))msg(q==2?'p':q?'':'x',q==2?'ぴったり！ 1.5倍':q?'いい調子':'ズレてる！ 加点なし');tick(q)};
const step=dt=>{if(G.done){if((G.done-=dt)<=0)finish();return}if(G.lock>0){G.lock-=dt;return}const f=G.f;
 let t=0,p=pedOn||cvOn;const K=(...a)=>a.some(x=>keys.has(x));if(K('ArrowLeft','KeyA'))t--;if(K('ArrowRight','KeyD'))t++;held=t?held+dt:0;t*=K('ShiftLeft','ShiftRight')?.2:Math.min(1,.2+Math.max(0,held-.12)*2.4); // 短く押すと少しだけ
 if(nHold&&(nT-=dt)<=0){nud+=nHold*NUD;nT=.11}const nm=Math.max(-1.3*dt,Math.min(1.3*dt,nud));nud-=nm;G.h-=nm;
 if(K('Space','ArrowUp','KeyW'))p=true;t+=padX+cvX;if(G.bot)[t,p]=G.bot(G);t=Math.max(-1,Math.min(1,t));
 G.w+=(t*2.7-G.w)*Math.min(1,dt*(11-5*f.slip));G.h-=G.w*dt;G.jerk-=dt;
 G.v=p?Math.min(G.vm,G.v+(G.v<90?320:150)*f.ac*dt):Math.max(0,G.v-(620-260*f.slip)*dt);if(p&&!G.moved){G.moved=true;$('hint').hidden=true}
 if(G.v>0){G.tm+=dt;const r=G.v/300;
  if(f.str)G.h+=Math.sin(G.tm*3.3+Math.sin(G.tm*1.9)*1.6)*f.str*.95*r*dt; // のび
  G.mh+=(G.h-G.mh)*Math.min(1,f.slip?dt*(13-10*f.slip):1); // すべり：進む向きが遅れてついてくる
  const m=G.v*dt;G.x+=Math.cos(G.mh)*m/G.s.k;G.y+=Math.sin(G.mh)*m/G.s.k;G.acc+=m;G.ph=G.acc/SL;
  if(f.snag&&(G.sn-=m)<=0){G.sn=130+Math.random()*130;if(G.v>110){G.v*=1-.4*Math.min(1,f.snag);G.h+=(Math.random()<.5?-1:1)*.17*f.snag;G.jerk=.45;msg('x','ひっかかった！');tone(120,.12,.1,'sawtooth')}}
  near();if(G.acc>=SL){G.acc-=SL;stitch()}
  if(G.d>85){G.lock=.8;G.v=G.w=G.acc=0;G.pts.push(null,null);const a=G.s.p[G.i];G.x=a[0];G.y=a[1];G.h=G.mh=tan(G.s,G.i+2);msg('x','糸が切れた！ 線までもどります');tone(160,.4,.12,'sawtooth')}
  else if(G.i>=G.s.n2-2){G.pts.push(G.x,G.y);G.done=.8;G.v=0;[523,659,784].forEach((x,i)=>tone(x,.2,.08,'triangle',i*.1))}}else G.mh=G.h;
 G.show+=(G.score-G.show)*Math.min(1,dt*12)};
const finish=()=>{clearIn();show('res');const s=G.s,r=G.score/(s.max*G.f.m);$('rt').textContent=`${s.n}、縫いあがり（${G.n+1}/3）`;$('rk').textContent=rank(r);$('rs').textContent=G.score.toLocaleString()+' 点';$('rp').textContent=`線の上 ${Math.round(G.on/Math.max(1,G.all)*100)}%　${Math.round(G.all/Math.max(.1,G.tm)*60)}針/分`;
 $('rn').textContent=G.n<2?`次は「${TT(work).s[G.n+1].n}」`:'ぬいちゃんに着せる';$('rn').focus({preventScroll:true})};
const next=()=>{work.st[G.n]=G.pts.map(v=>v===null?null:Math.round(v*100)/100);work.sc[G.n]=G.score;work.rt[G.n]=G.score/(G.s.max*G.f.m);if(G.n<2)return begin(G.n+1);
 const{rt,sc,...o}=work;o.score=sc.reduce((a,b)=>a+b);o.rank=rank(rt.reduce((a,b)=>a+b)/3);o.id=Z.id++;o.v=2;Z.c.push(o);putOn(o);save();
 show('fin');fin={t:0,o,cf:Array.from({length:70},()=>[Math.random(),Math.random(),Math.random()*6,Math.random()])};$('fn').textContent=nameOf(o)+'、完成！';$('fr').textContent=o.rank;$('fs').textContent=o.score.toLocaleString()+' 点'+(saved?'':'（この端末に保存できませんでした）');$('fh').focus({preventScroll:true});[392,523,659,784,1046].forEach((x,i)=>tone(x,.3,.07,'triangle',.75+i*.11))};
const finDraw=()=>{const[g,w,h]=fit($('fc')),t=fin.t;room(g,w,h,8);const p=Math.min(1,t/.8),e=1-(1-p)**2,land=t-.8,sq=land>0?Math.exp(-land*6)*Math.sin(land*22)*.12:0;const hop=land>.5&&!calm?Math.abs(Math.sin((land-.5)*5))*16*Math.max(0,1-(land-.5)/2.6):0;
 doll(g,w,h,48,worn(),{o:fin.o,y:calm?0:-(1-e)*330,r:calm?0:(1-e)*.5,s:calm?0:sq},hop);
 if(land>0&&!calm)fin.cf.forEach(([a,b,r,c],i)=>{const y=land*(90+c*90)-b*420-20;if(y<-20||y>h)return;g.save();g.translate(a*w+Math.sin(land*2+r)*18,y);g.rotate(land*3+r);g.fillStyle=cloth(g,F[i%20].id,1+i%7,20);g.fillRect(-6,-6,12,12);g.restore()})};
const draw=()=>{const[g,w,h]=fit($('cv')),s=G.s,f=G.f,sc=Math.max(.8,Math.min(1.25,h/560)),nx=w/2,ny=Math.max(Math.min(112,h*.5),h*.3),k=s.k*sc,u=1/s.k,c=COL[work.col][1],lt=lum(c)>.5||f.id=='gingham'||f.id=='stripe',ck=lt?'#1F3B66':'#ffffff';
 g.fillStyle='#F3F0E8';g.fillRect(0,0,w,h);g.save();g.translate(nx,ny);g.rotate(Math.PI/2-G.h);g.scale(k,k);g.translate(-G.x,-G.y);
 g.strokeStyle='#DDD4BF';g.lineWidth=1.5/k;g.beginPath();const st=60/s.k,R=Math.hypot(w,h)/k;for(let x=Math.floor((G.x-R)/st)*st;x<G.x+R;x+=st){g.moveTo(x,G.y-R);g.lineTo(x,G.y+R)}for(let y=Math.floor((G.y-R)/st)*st;y<G.y+R;y+=st){g.moveTo(G.x-R,y);g.lineTo(G.x+R,y)}g.stroke();
 garment(g,work,k,G.n,true);
 g.lineJoin='round';g.lineCap='butt';g.globalAlpha=1-f.hide*.35;ln(g,s.path,G.q?(lt?'rgba(255,255,255,.55)':'rgba(255,255,255,.24)'):'rgba(210,60,45,.5)',OK*2*u);g.globalAlpha=1-f.hide*.5;g.lineCap='round';ln(g,s.path,lt?'#ffffffc0':'#00000050',5*u);ln(g,s.path,ck,2.6*u,[9*u,8*u]);g.globalAlpha=1;
 const e=s.p[s.n2];el(g,'#C0533A',e[0],e[1],9*u,9*u);el(g,'#fff',e[0],e[1],4*u,4*u);
 const th=THR[work.th][1],P=G.pts;for(const pass of[0,1]){g.strokeStyle=pass?th:'rgba(20,16,50,.6)';g.lineWidth=(pass?4:6)*u;g.beginPath();let a=s.p[0];for(let i=0;i<=P.length;i+=2){const end=i==P.length,b=end?[G.x,G.y]:[P[i],P[i+1]];if(b[0]===null){a=null;continue}if(a){const dx=b[0]-a[0],dy=b[1]-a[1];g.moveTo(a[0]+dx*.16,a[1]+dy*.16);g.lineTo(a[0]+dx*(end?1:.8),a[1]+dy*(end?1:.8))}a=b}g.stroke()}
 g.restore();
 if(G.d>OK*1.6&&!(G.lock>0)){const q=s.p[Math.min(s.n2,G.i+8)],a=Math.atan2(q[1]-G.y,q[0]-G.x)+Math.PI/2-G.h;g.save();g.translate(nx,ny);g.rotate(a);g.fillStyle='#1F3B66';g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(64,0);g.lineTo(42,-13);g.lineTo(42,13);g.closePath();g.stroke();g.fill();g.restore()}
 if(!G.done){g.strokeStyle='#C0533A';g.lineWidth=3;g.globalAlpha=.9;g.beginPath();g.moveTo(nx,ny+24);g.lineTo(nx,ny+78);g.moveTo(nx-6,ny+71);g.lineTo(nx,ny+79);g.lineTo(nx+6,ny+71);g.stroke();g.globalAlpha=1}
 const up=G.v>0||G.done?Math.abs(Math.cos(G.ph*Math.PI))*17:0,M=(c,x,y,a,b,r=0)=>{g.fillStyle=c;g.beginPath();g.roundRect(nx+x,y,a,b,r);g.fill()};
 M('rgba(20,30,60,.22)',-21,ny-30,50,50,6);g.fillStyle='#dfe4ee';g.beginPath();g.roundRect(nx-25,ny-34,17,52,[4,4,9,9]);g.roundRect(nx+8,ny-34,17,52,[4,4,9,9]);g.fill();M('#aab3c6',-25,ny-38,50,13,4);M('#f6f8fc',-25,ny-38,50,5,3);M('#8f99b0',-12,ny-31,24,3);M('#aab3c6',15,0,9,ny-34);M('#e9edf5',15,0,4,ny-34);M('#8f99b0',-7,0,14,ny-52-up);M('#e9edf5',-7,0,6,ny-52-up);M('#c3cad9',-10,ny-58-up,20,14,3);M('#8f99b0',10,ny-55-up,8,7,2);
 g.fillStyle='#5b6580';g.beginPath();g.moveTo(nx-2.6,ny-44-up);g.lineTo(nx+2.6,ny-44-up);g.lineTo(nx+1.6,ny-5-up);g.lineTo(nx,ny+2-up);g.lineTo(nx-1.6,ny-5-up);g.fill();g.strokeStyle=th;g.lineWidth=2;g.beginPath();g.moveTo(nx-14,0);g.quadraticCurveTo(nx-18,ny-70,nx-3,ny-48-up);g.lineTo(nx,ny-8-up);g.stroke();
 g.textAlign='left';g.font='22px "Mochiy Pop One",sans-serif';g.lineJoin='round';for(const p of G.pop){const y=ny-10-(.7-p.t)*70;g.globalAlpha=Math.min(1,p.t*3);g.lineWidth=5;g.strokeStyle='#1F3B66';g.strokeText(p.p,nx+40,y);g.fillStyle=p.q==2?'#ffd27a':'#fff';g.fillText(p.p,nx+40,y)}g.globalAlpha=1;
 $('sc').textContent=Math.round(G.show).toLocaleString();$('mul').textContent='×'+(mul()*f.m).toFixed(1);[...$('bar').children].forEach((b,i)=>b.firstChild.style.width=(i<G.n||(i==G.n&&(G.done||mode=='res'))?100:i==G.n?G.i/s.n2*100:0)+'%')};
let pt=0;const loop=t=>{const dt=Math.min(.034,(t-pt)/1000||0);pt=t;now+=dt;
 if(mode=='home'){const rb=$('room').getBoundingClientRect();if(rb.bottom>0&&rb.top<innerHeight){const[g,w,h]=fit($('room')),top=Math.min(92,h*.2);room(g,w,h,top-22);doll(g,w,h,top+(Z.kind=='bun'?0:18),worn())}}
 else if(mode=='make'){const[g,w,h]=fit($('pv').firstElementChild),wide=h>w*.9;room(g,w,h,wide?60:0,wide);const p={...Z.pick,st:null},sl=T[p.type].slot;doll(g,w,h,wide?90:10,worn().filter(o=>!clash[sl].includes(T[o.type].slot)&&!(sl!='hat'&&T[o.type].slot=='out'&&sl!='out')).concat(p),null,0,wide?0:w*.17)}
 else if(mode=='fin'){fin.t+=dt;finDraw()}
 else{if(mode=='play')step(dt);else G.show=G.score;G.pop=G.pop.filter(p=>(p.t-=dt)>0);draw()}requestAnimationFrame(loop)};
// ---- 操作 ----
const clearIn=()=>{padX=cvX=nud=nHold=0;pedOn=cvOn=false;$('ped').className='';$('pad').firstElementChild.style.transform=''};
addEventListener('keydown',e=>{if((mode=='res'||mode=='fin')&&e.repeat)e.preventDefault();if(mode!='play'||e.target.id=='n-quit'||e.target.id=='n-snd')return;if(/^(Arrow|Space)/.test(e.code))e.preventDefault();if(e.code=='Escape')return make();keys.add(e.code)});
addEventListener('keyup',e=>{if(keys.delete(e.code))e.preventDefault()});addEventListener('blur',()=>{keys.clear();clearIn()});document.addEventListener('visibilitychange',()=>{if(document.hidden){keys.clear();clearIn()}});
const drag=(el,on,mv,off)=>{let id=null;el.addEventListener('pointerdown',e=>{if(id!=null||mode!='play')return;e.preventDefault();wake();id=e.pointerId;try{el.setPointerCapture(id)}catch{}on(e)});el.addEventListener('pointermove',e=>e.pointerId==id&&mv(e));for(const n of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(n,e=>{if(e.pointerId==id){id=null;off(e)}})};
const cur=q=>Math.sign(q)*Math.abs(q)**2.1,pm=e=>{const r=$('pad').getBoundingClientRect(),m=r.width/2-40,x=Math.max(-m,Math.min(m,e.clientX-r.left-r.width/2));padX=cur(x/m);$('pad').firstElementChild.style.transform=`translateX(${x}px)`};
drag($('pad'),pm,pm,()=>{padX=0;$('pad').firstElementChild.style.transform=''});drag($('ped'),()=>{pedOn=true;$('ped').className='on'},()=>{},()=>{pedOn=false;$('ped').className=''});
for(const[i,v]of[['nl',-1],['nr',1]]){drag($(i),()=>{nud+=v*NUD;nHold=v;nT=.32},()=>{},()=>{nHold=0});$(i).addEventListener('click',e=>{if(!e.detail)nud+=v*NUD})}
let sx=0;drag($('cv'),e=>{sx=e.clientX;cvOn=true},e=>{cvX=cur(Math.max(-1,Math.min(1,(e.clientX-sx)/110)))},()=>{cvOn=false;cvX=0});
$('new').onclick=$('fa').onclick=()=>make();$('bk').onclick=$('fh').onclick=()=>home();$('del').onclick=()=>{del=!del;arm=null;home(false)};
$('start').onclick=()=>{wake();work={...Z.pick,st:[],sc:[],rt:[]};begin(0)};$('rn').onclick=next;$('ra').onclick=()=>begin(G.n);$('quit').onclick=()=>make();
$('snd').onclick=e=>{Z.mute=!Z.mute;save();e.currentTarget.textContent=Z.mute?'音 切':'音 入';e.currentTarget.blur()};
Object.assign(G,{step,T,F,Z:()=>Z,set:o=>{Object.assign(Z.pick,o)},sheet:(c,kind)=>{const g=c.getContext('2d');F.forEach((f,i)=>{g.save();g.translate(i%7*200,(i/7|0)*300+40);const ty=Object.keys(T)[i%6];nui(g,KIND[i%6][0],i%8,[{type:ty,fab:f.id,col:(i*3+1)%10,th:i%6,dec:i%6,st:null}],1);g.restore()})}});
window.claude?.hot?.snapshot?.(()=>Z);
const boot=d=>{load(d);home(false);requestAnimationFrame(loop)};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
