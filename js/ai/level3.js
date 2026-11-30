// ai/level3.js - bộ não KHÓ: nhìn trước 4 nước, hiểu cặp tượng và vua an toàn
AI[3]={ten:'Khó',mota:'Nhìn trước 4 nước, biết khai cuộc, biết giữ vua an toàn.',bookPlies:10,
 chon(s,ply){const b=ply<this.bookPlies&&nuocSach(s);return b||best(s,4,3000,3,evKho)}};
