// rating.js - đánh giá nước đi
const R={s:{n:'Sách Giáo Khoa',k:'📖',c:'#8b5a2b'},g:{n:'Thiên Tài',k:'!!',c:'#4cc3f5'},v:{n:'Khá Tốt',k:'!',c:'#1f4fc4'},o:{n:'Ổn',k:'✓',c:'#2f9e44'},b:{n:'Sai Lầm',k:'X!',c:'#e5383b'},x:{n:'Ngớ Ngẩn',k:'X',c:'#9d0208'}};
// ngưỡng (100 điểm = 1 con tốt)
const NG={
 sach:100,  // ra khỏi sách: mất tới mức này thì Ổn, hơn nữa thì Ngớ Ngẩn
 tot:8,     // kém nước tốt nhất không quá mức này -> Khá Tốt
 on:60,     // -> Ổn
 sai:200,   // -> Sai Lầm, hơn nữa -> Ngớ Ngẩn
 gan:15,    // Thiên Tài: phải là nước tốt nhất hoặc kém không quá mức này
 hs:150,    // Thiên Tài: phải hy sinh ít nhất chừng này điểm quân (tính ăn đổi đơn giản)
 ap:500,    // Thiên Tài: không tặng khi đã hơn áp đảo từ trước
 thua:-300, // Thiên Tài: không tặng khi đã thua nặng từ trước
 chieuHet:true // tìm ra đường chiếu hết trong 2 nước (khi các nước khác không chiếu hết được) cũng là Thiên Tài
};
// nước đi trong sách khai cuộc (dùng cho cả nước của Máy): trả về 's' hoặc null
const nhanSach=(s,m,ply)=>ply<GIOI_HAN&&trongSach(s)&&trongSach(mk(s,m))?'s':null;
// nước hy sinh quân mà không bị lỗ: ăn đổi đơn giản thì mất quân, nhưng nhìn sâu hơn vẫn ổn
function laHySinh(s,m,e0){const sg=s.t==='w'?1:-1,n=mk(s,m),mb=sg*evMat(s.b),ma=-qMat(n);
 if(ma-mb>-NG.hs)return false;
 const s4=scoreMoves(s,4),me=s4.find(a=>a[0].f===m.f&&a[0].t===m.t);
 return s4[0][1]-me[1]<=NG.gan&&me[1]>=e0-NG.on}
// s: thế cờ trước nước đi, m: nước đi, ply: số nửa nước đã đi trước đó. Trả về 's','g','v','o','b','x' hoặc null
function danhGia(s,m,ply){if(legal(s).length<2)return null;
 const trong=ply<GIOI_HAN&&trongSach(s);
 if(trong&&trongSach(mk(s,m)))return 's';
 const sc=scoreMoves(s,3),me=sc.find(a=>a[0].f===m.f&&a[0].t===m.t),l=sc[0][1]-me[1];
 if(trong)return l<=NG.sach?'o':'x'; // ra khỏi sách: chỉ Ổn hoặc Ngớ Ngẩn
 if(l<=NG.gan){const e0=(s.t==='w'?1:-1)*ev(s.b);
  if(e0<=NG.ap&&e0>=NG.thua){
   if(NG.chieuHet&&sc[0][1]>9e4&&sc[1][1]<9e4&&!san(s,m).endsWith('#'))return'g';
   if(laHySinh(s,m,e0))return'g'}}
 return l<=NG.tot?'v':l<=NG.on?'o':l<=NG.sai?'b':'x'}
