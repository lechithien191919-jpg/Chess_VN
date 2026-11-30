// ai/level2.js - bộ não VỪA: nhìn trước 2 nước, biết vài nước khai cuộc đầu
AI[2]={ten:'Vừa',mota:'Nhìn trước 2 nước, biết vài nước khai cuộc, đôi khi sơ hở.',bookPlies:6,
 chon(s,ply){const b=ply<this.bookPlies&&nuocSach(s);return b||best(s,2,1500,6,ev)}};
