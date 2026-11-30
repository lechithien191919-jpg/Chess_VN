// engine.js - luật cờ vua + công cụ tìm nước dùng chung (không đụng tới giao diện)
const AI={}; // bảng bộ não: mỗi file ai/levelN.js tự đăng ký vào đây
const V={p:100,n:320,b:330,r:500,q:900,k:0};
const isW=p=>p&&p<'a';
const ND=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],KD=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
const ok=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
const init=()=>({b:"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR".replace(/\//g,'').replace(/\d/g,n=>' '.repeat(n)).split('').map(x=>x===' '?'':x),t:'w',c:'KQkq',ep:-1});
function att(b,sq,by){const r=sq>>3,c=sq&7,w=by==='w',L=x=>w?x.toUpperCase():x;
 const pr=r+(w?1:-1);for(const d of[-1,1])if(ok(pr,c+d)&&b[pr*8+c+d]===L('p'))return 1;
 for(const[a,d]of ND)if(ok(r+a,c+d)&&b[(r+a)*8+c+d]===L('n'))return 1;
 for(const[a,d]of KD)if(ok(r+a,c+d)&&b[(r+a)*8+c+d]===L('k'))return 1;
 for(let i=0;i<8;i++){const[a,d]=KD[i];let y=r+a,x=c+d;while(ok(y,x)){const p=b[y*8+x];if(p){const q=p.toLowerCase();if(isW(p)===w&&(q==='q'||(i<4?q==='r':q==='b')))return 1;break}y+=a;x+=d}}
 return 0}
function gen(s){const{b,t,c,ep}=s,w=t==='w',m=[];
 for(let f=0;f<64;f++){const p=b[f];if(!p||isW(p)!==w)continue;const r=f>>3,cl=f&7,q=p.toLowerCase();
  const add=(t2,x={})=>m.push({f,t:t2,...x});
  if(q==='p'){const d=w?-1:1,st=w?6:1,pr=w?0:7,push=t2=>add(t2,(t2>>3)===pr?{pr:1}:{});
   if(!b[f+d*8]){push(f+d*8);if(r===st&&!b[f+d*16])add(f+d*16,{dp:1})}
   for(const e of[-1,1]){if(!ok(r+d,cl+e))continue;const t2=(r+d)*8+cl+e;if(b[t2]&&isW(b[t2])!==w)push(t2);else if(t2===ep)add(t2,{ep:1})}
  }else if(q==='n'||q==='k'){
   for(const[a,e]of q==='n'?ND:KD){if(!ok(r+a,cl+e))continue;const t2=(r+a)*8+cl+e;if(!b[t2]||isW(b[t2])!==w)add(t2)}
   if(q==='k'){const o=w?'b':'w',h=w?56:0,ro=w?'R':'r';
    if(c.includes(w?'K':'k')&&!b[h+5]&&!b[h+6]&&b[h+7]===ro&&![4,5,6].some(i=>att(b,h+i,o)))add(h+6,{cs:1});
    if(c.includes(w?'Q':'q')&&!b[h+1]&&!b[h+2]&&!b[h+3]&&b[h]===ro&&![2,3,4].some(i=>att(b,h+i,o)))add(h+2,{cs:1})}
  }else for(let i=q==='b'?4:0;i<(q==='r'?4:8);i++){const[a,e]=KD[i];let y=r+a,x=cl+e;while(ok(y,x)){const t2=y*8+x;if(!b[t2])add(t2);else{if(isW(b[t2])!==w)add(t2);break}y+=a;x+=e}}
 }return m}
function mk(s,m){const b=s.b.slice(),p=b[m.f],w=isW(p);b[m.t]=p;b[m.f]='';
 if(m.ep)b[m.t+(w?8:-8)]='';
 if(m.cs){const h=w?56:0;if(m.t===h+6){b[h+5]=b[h+7];b[h+7]=''}else{b[h+3]=b[h];b[h]=''}}
 if(m.pr){const u=m.pc||'Q';b[m.t]=w?u:u.toLowerCase()}
 let c=s.c;for(const[sq,ch]of[[60,'KQ'],[4,'kq'],[63,'K'],[56,'Q'],[7,'k'],[0,'q']])if(m.f===sq||m.t===sq)for(const x of ch)c=c.replace(x,'');
 return{b,t:w?'b':'w',c,ep:m.dp?(m.f+m.t)/2:-1}}
const inChk=(s,w)=>att(s.b,s.b.indexOf(w?'K':'k'),w?'b':'w');
const legal=s=>gen(s).filter(m=>!inChk(mk(s,m),s.t==='w'));
const keyOf=s=>s.b.map(x=>x||'.').join('')+s.t+s.c; // khóa thế cờ (dùng cho khai cuộc)

// ---- hàm tính điểm (điểm dương = Trắng hơn) ----
function ev(b){let v=0;for(let i=0;i<64;i++){const p=b[i];if(!p)continue;const q=p.toLowerCase(),r=i>>3,c=i&7;
 const x=V[q]+(q==='p'?(isW(p)?6-r:r-1)*8:q==='k'?0:(14-Math.abs(2*c-7)-Math.abs(2*r-7))*3);v+=isW(p)?x:-x}return v}
function evKho(b){let v=ev(b),wb=0,bb=0;for(let i=0;i<64;i++){const p=b[i],c=i&7;
 if(p==='B')wb++;else if(p==='b')bb++;
 else if(p==='K'&&i>=56&&(c<3||c>5))v+=20;else if(p==='k'&&i<8&&(c<3||c>5))v-=20}
 return v+(wb>1?30:0)-(bb>1?30:0)}

// ---- tìm kiếm ----
let evf=ev,useQ=0,dl=1e18,stop=0;
function qs(s,a,B,d){if(stop||Date.now()>dl){stop=1;return 0}const st=(s.t==='w'?1:-1)*evf(s.b);if(st>=B)return B;if(!d)return st;if(st>a)a=st;
 const vv=p=>V[(p||'p').toLowerCase()],ms=gen(s).filter(m=>s.b[m.t]||m.ep).sort((x,y)=>vv(s.b[y.t])-vv(s.b[x.t]));
 for(const m of ms){const c=s.b[m.t];if(c&&c.toLowerCase()==='k')return 99999;const v=-qs(mk(s,m),-B,-a,d-1);if(v>=B)return B;if(v>a)a=v}return a}
function ab(s,d,a,B){if(stop||Date.now()>dl){stop=1;return 0}
 if(!d)return useQ?qs(s,a,B,4):(s.t==='w'?1:-1)*evf(s.b);
 const ms=legal(s);if(!ms.length)return inChk(s,s.t==='w')?-99999-d:0;
 ms.sort((x,y)=>!!s.b[y.t]-!!s.b[x.t]);
 for(const m of ms){const v=-ab(mk(s,m),d-1,-B,-a);if(v>=B)return B;if(v>a)a=v}return a}
// best: d = độ sâu tối đa, ms = thời gian tối đa (mili giây), nz = độ ngẫu nhiên, e = hàm tính điểm, q = có tìm thêm nước ăn quân ở cuối nhánh
function best(s,d,ms,nz,e,q){evf=e||ev;useQ=q?1:0;const L=legal(s),end=Date.now()+ms;let bm=null;
 for(let k=1;k<=d;k++){dl=k===1?1e18:end;stop=0;let cm=null,cv=-1e9;
  for(const m of L){const v=-ab(mk(s,m),k-1,-1e9,1e9)+Math.random()*nz;if(stop)break;if(v>cv){cv=v;cm=m}}
  if(stop)break;bm=cm;if(bm){L.splice(L.indexOf(bm),1);L.unshift(bm)}}
 evf=ev;useQ=0;return bm}
// điểm của mọi nước đi hợp lệ (dùng cho đánh giá nước đi), đã sắp xếp từ tốt tới xấu
function scoreMoves(s,d){evf=ev;useQ=0;dl=1e18;stop=0;
 return legal(s).map(x=>[x,-ab(mk(s,x),d-1,-1e9,1e9)]).sort((a,b)=>b[1]-a[1])}

// ---- ký hiệu nước đi (e4, Nf3, O-O...) ----
const sqn=i=>'abcdefgh'[i&7]+(8-(i>>3));
function san(s,m){const p=s.b[m.f],q=p.toUpperCase(),n=mk(s,m),cp=s.b[m.t]||m.ep;let t;
 if(m.cs)t=(m.t&7)===6?'O-O':'O-O-O';
 else if(q==='P')t=(cp?'abcdefgh'[m.f&7]+'x':'')+sqn(m.t)+(m.pr?'='+(m.pc||'Q'):'');
 else{const o=q==='K'?[]:legal(s).filter(x=>x.t===m.t&&x.f!==m.f&&s.b[x.f]===p),sf=o.some(x=>(x.f&7)===(m.f&7)),sr=o.some(x=>(x.f>>3)===(m.f>>3));
  t=q+(!o.length?'':!sf?sqn(m.f)[0]:!sr?sqn(m.f)[1]:sqn(m.f))+(cp?'x':'')+sqn(m.t)}
 return t+(inChk(n,n.t==='w')?(legal(n).length?'+':'#'):'')}
