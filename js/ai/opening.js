// ai/opening.js - nhận diện khai cuộc từ dữ liệu OPENINGS (js/data/openings.js)
const GIOI_HAN=12; // số nửa nước còn tính là "sách" (12 = 6 nước mỗi bên)
const Book={ready:false,pos:new Map(),name:new Map()}; // pos: thế cờ -> các nước tiếp theo trong sách (kèm số dòng); name: thế cờ -> tên
const usq=x=>'abcdefgh'.indexOf(x[0])+(8-+x[1])*8;
function buildBook(){if(Book.ready)return;Book.ready=true;
 const root=init(),cache=new Map([['',root]]);
 const rows=OPENINGS.map(r=>r.split('|')).sort((a,b)=>a[2].length-b[2].length);
 for(const[eco,name,mvs]of rows){let pre='',s=root;
  for(const u of mvs.split(' ')){const np=pre?pre+' '+u:u,f=usq(u.slice(0,2)),t=usq(u.slice(2,4));
   let ns=cache.get(np);
   if(!ns){const m=gen(s).find(x=>x.f===f&&x.t===t);if(!m){s=null;break}ns=mk(s,m);cache.set(np,ns)}
   const k=keyOf(s);let mp=Book.pos.get(k);if(!mp)Book.pos.set(k,mp=new Map());
   const mkey=f+','+t;mp.set(mkey,(mp.get(mkey)||0)+1);
   pre=np;s=ns}
  if(s){const k=keyOf(s);if(!Book.pos.has(k))Book.pos.set(k,new Map());if(!Book.name.has(k))Book.name.set(k,eco+' '+name)}}}
const trongSach=s=>{buildBook();return Book.pos.has(keyOf(s))};
// chọn ngẫu nhiên một nước trong sách (nước nào có nhiều dòng khai cuộc đi qua thì dễ được chọn hơn)
function nuocSach(s){buildBook();const mp=Book.pos.get(keyOf(s));if(!mp||!mp.size)return null;
 let tot=0;for(const c of mp.values())tot+=c;let r=Math.random()*tot,pick=null;
 for(const[k,c]of mp){pick=k;if((r-=c)<0)break}
 const[f,t]=pick.split(',').map(Number);return legal(s).find(m=>m.f===f&&m.t===t)||null}
// tên khai cuộc: lùi từ thế hiện tại về đầu ván cho tới khi gặp thế cờ có tên
function tenKhaiCuoc(states){buildBook();for(let i=states.length-1;i>=0;i--){const n=Book.name.get(keyOf(states[i]));if(n)return n}return''}
