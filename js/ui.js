// ui.js - ván cờ: trạng thái, vẽ bàn, điều khiển, đồng hồ, âm thanh
const $=id=>document.getElementById(id);
const G={K:'♚',Q:'♛',R:'♜',B:'♝',N:'♞',P:'♟'};
let S=init(),sel=-1,hist=[],mv=[],last=null,flip=false,busy=0,over=false,gid=0,ai=0,hu='w',hint=null,pend=null,to=null,tm=0,tl={w:0,b:0},lt=0,ac,mu=0,playing=false,cfg=null;
const PV={P:1,N:3,B:3,R:5,Q:9},N0={P:8,N:2,B:2,R:2,Q:1};
const aiT=()=>ai&&S.t!==hu,bdg=r=>'<i class="bg" style="background:'+R[r].c+'">'+R[r].k+'</i>';
function snd(t){if(mu)return;try{ac=ac||new AudioContext();const P={m:[330,.07],c:[200,.14],k:[740,.2],e:[260,.6]}[t],o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;
 o.type=t==='k'?'square':'triangle';o.frequency.setValueAtTime(P[0],n);o.frequency.exponentialRampToValueAtTime(P[0]/2,n+P[1]);
 g.gain.setValueAtTime(.2,n);g.gain.exponentialRampToValueAtTime(.001,n+P[1]);o.connect(g);g.connect(ac.destination);o.start();o.stop(n+P[1])}catch(e){}}
const fmt=ms=>{const s=Math.ceil(Math.max(0,ms)/1000);return(s/60|0)+':'+String(s%60).padStart(2,'0')};
const sides=()=>flip?['w','b']:['b','w'];
function clk(){sides().forEach((c,i)=>$('t'+i).textContent=tm?fmt(tl[c]):'')}
function capBy(c,cnt){const o=c==='w'?'b':'w';return[...'QRBNP'].map(q=>{const n=Math.max(0,N0[q]-(cnt[o==='w'?q:q.toLowerCase()]||0));return n?'<span class="'+o+'">'+(G[q]+'\uFE0E').repeat(n)+'</span>':''}).join('')}
const sq=[];
for(let k=0;k<64;k++){const e=document.createElement('div');e.onclick=()=>click(k);$('bd').appendChild(e);sq.push(e)}
function render(){const L=legal(S),w=S.t==='w',ck=inChk(S,w),cnt={};
 over=!L.length||!!to||S.b.every(p=>!p||p.toLowerCase()==='k');
 const T=sel>=0?L.filter(m=>m.f===sel):[],j=mv.length-1,rm=mv[j]&&mv[j].r?mv[j]:mv[j-1]&&mv[j-1].r?mv[j-1]:null;
 for(let k=0;k<64;k++){const i=flip?63-k:k,e=sq[k],p=S.b[i],tg=T.find(m=>m.t===i);
  e.className='sq '+(((i>>3)+(i&7))%2?'d':'l')+(p?' '+(isW(p)?'w':'b'):'')+(i===sel?' sel':'')+(last&&(i===last.f||i===last.t)?' last':'')+(hint&&(i===hint.f||i===hint.t)?' hint':'')+(ck&&p&&p.toLowerCase()==='k'&&isW(p)===w?' chk':'')+(tg?' mv'+(p||tg.ep?' cap':''):'');
  e.textContent=p?G[p.toUpperCase()]+'\uFE0E':'';
  if(rm&&i===rm.t){const b=document.createElement('i');b.className='bg rb';b.style.background=R[rm.r].c;b.textContent=R[rm.r].k;e.appendChild(b)}
  if(!(k&7))e.dataset.n=flip?(k>>3)+1:8-(k>>3);else delete e.dataset.n}
 $('files').innerHTML=[...(flip?'hgfedcba':'abcdefgh')].map(x=>'<span>'+x+'</span>').join('');
 S.b.forEach(p=>p&&(cnt[p]=(cnt[p]||0)+1));
 const sc={w:0,b:0};for(const p in cnt)if(PV[p.toUpperCase()])sc[isW(p)?'w':'b']+=PV[p.toUpperCase()]*cnt[p];
 sides().forEach((c,i)=>{const d=sc[c]-sc[c==='w'?'b':'w'];
  $('n'+i).textContent=(c==='w'?'Trắng':'Đen')+(ai?(c===hu?' (Bạn)':' (Máy)'):'');
  $('c'+i).innerHTML=capBy(c,cnt)+(d>0?' <small>+'+d+'</small>':'');
  $('p'+i).className='pl'+(w===(c==='w')&&!over?' on':'')});
 clk();
 $('st').textContent=over?(to?'Hết giờ! '+(to==='w'?'Đen':'Trắng')+' thắng':ck?'Chiếu hết! '+(w?'Đen':'Trắng')+' thắng':'Hòa'):'Lượt '+(w?'Trắng':'Đen')+(ck?' – đang bị chiếu':'');
 const lr=[...mv].reverse().find(x=>x.r);$('rt').innerHTML=lr?'Đánh giá nước đi: '+bdg(lr.r)+' '+R[lr.r].n+' ('+lr.s+')':'';
 const kc=tenKhaiCuoc(hist.map(h=>h.S).concat([S]));$('kc').textContent=kc?'Khai cuộc: '+kc:'';
 $('ml').innerHTML=mv.map((x,i)=>(i%2?'':'<b>'+(i/2+1)+'.</b>')+'<span'+(i===j?' class="cur"':'')+'>'+x.s+(x.r?bdg(x.r):'')+'</span>').join('');$('ml').scrollTop=1e6}
