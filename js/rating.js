// rating.js - đánh giá nước đi của người chơi
const R={s:{n:'Sách Giáo Khoa',k:'📖',c:'#8b5a2b'},g:{n:'Thiên Tài',k:'!!',c:'#4cc3f5'},v:{n:'Khá Tốt',k:'!',c:'#1f4fc4'},o:{n:'Ổn',k:'✓',c:'#2f9e44'},b:{n:'Sai Lầm',k:'X!',c:'#e5383b'},x:{n:'Ngớ Ngẩn',k:'X',c:'#9d0208'}};
// ngưỡng mất điểm (100 điểm = 1 con tốt)
const NG={sach:100,tot:8,on:60,sai:200,doc:150};
// s: thế cờ trước nước đi, m: nước đi, ply: số nửa nước đã đi trước đó. Trả về 's','g','v','o','b','x' hoặc null
function danhGia(s,m,ply){if(legal(s).length<2)return null;
 const trong=ply<GIOI_HAN&&trongSach(s);
 if(trong&&trongSach(mk(s,m)))return 's';
 const sc=scoreMoves(s,3),me=sc.find(a=>a[0].f===m.f&&a[0].t===m.t),l=sc[0][1]-me[1];
 if(trong)return l<=NG.sach?'o':'x'; // ra khỏi sách: chỉ Ổn hoặc Ngớ Ngẩn
 return l<=NG.tot?(sc[0][1]-sc[1][1]>=NG.doc||sc[0][1]>9e4?'g':'v'):l<=NG.on?'o':l<=NG.sai?'b':'x'}