function promo(m){pend=m;const w=S.t==='w',e=$('pm');e.innerHTML='';for(const q of'QRBN'){const b=document.createElement('button');b.className=w?'w':'b';b.textContent=G[q]+'\uFE0E';b.onclick=()=>{pend=null;e.hidden=true;go({...m,pc:q})};e.appendChild(b)}e.hidden=false}
$('pm').onclick=e=>{if(e.target===$('pm')){pend=null;$('pm').hidden=true}};
function click(k){if(busy||over||pend||aiT())return;const i=flip?63-k:k,L=legal(S),m=sel>=0&&L.find(x=>x.f===sel&&x.t===i);
 if(m)return m.pr?promo(m):go(m);sel=S.b[i]&&isW(S.b[i])===(S.t==='w')?i:-1;render()}
function go(m){const cp=S.b[m.t]||m.ep,r=aiT()?nhanSach(S,m,hist.length):danhGia(S,m,hist.length),sn=san(S,m);hist.push({S,last});mv.push({s:sn,r,t:m.t});
 S=mk(S,m);last=m;sel=-1;hint=null;render();snd(over?'e':inChk(S,S.t==='w')?'k':cp?'c':'m');think()}
function think(){if(!aiT()||over||busy)return;busy=1;const g=gid;$('st').textContent='Máy đang nghĩ…';
 setTimeout(()=>{if(g!==gid)return;const x=AI[ai].chon(S,hist.length);busy=0;if(x)go(x)},60)}
// c = {mode:0|1 (0 = 2 người), level:1-4, color:'w'|'b'|'r', time:0|3|5|10}
function startGame(c){cfg=c;gid++;busy=0;pend=null;$('pm').hidden=true;ai=c.mode?c.level:0;
 hu=c.color==='r'?(Math.random()<.5?'w':'b'):c.color;if(!ai)hu='w';
 flip=ai?hu==='b':false;S=init();sel=-1;hist=[];mv=[];last=null;hint=null;to=null;tm=c.time;tl={w:tm*6e4,b:tm*6e4};lt=Date.now();playing=true;render();think()}
function stopGame(){playing=false;gid++;busy=0}
$('nw').onclick=()=>{if(cfg)startGame(cfg)};
$('fl').onclick=()=>{flip=!flip;render()};
$('sd').onclick=()=>{mu=!mu;$('sd').textContent=mu?'🔇':'🔊'};
$('hn').onclick=()=>{if(busy||over||pend||aiT())return;busy=1;$('st').textContent='Đang tìm nước tốt nhất…';const g=gid;
 setTimeout(()=>{if(g!==gid)return;hint=best(S,3,2500,0);busy=0;render()},50)};
$('un').onclick=()=>{if(busy||pend||to||!hist.length)return;const u=()=>{({S,last}=hist.pop());mv.pop()};u();if(aiT()&&hist.length)u();sel=-1;hint=null;render();think()};
setInterval(()=>{const n=Date.now();if(playing&&tm&&!over&&!pend&&mv.length){tl[S.t]-=n-lt;if(tl[S.t]<=0){tl[S.t]=0;to=S.t;gid++;busy=0;render();snd('e')}}lt=n;if(playing)clk()},250);
